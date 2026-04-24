var jitsiApi = null;
var jitsiAudioMuted = true;
var __jitsiApiLoaderPromise = null;
var __micProviderName = "";
var __jitsiConnectedRoomName = "";
var __jitsiConferenceJoined = false;
var __jitsiLastParticipantCount = 0;
var __jitsiPendingLocalAudioEnabled = false;

function waitForManagedStageAudioReady(provider, timeoutMs) {
    var providerName = String(provider || "").toUpperCase();
    var maxWait = Math.max(500, parseInt(timeoutMs, 10) || 5000);
    return new Promise(function (resolve) {
        var startedAt = Date.now();
        (function poll() {
            if (providerName === "JITSI") {
                if (__jitsiConferenceJoined) {
                    resolve(true);
                    return;
                }
            } else if (providerName === "LIVEKIT") {
                if (typeof livekitLocalTrack !== "undefined" && livekitLocalTrack) {
                    resolve(true);
                    return;
                }
            }
            if (Date.now() - startedAt >= maxWait) {
                resolve(false);
                return;
            }
            setTimeout(poll, 150);
        })();
    });
}

function normalizeMicProviderName(value) {
    var raw = String(value || "").trim().toUpperCase();
    return (raw === "JITSI" || raw === "JISTI") ? "JITSI" : "LIVEKIT";
}

function getConfiguredMicProviderName() {
    return normalizeMicProviderName(window.MIC_PROVIDER || "LIVEKIT");
}

function isJitsiMicProviderActive() {
    try {
        return getConfiguredMicProviderName() === "JITSI";
    } catch (e) {
        var raw = String(window.MIC_PROVIDER || "").trim().toUpperCase();
        return raw === "JITSI" || raw === "JISTI";
    }
}

function resolveJitsiMeetingUrl(preferredRoomId) {
    var baseUrl = String(window.JITSI_MEETING_URL || "https://meet.jit.si").trim();
    var roomId = String(preferredRoomId || (typeof myroom !== "undefined" ? myroom : "") || "").trim();
    var parsedUrl;
    try {
        parsedUrl = new URL(baseUrl);
    } catch (err) {
        parsedUrl = new URL("https://meet.jit.si");
    }
    if (roomId) {
        parsedUrl.pathname = "/" + encodeURIComponent("room-" + roomId);
    } else if (!parsedUrl.pathname || parsedUrl.pathname === "/") {
        parsedUrl.pathname = "/czpexg0nbw";
    }
    return parsedUrl.toString();
}

function ensureJitsiApiLoaded() {
    if (typeof window.JitsiMeetExternalAPI !== "undefined") {
        return Promise.resolve(window.JitsiMeetExternalAPI);
    }
    if (__jitsiApiLoaderPromise) {
        return __jitsiApiLoaderPromise;
    }
    __jitsiApiLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-jitsi-loader="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                if (typeof window.JitsiMeetExternalAPI !== "undefined") {
                    resolve(window.JitsiMeetExternalAPI);
                } else {
                    reject(new Error("Jitsi script loaded but API is missing"));
                }
            }, { once: true });
            existing.addEventListener("error", function () {
                reject(new Error("Failed to load Jitsi API script"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "https://meet.jit.si/external_api.js";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-jitsi-loader", "1");
        script.onload = function () {
            if (typeof window.JitsiMeetExternalAPI !== "undefined") {
                resolve(window.JitsiMeetExternalAPI);
            } else {
                reject(new Error("Jitsi script loaded but API is missing"));
            }
        };
        script.onerror = function () {
            reject(new Error("Failed to load Jitsi API script"));
        };
        document.head.appendChild(script);
    }).catch(function (err) {
        __jitsiApiLoaderPromise = null;
        throw err;
    });
    return __jitsiApiLoaderPromise;
}

async function main(xxx) {
    if (jitsiApi) {
        return;
    }
    try {
        await ensureJitsiApiLoaded();
    } catch (loadErr) {
        console.error("Jitsi loader error:", loadErr);
        return;
    }
    if (typeof JitsiMeetExternalAPI === "undefined") {
        console.error("JitsiMeetExternalAPI is not loaded");
        return;
    }

    var meetingUrl = resolveJitsiMeetingUrl(xxx);
    var parsedUrl;
    try {
        parsedUrl = new URL(meetingUrl);
    } catch (err) {
        parsedUrl = new URL("https://meet.jit.si/czpexg0nbw");
    }

    var domain = parsedUrl.host || "meet.jit.si";
    var roomName = (parsedUrl.pathname || "").replace(/^\/+/, "") || "czpexg0nbw";
    __jitsiConnectedRoomName = roomName;

    var host = document.getElementById("jitsi-hidden-container");
    if (!host) {
        host = document.createElement("div");
        host.id = "jitsi-hidden-container";
        host.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;";
        document.body.appendChild(host);
    }

    jitsiApi = new JitsiMeetExternalAPI(domain, {
        roomName: roomName,
        parentNode: host,
        width: 1,
        height: 1,
        configOverwrite: {
            startWithAudioMuted: true,
            startWithVideoMuted: true,
            prejoinPageEnabled: false,
            disableDeepLinking: true
        },
        interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [],
            FILM_STRIP_MAX_HEIGHT: 0
        }
    });

    try {
        var iframe = typeof jitsiApi.getIFrame === "function" ? jitsiApi.getIFrame() : null;
        if (iframe) {
            iframe.setAttribute("allow", "microphone; camera; autoplay; display-capture; clipboard-write; fullscreen");
        }
    } catch (iframeErr) {
        console.error("Jitsi iframe permission setup failed:", iframeErr);
    }

    jitsiApi.addEventListener("audioMuteStatusChanged", function (evt) {
        jitsiAudioMuted = !!evt.muted;
        try {
            if (typeof window.__appStageRefreshSoundButtons === "function") {
                window.__appStageRefreshSoundButtons();
            }
        } catch (soundStateErr) {}
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:audioMuteStatusChanged", { muted: jitsiAudioMuted });
        }
    });
    jitsiApi.addEventListener("audioAvailabilityChanged", function (evt) {
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:audioAvailabilityChanged", evt || {});
        }
    });
    jitsiApi.addEventListener("participantJoined", function (evt) {
        updateParticipants(evt);
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:participantJoined", evt || {});
        }
    });
    jitsiApi.addEventListener("participantLeft", function (evt) {
        updateParticipants(evt);
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:participantLeft", evt || {});
        }
    });
    jitsiApi.addEventListener("dominantSpeakerChanged", handleActiveSpeakerChange);
    jitsiApi.addEventListener("videoConferenceJoined", function (evt) {
        __jitsiConferenceJoined = true;
        updateParticipants(evt);
        try {
            if (typeof window.__appStageRefreshSoundButtons === "function") {
                window.__appStageRefreshSoundButtons();
            }
        } catch (jitsiJoinUiErr) {}
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:videoConferenceJoined", evt || {});
        }
        try {
            if (window.call && typeof window.call.setLocalAudio === "function") {
                window.call.setLocalAudio(__jitsiPendingLocalAudioEnabled);
            }
        } catch (joinSyncErr) {
            console.error("Jitsi join sync failed:", joinSyncErr);
        }
    });
    jitsiApi.addEventListener("videoConferenceLeft", function (evt) {
        __jitsiConferenceJoined = false;
        __jitsiLastParticipantCount = 0;
        try {
            if (typeof window.__appStageRefreshSoundButtons === "function") {
                window.__appStageRefreshSoundButtons();
            }
        } catch (jitsiLeftUiErr) {}
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:videoConferenceLeft", evt || {});
        }
    });
    jitsiApi.addEventListener("readyToClose", function () {
        __jitsiConferenceJoined = false;
        __jitsiLastParticipantCount = 0;
        try {
            if (typeof window.__appStageRefreshSoundButtons === "function") {
                window.__appStageRefreshSoundButtons();
            }
        } catch (jitsiCloseUiErr) {}
        if (window.__voiceTrace) {
            window.__voiceTrace("jitsi:readyToClose");
        }
    });

    window.call = {
        join: async function () {},
        leave: async function () {
            if (jitsiApi) {
                jitsiApi.executeCommand("hangup");
                jitsiApi.dispose();
                jitsiApi = null;
                jitsiAudioMuted = true;
            }
            __jitsiConferenceJoined = false;
            __jitsiLastParticipantCount = 0;
            __jitsiPendingLocalAudioEnabled = false;
            __jitsiConnectedRoomName = "";
            __micProviderName = "";
            updateMicProviderLabel();
        },
        setLocalAudio: function (enabled) {
            __jitsiPendingLocalAudioEnabled = !!enabled;
            if (!jitsiApi) {
                return;
            }
            if (!__jitsiConferenceJoined) {
                return;
            }
            var shouldBeMuted = !enabled;
            if (jitsiAudioMuted !== shouldBeMuted) {
                jitsiApi.executeCommand("toggleAudio");
                jitsiAudioMuted = shouldBeMuted;
            }
        }
    };
    __micProviderName = "Jitsi";
    updateMicProviderLabel();
}

