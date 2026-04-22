
// --- CARROM MULTIPLAYER INTEGRATION ---
const CARROM_MAX_PLAYERS = 2;
const carromRooms = new Map();
const carromIo = io.of("/carrom");

function makeCarromGuestName() {
  return "Guest " + Math.floor(1000 + Math.random() * 9000);
}

function createCarromRoomId() {
  return "carrom-" + Math.random().toString(36).slice(2, 8);
}

function getCarromWaitingRooms() {
  return Array.from(carromRooms.values())
    .filter(function (room) {
      return room.status === "waiting";
    })
    .sort(function (a, b) {
      return a.createdAt - b.createdAt;
    })
    .map(function (room) {
      return {
        roomId: room.roomId,
        hostName: room.players[0] ? room.players[0].playerName : "Host",
        hostAvatar: room.players[0] ? room.players[0].playerAvatar || "" : "",
        playerCount: room.players.length,
        game: "Carrom",
        createdAt: room.createdAt
      };
    });
}

function broadcastCarromWaitingRooms() {
  carromIo.emit("waiting_rooms", {
    rooms: getCarromWaitingRooms()
  });
}

function attachPlayerToCarromRoom(socket, room, playerIndex) {
  socket.join(room.roomId);
  socket.data = socket.data || {};
  socket.data.roomId = room.roomId;
  socket.data.playerIndex = playerIndex;
  room.players[playerIndex] = {
    socketId: socket.id,
    playerName: socket.data.playerName || makeCarromGuestName(),
    playerAvatar: socket.data.playerAvatar || ""
  };
}

function emitCarromRoomJoined(socket, room) {
  socket.emit("room_joined", {
    roomId: room.roomId,
    playerIndex: socket.data.playerIndex,
    playerLabel: socket.data.playerIndex === 0 ? "Player 1" : "Player 2",
    playerCount: room.players.length,
    playerName: socket.data.playerName,
    playerAvatar: socket.data.playerAvatar || ""
  });
}

function emitCarromGameReady(room) {
  carromIo.to(room.roomId).emit("game_ready", {
    roomId: room.roomId,
    players: room.players.length,
    playerNames: room.players.map(function (player) {
      return player.playerName;
    }),
    playerProfiles: room.players.map(function (player) {
      return {
        playerName: player.playerName,
        playerAvatar: player.playerAvatar || ""
      };
    })
  });
}

