(function () {
function rjoin(rid) {
    var pwd = "";
    var room = getroom(rid);
    var currentRoomId = (typeof normalizeRoomId === "function") ? normalizeRoomId(myroom) : String(myroom || "");
    var targetRoomId = (typeof normalizeRoomId === "function") ? normalizeRoomId(rid) : String(rid || "");
    if (currentRoomId && targetRoomId && currentRoomId === targetRoomId) {
        return;
    }
    if (room && room.needpass) {
        pwd = prompt("كلمه المرور؟", "");
        if (pwd == "") {
            return;
        }
    }
    try {
        if (typeof window.__appStagePrepareRoomSwitch === "function") {
            window.__appStagePrepareRoomSwitch(targetRoomId, !!(room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1")));
        }
    } catch (stageSwitchErr) {}
    try {
        if (typeof disconnectCurrentRoomAudioSync === "function" && currentRoomId) {
            disconnectCurrentRoomAudioSync();
        }
    } catch (syncDisconnectErr) {}
    var sendJoin = function () {
        send("rjoin", {
            id: rid,
            pwd: pwd,
            mr: myroom
        });
        flagsound = 0;
    };
    if (typeof disconnectCurrentRoomAudio === "function" && currentRoomId) {
        disconnectCurrentRoomAudio().finally(sendJoin);
        return;
    }
    sendJoin();
}
function rjoinAdmin(rid, pass) {
    var room = getroom(rid);
    if (room && room.needpass) {
        send("rjoin", {
            id: rid,
            pwd: pass
        });
    } else {
        rjoin(rid);
    }
}
function updaterooms() {
    if (needUpdate == false) {
        return;
    }
    var u = getuser(myid);
    if (u == null) {
        return;
    }
    $(".brooms").text(rooms.length);
    $.each(rooms, function (i, e) {
        var ht = $(".r" + e.id);
        if (e.owner == (u.lid || "") || e.owner == (u.idreg || "")) {
            ht.css("background-color", "snow");
        }
        var count = parseInt(roomCountsCache[e.id], 10) || 0;
        ht.find(".uc").html(count + "/" + e.max).attr("v", count);
        ht.attr("v", count);
    });
    updateRoomHeader();
}
function updater(r) {
    var ht = $(".r" + r.id);
    ht.find(".u-pic").attr("src", r.pic + "?1");
    ht.find(".u-topic").text(r.topic).css("color", r.color);
    ht.find(".u-msg").text(r.about);
    if (r.broadcast) {
        if (ht.find(".istoa").length == 0) {
            ht.find(".uc").removeClass("fa-user");
            ht.find(".uc").addClass("fa-microphone");
            ht.find(".uc").removeClass("label-primary");
            ht.find(".uc").addClass("label-danger");
        }
    } else {
        $(".r" + r.id + ">span.istoa").remove();
        ht.find(".uc").removeClass("fa-microphone");
        ht.find(".uc").addClass("fa-user");
        ht.find(".uc").removeClass("");
        ht.find(".uc").addClass("label-primary");
        getMicBarRoot().html("");
        istalkromm = false;
        getMicBarRoot().css("padding", "0px");
        $("#d2").css("padding-top", "0px");
    }
    if (r.needpass) {
        ht.find(".u-topic").prepend('<img src="imgs/lock.png" style="margin:2px;margin-top:4px;" class="fl">');
    }
}
function addroom(r) {
    var ht = $(rhtml);
    ht.addClass("r" + r.id);
    ht.attr("onclick", "rjoin('" + r.id + "');");
    var count = parseInt(roomCountsCache[r.id], 10) || 0;
    ht.find(".uc").text(count + "/" + r.max).attr("v", count);
    ht.attr("v", count);
    $("#rooms").append(ht);
    updater(r);
}
function getroom(id) {
    return rcach[id];
}
window.__appRealRoomJoin = rjoin;
window.__appRealRoomJoinAdmin = rjoinAdmin;
window.__appRealUpdateRooms = updaterooms;
window.__appRealUpdateRoom = updater;
window.__appRealAddRoom = addroom;
window.__appRealGetRoom = getroom;
window.__appRoomsReady = true;
})();