async function joinRoom() {
    if (!window.call) {
        return;
    }
    await call.join();
    if (typeof call.setLocalAudio === "function") {
        call.setLocalAudio(shouldEnableStageMicAfterJoin());
    }
}

async function leaveRoom() {
    if (window.call) {
        await call.leave();
    }
    let el = document.getElementById("participants");
    let eln = document.getElementById("participantsn");
    if (el) {
        el.innerHTML = ``;
    }
    if (eln) {
        eln.innerHTML = ``;
    }
    __jitsiConnectedRoomName = "";
    __micProviderName = "";
    updateMicProviderLabel();
}
function handleActiveSpeakerChange(evt) {
    var speakerId = "";
    if (evt && evt.activeSpeaker) {
        speakerId = evt.activeSpeaker.peerId || evt.activeSpeaker.identity || evt.activeSpeaker.id || "";
    }
    socket.emit('SPEAKER', {
        data: evt
    });
    socket.emit("broadcasting", {
        cmd: "speaking",
        user: speakerId || ""
    });
}
// ----

function shouldEnableStageMicAfterJoin() {
    try {
        if (getConfiguredMicProviderName() === "JITSI" && !__jitsiConferenceJoined) {
            return !!__jitsiPendingLocalAudioEnabled;
        }
        if (!myid || !ia || typeof ia !== "object") {
            return false;
        }
        for (var i = 1; i <= 5; i++) {
            var slotId = String(i);
            var slotState = ia[slotId];
            if (slotState && slotState.ev && slotState.id === myid) {
                return !(micMutedUsers && micMutedUsers[String(myid)]);
            }
        }
    } catch (err) {}
    return false;
}

function playTrack(evt) {
    sessid = evt.participant.session_id;
    // sanity check to make sure this is an audio track
    if (!(evt.track && evt.track.kind === "audio")) {
        console.error("!!! playTrack called without an audio track !!!", evt);
        return;
    }
    socket.emit('micmicdata', {

    });
    // don't play the local audio track (echo!)
    if (evt.participant.local) {
        return;
    }

    let audioEl = document.createElement("audio");
    document.body.appendChild(audioEl);
    audioEl.srcObject = new MediaStream([evt.track]);
    audioEl.play();
}

function updateParticipants(evt) {
    let el = document.getElementById("participants");
    let eln = document.getElementById("participantsn");


    var count = jitsiApi && jitsiApi.getNumberOfParticipants ? jitsiApi.getNumberOfParticipants() : 0;
    __jitsiLastParticipantCount = count;
    if (el) {
        el.innerHTML = `Participant count: ${count}`;
    }
    if (eln) {
        eln.innerHTML = ``;
    }
    //   micId
    //         var ht = "<div id='micHtml'>"
    //             $("#micItem-"+micId).addClass("green").find('.micName').html("").text(getuser(myid).topic).show()
    // $("#micItem-"+micId).find('.micWrapper').hide();
    // $("#micItem-"+micId).find('.micImg').attr("src","/"+getuser(myid).pic).show()
}

function destroyTrack(evt) {
    let els = Array.from(document.getElementsByTagName("video")).concat(
        Array.from(document.getElementsByTagName("audio"))
    );
    for (let el of els) {
        if (el.srcObject && el.srcObject.getTracks()[0] === evt.track) {
            el.remove();
        }
    }
}






/* LiveKit integration override */
var livekitRoom = null;
var livekitLocalTrack = null;
var livekitParticipantCount = 0;
var __livekitSdkLoaderPromise = null;
var __legacyMain = typeof main === "function" ? main : null;
var __legacyPlayTrack = typeof playTrack === "function" ? playTrack : null;
var __legacyDestroyTrack = typeof destroyTrack === "function" ? destroyTrack : null;
var __legacyUpdateParticipants = typeof updateParticipants === "function" ? updateParticipants : null;

function __normalizeLiveKitGlobal() {
    if (!window.LivekitClient && window.LiveKitClient) {
        window.LivekitClient = window.LiveKitClient;
    }
    if (!window.LivekitClient && window.livekit) {
        window.LivekitClient = window.livekit;
    }
    return !!window.LivekitClient;
}

function __ensureLiveKitSdkLoaded() {
    if (isJitsiMicProviderActive()) {
        return Promise.resolve(false);
    }
    if (__normalizeLiveKitGlobal()) {
        return Promise.resolve(true);
    }
    if (__livekitSdkLoaderPromise) {
        return __livekitSdkLoaderPromise;
    }
    __livekitSdkLoaderPromise = new Promise(function (resolve) {
        var script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/livekit-client/dist/livekit-client.umd.min.js";
        script.defer = true;
        script.async = true;
        script.onload = function () {
            resolve(__normalizeLiveKitGlobal());
        };
        script.onerror = function () {
            console.error("LiveKit SDK failed to load");
            resolve(false);
        };
        document.head.appendChild(script);
    });
    return __livekitSdkLoaderPromise;
}

function setParticipantCountText(count) {
    var el = document.getElementById("participants");
    var eln = document.getElementById("participantsn");
    if (el) {
        el.innerHTML = "Participant count: " + count;
    }
    if (eln) {
        eln.innerHTML = "";
    }
}