carromIo.on("connection", function (socket) {
  socket.data = socket.data || {};
  socket.data.playerName = makeCarromGuestName();
  socket.data.playerAvatar = "";
  socket.emit("profile_ready", {
    playerName: socket.data.playerName,
    playerAvatar: socket.data.playerAvatar
  });
  socket.emit("waiting_rooms", {
    rooms: getCarromWaitingRooms()
  });

  socket.on("register_profile", function (payload) {
    const requestedName = payload && payload.playerName ? String(payload.playerName).trim() : "";
    const requestedAvatar = payload && payload.playerAvatar ? String(payload.playerAvatar).trim() : "";
    socket.data.playerName = requestedName.slice(0, 24) || makeCarromGuestName();
    socket.data.playerAvatar = requestedAvatar.slice(0, 300);
    socket.emit("profile_ready", {
      playerName: socket.data.playerName,
      playerAvatar: socket.data.playerAvatar
    });
    socket.emit("waiting_rooms", {
      rooms: getCarromWaitingRooms()
    });
  });

  socket.on("request_waiting_rooms", function () {
    socket.emit("waiting_rooms", {
      rooms: getCarromWaitingRooms()
    });
  });

  socket.on("create_room", function () {
    if (socket.data.roomId) {
      socket.emit("join_error", { message: "You are already in a room." });
      return;
    }

    const roomId = createCarromRoomId();
    const room = {
      roomId: roomId,
      status: "waiting",
      createdAt: Date.now(),
      players: [],
      latestState: null
    };

    attachPlayerToCarromRoom(socket, room, 0);
    carromRooms.set(roomId, room);
    emitCarromRoomJoined(socket, room);
    socket.emit("room_waiting", {
      roomId: roomId,
      hostName: socket.data.playerName
    });
    broadcastCarromWaitingRooms();
  });

  socket.on("join_waiting_room", function (payload) {
    const roomId = payload && payload.roomId ? String(payload.roomId) : "";
    const room = carromRooms.get(roomId);

    if (!room || room.status !== "waiting") {
      socket.emit("join_error", { message: "This room is no longer available." });
      socket.emit("waiting_rooms", {
        rooms: getCarromWaitingRooms()
      });
      return;
    }

    if (socket.data.roomId) {
      socket.emit("join_error", { message: "You are already in a room." });
      return;
    }

    if (room.players.length >= CARROM_MAX_PLAYERS) {
      socket.emit("join_error", { message: "This room is already full." });
      broadcastCarromWaitingRooms();
      return;
    }

    attachPlayerToCarromRoom(socket, room, 1);
    room.status = "playing";
    emitCarromRoomJoined(socket, room);
    emitCarromGameReady(room);
    if (room.latestState) {
      carromIo.to(room.roomId).emit("room_resume_state", {
        roomId: room.roomId,
        snapshot: room.latestState
      });
    }
    broadcastCarromWaitingRooms();
  });

  socket.on("state_snapshot", function (payload) {
    const roomId = socket.data.roomId;
    const room = roomId ? carromRooms.get(roomId) : null;
    if (!room || !payload || !payload.snapshot) {
      return;
    }
    room.latestState = payload.snapshot;
  });

  socket.on("striker_place", function (payload) {
    if (!socket.data.roomId) {
      return;
    }

    socket.to(socket.data.roomId).emit("opponent_striker_place", {
      playerIndex: socket.data.playerIndex,
      x: payload && typeof payload.x === "number" ? payload.x : null,
      y: payload && typeof payload.y === "number" ? payload.y : null
    });
  });

  socket.on("striker_hit", function (payload) {
    if (!socket.data.roomId) {
      return;
    }

    socket.to(socket.data.roomId).emit("opponent_striker_hit", {
      playerIndex: socket.data.playerIndex,
      strikerX: payload && typeof payload.strikerX === "number" ? payload.strikerX : null,
      strikerY: payload && typeof payload.strikerY === "number" ? payload.strikerY : null,
      vX: payload && typeof payload.vX === "number" ? payload.vX : null,
      vY: payload && typeof payload.vY === "number" ? payload.vY : null
    });
  });

  socket.on("play_again", function () {
    if (!socket.data.roomId) {
      return;
    }

    socket.to(socket.data.roomId).emit("opponent_play_again");
  });

  socket.on("send_chat_message", function (payload) {
    if (!socket.data.roomId) {
      return;
    }

    const message = payload && payload.message ? String(payload.message).trim().slice(0, 500) : "";
    if (!message) return;

    const roomId = socket.data.roomId;
    
    carromIo.to(roomId).emit("chat_message", {
      senderName: socket.data.playerName,
      senderAvatar: socket.data.playerAvatar || "",
      message: message,
      timestamp: Date.now()
    });
  });

  socket.on("leave_room", function () {
    const roomId = socket.data.roomId;
    const room = roomId ? carromRooms.get(roomId) : null;
    if (!room) {
      return;
    }

    socket.leave(roomId);
    room.players = room.players.filter(function (player) {
      return player.socketId !== socket.id;
    });
    socket.data.roomId = null;
    socket.data.playerIndex = null;

    if (room.players.length === 0) {
      carromRooms.delete(roomId);
    } else {
      const remainingPlayer = room.players[0];
      const remainingSocket = carromIo.sockets.get(remainingPlayer.socketId);
      room.status = "waiting";
      if (remainingSocket) {
        remainingSocket.data.playerIndex = 0;
        remainingSocket.emit("player_reassigned", {
          playerIndex: 0,
          playerLabel: "Player 1"
        });
        remainingSocket.emit("room_waiting", {
          roomId: room.roomId,
          hostName: remainingPlayer.playerName
        });
        remainingSocket.emit("match_paused", {
          message: "Opponent left. Waiting for a player to resume from the latest saved state."
        });
      }
    }

    broadcastCarromWaitingRooms();
  });

  socket.on("disconnect", function () {
    const roomId = socket.data.roomId;
    const room = roomId ? carromRooms.get(roomId) : null;
    if (!room) {
      return;
    }

    room.players = room.players.filter(function (player) {
      return player.socketId !== socket.id;
    });

    if (room.players.length === 0) {
      carromRooms.delete(roomId);
      broadcastCarromWaitingRooms();
      return;
    }

    const remainingPlayer = room.players[0];
    const remainingSocket = carromIo.sockets.get(remainingPlayer.socketId);
    room.status = "waiting";

    if (remainingSocket) {
      remainingSocket.data.playerIndex = 0;
      remainingSocket.emit("player_reassigned", {
        playerIndex: 0,
        playerLabel: "Player 1"
      });
      remainingSocket.emit("player_left", {
        message: "The other player disconnected."
      });
      remainingSocket.emit("room_waiting", {
        roomId: room.roomId,
        hostName: remainingPlayer.playerName
      });
      remainingSocket.emit("match_paused", {
        message: "Opponent disconnected. Waiting for them or another player to resume from the latest saved state."
      });
    }

    broadcastCarromWaitingRooms();
  });
});
// --- END CARROM MULTIPLAYER INTEGRATION ---

