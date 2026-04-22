const path = require("path");
const http = require("http");
const express = require("express");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 2;
const rooms = new Map();

app.use(express.static(__dirname));

app.get("/", function (_req, res) {
  res.sendFile(path.join(__dirname, "carrom.html"));
});

function makeGuestName() {
  return "Guest " + Math.floor(1000 + Math.random() * 9000);
}

function createRoomId() {
  return "carrom-" + Math.random().toString(36).slice(2, 8);
}

function getWaitingRooms() {
  return Array.from(rooms.values())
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

function broadcastWaitingRooms() {
  io.emit("waiting_rooms", {
    rooms: getWaitingRooms()
  });
}

function attachPlayerToRoom(socket, room, playerIndex) {
  socket.join(room.roomId);
  socket.data.roomId = room.roomId;
  socket.data.playerIndex = playerIndex;
  room.players[playerIndex] = {
    socketId: socket.id,
    playerName: socket.data.playerName || makeGuestName(),
    playerAvatar: socket.data.playerAvatar || ""
  };
}

function emitRoomJoined(socket, room) {
  socket.emit("room_joined", {
    roomId: room.roomId,
    playerIndex: socket.data.playerIndex,
    playerLabel: socket.data.playerIndex === 0 ? "Player 1" : "Player 2",
    playerCount: room.players.length,
    playerName: socket.data.playerName,
    playerAvatar: socket.data.playerAvatar || ""
  });
}

function emitGameReady(room) {
  io.to(room.roomId).emit("game_ready", {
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

io.on("connection", function (socket) {
  socket.data.playerName = makeGuestName();
  socket.data.playerAvatar = "";
  socket.emit("profile_ready", {
    playerName: socket.data.playerName,
    playerAvatar: socket.data.playerAvatar
  });
  socket.emit("waiting_rooms", {
    rooms: getWaitingRooms()
  });

  socket.on("register_profile", function (payload) {
    const requestedName = payload && payload.playerName ? String(payload.playerName).trim() : "";
    const requestedAvatar = payload && payload.playerAvatar ? String(payload.playerAvatar).trim() : "";
    socket.data.playerName = requestedName.slice(0, 24) || makeGuestName();
    socket.data.playerAvatar = requestedAvatar.slice(0, 300);
    socket.emit("profile_ready", {
      playerName: socket.data.playerName,
      playerAvatar: socket.data.playerAvatar
    });
    socket.emit("waiting_rooms", {
      rooms: getWaitingRooms()
    });
  });

  socket.on("request_waiting_rooms", function () {
    socket.emit("waiting_rooms", {
      rooms: getWaitingRooms()
    });
  });

  socket.on("create_room", function () {
    if (socket.data.roomId) {
      socket.emit("join_error", { message: "You are already in a room." });
      return;
    }

    const roomId = createRoomId();
    const room = {
      roomId: roomId,
      status: "waiting",
      createdAt: Date.now(),
      players: [],
      latestState: null
    };

    attachPlayerToRoom(socket, room, 0);
    rooms.set(roomId, room);
    emitRoomJoined(socket, room);
    socket.emit("room_waiting", {
      roomId: roomId,
      hostName: socket.data.playerName
    });
    broadcastWaitingRooms();
  });

  socket.on("join_waiting_room", function (payload) {
    const roomId = payload && payload.roomId ? String(payload.roomId) : "";
    const room = rooms.get(roomId);

    if (!room || room.status !== "waiting") {
      socket.emit("join_error", { message: "This room is no longer available." });
      socket.emit("waiting_rooms", {
        rooms: getWaitingRooms()
      });
      return;
    }

    if (socket.data.roomId) {
      socket.emit("join_error", { message: "You are already in a room." });
      return;
    }

    if (room.players.length >= MAX_PLAYERS) {
      socket.emit("join_error", { message: "This room is already full." });
      broadcastWaitingRooms();
      return;
    }

    attachPlayerToRoom(socket, room, 1);
    room.status = "playing";
    emitRoomJoined(socket, room);
    emitGameReady(room);
    if (room.latestState) {
      io.to(room.roomId).emit("room_resume_state", {
        roomId: room.roomId,
        snapshot: room.latestState
      });
    }
    broadcastWaitingRooms();
  });

  socket.on("state_snapshot", function (payload) {
    const roomId = socket.data.roomId;
    const room = roomId ? rooms.get(roomId) : null;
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
    
    // Broadcast to everyone in the room, including sender, so they have identical timestamps/ordering
    io.to(roomId).emit("chat_message", {
      senderName: socket.data.playerName,
      senderAvatar: socket.data.playerAvatar || "",
      message: message,
      timestamp: Date.now()
    });
  });

  socket.on("leave_room", function () {
    const roomId = socket.data.roomId;
    const room = roomId ? rooms.get(roomId) : null;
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
      rooms.delete(roomId);
    } else {
      const remainingPlayer = room.players[0];
      const remainingSocket = io.sockets.sockets.get(remainingPlayer.socketId);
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

    broadcastWaitingRooms();
  });

  socket.on("disconnect", function () {
    const roomId = socket.data.roomId;
    const room = roomId ? rooms.get(roomId) : null;
    if (!room) {
      return;
    }

    room.players = room.players.filter(function (player) {
      return player.socketId !== socket.id;
    });

    if (room.players.length === 0) {
      rooms.delete(roomId);
      broadcastWaitingRooms();
      return;
    }

    const remainingPlayer = room.players[0];
    const remainingSocket = io.sockets.sockets.get(remainingPlayer.socketId);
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

    broadcastWaitingRooms();
  });
});

server.listen(PORT, function () {
  console.log("Carrom multiplayer server listening on port " + PORT);
});