async function initLiveKitAudio() {
    if (isJitsiMicProviderActive()) {
        return false;
    }
    var livekitWsUrl = window.LIVEKIT_WS_URL || "";
    var livekitToken = window.LIVEKIT_TOKEN || "";
    var livekitSdk = window.LivekitClient || window.livekit || null;

    if (!livekitWsUrl || !livekitToken || !livekitSdk) {
        return false;
    }

    var roomRef = new livekitSdk.Room({
        adaptiveStream: true,
        dynacast: true
    });
    livekitRoom = roomRef;

    var roomEvent = livekitSdk.RoomEvent || {};
    roomRef.on(roomEvent.TrackSubscribed || "trackSubscribed", function (track, publication, participant) {
        playTrack({
            participant: participant,
            publication: publication,
            track: track,
            source: "livekit"
        });
    });

    roomRef.on(roomEvent.TrackUnsubscribed || "trackUnsubscribed", function (track, publication, participant) {
        destroyTrack({
            participant: participant,
            publication: publication,
            track: track,
            source: "livekit"
        });
    });

    roomRef.on(roomEvent.ParticipantConnected || "participantConnected", function () {
        updateParticipants();
    });

    roomRef.on(roomEvent.ParticipantDisconnected || "participantDisconnected", function () {
        updateParticipants();
    });

    roomRef.on(roomEvent.ActiveSpeakersChanged || "activeSpeakersChanged", function (speakers) {
        var firstSpeaker = Array.isArray(speakers) && speakers.length ? speakers[0] : null;
        handleActiveSpeakerChange({
            activeSpeaker: {
                peerId: firstSpeaker ? (firstSpeaker.identity || firstSpeaker.sid || "") : ""
            },
            speakers: speakers || [],
            source: "livekit"
        });
    });

    roomRef.on(roomEvent.Disconnected || "disconnected", function () {
        if (livekitRoom === roomRef) {
            livekitRoom = null;
        }
        if (livekitLocalTrack) {
            livekitLocalTrack = null;
        }
        __micProviderName = "";
        livekitParticipantCount = 0;
        setParticipantCountText(0);
        updateMicProviderLabel();
    });

    await roomRef.connect(livekitWsUrl, livekitToken, {
        autoSubscribe: true
    });
    if (livekitRoom !== roomRef) {
        throw new Error("LiveKit disconnected during init");
    }

    if (typeof livekitSdk.createLocalAudioTrack === "function") {
        livekitLocalTrack = await livekitSdk.createLocalAudioTrack({
            channelCount: 1,
            sampleRate: 16000,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
        });
        if (!roomRef.localParticipant) {
            throw new Error("LiveKit localParticipant is unavailable");
        }
        await roomRef.localParticipant.publishTrack(livekitLocalTrack);
        __setLiveKitTrackEnabled(livekitLocalTrack, false);
    }

    updateParticipants();

    window.call = {
        join: async function () {},
        leave: async function () {
            if (livekitLocalTrack) {
                livekitLocalTrack.stop();
                livekitLocalTrack = null;
            }
            if (livekitRoom) {
                livekitRoom.disconnect();
                livekitRoom = null;
            }
            __micProviderName = "";
            livekitParticipantCount = 0;
            setParticipantCountText(0);
            updateMicProviderLabel();
        },
        setLocalAudio: function (enabled) {
            if (livekitLocalTrack) {
                __setLiveKitTrackEnabled(livekitLocalTrack, !!enabled);
            }
        }
    };

    __micProviderName = "LiveKit";
    updateMicProviderLabel();

    return true;
}

main = async function (xxx) {
    if (jitsiApi || livekitRoom) {
        return;
    }

    try {
        var started = await initLiveKitAudio();
        if (started) {
            return;
        }
    } catch (err) {
        console.error("LiveKit init failed, fallback to legacy audio:", err);
        try {
            if (livekitRoom) {
                livekitRoom.disconnect();
            }
        } catch (e) {}
        livekitRoom = null;
        if (livekitLocalTrack) {
            livekitLocalTrack.stop();
            livekitLocalTrack = null;
        }
    }

    if (typeof __legacyMain === "function") {
        return __legacyMain(xxx);
    }
};

playTrack = function (evt) {
    if (evt && evt.track && typeof evt.track.attach === "function") {
        var attachedEl = evt.track.attach();
        attachedEl.autoplay = true;
        attachedEl.muted = false;
        attachedEl.volume = 1;
        attachedEl.playsInline = true;
        attachedEl.setAttribute("data-livekit-audio", "1");
        if (attachedEl.parentNode !== document.body) {
            document.body.appendChild(attachedEl);
        }
        if (typeof attachedEl.play === "function") {
            attachedEl.play().catch(function (err) {
                if (window.__voiceTrace) {
                    window.__voiceTrace("playTrack:playRejected", {
                        message: err && err.message ? err.message : String(err)
                    });
                }
            });
        }
        if (window.__voiceTrace) {
            window.__voiceTrace("playTrack:attached", {
                tag: attachedEl.tagName,
                paused: !!attachedEl.paused,
                muted: !!attachedEl.muted,
                volume: attachedEl.volume
            });
        }
        return;
    }

    if (typeof __legacyPlayTrack === "function") {
        return __legacyPlayTrack(evt);
    }
};

updateParticipants = function (evt) {
    if (livekitRoom) {
        livekitParticipantCount = (livekitRoom.remoteParticipants ? livekitRoom.remoteParticipants.size : 0) + 1;
        setParticipantCountText(livekitParticipantCount);
        return;
    }

    if (typeof __legacyUpdateParticipants === "function") {
        return __legacyUpdateParticipants(evt);
    }
};

destroyTrack = function (evt) {
    if (evt && evt.track && typeof evt.track.detach === "function") {
        var detachedEls = evt.track.detach();
        if (Array.isArray(detachedEls)) {
            detachedEls.forEach(function (node) {
                if (node && typeof node.remove === "function") {
                    node.remove();
                }
            });
        }
        return;
    }

    if (typeof __legacyDestroyTrack === "function") {
        return __legacyDestroyTrack(evt);
    }
};

/* LiveKit dynamic room-name sync with app room id */
var __livekitConnectedRoomName = "";
var __livekitLastAppRoomId = null;

function resolveLiveKitRoomName(preferredRoomId) {
    var fromApp = preferredRoomId || (typeof myroom !== "undefined" ? myroom : null);
    if (fromApp !== null && fromApp !== undefined && String(fromApp).trim() !== "") {
        return "room:" + String(fromApp).trim();
    }
    if (window.LIVEKIT_ROOM_NAME && String(window.LIVEKIT_ROOM_NAME).trim() !== "") {
        return String(window.LIVEKIT_ROOM_NAME).trim();
    }
    return "";
}

var __oldInitLiveKitAudio = typeof initLiveKitAudio === "function" ? initLiveKitAudio : null;
initLiveKitAudio = async function (preferredRoomId) {
    if (isJitsiMicProviderActive()) {
        return false;
    }
    var resolvedRoomName = resolveLiveKitRoomName(preferredRoomId);
    if (resolvedRoomName) {
        window.LIVEKIT_ROOM_NAME = resolvedRoomName;
    }

    var started = await __oldInitLiveKitAudio();
    if (started) {
        __livekitConnectedRoomName = window.LIVEKIT_ROOM_NAME || resolvedRoomName || "";
    }
    return started;
};

var __oldMainLiveKit = typeof main === "function" ? main : null;
main = async function (xxx) {
    if (isJitsiMicProviderActive()) {
        if (typeof __legacyMain === "function") {
            return __legacyMain(xxx);
        }
        return;
    }
    var resolvedRoomName = resolveLiveKitRoomName();

    if (livekitRoom && __livekitConnectedRoomName && resolvedRoomName && __livekitConnectedRoomName !== resolvedRoomName) {
        try {
            if (window.call && typeof window.call.leave === "function") {
                await window.call.leave();
            }
        } catch (e) {}
        livekitRoom = null;
        livekitLocalTrack = null;
        flagsound = 0;
    }

    if (resolvedRoomName) {
        window.LIVEKIT_ROOM_NAME = resolvedRoomName;
    }

    if (typeof __oldMainLiveKit === "function") {
        return __oldMainLiveKit(xxx);
    }
};

function __syncLiveKitRoomNameWithApp(force) {
    if (isJitsiMicProviderActive()) {
        return;
    }
    if (typeof myroom === "undefined") {
        return;
    }
    var currentRoomId = String(myroom || "");
    if (!force && currentRoomId === String(__livekitLastAppRoomId || "")) {
        return;
    }

    __livekitLastAppRoomId = currentRoomId;
    var roomName = resolveLiveKitRoomName(currentRoomId);
    if (roomName) {
        window.LIVEKIT_ROOM_NAME = roomName;
    }

    if (livekitRoom && __livekitConnectedRoomName && roomName && __livekitConnectedRoomName !== roomName) {
        Promise.resolve()
            .then(function () {
                if (window.call && typeof window.call.leave === "function") {
                    return window.call.leave();
                }
            })
            .catch(function () {})
            .finally(function () {
                livekitRoom = null;
                livekitLocalTrack = null;
                flagsound = 0;
            });
    }
}

window.__appMicProvidersOnRoomChanged = function (force) {
    __syncLiveKitRoomNameWithApp(!!force);
    try {
        if (typeof window.__appStageRefreshSoundButtons === "function") {
            window.__appStageRefreshSoundButtons();
        }
    } catch (e) {}
    try {
        if (typeof window.__appStageRefreshLocalMuteControls === "function") {
            window.__appStageRefreshLocalMuteControls();
        }
    } catch (e2) {}
};

document.addEventListener("app:auth-state-changed", function () {
    window.__appMicProvidersOnRoomChanged(true);
});
document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
        window.__appMicProvidersOnRoomChanged(false);
    }
});
window.addEventListener("focus", function () {
    window.__appMicProvidersOnRoomChanged(false);
});

setInterval(function () {
    if (document.hidden) {
        return;
    }
    if (!livekitRoom && !__livekitConnectedRoomName && !__livekitLastAppRoomId) {
        return;
    }
    __syncLiveKitRoomNameWithApp(false);
}, 5000);

/* Force LiveKit only (disable Jitsi fallback) */
main = async function (xxx) {
    if (isJitsiMicProviderActive()) {
        if (typeof __legacyMain === "function") {
            return __legacyMain(xxx);
        }
        return;
    }
    var resolvedRoomName = resolveLiveKitRoomName();

    if (resolvedRoomName) {
        window.LIVEKIT_ROOM_NAME = resolvedRoomName;
    }

    if (livekitRoom && __livekitConnectedRoomName && resolvedRoomName && __livekitConnectedRoomName !== resolvedRoomName) {
        try {
            if (window.call && typeof window.call.leave === "function") {
                await window.call.leave();
            }
        } catch (e) {}
        livekitRoom = null;
        livekitLocalTrack = null;
        flagsound = 0;
    }

    if (livekitRoom) {
        return;
    }

    try {
        var started = await initLiveKitAudio(resolvedRoomName || xxx);
        if (!started) {
            console.error("LiveKit did not start; fallback to legacy audio.");
            flagsound = 0;
            if (typeof __legacyMain === "function") {
                return __legacyMain(xxx);
            }
            return;
        }
        __livekitConnectedRoomName = window.LIVEKIT_ROOM_NAME || resolvedRoomName || "";
    } catch (err) {
        console.error("LiveKit init failed; fallback to legacy audio:", err);
        try {
            if (livekitRoom) {
                livekitRoom.disconnect();
            }
        } catch (e) {}
        livekitRoom = null;
        if (livekitLocalTrack) {
            livekitLocalTrack.stop();
            livekitLocalTrack = null;
        }
        flagsound = 0;
        if (typeof __legacyMain === "function") {
            return __legacyMain(xxx);
        }
    }
};

joinRoom = async function () {
    var tries = 0;
    while ((!window.call || typeof call.join !== "function") && tries < 40) {
        await new Promise(function (resolve) {
            setTimeout(resolve, 100);
        });
        tries++;
    }

    if (!window.call) {
        flagsound = 0;
        return;
    }

    await call.join();
    if (typeof call.setLocalAudio === "function") {
        call.setLocalAudio(shouldEnableStageMicAfterJoin());
    }
};

var __liveKitForcedMain = typeof main === "function" ? main : null;
main = async function (xxx) {
    var provider = getConfiguredMicProviderName();
    var roomId = String(xxx || (typeof myroom !== "undefined" ? myroom : "") || "").trim();

    if (provider === "JITSI") {
        if (livekitRoom || livekitLocalTrack) {
            try {
                if (window.call && typeof window.call.leave === "function") {
                    await window.call.leave();
                }
            } catch (e) {}
            livekitRoom = null;
            livekitLocalTrack = null;
            __livekitConnectedRoomName = "";
        }

        var desiredJitsiUrl = resolveJitsiMeetingUrl(roomId);
        var desiredJitsiRoomName = "";
        try {
            desiredJitsiRoomName = new URL(desiredJitsiUrl).pathname.replace(/^\/+/, "");
        } catch (err) {}

        if (jitsiApi && __jitsiConnectedRoomName && desiredJitsiRoomName && __jitsiConnectedRoomName !== desiredJitsiRoomName) {
            try {
                await leaveRoom();
            } catch (e) {}
            jitsiApi = null;
            jitsiAudioMuted = true;
            __jitsiConnectedRoomName = "";
        }

        if (typeof __legacyMain === "function") {
            return __legacyMain(roomId);
        }
        return;
    }

    if (typeof __liveKitForcedMain === "function") {
        return __liveKitForcedMain(roomId);
    }
};

/* LiveKit bootstrap compatibility guard */
(function () {
    if (isJitsiMicProviderActive()) {
        window.LIVEKIT_WS_URL = "";
        window.LIVEKIT_TOKEN = "";
        window.LIVEKIT_ROOM_NAME = "";
        return;
    }
    __normalizeLiveKitGlobal();

    if (!window.LIVEKIT_WS_URL || String(window.LIVEKIT_WS_URL).trim() === "") {
        window.LIVEKIT_WS_URL = "wss://group-z3b4iud3.livekit.cloud";
    }
    if (!window.LIVEKIT_TOKEN || String(window.LIVEKIT_TOKEN).trim() === "") {
        window.LIVEKIT_TOKEN = "APIcPXnBsqFwFrB";
    }
})();

var __initLiveKitAudioRaw = typeof initLiveKitAudio === "function" ? initLiveKitAudio : null;
initLiveKitAudio = async function (preferredRoomId) {
    if (isJitsiMicProviderActive()) {
        return false;
    }
    if (!window.LIVEKIT_WS_URL || String(window.LIVEKIT_WS_URL).trim() === "") {
        window.LIVEKIT_WS_URL = "wss://group-z3b4iud3.livekit.cloud";
    }
    if (!window.LIVEKIT_TOKEN || String(window.LIVEKIT_TOKEN).trim() === "") {
        window.LIVEKIT_TOKEN = "APIcPXnBsqFwFrB";
    }

    if (typeof __initLiveKitAudioRaw === "function") {
        return __initLiveKitAudioRaw(preferredRoomId);
    }
    return false;
};

/* LiveKit token auto-fetch from server */
function __isLikelyJwtToken(value) {
    return typeof value === "string" && value.split(".").length === 3;
}

async function __ensureLiveKitToken(roomName) {
    if (isJitsiMicProviderActive()) {
        return false;
    }
    if (!window.LIVEKIT_WS_URL || String(window.LIVEKIT_WS_URL).trim() === "") {
        window.LIVEKIT_WS_URL = "wss://group-z3b4iud3.livekit.cloud";
    }

    if (__isLikelyJwtToken(window.LIVEKIT_TOKEN)) {
        return true;
    }

    try {
        var identity = (typeof myid !== "undefined" && myid) ? String(myid) : ("guest-" + Date.now());
        var room = String(roomName || window.LIVEKIT_ROOM_NAME || "main");
        var resp = await fetch("/livekit/token?room=" + encodeURIComponent(room) + "&identity=" + encodeURIComponent(identity), {
            method: "GET",
            credentials: "same-origin"
        });
        if (!resp.ok) {
            return false;
        }
        var payload = await resp.json();
        if (payload && payload.ok && __isLikelyJwtToken(payload.token)) {
            window.LIVEKIT_TOKEN = payload.token;
            if (payload.wsUrl) {
                window.LIVEKIT_WS_URL = payload.wsUrl;
            }
            if (payload.room) {
                window.LIVEKIT_ROOM_NAME = payload.room;
            }
            return true;
        }
    } catch (e) {
        console.error("LiveKit token fetch failed:", e);
    }

    return false;
}

var __initLiveKitAudioWithToken = typeof initLiveKitAudio === "function" ? initLiveKitAudio : null;
initLiveKitAudio = async function (preferredRoomId) {
    if (isJitsiMicProviderActive()) {
        return false;
    }
    var roomName = (typeof resolveLiveKitRoomName === "function") ? resolveLiveKitRoomName(preferredRoomId) : (preferredRoomId || window.LIVEKIT_ROOM_NAME || "main");
    if (roomName) {
        window.LIVEKIT_ROOM_NAME = String(roomName);
    }

    var tokenReady = await __ensureLiveKitToken(window.LIVEKIT_ROOM_NAME || roomName || "main");
    if (!tokenReady) {
        console.error("LiveKit token is not available from /livekit/token");
        return false;
    }
    var sdkReady = await __ensureLiveKitSdkLoaded();
    if (!sdkReady) {
        console.error("LiveKit SDK is not available");
        return false;
    }

    if (typeof __initLiveKitAudioWithToken === "function") {
        return __initLiveKitAudioWithToken(preferredRoomId);
    }

    return false;
};

function __setLiveKitTrackEnabled(track, enabled) {
    if (!track) {
        return;
    }
    if (typeof track.setEnabled === "function") {
        track.setEnabled(!!enabled);
        return;
    }
    if (enabled) {
        if (typeof track.unmute === "function") {
            track.unmute();
            return;
        }
    } else {
        if (typeof track.mute === "function") {
            track.mute();
            return;
        }
    }
    if (track.mediaStreamTrack) {
        track.mediaStreamTrack.enabled = !!enabled;
    }
}

/* VOICE TRACE (console diagnostics) */
(function () {
    window.VOICE_TRACE = false;

    function __voiceTrace(label, data) {
        if (!window.VOICE_TRACE) {
            return;
        }
        try {
            var ts = new Date().toISOString();
            if (typeof data === "undefined") {
                console.log("[VOICE-TRACE]", ts, label);
            } else {
                console.log("[VOICE-TRACE]", ts, label, data);
            }
        } catch (e) {}
    }

    window.__voiceTrace = __voiceTrace;

    var __oldEnsureTokenTrace = (typeof __ensureLiveKitToken === "function") ? __ensureLiveKitToken : null;
    if (__oldEnsureTokenTrace) {
        __ensureLiveKitToken = async function (roomName) {
            __voiceTrace("ensureToken:start", {
                roomName: roomName,
                ws: window.LIVEKIT_WS_URL,
                hasJwt: (typeof window.LIVEKIT_TOKEN === "string" && window.LIVEKIT_TOKEN.split(".").length === 3)
            });
            var ok = await __oldEnsureTokenTrace(roomName);
            __voiceTrace("ensureToken:done", {
                ok: ok,
                ws: window.LIVEKIT_WS_URL,
                tokenLen: (window.LIVEKIT_TOKEN || "").length,
                hasJwt: (typeof window.LIVEKIT_TOKEN === "string" && window.LIVEKIT_TOKEN.split(".").length === 3)
            });
            return ok;
        };
    }

    var __oldInitTrace = (typeof initLiveKitAudio === "function") ? initLiveKitAudio : null;
    if (__oldInitTrace) {
        initLiveKitAudio = async function (preferredRoomId) {
            __voiceTrace("initLiveKitAudio:start", {
                preferredRoomId: preferredRoomId,
                livekitRoomName: window.LIVEKIT_ROOM_NAME,
                ws: window.LIVEKIT_WS_URL
            });
            try {
                var started = await __oldInitTrace(preferredRoomId);
                __voiceTrace("initLiveKitAudio:done", {
                    started: started,
                    roomExists: !!livekitRoom,
                    localTrackExists: !!livekitLocalTrack,
                    participants: livekitRoom && livekitRoom.remoteParticipants ? livekitRoom.remoteParticipants.size : null
                });
                return started;
            } catch (err) {
                __voiceTrace("initLiveKitAudio:error", {
                    message: err && err.message ? err.message : String(err)
                });
                throw err;
            }
        };
    }

    var __oldMainTrace = (typeof main === "function") ? main : null;
    if (__oldMainTrace) {
        main = async function (xxx) {
            __voiceTrace("main:start", {
                arg: xxx,
                myroom: (typeof myroom !== "undefined" ? myroom : null),
                roomName: window.LIVEKIT_ROOM_NAME,
                flagsound: (typeof flagsound !== "undefined" ? flagsound : null)
            });
            var res = await __oldMainTrace(xxx);
            __voiceTrace("main:done", {
                roomExists: !!livekitRoom,
                localTrackExists: !!livekitLocalTrack
            });
            return res;
        };
    }

    var __oldJoinTrace = (typeof joinRoom === "function") ? joinRoom : null;
    if (__oldJoinTrace) {
        joinRoom = async function () {
            __voiceTrace("joinRoom:start", {
                hasCall: !!window.call,
                hasSetLocalAudio: !!(window.call && window.call.setLocalAudio)
            });
            var res = await __oldJoinTrace();
            __voiceTrace("joinRoom:done", {
                hasCall: !!window.call,
                hasSetLocalAudio: !!(window.call && window.call.setLocalAudio),
                localTrackMutedLike: !!(livekitLocalTrack && livekitLocalTrack.isMuted)
            });
            return res;
        };
    }

    var __oldPlayTrace = (typeof playTrack === "function") ? playTrack : null;
    if (__oldPlayTrace) {
        playTrack = function (evt) {
            __voiceTrace("playTrack:incoming", {
                kind: evt && evt.track ? evt.track.kind : null,
                source: evt && evt.source ? evt.source : null,
                participant: evt && evt.participant ? (evt.participant.identity || evt.participant.sid || evt.participant.session_id || "") : ""
            });
            return __oldPlayTrace(evt);
        };
    }

    var __oldSetTrackEnabled = (typeof __setLiveKitTrackEnabled === "function") ? __setLiveKitTrackEnabled : null;
    if (__oldSetTrackEnabled) {
        __setLiveKitTrackEnabled = function (track, enabled) {
            __voiceTrace("trackEnabled:call", {
                enabled: !!enabled,
                hasSetEnabled: !!(track && track.setEnabled),
                hasMute: !!(track && track.mute),
                hasUnmute: !!(track && track.unmute),
                hasMediaTrack: !!(track && track.mediaStreamTrack)
            });
            return __oldSetTrackEnabled(track, enabled);
        };
    }

    setInterval(function () {
        __voiceTrace("heartbeat", {
            roomConnected: !!livekitRoom,
            remoteCount: (livekitRoom && livekitRoom.remoteParticipants) ? livekitRoom.remoteParticipants.size : 0,
            localTrack: !!livekitLocalTrack,
            roomName: window.LIVEKIT_ROOM_NAME,
            myroom: (typeof myroom !== "undefined" ? myroom : null)
        });
    }, 5000);
})();


/* VOICE PROBE: detect if incoming audio carries real signal */
(function () {
    var __audioProbes = {};

    function __probeAudioElement(audioEl, participantId) {
        if (!audioEl || !audioEl.srcObject || __audioProbes[audioEl]) {
            return;
        }
        if (!window.AudioContext && !window.webkitAudioContext) {
            if (window.__voiceTrace) {
                window.__voiceTrace("probe:noAudioContext", { participant: participantId || "" });
            }
            return;
        }

        var Ctx = window.AudioContext || window.webkitAudioContext;
        var ctx = new Ctx();
        var source = ctx.createMediaStreamSource(audioEl.srcObject);
        var analyser = ctx.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);

        var data = new Uint8Array(analyser.fftSize);
        var ticks = 0;
        var loudTicks = 0;

        function sample() {
            try {
                analyser.getByteTimeDomainData(data);
                var sum = 0;
                for (var i = 0; i < data.length; i++) {
                    var v = (data[i] - 128) / 128;
                    sum += v * v;
                }
                var rms = Math.sqrt(sum / data.length);
                ticks++;
                if (rms > 0.01) {
                    loudTicks++;
                }

                if (ticks % 20 === 0 && window.__voiceTrace) {
                    window.__voiceTrace("probe:rms", {
                        participant: participantId || "",
                        rms: Number(rms.toFixed(4)),
                        loudTicks: loudTicks,
                        ticks: ticks,
                        muted: !!audioEl.muted,
                        volume: audioEl.volume,
                        paused: !!audioEl.paused,
                        readyState: audioEl.readyState
                    });
                }

                if (!audioEl.isConnected) {
                    if (window.__voiceTrace) {
                        window.__voiceTrace("probe:stopped", { participant: participantId || "" });
                    }
                    try { source.disconnect(); } catch (e) {}
                    try { analyser.disconnect(); } catch (e) {}
                    try { ctx.close(); } catch (e) {}
                    return;
                }
            } catch (err) {
                if (window.__voiceTrace) {
                    window.__voiceTrace("probe:error", {
                        participant: participantId || "",
                        message: err && err.message ? err.message : String(err)
                    });
                }
            }
            requestAnimationFrame(sample);
        }

        __audioProbes[audioEl] = true;
        if (window.__voiceTrace) {
            window.__voiceTrace("probe:start", { participant: participantId || "" });
        }
        sample();
    }

    var __oldPlayProbe = typeof playTrack === "function" ? playTrack : null;
    if (__oldPlayProbe) {
        playTrack = function (evt) {
            var out = __oldPlayProbe(evt);
            try {
                var participantId = evt && evt.participant ? (evt.participant.identity || evt.participant.sid || evt.participant.session_id || "") : "";
                var els = document.querySelectorAll('audio[data-livekit-audio="1"]');
                if (els && els.length) {
                    var last = els[els.length - 1];
                    __probeAudioElement(last, participantId);
                }
            } catch (e) {}
            return out;
        };
    }
})();


/* Stage sound button state sync */
(function () {
    var __stageSoundButtonsRefreshRafId = 0;
    function __livekitTrackIsEnabled(track) {
        if (!track) {
            return false;
        }
        if (typeof track.isMuted === "function") {
            return !track.isMuted();
        }
        if (typeof track.isMuted === "boolean") {
            return !track.isMuted;
        }
        if (track.mediaStreamTrack && typeof track.mediaStreamTrack.enabled === "boolean") {
            return !!track.mediaStreamTrack.enabled;
        }
        return false;
    }

    function __jitsiTrackIsEnabled() {
        if (!__jitsiConferenceJoined) {
            return !!__jitsiPendingLocalAudioEnabled;
        }
        return !jitsiAudioMuted;
    }

    function __syncMySoundButtonState(enabled) {
        var buttons = getMicBarRoot().find(".prod#prod" + myid + " #showpf > .sounds");
        if (!buttons || !buttons.length) {
            return;
        }
        buttons.each(function () {
            var btn = $(this);
            if (enabled) {
                btn.attr("data-mic-on", "1");
                btn.text("Mute");
                btn.closest(".prod").find(".ismute").hide();
            } else {
                btn.attr("data-mic-on", "0");
                btn.text("Unmute");
                btn.closest(".prod").find(".ismute").show();
            }
        });
        if (window.__voiceTrace) {
            window.__voiceTrace("button:sync", { enabled: !!enabled, count: buttons.length });
        }
    }

    function __patchCallSetLocalAudio() {
        if (!window.call || typeof window.call.setLocalAudio !== "function") {
            return;
        }
        if (window.call.__stagePatched) {
            return;
        }
        var original = window.call.setLocalAudio;
        window.call.setLocalAudio = function (enabled) {
            var r = original.call(window.call, enabled);
            __syncMySoundButtonState(!!enabled);
            return r;
        };
        window.call.__stagePatched = true;
    }

    var __oldInitForPatch = typeof initLiveKitAudio === "function" ? initLiveKitAudio : null;
    if (__oldInitForPatch) {
        initLiveKitAudio = async function (preferredRoomId) {
            var started = await __oldInitForPatch(preferredRoomId);
            __patchCallSetLocalAudio();
            if (typeof livekitLocalTrack !== "undefined" && livekitLocalTrack) {
                __syncMySoundButtonState(__livekitTrackIsEnabled(livekitLocalTrack));
            }
            return started;
        };
    }

    var __oldSetTrackEnabledSync = typeof __setLiveKitTrackEnabled === "function" ? __setLiveKitTrackEnabled : null;
    if (__oldSetTrackEnabledSync) {
        __setLiveKitTrackEnabled = function (track, enabled) {
            var r = __oldSetTrackEnabledSync(track, enabled);
            if (track && typeof livekitLocalTrack !== "undefined" && track === livekitLocalTrack) {
                __syncMySoundButtonState(!!enabled);
            }
            return r;
        };
    }

    function __flushStageSoundButtonsState() {
        __patchCallSetLocalAudio();
        if (typeof livekitLocalTrack !== "undefined" && livekitLocalTrack && typeof myid !== "undefined" && myid) {
            __syncMySoundButtonState(__livekitTrackIsEnabled(livekitLocalTrack));
        } else if (typeof jitsiApi !== "undefined" && jitsiApi && typeof myid !== "undefined" && myid) {
            __syncMySoundButtonState(__jitsiTrackIsEnabled());
        }
    }

    window.__appStageRefreshSoundButtons = function () {
        if (__stageSoundButtonsRefreshRafId) {
            return;
        }
        var scheduleFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
        __stageSoundButtonsRefreshRafId = scheduleFn(function () {
            __stageSoundButtonsRefreshRafId = 0;
            __flushStageSoundButtonsState();
        });
    };

    document.addEventListener("app:auth-state-changed", function () {
        window.__appStageRefreshSoundButtons();
    });
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            window.__appStageRefreshSoundButtons();
        }
    });
    window.addEventListener("focus", function () {
        window.__appStageRefreshSoundButtons();
    });
})();

/* Jitsi diagnostics and join-state recovery */
(function () {
    async function __probeJitsiState(reason) {
        if (!jitsiApi) {
            return;
        }
        try {
            var muted = typeof jitsiApi.isAudioMuted === "function" ? await jitsiApi.isAudioMuted() : jitsiAudioMuted;
            var available = typeof jitsiApi.isAudioAvailable === "function" ? await jitsiApi.isAudioAvailable() : null;
            var p2p = typeof jitsiApi.isP2pActive === "function" ? await jitsiApi.isP2pActive() : null;
            if (window.__voiceTrace) {
                window.__voiceTrace("jitsi:probe", {
                    reason: reason || "",
                    joined: __jitsiConferenceJoined,
                    muted: muted,
                    available: available,
                    participantCount: __jitsiLastParticipantCount,
                    p2p: p2p
                });
            }
        } catch (err) {
            if (window.__voiceTrace) {
                window.__voiceTrace("jitsi:probe:error", {
                    reason: reason || "",
                    message: err && err.message ? err.message : String(err)
                });
            }
        }
    }

    var __oldJoinRoomWithProbe = typeof joinRoom === "function" ? joinRoom : null;
    if (__oldJoinRoomWithProbe) {
        joinRoom = async function () {
            var result = await __oldJoinRoomWithProbe();
            await __probeJitsiState("joinRoom");
            return result;
        };
    }

    var __oldPlayTrackWithProbe = typeof playTrack === "function" ? playTrack : null;
    if (__oldPlayTrackWithProbe) {
        playTrack = function (evt) {
            if (window.__voiceTrace) {
                window.__voiceTrace("provider:playTrack", {
                    provider: getConfiguredMicProviderName(),
                    participant: evt && evt.participant ? (evt.participant.identity || evt.participant.sid || evt.participant.session_id || "") : ""
                });
            }
            return __oldPlayTrackWithProbe(evt);
        };
    }

    setInterval(function () {
        if (window.VOICE_TRACE && jitsiApi) {
            __probeJitsiState("interval");
        }
    }, 5000);
})();










/* Sync local mute state to room */
(function () {
    var __oldSetTrackForMuteSync = typeof __setLiveKitTrackEnabled === "function" ? __setLiveKitTrackEnabled : null;
    if (!__oldSetTrackForMuteSync) {
        return;
    }

    __setLiveKitTrackEnabled = function (track, enabled) {
        var r = __oldSetTrackForMuteSync(track, enabled);
        try {
            if (track && typeof livekitLocalTrack !== "undefined" && track === livekitLocalTrack && socket && myid) {
                if ((window.__stageMicStateSyncSuppressed || 0) > 0) {
                    return r;
                }
                var selfOnStage = true;
                try {
                    if (typeof window.__appRealIsSelfOnStage === "function") {
                        selfOnStage = !!window.__appRealIsSelfOnStage();
                    }
                } catch (stageErr) {}
                if (!selfOnStage) {
                    return r;
                }
                var emitted = false;
                if (typeof window.__appRealEmitStageMicStateIfChanged === "function") {
                    emitted = !!window.__appRealEmitStageMicStateIfChanged(!enabled, {
                        requireStage: true
                    });
                } else {
                    socket.emit("broadcasting", {
                        cmd: "mic-state",
                        muted: !enabled
                    });
                    emitted = true;
                }
                if (emitted && window.__voiceTrace) {
                    window.__voiceTrace("mic-state:emit", { user: myid, muted: !enabled });
                }
            }
        } catch (e) {}
        return r;
    };
})();




/* Mute border sync override */
(function () {
    if (typeof micMutedUsers === "undefined") {
        micMutedUsers = {};
    }

    function __setMutedBorder(userId, muted) {
        if (!userId) {
            return;
        }
        if (typeof applyStageMuteVisualState === "function") {
            applyStageMuteVisualState(userId, muted);
            return;
        }
        micMutedUsers[String(userId)] = !!muted;
        var prod = $("#prod" + userId);
        if (!prod.length) {
            return;
        }
        if (muted) {
            prod.removeClass("speaking-gold stage-speaking-live").addClass("muted-red");
            prod.find(".ismute").show();
        } else {
            prod.removeClass("muted-red");
            prod.find(".ismute").hide();
        }
    }

    function __applyMutedBorders() {
        getMicBarRoot().find(".prod").each(function () {
            var prod = $(this);
            var pid = (prod.attr("id") || "").replace("prod", "");
            if (!pid) {
                return;
            }
            if (micMutedUsers[String(pid)]) {
                prod.removeClass("speaking-gold stage-speaking-live").addClass("muted-red");
                prod.find(".ismute").show();
            } else {
                prod.removeClass("muted-red");
                prod.find(".ismute").hide();
            }
        });
    }

    var __oldSetSpeakingGlow = (typeof setSpeakingGlow === "function") ? setSpeakingGlow : null;
    if (__oldSetSpeakingGlow) {
        setSpeakingGlow = function (userId) {
            if (userId && micMutedUsers[String(userId)]) {
                clearSpeakingGlow();
                __setMutedBorder(userId, true);
                return;
            }
            __oldSetSpeakingGlow(userId);
            __applyMutedBorders();
        };
    }

    var __oldFxMuteSync = (typeof fx === "function") ? fx : null;
    if (__oldFxMuteSync) {
        fx = function (e) {
            if (e && e.cmd === "mic-state") {
                __setMutedBorder(e.user || "", !!e.muted);
                return;
            }

            if (e && e.cmd === "all" && e.mutedUsers && typeof e.mutedUsers === "object") {
                micMutedUsers = {};
                $.each(e.mutedUsers, function (uid, muted) {
                    micMutedUsers[String(uid)] = !!muted;
                });
            }

            __oldFxMuteSync(e);

            if (e && (e.cmd === "all" || e.cmd === "new" || e.cmd === "rleave" || e.cmd === "rleaves")) {
                if (e.user && (e.cmd === "rleave" || e.cmd === "rleaves")) {
                    delete micMutedUsers[String(e.user)];
                }
                __applyMutedBorders();
            }
        };
    }
})();







/* Local listener mute controls (for me only) */
(function () {
    var __stageLocalMuteRefreshRafId = 0;
    var __stageLocalMuteObserver = null;
    var __stageLocalMuteObservedRoot = null;
    function __roomKey() {
        try {
            return String((typeof myroom !== "undefined" && myroom) ? myroom : "_global");
        } catch (e) {
            return "_global";
        }
    }
    function __refreshLocalMuteButtonLabels() {
        getMicBarRoot().find(".prod[id^='prod']").each(function () {
            var prod = $(this);
            var pid = String((prod.attr("id") || "").replace("prod", ""));
            if (!pid || String(pid) === String(myid || "")) {
                return;
            }
            var soundsBtn = prod.find("#showpf > .sounds");
            if (!soundsBtn.length) {
                return;
            }
            var muted = __isMutedForMe(pid);
            soundsBtn.attr("data-local-mute", muted ? "1" : "0");
            soundsBtn.text(muted ? "Unmute for me" : "Mute for me");
        });
    }
    function __rebindStageMuteHandlers() {
        var root = getMicBarRoot();
        if (!root || !root.length) {
            return;
        }
        root.find(".evant").off("click").on("click", fmutes);
        root.find(".evant i").off("click").on("click", fmute);
        __refreshLocalMuteButtonLabels();
    }

    if (!window.__listenerMuteByRoom) {
        window.__listenerMuteByRoom = {};
    }

    function __ensureRoomState() {
        var key = __roomKey();
        if (!window.__listenerMuteByRoom[key]) {
            window.__listenerMuteByRoom[key] = {
                allMuted: false,
                users: {}
            };
        }
        return window.__listenerMuteByRoom[key];
    }

    function __isMutedForMe(userId) {
        if (!userId) {
            return false;
        }
        var st = __ensureRoomState();
        return !!st.allMuted || !!st.users[String(userId)];
    }

    function __setMutedForMe(userId, muted) {
        if (!userId) {
            return;
        }
        var st = __ensureRoomState();
        if (muted) {
            st.users[String(userId)] = true;
        } else {
            delete st.users[String(userId)];
        }
    }

    function __setAllMutedForMe(muted) {
        var st = __ensureRoomState();
        st.allMuted = !!muted;
    }

    function __setProdMuteIcon(userId, muted) {
        if (!userId) {
            return;
        }
        var prod = $("#prod" + userId);
        if (!prod.length) {
            return;
        }
        if (muted) {
            prod.find(".ismute").show();
            prod.addClass("listener-muted-local");
        } else {
            prod.find(".ismute").hide();
            prod.removeClass("listener-muted-local");
        }
    }

    function __setAllMuteIcon(on) {
        var allButtons = getMicBarRoot().find(".prods");
        allButtons.each(function () {
            var btn = $(this);
            if (on) {
                btn.find(".ismute").show();
                btn.find(".fa").removeClass("fa-volume-up").addClass("fa-volume-off");
            } else {
                btn.find(".ismute").hide();
                btn.find(".fa").removeClass("fa-volume-off").addClass("fa-volume-up");
            }
        });
    }

    function __markAudioElementForStageUser(audioEl, userId) {
        if (!audioEl || !userId) {
            return;
        }
        try {
            audioEl.setAttribute("data-stage-user", String(userId));
            audioEl.setAttribute("data-stage-participant-id", String(userId));
        } catch (e) {}
    }

    function __applyMuteStateToAudioElement(audioEl, muted) {
        if (!audioEl) {
            return;
        }
        try {
            audioEl.defaultMuted = !!muted;
        } catch (e) {}
        try {
            audioEl.muted = !!muted;
        } catch (e2) {}
        try {
            audioEl.volume = muted ? 0 : 1;
        } catch (e3) {}
    }

    function __applyAudioMuteForUser(userId) {
        if (!userId) {
            return;
        }
        var muted = __isMutedForMe(userId);

        var scoped = $("#prod" + userId + " audio");
        scoped.each(function () {
            __markAudioElementForStageUser(this, userId);
            __applyMuteStateToAudioElement(this, muted);
        });

        var taggedStageAudios = document.querySelectorAll(
            'audio[data-stage-user="' + String(userId) + '"], audio[data-stage-participant-id="' + String(userId) + '"]'
        );
        if (taggedStageAudios && taggedStageAudios.length) {
            for (var si = 0; si < taggedStageAudios.length; si++) {
                __applyMuteStateToAudioElement(taggedStageAudios[si], muted);
            }
        }

        var livekitAudios = document.querySelectorAll('audio[data-livekit-audio="1"][data-participant-id="' + String(userId) + '"]');
        if (livekitAudios && livekitAudios.length) {
            for (var i = 0; i < livekitAudios.length; i++) {
                __markAudioElementForStageUser(livekitAudios[i], userId);
                __applyMuteStateToAudioElement(livekitAudios[i], muted);
            }
        }

        __setProdMuteIcon(userId, muted);
    }

    function __applyAllLocalMutes() {
        var st = __ensureRoomState();
        __setAllMuteIcon(!!st.allMuted);
        __refreshLocalMuteButtonLabels();

        getMicBarRoot().find(".prod[id^='prod']").each(function () {
            var pid = (($(this).attr("id") || "").replace("prod", ""));
            if (!pid) {
                return;
            }
            __applyAudioMuteForUser(pid);
        });

        var taggedAudios = document.querySelectorAll("audio[data-stage-user], audio[data-stage-participant-id]");
        if (taggedAudios && taggedAudios.length) {
            for (var i = 0; i < taggedAudios.length; i++) {
                var audioEl = taggedAudios[i];
                var pid = String(audioEl.getAttribute("data-stage-user") || audioEl.getAttribute("data-stage-participant-id") || "");
                if (!pid) {
                    continue;
                }
                __applyMuteStateToAudioElement(audioEl, __isMutedForMe(pid));
            }
        }
    }

    function __ensureStageLocalMuteObserver() {
        if (!window.MutationObserver) {
            return;
        }
        var root = getMicBarRoot();
        var rootNode = root && root.length ? root[0] : null;
        if (rootNode === __stageLocalMuteObservedRoot) {
            return;
        }
        if (__stageLocalMuteObserver) {
            __stageLocalMuteObserver.disconnect();
            __stageLocalMuteObserver = null;
            __stageLocalMuteObservedRoot = null;
        }
        if (!rootNode) {
            return;
        }
        __stageLocalMuteObserver = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i++) {
                if ((mutations[i].addedNodes && mutations[i].addedNodes.length) || (mutations[i].removedNodes && mutations[i].removedNodes.length)) {
                    window.__appStageRefreshLocalMuteControls();
                    break;
                }
            }
        });
        __stageLocalMuteObserver.observe(rootNode, {
            childList: true,
            subtree: true
        });
        __stageLocalMuteObservedRoot = rootNode;
    }

    function __flushStageLocalMuteControlsRefresh() {
        __ensureStageLocalMuteObserver();
        __rebindStageMuteHandlers();
        __applyAllLocalMutes();
        try {
            if (typeof window.__appStageRefreshSoundButtons === "function") {
                window.__appStageRefreshSoundButtons();
            }
        } catch (e) {}
    }

    var __oldPlayTrackLocalMute = (typeof playTrack === "function") ? playTrack : null;
    if (__oldPlayTrackLocalMute) {
        playTrack = function (evt) {
            var beforeEls = Array.prototype.slice.call(document.querySelectorAll("audio"));
            var out = __oldPlayTrackLocalMute(evt);
            try {
                var pid = "";
                if (evt && evt.participant) {
                    pid = String(evt.participant.identity || evt.participant.sid || evt.participant.session_id || "");
                }
                var track = evt && evt.track ? evt.track : null;
                var afterEls = Array.prototype.slice.call(document.querySelectorAll("audio"));
                for (var i = 0; i < afterEls.length; i++) {
                    var audioEl = afterEls[i];
                    var isNewAudio = beforeEls.indexOf(audioEl) === -1;
                    var matchesTrack = false;
                    try {
                        matchesTrack = !!(
                            track &&
                            audioEl.srcObject &&
                            typeof audioEl.srcObject.getTracks === "function" &&
                            (audioEl.srcObject.getTracks() || []).some(function (streamTrack) {
                                return streamTrack === track;
                            })
                        );
                    } catch (matchErr) {}
                    if (!isNewAudio && !matchesTrack) {
                        continue;
                    }
                    if (pid) {
                        audioEl.setAttribute("data-participant-id", pid);
                        __markAudioElementForStageUser(audioEl, pid);
                        __applyMuteStateToAudioElement(audioEl, __isMutedForMe(pid));
                    } else if (__ensureRoomState().allMuted) {
                        __applyMuteStateToAudioElement(audioEl, true);
                    }
                }
                if (pid) {
                    __setProdMuteIcon(pid, __isMutedForMe(pid));
                }
            } catch (e) {}
            return out;
        };
    }

    var __oldFxLocalMute = (typeof fx === "function") ? fx : null;
    if (__oldFxLocalMute) {
        fx = function (e) {
            var r = __oldFxLocalMute(e);
            if (e && (e.cmd === "all" || e.cmd === "new" || e.cmd === "rleave" || e.cmd === "rleaves" || e.cmd === "rjoin" || e.cmd === "mic-state")) {
                __rebindStageMuteHandlers();
                __applyAllLocalMutes();
            }
            if (e && (e.cmd === "rleave" || e.cmd === "rleaves") && e.user) {
                var st = __ensureRoomState();
                delete st.users[String(e.user)];
                __applyAllLocalMutes();
            }
            return r;
        };
    }
    var __oldFpLocalMute = (typeof fp === "function") ? fp : null;
    if (__oldFpLocalMute) {
        fp = function () {
            var r = __oldFpLocalMute.apply(this, arguments);
            __rebindStageMuteHandlers();
            __applyAllLocalMutes();
            return r;
        };
    }

    var __oldMutedAll = (typeof mutedall === "function") ? mutedall : null;
    mutedall = function () {
        var st = __ensureRoomState();
        st.allMuted = !st.allMuted;
        __setAllMutedForMe(st.allMuted);
        __applyAllLocalMutes();
    };

    var __oldFmuteLocal = (typeof fmute === "function") ? fmute : null;
    if (__oldFmuteLocal) {
        fmute = function (e) {
            var t = $(this);
            if (t.hasClass("sounds")) {
                var scope = t.parent().parent().parent();
                var targetId = (scope.attr("id") || "").replace("prod", "");
                if (targetId && String(targetId) !== String(myid || "")) {
                    if (e && typeof e.preventDefault === "function") e.preventDefault();
                    if (e && typeof e.stopPropagation === "function") e.stopPropagation();

                    var nextMuted = !__isMutedForMe(targetId);
                    __setMutedForMe(targetId, nextMuted);
                    __applyAudioMuteForUser(targetId);

                    t.attr("data-local-mute", nextMuted ? "1" : "0");
                    t.text(nextMuted ? "Unmute for me" : "Mute for me");
                    scope.find("#showpf").hide();
                    return;
                }
            }
            return __oldFmuteLocal.call(this, e);
        };
    }

    var __oldFmutesLocal = (typeof fmutes === "function") ? fmutes : null;
    if (__oldFmutesLocal) {
        fmutes = function (e) {
            var t = $(this);
            var o = t.parent();
            var targetId = (o.attr("id") || "").replace("prod", "");
            var isSelf = targetId && String(targetId) === String(myid || "");

            var soundsBtn = t.find("#showpf > .sounds");
            if (soundsBtn && soundsBtn.length) {
                if (!isSelf && targetId) {
                    var isMutedNow = __isMutedForMe(targetId);
                    soundsBtn.attr("data-local-mute", isMutedNow ? "1" : "0");
                    soundsBtn.text(isMutedNow ? "Unmute for me" : "Mute for me");
                }
            }

            var r = __oldFmutesLocal.call(this, e);
            return r;
        };
    }

    window.__appStageRefreshLocalMuteControls = function () {
        if (__stageLocalMuteRefreshRafId) {
            return;
        }
        var scheduleFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
        __stageLocalMuteRefreshRafId = scheduleFn(function () {
            __stageLocalMuteRefreshRafId = 0;
            __flushStageLocalMuteControlsRefresh();
        });
    };
    document.addEventListener("app:auth-state-changed", function () {
        window.__appStageRefreshLocalMuteControls();
    });
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            window.__appStageRefreshLocalMuteControls();
        }
    });
    window.addEventListener("focus", function () {
        window.__appStageRefreshLocalMuteControls();
    });
})();

window.__appMicProvidersReady = true;






