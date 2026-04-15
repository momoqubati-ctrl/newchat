(function () {
function onvnot(vnot, id) {
    $(vnot).on("touchstart mousedown", function () {
        hl($(vnot), "danger");
        record(function (blob) {
            onrec(blob, id);
        }, $(vnot));
    });
    $(vnot).on("touchend mouseup", function () {
        hl($(vnot), "primary");
        recordStop();
    });
}

var pmCallStatus = window.pmCallStatus || {};
var pmCallSessions = window.pmCallSessions || {};
var pmCallDialogPosition = window.pmCallDialogPosition || {
    top: 86,
    right: 16,
    left: null
};
var pmCallDialogDragState = null;
window.pmCallStatus = pmCallStatus;
window.pmCallSessions = pmCallSessions;
window.pmCallDialogPosition = pmCallDialogPosition;

function getPmCallIceServers() {
    if (Array.isArray(window.RTC_ICE_SERVERS) && window.RTC_ICE_SERVERS.length) {
        return window.RTC_ICE_SERVERS;
    }
    return [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" }
    ];
}

function getPmAudioConstraints() {
    return {
        audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
        }
    };
}

function normalizePmMediaKind(kind) {
    return String(kind || "").trim().toLowerCase() === "video" ? "video" : "audio";
}

function getPmCallLabel(kind) {
    return normalizePmMediaKind(kind) === "video" ? "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ" : "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©";
}

function getPmCallConstraints(kind) {
    if (normalizePmMediaKind(kind) === "video") {
        return {
            audio: getPmAudioConstraints().audio,
            video: {
                facingMode: "user",
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        };
    }
    return getPmAudioConstraints();
}

function normalizePmSessionDescription(description) {
    if (!description) {
        return null;
    }
    if (typeof description === "string") {
        try {
            description = JSON.parse(description);
        } catch (e) {
            return null;
        }
    }
    if (typeof description.toJSON === "function") {
        try {
            description = description.toJSON();
        } catch (e) {}
    }
    if (typeof description !== "object") {
        return null;
    }
    var type = String(description.type || "").trim();
    var sdp = String(description.sdp || "");
    if (!type || !sdp) {
        return null;
    }
    return {
        type: type,
        sdp: sdp
    };
}

function normalizePmIceCandidate(candidate) {
    if (!candidate) {
        return null;
    }
    if (typeof candidate === "string") {
        try {
            candidate = JSON.parse(candidate);
        } catch (e) {
            return null;
        }
    }
    if (typeof candidate.toJSON === "function") {
        try {
            candidate = candidate.toJSON();
        } catch (e) {}
    }
    if (typeof candidate !== "object" || !candidate.candidate) {
        return null;
    }
    return {
        candidate: String(candidate.candidate || ""),
        sdpMid: candidate.sdpMid == null ? null : String(candidate.sdpMid),
        sdpMLineIndex: candidate.sdpMLineIndex == null ? null : Number(candidate.sdpMLineIndex),
        usernameFragment: candidate.usernameFragment == null ? null : String(candidate.usernameFragment)
    };
}

function createPmCallId(id) {
    return ["pm", String(myid || "guest"), String(id || ""), Date.now(), Math.floor(Math.random() * 1e6)].join("-");
}

function getPmCallSession(id, createIfMissing) {
    var key = String(id || "");
    if (!key) {
        return null;
    }
    if (!pmCallSessions[key] && createIfMissing) {
        pmCallSessions[key] = {
            callId: "",
            role: "",
            mediaKind: "audio",
            pc: null,
            localStream: null,
            remoteStream: null,
            pendingCandidates: [],
            audioEl: null,
            remoteVideoEl: null,
            localVideoEl: null,
            localAudioMuted: false,
            localVideoMuted: false,
            remoteVideoMuted: true
        };
    }
    return pmCallSessions[key] || null;
}

function ensurePmCallSession(id, callId) {
    var session = getPmCallSession(id, true);
    if (!session) {
        return null;
    }
    if (session.callId && callId && session.callId !== callId) {
        cleanupPmCall(id, { preserveStatus: true });
        session = getPmCallSession(id, true);
    }
    if (!Array.isArray(session.pendingCandidates)) {
        session.pendingCandidates = [];
    }
    if (typeof session.localAudioMuted !== "boolean") {
        session.localAudioMuted = false;
    }
    if (typeof session.localVideoMuted !== "boolean") {
        session.localVideoMuted = false;
    }
    if (typeof session.remoteVideoMuted !== "boolean") {
        session.remoteVideoMuted = true;
    }
    session.mediaKind = normalizePmMediaKind(session.mediaKind);
    if (callId) {
        session.callId = String(callId);
    }
    return session;
}

function ensurePmRemoteAudio(id) {
    var win = $(".w" + id);
    if (!win.length) {
        return null;
    }
    var audio = win.find("audio.pm-call-remote");
    if (!audio.length) {
        audio = $('<audio class="pm-call-remote" autoplay playsinline style="display:none;"></audio>');
        win.append(audio);
    }
    return audio;
}

function ensurePmVideoStage(id) {
    var dialog = ensurePmCallDialog();
    if (!dialog.length) {
        return null;
    }
    var body = dialog.find(".pm-call-dialog-body").first();
    var stage = dialog.find(".pm-call-stage").first();
    if (!stage.length) {
        stage = $(
            '<div class="pm-call-stage" style="display:none;width:100%;margin:0 0 16px;box-sizing:border-box;">' +
                '<div class="pm-call-stage-inner" style="position:relative;width:100%;height:360px;max-height:calc(100vh - 260px);margin:0 auto;background:linear-gradient(180deg,#151c28 0%,#0a0f16 100%);border:1px solid rgba(255,255,255,.08);border-radius:28px;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.32);">' +
                    '<div class="pm-call-stage-notch" style="position:absolute;top:0;left:50%;transform:translateX(-50%);z-index:2;width:104px;height:20px;border-radius:0 0 14px 14px;background:rgba(0,0,0,.58);"></div>' +
                    '<div class="pm-call-stage-badge" style="position:absolute;top:34px;right:14px;z-index:2;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.45);color:#fff;font-size:12px;">ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ</div>' +
                    '<div class="pm-call-remote-fallback"></div>' +
                    '<video class="pm-call-remote-video" autoplay playsinline style="display:block;width:100%;height:100%;background:#05070c;object-fit:cover;"></video>' +
                    '<div class="pm-call-local-fallback"></div>' +
                    '<video class="pm-call-local-video" autoplay playsinline muted style="position:absolute;right:14px;bottom:18px;width:96px;height:132px;background:#0d1320;border:2px solid rgba(255,255,255,.22);border-radius:18px;object-fit:cover;box-shadow:0 10px 24px rgba(0,0,0,.28);"></video>' +
                    '<div class="pm-call-stage-home" style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:110px;height:4px;border-radius:999px;background:rgba(255,255,255,.38);"></div>' +
                '</div>' +
            '</div>'
        );
        body.prepend(stage);
    }
    return stage;
}

function ensurePmRemoteVideo(id) {
    var stage = ensurePmVideoStage(id);
    return stage ? stage.find(".pm-call-remote-video").first() : null;
}

function ensurePmLocalPreview(id) {
    var stage = ensurePmVideoStage(id);
    return stage ? stage.find(".pm-call-local-video").first() : null;
}

function isPmTrackMuted(stream, kind) {
    if (!stream || typeof stream.getTracks !== "function") {
        return kind === "video";
    }
    var tracks = stream.getTracks().filter(function (track) {
        return track && track.kind === kind && track.readyState !== "ended";
    });
    if (!tracks.length) {
        return kind === "video";
    }
    return !tracks.some(function (track) {
        return track.enabled !== false;
    });
}

function syncPmCallControlState(id) {
    var dialog = $("#pmCallDialog");
    var session = getPmCallSession(id, false);
    var audioMuted = !session || isPmTrackMuted(session.localStream, "audio");
    var videoMuted = !session || isPmTrackMuted(session.localStream, "video");
    if (session) {
        session.localAudioMuted = audioMuted;
        session.localVideoMuted = videoMuted;
    }
    dialog.attr("data-local-audio-muted", audioMuted ? "1" : "0");
    dialog.attr("data-local-video-muted", videoMuted ? "1" : "0");
}

function setPmTrackMuted(id, kind, muted) {
    var session = getPmCallSession(id, false);
    if (!session || !session.localStream || typeof session.localStream.getTracks !== "function") {
        return;
    }
    var updated = false;
    session.localStream.getTracks().forEach(function (track) {
        if (!track || track.kind !== kind || track.readyState === "ended") {
            return;
        }
        track.enabled = !muted;
        updated = true;
    });
    if (!updated) {
        return;
    }
    if (kind === "audio") {
        session.localAudioMuted = !!muted;
    } else if (kind === "video") {
        session.localVideoMuted = !!muted;
    }
    syncPmCallControlState(id);
    syncPmCallMediaStage(id);
    showPmActiveCallDialog(id, getPmDisplayName(id, ""), session.mediaKind);
}

function togglePmAudioMute(id) {
    var session = getPmCallSession(id, false);
    if (!session) {
        return;
    }
    setPmTrackMuted(id, "audio", !isPmTrackMuted(session.localStream, "audio"));
}

function togglePmVideoMute(id) {
    var session = getPmCallSession(id, false);
    if (!session || normalizePmMediaKind(session.mediaKind) !== "video") {
        return;
    }
    setPmTrackMuted(id, "video", !isPmTrackMuted(session.localStream, "video"));
}

function bindPmRemoteVideoTrackState(id) {
    var session = getPmCallSession(id, false);
    if (!session || !session.remoteStream || typeof session.remoteStream.getVideoTracks !== "function") {
        return;
    }
    var remoteVideoTracks = session.remoteStream.getVideoTracks().filter(function (track) {
        return track && track.readyState !== "ended";
    });
    if (!remoteVideoTracks.length) {
        session.remoteVideoMuted = true;
        syncPmCallMediaStage(id);
        return;
    }
    var track = remoteVideoTracks[0];
    session.remoteVideoMuted = !!track.muted;
    track.onmute = function () {
        var currentSession = getPmCallSession(id, false);
        if (!currentSession) {
            return;
        }
        currentSession.remoteVideoMuted = true;
        syncPmCallMediaStage(id);
    };
    track.onunmute = function () {
        var currentSession = getPmCallSession(id, false);
        if (!currentSession) {
            return;
        }
        currentSession.remoteVideoMuted = false;
        syncPmCallMediaStage(id);
    };
    track.onended = function () {
        var currentSession = getPmCallSession(id, false);
        if (!currentSession) {
            return;
        }
        currentSession.remoteVideoMuted = true;
        syncPmCallMediaStage(id);
    };
}

function syncPmCallMediaStage(id) {
    var session = getPmCallSession(id, false);
    var status = String(pmCallStatus[id] || "");
    var kind = session ? normalizePmMediaKind(session.mediaKind) : "audio";
    var stage = ensurePmVideoStage(id);
    var dialog = $("#pmCallDialog");
    if (!stage || !stage.length) {
        return;
    }
    var dialogPeerId = dialog.length ? String(dialog.attr("data-peer-id") || "") : "";
    var legacyStage = $(".w" + id).find(".pm-call-stage").first();
    if (legacyStage.length) {
        legacyStage.hide();
    }
    syncPmCallControlState(id);
    var remoteFallback = stage.find(".pm-call-remote-fallback").first();
    var localFallback = stage.find(".pm-call-local-fallback").first();
    remoteFallback.css("background-image", 'url("' + getPmCallDialogPicture(id) + '")');
    localFallback.css("background-image", 'url("' + getPmCallDialogPicture(myid) + '")');
    var showStage = !!session && kind === "video" && status === "active" && dialogPeerId === String(id || "");
    stage.find(".pm-call-stage-badge").text(getPmCallLabel(kind));
    if (!showStage) {
        stage.hide();
        return;
    }
    stage.show();
    var remoteVideo = ensurePmRemoteVideo(id);
    var localVideo = ensurePmLocalPreview(id);
    if (remoteVideo && remoteVideo.length && session && session.remoteStream) {
        try {
            remoteVideo[0].srcObject = session.remoteStream;
        } catch (e) {}
        try {
            remoteVideo[0].play().catch(function () {});
        } catch (e) {}
    }
    if (localVideo && localVideo.length && session && session.localStream) {
        try {
            localVideo[0].srcObject = session.localStream;
        } catch (e) {}
        try {
            localVideo[0].play().catch(function () {});
        } catch (e) {}
    }
    var hasRemoteVideo = !!(session && session.remoteStream && typeof session.remoteStream.getVideoTracks === "function" && session.remoteStream.getVideoTracks().length);
    var remoteVideoMuted = !hasRemoteVideo || !!(session && session.remoteVideoMuted);
    var localVideoMuted = !session || isPmTrackMuted(session.localStream, "video");
    remoteFallback.toggle(remoteVideoMuted);
    if (remoteVideo && remoteVideo.length) {
        remoteVideo.toggle(hasRemoteVideo && !remoteVideoMuted);
    }
    localFallback.toggle(localVideoMuted);
    if (localVideo && localVideo.length) {
        localVideo.toggle(!localVideoMuted);
    }
}

function getPmDisplayName(id, fallbackName) {
    var user = typeof getuser === "function" ? getuser(id) : null;
    var name = fallbackName || (user && (user.topic || user.name || user.username)) || "ط§ظ„ظ…ط³طھط®ط¯ظ…";
    try {
        name = gettext($("<div>" + String(name || "") + "</div>"));
    } catch (e) {}
    name = String(name || "").trim();
    return name || "ط§ظ„ظ…ط³طھط®ط¯ظ…";
}

function ensurePmCallDialog() {
    var dialog = $("#pmCallDialog");
    if (dialog.length) {
        return dialog;
    }
    dialog = $(
        '<div id="pmCallDialog" role="dialog" aria-live="polite" style="position:fixed;top:86px;right:16px;left:auto;bottom:auto;z-index:100120 !important;display:none;pointer-events:none;max-width:calc(100vw - 20px);">' +
            '<div class="pm-call-dialog-shell pm-call-dialog-card" style="width:360px;max-width:95vw;margin:0;pointer-events:auto;">' +
                '<div class="pm-call-dialog-drag-handle pm-call-dialog-hero" style="cursor:move;user-select:none;">' +
                    '<div class="pm-call-dialog-cover"></div>' +
                    '<button type="button" class="pm-call-dialog-close" style="display:none;" aria-label="ط¥ط؛ظ„ط§ظ‚"><i class="fa fa-times"></i></button>' +
                    '<div class="pm-call-dialog-media-badge"><i class="fa fa-phone"></i></div>' +
                    '<div class="pm-call-dialog-avatar-wrap"><div class="pm-call-dialog-avatar"></div></div>' +
                    '<div class="pm-call-dialog-hero-content">' +
                        '<div class="pm-call-dialog-status">ط¬ط§ط±ظچ ط§ظ„ط§طھطµط§ظ„...</div>' +
                        '<div class="pm-call-dialog-title">ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©</div>' +
                        '<div class="pm-call-dialog-peer">ط¹ط¶ظˆ</div>' +
                    '</div>' +
                '</div>' +
                '<div class="pm-call-dialog-body">' +
                    '<div class="pm-call-dialog-message"></div>' +
                    '<div class="pm-call-dialog-actions"></div>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
    dialog.on("click", ".pm-call-dialog-close", function () {
        hidePmCallDialog();
    });
    $("body").append(dialog);
    enablePmCallDialogDragging(dialog);
    applyPmCallDialogPosition(dialog);
    return dialog;
}

function getPmCallDialogPicture(peerId) {
    var user = peerId && typeof getuser === "function" ? getuser(peerId) : null;
    var pic = user && user.pic ? removegifpic(user.pic) : "";
    return pic || "imgs/logo.png";
}

function getPmCallDialogStatusText(kind, state) {
    switch (String(state || "")) {
        case "incoming":
            return "ط·ظ„ط¨ ظˆط§ط±ط¯ ط§ظ„ط¢ظ†";
        case "pending":
            return "ط¬ط§ط±ظچ ط¥ط±ط³ط§ظ„ ط§ظ„ط·ظ„ط¨";
        case "connecting":
            return "ط¬ط§ط±ظچ ط¨ط¯ط، ط§ظ„ط§طھطµط§ظ„";
        case "active":
            return "ط§ظ„ظ…ظƒط§ظ„ظ…ط© ط¬ط§ط±ظٹط©";
        case "notice":
            return "طھظ†ط¨ظٹظ‡";
        default:
            return normalizePmMediaKind(kind) === "video" ? "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ" : "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©";
    }
}

function getPmCallDialogButtonIcon(className, label) {
    className = String(className || "");
    label = String(label || "");
    if (className.indexOf("btn-success") !== -1) {
        return "fa-phone";
    }
    if (className.indexOf("btn-danger") !== -1) {
        return "fa-phone";
    }
    if (className.indexOf("btn-primary") !== -1) {
        return "fa-check";
    }
    if (label.indexOf("ط±ظپط¶") !== -1 || label.indexOf("ط¥ظ„ط؛ط§ط،") !== -1 || label.indexOf("ط¥ط؛ظ„ط§ظ‚") !== -1) {
        return "fa-times";
    }
    return "fa-circle";
}

function getPmCallDialogButtonStyle(kind) {
    if (kind === "danger") {
        return "btn-danger";
    }
    if (kind === "primary") {
        return "btn-primary";
    }
    if (kind === "accept") {
        return "btn-success";
    }
    return "btn-default";
}

function cleanupPmCallDialogBackdrops() {
    try {
        $("body").removeClass("modal-open").css("padding-right", "");
        $(".modal-backdrop").remove();
    } catch (e) {}
}

function clampPmCallDialogPosition(dialog, nextLeft, nextTop) {
    var targetDialog = dialog && dialog.length ? dialog : $("#pmCallDialog");
    var shell = targetDialog.find(".pm-call-dialog-shell").first();
    var shellWidth = shell.length ? (shell.outerWidth() || 320) : 320;
    var shellHeight = shell.length ? (shell.outerHeight() || 170) : 170;
    var viewportWidth = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    var viewportHeight = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    var minLeft = 8;
    var minTop = 8;
    var maxLeft = Math.max(minLeft, viewportWidth - shellWidth - 8);
    var maxTop = Math.max(minTop, viewportHeight - shellHeight - 8);
    return {
        left: Math.max(minLeft, Math.min(maxLeft, Math.round(nextLeft))),
        top: Math.max(minTop, Math.min(maxTop, Math.round(nextTop)))
    };
}

function applyPmCallDialogPosition(dialog) {
    var targetDialog = dialog && dialog.length ? dialog : $("#pmCallDialog");
    if (!targetDialog.length) {
        return;
    }
    var top = typeof pmCallDialogPosition.top === "number" ? pmCallDialogPosition.top : 86;
    if (typeof pmCallDialogPosition.left === "number") {
        var clamped = clampPmCallDialogPosition(targetDialog, pmCallDialogPosition.left, top);
        pmCallDialogPosition.top = clamped.top;
        pmCallDialogPosition.left = clamped.left;
        pmCallDialogPosition.right = null;
        window.pmCallDialogPosition = pmCallDialogPosition;
        targetDialog.css({
            top: clamped.top + "px",
            left: clamped.left + "px",
            right: "auto",
            bottom: "auto"
        });
        return;
    }
    var right = typeof pmCallDialogPosition.right === "number" ? pmCallDialogPosition.right : 16;
    targetDialog.css({
        top: top + "px",
        right: right + "px",
        left: "auto",
        bottom: "auto"
    });
}

function enablePmCallDialogDragging(dialog) {
    var targetDialog = dialog && dialog.length ? dialog : $("#pmCallDialog");
    if (!targetDialog.length) {
        return;
    }
    var handle = targetDialog.find(".pm-call-dialog-drag-handle").first();
    if (!handle.length) {
        return;
    }
    handle.off(".pmcalldrag");
    handle.on("mousedown.pmcalldrag touchstart.pmcalldrag", function (event) {
        if ($(event.target).closest("button, .btn, .pm-call-dialog-close").length) {
            return;
        }
        var point = event.type.indexOf("touch") === 0
            ? (event.originalEvent && event.originalEvent.touches && event.originalEvent.touches[0] ? event.originalEvent.touches[0] : null)
            : event;
        if (!point) {
            return;
        }
        var offset = targetDialog.offset() || {
            left: parseInt(targetDialog.css("left"), 10) || 0,
            top: parseInt(targetDialog.css("top"), 10) || 0
        };
        pmCallDialogDragState = {
            startX: point.pageX,
            startY: point.pageY,
            left: offset.left,
            top: offset.top
        };
        event.preventDefault();
    });
    $(document).off(".pmcalldragmove");
    $(document).on("mousemove.pmcalldragmove touchmove.pmcalldragmove", function (event) {
        if (!pmCallDialogDragState) {
            return;
        }
        var point = event.type.indexOf("touch") === 0
            ? (event.originalEvent && event.originalEvent.touches && event.originalEvent.touches[0] ? event.originalEvent.touches[0] : null)
            : event;
        if (!point) {
            return;
        }
        var nextLeft = pmCallDialogDragState.left + (point.pageX - pmCallDialogDragState.startX);
        var nextTop = pmCallDialogDragState.top + (point.pageY - pmCallDialogDragState.startY);
        var clamped = clampPmCallDialogPosition(targetDialog, nextLeft, nextTop);
        pmCallDialogPosition.left = clamped.left;
        pmCallDialogPosition.top = clamped.top;
        pmCallDialogPosition.right = null;
        window.pmCallDialogPosition = pmCallDialogPosition;
        applyPmCallDialogPosition(targetDialog);
        event.preventDefault();
    });
    $(document).off(".pmcalldragend");
    $(document).on("mouseup.pmcalldragend touchend.pmcalldragend touchcancel.pmcalldragend", function () {
        pmCallDialogDragState = null;
    });
    $(window).off("resize.pmcalldrag").on("resize.pmcalldrag", function () {
        applyPmCallDialogPosition(targetDialog);
    });
}

function hidePmCallDialog() {
    var dialog = $("#pmCallDialog");
    if (!dialog.length) {
        return;
    }
    cleanupPmCallDialogBackdrops();
    dialog.removeAttr("data-peer-id data-call-id data-peer-name");
    dialog.find(".pm-call-stage").hide();
    dialog.hide();
}

function renderPmCallDialog(options) {
    options = options || {};
    var dialog = ensurePmCallDialog();
    var peerId = String(options.peerId || "");
    var callId = String(options.callId || "");
    var peerName = getPmDisplayName(peerId, options.peerName || "");
    var title = String(options.title || "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©");
    var message = String(options.message || "");
    var buttons = Array.isArray(options.buttons) ? options.buttons : [];
    var closable = !!options.closable;
    var mediaKind = normalizePmMediaKind(options.mediaKind || "audio");
    var state = String(options.state || "");
    var picture = getPmCallDialogPicture(peerId);
    var statusText = String(options.statusText || getPmCallDialogStatusText(mediaKind, state));
    dialog.attr("data-peer-id", peerId);
    dialog.attr("data-call-id", callId);
    dialog.attr("data-peer-name", peerName);
    dialog.attr("data-media-kind", mediaKind);
    dialog.attr("data-call-state", state);
    dialog.find(".pm-call-dialog-title").text(title);
    dialog.find(".pm-call-dialog-peer").text(peerName || "ط¹ط¶ظˆ");
    dialog.find(".pm-call-dialog-status").text(statusText);
    dialog.find(".pm-call-dialog-message").text(message);
    dialog.find(".pm-call-dialog-avatar, .pm-call-dialog-cover").css("background-image", 'url("' + picture + '")');
    dialog.find(".pm-call-dialog-media-badge i").removeClass("fa-phone fa-video-camera fa-info-circle")
        .addClass(state === "notice" ? "fa-info-circle" : (mediaKind === "video" ? "fa-video-camera" : "fa-phone"));
    dialog.find(".pm-call-dialog-close").toggle(closable);
    var actions = dialog.find(".pm-call-dialog-actions");
    actions.empty();
    buttons.forEach(function (btn) {
        var button = $('<button type="button" class="btn pm-call-dialog-btn"></button>');
        var className = String(btn.className || getPmCallDialogButtonStyle(btn.kind) || "btn-default");
        button.addClass(className);
        if (className.indexOf("btn-success") !== -1) {
            button.addClass("pm-call-dialog-btn--accept");
        } else if (className.indexOf("btn-danger") !== -1) {
            button.addClass("pm-call-dialog-btn--danger");
        } else if (className.indexOf("btn-primary") !== -1) {
            button.addClass("pm-call-dialog-btn--primary");
        } else {
            button.addClass("pm-call-dialog-btn--ghost");
        }
        button.text(String(btn.label || "ط²ط±"));
        var buttonLabel = String(btn.label || "ط²ط±");
        button.attr("aria-label", buttonLabel);
        button.attr("title", buttonLabel);
        button.empty();
        button.append('<i class="fa ' + String(btn.icon || getPmCallDialogButtonIcon(className, buttonLabel)) + '"></i>');
        button.append('<span class="pm-call-dialog-btn__label"></span>');
        button.find(".pm-call-dialog-btn__label").text(buttonLabel);
        if (btn.active) {
            button.addClass("pm-call-dialog-btn--toggled");
            button.attr("data-active", "1");
        }
        if (btn.disabled) {
            button.prop("disabled", true);
        }
        button.on("click", function () {
            if (typeof btn.onClick === "function") {
                btn.onClick();
            }
        });
        actions.append(button);
    });
    cleanupPmCallDialogBackdrops();
    applyPmCallDialogPosition(dialog);
    dialog.show();
    return dialog;
}

function showPmCallNoticeDialog(title, message, options) {
    options = options || {};
    return renderPmCallDialog({
        title: title || "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©",
        message: message || "",
        peerId: options.peerId || "",
        callId: options.callId || "",
        peerName: options.peerName || "",
        mediaKind: options.mediaKind || "audio",
        state: "notice",
        statusText: "طھظ†ط¨ظٹظ‡",
        closable: true,
        buttons: [
            {
                label: "ط¥ط؛ظ„ط§ظ‚",
                className: "btn-primary",
                onClick: function () {
                    hidePmCallDialog();
                }
            }
        ]
    });
}

function showPmPendingCallDialog(id, peerName, mediaKind) {
    var name = getPmDisplayName(id, peerName);
    var kind = normalizePmMediaKind(mediaKind || ((getPmCallSession(id, false) || {}).mediaKind || "audio"));
    return renderPmCallDialog({
        title: getPmCallLabel(kind),
        message: "جارٍ إرسال طلب " + getPmCallLabel(kind) + " إلى " + name,
        peerId: id,
        peerName: name,
        callId: (getPmCallSession(id, false) || {}).callId || "",
        mediaKind: kind,
        state: "pending",
        buttons: [
            {
                label: "إلغاء",
                className: "btn-danger",
                onClick: function () {
                    endPmCall(id);
                    hidePmCallDialog();
                }
            }
        ]
    });
}
function showPmConnectingCallDialog(id, peerName, mediaKind) {
    var name = getPmDisplayName(id, peerName);
    var kind = normalizePmMediaKind(mediaKind || ((getPmCallSession(id, false) || {}).mediaKind || "audio"));
    return renderPmCallDialog({
        title: "ط¬ط§ط±ظٹ ط§ظ„ط§طھطµط§ظ„",
        message: "ظٹطھظ… ط§ظ„ط¢ظ† طھط¬ظ‡ظٹط² " + getPmCallLabel(kind) + " ظ…ط¹ " + name,
        peerId: id,
        peerName: name,
        callId: (getPmCallSession(id, false) || {}).callId || "",
        mediaKind: kind,
        state: "connecting",
        buttons: [
            {
                label: "ط¥ظ†ظ‡ط§ط،",
                className: "btn-danger",
                onClick: function () {
                    endPmCall(id);
                    hidePmCallDialog();
                }
            }
        ]
    });
}

function showPmActiveCallDialog(id, peerName, mediaKind) {
    var name = getPmDisplayName(id, peerName);
    var session = getPmCallSession(id, false) || {};
    var kind = normalizePmMediaKind(mediaKind || session.mediaKind || "audio");
    var buttons = [
        {
            label: isPmTrackMuted(session.localStream, "audio") ? "تشغيل الصوت" : "كتم الصوت",
            className: "btn-default",
            icon: isPmTrackMuted(session.localStream, "audio") ? "fa-microphone-slash" : "fa-microphone",
            active: isPmTrackMuted(session.localStream, "audio"),
            onClick: function () {
                togglePmAudioMute(id);
            }
        }
    ];
    if (kind === "video") {
        buttons.push({
            label: isPmTrackMuted(session.localStream, "video") ? "تشغيل الكاميرا" : "إيقاف الكاميرا",
            className: "btn-default",
            icon: "fa-video-camera",
            active: isPmTrackMuted(session.localStream, "video"),
            onClick: function () {
                togglePmVideoMute(id);
            }
        });
    }
    buttons.push({
        label: "إنهاء المكالمة",
        className: "btn-danger",
        icon: "fa-phone",
        onClick: function () {
            endPmCall(id);
            hidePmCallDialog();
        }
    });
    return renderPmCallDialog({
        title: getPmCallLabel(kind),
        message: "أنت الآن في " + getPmCallLabel(kind) + " مع " + name,
        peerId: id,
        peerName: name,
        callId: (getPmCallSession(id, false) || {}).callId || "",
        mediaKind: kind,
        state: "active",
        buttons: buttons
    });
}
function showPmIncomingCallDialog(id, peerName, callId, mediaKind) {
    var name = getPmDisplayName(id, peerName);
    var kind = normalizePmMediaKind(mediaKind || "audio");
    return renderPmCallDialog({
        title: "ظ…ظƒط§ظ„ظ…ط© ظˆط§ط±ط¯ط©",
        message: "ظ„ط¯ظٹظƒ " + getPmCallLabel(kind) + " ظ…ظ† " + name,
        peerId: id,
        peerName: name,
        callId: callId || "",
        mediaKind: kind,
        state: "incoming",
        buttons: [
            {
                label: "ظ‚ط¨ظˆظ„",
                className: "btn-success",
                onClick: function () {
                    setPmCallStatus(id, "connecting", {
                        callId: callId,
                        role: "callee",
                        peerName: name,
                        mediaKind: kind
                    });
                    showPmConnectingCallDialog(id, name, kind);
                    send("call-accept", {
                        caller: id,
                        called: myid,
                        callId: callId,
                        mediaKind: kind
                    });
                }
            },
            {
                label: "ط±ظپط¶",
                className: "btn-default",
                onClick: function () {
                    setPmCallStatus(id, "rejected", {
                        callId: callId,
                        role: "callee",
                        peerName: name,
                        mediaKind: kind
                    });
                    hidePmCallDialog();
                    send("call-reject", {
                        caller: id,
                        called: myid,
                        callId: callId
                    });
                }
            }
        ]
    });
}

function showPmDialogForCurrentState(id) {
    var name = getPmDisplayName(id, "");
    var status = String(pmCallStatus[id] || "");
    var session = getPmCallSession(id, false);
    var callId = session && session.callId ? session.callId : "";
    var mediaKind = session && session.mediaKind ? session.mediaKind : "audio";
    if (status === "incoming") {
        showPmIncomingCallDialog(id, name, callId, mediaKind);
        return;
    }
    if (status === "pending") {
        showPmPendingCallDialog(id, name, mediaKind);
        return;
    }
    if (status === "connecting") {
        showPmConnectingCallDialog(id, name, mediaKind);
        return;
    }
    if (status === "active") {
        showPmActiveCallDialog(id, name, mediaKind);
    }
}

function syncPmCallDialogToStatus(id, status, meta) {
    var dialog = $("#pmCallDialog");
    var peerId = String(id || "");
    var dialogPeerId = dialog.length ? String(dialog.attr("data-peer-id") || "") : "";
    var peerName = getPmDisplayName(id, meta && meta.peerName ? meta.peerName : "");
    var mediaKind = normalizePmMediaKind((meta && meta.mediaKind) || ((getPmCallSession(id, false) || {}).mediaKind || "audio"));
    if (status === "pending") {
        showPmPendingCallDialog(peerId, peerName, mediaKind);
        return;
    }
    if (status === "connecting") {
        if (dialogPeerId && dialogPeerId !== peerId) {
            return;
        }
        showPmConnectingCallDialog(peerId, peerName, mediaKind);
        return;
    }
    if (status === "active") {
        showPmActiveCallDialog(peerId, peerName, mediaKind);
        return;
    }
    if (status === "rejected" || status === "ended" || !status) {
        if (dialogPeerId === peerId) {
            hidePmCallDialog();
        }
    }
}

function applyPmCallButtonState(id) {
    var btn = $(".w" + id).find(".call").first();
    if (!btn.length) {
        return;
    }
    var status = String(pmCallStatus[id] || "");
    var title = "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©";
    btn.removeClass("btn-success btn-warning btn-danger btn-default");
    btn.removeClass("fa-phone fa-phone-square fa-phone-slash");
    btn.addClass("fa");
    switch (status) {
        case "pending":
            title = "ط¬ط§ط±ظٹ ط¥ط±ط³ط§ظ„ ط·ظ„ط¨ ط§ظ„ظ…ظƒط§ظ„ظ…ط©";
            btn.addClass("btn-warning fa-phone");
            break;
        case "incoming":
            title = "ظ…ظƒط§ظ„ظ…ط© ظˆط§ط±ط¯ط©";
            btn.addClass("btn-warning fa-phone");
            break;
        case "connecting":
            title = "ط¬ط§ط±ظٹ ط¨ط¯ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©";
            btn.addClass("btn-warning fa-phone");
            break;
        case "active":
            title = "ط¥ظ†ظ‡ط§ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©";
            btn.addClass("btn-danger fa-phone");
            break;
        case "rejected":
        case "ended":
            title = "ط¥ط¹ط§ط¯ط© ط§ظ„ط§طھطµط§ظ„";
            btn.addClass("btn-default fa-phone");
            break;
        default:
            btn.addClass("btn-success fa-phone");
            break;
    }
    btn.attr("title", title);
    btn.attr("aria-label", title);
}

function setPmCallStatus(id, status, meta) {
    if (!id) {
        return;
    }
    if (status) {
        pmCallStatus[id] = status;
    } else {
        delete pmCallStatus[id];
    }
    if (meta && (meta.callId || meta.role)) {
        var session = ensurePmCallSession(id, meta.callId || "");
        if (session && meta.role) {
            session.role = String(meta.role);
        }
    }
    applyPmCallButtonState(id);
    syncPmCallDialogToStatus(id, status, meta || {});
}

function stopPmCallStream(stream) {
    if (!stream || typeof stream.getTracks !== "function") {
        return;
    }
    stream.getTracks().forEach(function (track) {
        try {
            track.stop();
        } catch (e) {}
    });
}

function cleanupPmCall(id, options) {
    options = options || {};
    var session = getPmCallSession(id, false);
    if (session) {
        if (session.pc) {
            try {
                session.pc.onicecandidate = null;
                session.pc.ontrack = null;
                session.pc.onconnectionstatechange = null;
                session.pc.oniceconnectionstatechange = null;
                if (typeof session.pc.getTransceivers === "function") {
                    session.pc.getTransceivers().forEach(function (transceiver) {
                        try {
                            transceiver.stop();
                        } catch (e) {}
                    });
                }
                session.pc.close();
            } catch (e) {}
        }
        if (!options.keepLocalStream) {
            stopPmCallStream(session.localStream);
        }
        var audio = session.audioEl || $(".w" + id).find("audio.pm-call-remote");
        if (audio && audio.length) {
            try {
                audio[0].pause();
            } catch (e) {}
            try {
                audio[0].srcObject = null;
            } catch (e) {}
        }
        delete pmCallSessions[String(id)];
    }
    if (!options.preserveStatus) {
        delete pmCallStatus[String(id)];
    }
    applyPmCallButtonState(id);
}

function showPmCallError(err) {
    var code = String((err && (err.name || err.code)) || "");
    if (code === "NotAllowedError" || code === "PermissionDeniedError" || code === "SecurityError") {
        showPmCallNoticeDialog("ط¥ط°ظ† ط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ†", "طھظ… ط±ظپط¶ ط¥ط°ظ† ط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ†. ط§ط³ظ…ط­ ظ„ظ„ظ…طھطµظپط­ ط¨ط§ط³طھط®ط¯ط§ظ… ط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ† ط«ظ… ط£ط¹ط¯ ط§ظ„ظ…ط­ط§ظˆظ„ط©.");
        return;
    }
    if (code === "NotFoundError" || code === "DevicesNotFoundError") {
        showPmCallNoticeDialog("ط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ†", "طھط¹ط°ط± ط§ظ„ط¹ط«ظˆط± ط¹ظ„ظ‰ ظ…ظٹظƒط±ظˆظپظˆظ† ظ…طھطµظ„ ط¨ط§ظ„ط¬ظ‡ط§ط².");
        return;
    }
    showPmCallNoticeDialog("طھط¹ط°ط± ط¨ط¯ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©", "طھط¹ط°ط± ط¨ط¯ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط© ط§ظ„طµظˆطھظٹط© ط§ظ„ط¢ظ†. ط­ط§ظˆظ„ ظ…ط±ط© ط£ط®ط±ظ‰.");
}

function sendPmCallSignal(targetId, callId, signalType, payload) {
    if (!socket || !socket.connected || !targetId || !callId || !signalType) {
        return;
    }
    var data = {
        target: String(targetId),
        callId: String(callId),
        signalType: String(signalType)
    };
    if (signalType === "ice") {
        data.candidate = normalizePmIceCandidate(payload && payload.candidate ? payload.candidate : null);
    } else {
        data.sdp = normalizePmSessionDescription(payload && payload.sdp ? payload.sdp : null);
    }
    if ((signalType === "ice" && !data.candidate) || (signalType !== "ice" && !data.sdp)) {
        return;
    }
    socket.emit("msg", {
        cmd: "pm-call-signal",
        data: data
    });
}

function ensurePmLocalStream(id, callId) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return Promise.reject(new Error("missing-session"));
    }
    if (session.localStream && typeof session.localStream.getTracks === "function") {
        var activeTracks = session.localStream.getTracks().filter(function (track) {
            return track && track.readyState !== "ended";
        });
        if (activeTracks.length) {
            return Promise.resolve(session.localStream);
        }
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
        return Promise.reject(new Error("unsupported-media-devices"));
    }
    return navigator.mediaDevices.getUserMedia(getPmAudioConstraints()).then(function (stream) {
        session.localStream = stream;
        return stream;
    });
}

function addLocalStreamToPmPeer(id, stream) {
    var session = getPmCallSession(id, false);
    if (!session || !session.pc || !stream || typeof stream.getTracks !== "function") {
        return;
    }
    var existingTrackIds = {};
    if (typeof session.pc.getSenders === "function") {
        session.pc.getSenders().forEach(function (sender) {
            if (sender && sender.track && sender.track.id) {
                existingTrackIds[sender.track.id] = true;
            }
        });
    }
    stream.getTracks().forEach(function (track) {
        if (!track || track.readyState === "ended" || existingTrackIds[track.id]) {
            return;
        }
        try {
            session.pc.addTrack(track, stream);
        } catch (e) {}
    });
}

function flushPmPendingCandidates(id) {
    var session = getPmCallSession(id, false);
    if (!session || !session.pc || !session.pendingCandidates.length) {
        return;
    }
    if (!session.pc.remoteDescription || !session.pc.remoteDescription.type) {
        return;
    }
    var queued = session.pendingCandidates.slice();
    session.pendingCandidates = [];
    queued.forEach(function (candidate) {
        if (!candidate) {
            return;
        }
        session.pc.addIceCandidate(candidate).catch(function () {});
    });
}

function ensurePmPeerConnection(id, callId) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return null;
    }
    if (session.pc) {
        return session.pc;
    }
    if (typeof RTCPeerConnection !== "function") {
        alert("ظ…طھطµظپط­ظƒ ظ„ط§ ظٹط¯ط¹ظ… ط§ظ„ظ…ظƒط§ظ„ظ…ط§طھ ط§ظ„طµظˆطھظٹط© ط§ظ„ظ…ط¨ط§ط´ط±ط©.");
        return null;
    }
    var pc = new RTCPeerConnection({
        iceServers: getPmCallIceServers()
    });
    session.pc = pc;
    session.audioEl = ensurePmRemoteAudio(id);
    pc.onicecandidate = function (event) {
        if (!event || !event.candidate) {
            return;
        }
        sendPmCallSignal(id, session.callId, "ice", {
            candidate: event.candidate
        });
    };
    pc.ontrack = function (event) {
        if (!event || !event.streams || !event.streams[0]) {
            return;
        }
        var audio = session.audioEl || ensurePmRemoteAudio(id);
        if (audio && audio.length) {
            session.audioEl = audio;
            try {
                audio[0].srcObject = event.streams[0];
            } catch (e) {}
            try {
                audio[0].play().catch(function () {});
            } catch (e) {}
        }
        setPmCallStatus(id, "active", {
            callId: session.callId,
            role: session.role
        });
    };
    var syncState = function () {
        var state = String(pc.connectionState || pc.iceConnectionState || "");
        if (state === "connected" || state === "completed") {
            setPmCallStatus(id, "active", {
                callId: session.callId,
                role: session.role
            });
            return;
        }
        if (state === "connecting") {
            setPmCallStatus(id, "connecting", {
                callId: session.callId,
                role: session.role
            });
            return;
        }
        if (state === "failed" || state === "closed") {
            handlePmCallEnded(id, {
                callId: session.callId,
                silent: true
            });
        }
    };
    pc.onconnectionstatechange = syncState;
    pc.oniceconnectionstatechange = syncState;
    return pc;
}

async function startPmCallOffer(id, callId) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return;
    }
    session.role = "caller";
    setPmCallStatus(id, "connecting", {
        callId: session.callId,
        role: session.role
    });
    try {
        openw(id, true);
        var stream = await ensurePmLocalStream(id, session.callId);
        var pc = ensurePmPeerConnection(id, session.callId);
        if (!pc) {
            return;
        }
        addLocalStreamToPmPeer(id, stream);
        var offer = await pc.createOffer({
            offerToReceiveAudio: true
        });
        await pc.setLocalDescription(offer);
        sendPmCallSignal(id, session.callId, "offer", {
            sdp: pc.localDescription
        });
    } catch (err) {
        cleanupPmCall(id, { preserveStatus: true });
        setPmCallStatus(id, "ended", {
            callId: session.callId,
            role: session.role
        });
        showPmCallError(err);
    }
}

async function handlePmCallOffer(id, callId, remoteSdp) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return;
    }
    session.role = "callee";
    setPmCallStatus(id, "connecting", {
        callId: session.callId,
        role: session.role
    });
    try {
        openw(id, true);
        var stream = await ensurePmLocalStream(id, session.callId);
        var pc = ensurePmPeerConnection(id, session.callId);
        if (!pc) {
            return;
        }
        remoteSdp = normalizePmSessionDescription(remoteSdp);
        if (!remoteSdp) {
            throw new Error("invalid-offer");
        }
        addLocalStreamToPmPeer(id, stream);
        await pc.setRemoteDescription(remoteSdp);
        flushPmPendingCandidates(id);
        var answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        sendPmCallSignal(id, session.callId, "answer", {
            sdp: pc.localDescription
        });
    } catch (err) {
        cleanupPmCall(id, { preserveStatus: true });
        setPmCallStatus(id, "ended", {
            callId: session.callId,
            role: session.role
        });
        showPmCallError(err);
    }
}

async function handlePmCallAnswer(id, callId, remoteSdp) {
    var session = ensurePmCallSession(id, callId);
    if (!session || !session.pc) {
        return;
    }
    try {
        remoteSdp = normalizePmSessionDescription(remoteSdp);
        if (!remoteSdp) {
            throw new Error("invalid-answer");
        }
        await session.pc.setRemoteDescription(remoteSdp);
        flushPmPendingCandidates(id);
        setPmCallStatus(id, "connecting", {
            callId: session.callId,
            role: session.role
        });
    } catch (err) {
        cleanupPmCall(id, { preserveStatus: true });
        setPmCallStatus(id, "ended", {
            callId: session.callId,
            role: session.role
        });
    }
}

async function handlePmCallIce(id, callId, rawCandidate) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return;
    }
    var candidate = normalizePmIceCandidate(rawCandidate);
    if (!candidate) {
        return;
    }
    candidate = new RTCIceCandidate(candidate);
    if (!session.pc || !session.pc.remoteDescription || !session.pc.remoteDescription.type) {
        session.pendingCandidates.push(candidate);
        return;
    }
    try {
        await session.pc.addIceCandidate(candidate);
    } catch (err) {}
}

function handlePmCallSignal(data) {
    if (!data) {
        return;
    }
    var id = String(data.from || data.caller || data.user || "");
    var callId = String(data.callId || "");
    var signalType = String(data.signalType || data.type || "").toLowerCase();
    if (!id || !callId || !signalType) {
        return;
    }
    if (signalType === "offer") {
        handlePmCallOffer(id, callId, data.sdp);
        return;
    }
    if (signalType === "answer") {
        handlePmCallAnswer(id, callId, data.sdp);
        return;
    }
    if (signalType === "ice") {
        handlePmCallIce(id, callId, data.candidate);
    }
}

function handlePmCallEnded(id, options) {
    options = options || {};
    cleanupPmCall(id, { preserveStatus: true });
    setPmCallStatus(id, "ended", {
        callId: options.callId || "",
        role: options.role || ""
    });
    if (!options.silent) {
        alert("طھظ… ط¥ظ†ظ‡ط§ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©.");
    }
}

function createPmWindowTemplate() {
    return $(
        '<div class="bgg border corner pm-window-shell" ' +
            'style="overflow-y:hidden;display:none;position:absolute;top:1px;min-height:260px;max-height:640px;height:62%;width:97%;max-width:460px;">' +
            '<div class="head chroo bg fl pm-window-head">' +
                '<div class="pm-window-head__identity">' +
                    '<div class="u-pic pm-window-head__avatar"></div>' +
                    '<div class="uh pm-window-head__meta"></div>' +
                '</div>' +
                '<div class="pm-window-head__actions">' +
                    '<button type="button" class="btn btn-success border fa fa-phone call pm-window-head__action" title="مكالمة صوتية" aria-label="مكالمة صوتية">&nbsp;</button>' +
                    '<button type="button" class="btn btn-info border fa fa-video-camera videocall pm-window-head__action" title="مكالمة فيديو" aria-label="مكالمة فيديو">&nbsp;</button>' +
                    '<button type="button" onclick="var pp=$(this).closest(\'.pm-window-shell\');if($(this).hasClass(\'fa-expand\')){pp.css(\'height\',\'86%\');}else{pp.css(\'height\',\'62%\');}$(this).toggleClass(\'fa-expand fa-compress\');fixSize();" class="btn btn-default border fa fa-expand pm-window-head__action pm-window-head__action--ghost" title="تكبير"></button>' +
                    '<button type="button" class="btn minix border fa fa-minus phide pm-window-head__action pm-window-head__action--ghost" title="تصغير"></button>' +
                    '<button type="button" class="btn border fa fa-times wc pm-window-head__action pm-window-head__action--danger" title="إغلاق"></button>' +
                '</div>' +
            '</div>' +
            '<div class="cont fr filh pm-window-body" style="min-height:100%;width:100%;height:100%;">' +
                '<div class="pm-window-stage">' +
                    '<div class="pm-window-stage__hero">' +
                        '<div class="u-pic pm-window-stage__hero-avatar"></div>' +
                        '<div class="u-topic dots pm-window-stage__hero-name"></div>' +
                    '</div>' +
                    '<div class="d2 filh break light pm-window-messages" style="height:99px;"></div>' +
                '</div>' +
                '<div class="tablebox footer light fl pm-window-composer" style="width:100%;">' +
                    '<div class="typ pm-window-composer__typing" style="display:flex;">' +
                        '<div class="typingIndicatorBubbleDot"></div>' +
                        '<div class="typingIndicatorBubbleDot"></div>' +
                        '<div class="typingIndicatorBubbleDot"></div>' +
                    '</div>' +
                    '<div class="pm-window-recorder">' +
                        '<button type="button" class="wall-voice-recorder__cancel pm-window-recorder__cancel" title="إلغاء التسجيل"><i class="fa fa-times"></i></button>' +
                        '<div class="wall-voice-recorder__status pm-window-recorder__status">' +
                            '<span class="wall-voice-recorder__dot"></span>' +
                            '<span class="pm-window-recorder__label">جاري تسجيل الصوت</span>' +
                            '<span class="wall-voice-recorder__time pm-window-recorder__time">0:00</span>' +
                        '</div>' +
                        '<button type="button" class="wall-voice-recorder__send pm-window-recorder__send" title="إرسال التسجيل"><i class="fa fa-send"></i></button>' +
                    '</div>' +
                    '<div class="pm-window-composer__tools pm-window-composer__tools--left">' +
                        '<img tabindex="0" role="button" data-toggle="popover" data-trigger="focus" class="fl chroo emo pm-window-composer__icon" src="imgs/emoii.gif" />' +
                        '<button class="fa fa-microphone microphone fl btn btn-success pm-window-composer__icon-btn" title="تسجيل صوتي">&nbsp;</button>' +
                        '<button class="fr fa fa-share-alt sndfile fl btn btn-primary pm-window-composer__icon-btn" title="إرسال ملف">&nbsp;</button>' +
                        '<button tabindex="0" role="button" data-toggle="popover" data-trigger="focus" class="fr fa fa-gift giftpm fl btn btn-primary pm-window-composer__icon-btn" title="إهداء">&nbsp;</button>' +
                    '</div>' +
                    '<div class="pm-window-composer__field">' +
                        '<textarea placeholder="اكتب رسالتك هنا" class="fl filw corner tbox pm-window-composer__input" style="direction:rtl;text-align:left;"></textarea>' +
                    '</div>' +
                    '<div class="pm-window-composer__tools pm-window-composer__tools--right">' +
                        '<button class="fa fa-send sndpm fl btn btn-primary pm-window-composer__send" title="إرسال">&nbsp;</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
}

function positionPmWindowToRight(id) {
    var win = $(".w" + id);
    if (!win.length) {
        return;
    }
    win.css({
        left: "auto",
        right: "12px",
        top: "1px"
    });
}

function openw(id, open) {
    var u = getuser(id);
    if (u == null) {
        return;
    }
    if ($("#c" + id).length == 0) {
        var uhh = $(uhtml);
        var ico = getico(u);
        var them = getico(u);
        if (ico != "") {
            uhh.find(".u-ico").attr("src", ico);
        }
        if (them != "") {
            uhh.find(".u-them").attr("src", them);
        }
        uhh.find(".u-msg").text("..");
        uhh.find(".uhash").text(u.idreg);
        uhh.find(".u-pic").css({
            "background-image": 'url("' + removegifpic(u.pic) + '")'
        });
        $("<div id='c" + id + "' onclick='' style='width:99%;padding: 2px;' class='cc noflow chroo   hand break'></div>").prependTo("#chats");
        $("#c" + id).append(uhh).append('<div onclick="wclose(\'' + id + '\')" style="margin-top: -30px;margin-right: 2px;" class="label border mini label-danger fr fa fa-times">ط­ط°ظپ</div>').find(".uzr").css("width", "100%").attr("onclick", "openw('" + id + "',true);").find(".u-msg").addClass("dots");
        var dod = createPmWindowTemplate();
        $(dod).addClass("w" + id);
        $(dod).find(".emo").addClass("emo" + id);
        $(dod).find(".giftpm").addClass("giftpm" + id);
        dod.find(".fa-user").click(function () {
            upro(id);
            $("#upro").css("z-index", "2002");
        });
        dod.find(".head .u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
        var uh = $(uhtml);
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        }
        if (them != "") {
            uh.find(".u-them").attr("src", them);
        }
        uh.find(".head .u-pic").css("width", "28px").css("height", "28px").css("margin-top", "-2px").parent().click(function () {
            upro(id);
        });
        uh.css("width", "70%").find(".u-msg").remove();
        $(dod).find(".uh").append(uh);
        $(dod).find(".d2").attr("id", "d2" + id);
        $(dod).find(".pm-window-body").css({
            height: "calc(100% - 74px)",
            maxHeight: "calc(100% - 74px)",
            minHeight: "0",
            overflow: "hidden"
        });
        $(dod).find(".pm-window-stage").css({
            minHeight: "0",
            overflow: "hidden"
        });
        $(dod).find(".pm-window-composer").css({
            width: "100%",
            display: "flex"
        });
        $(dod).find(".wc").click(function () {
            wclose(id);
        });
        $(dod).find(".fa-share-alt").click(function () {
            sendfile(id);
        });
        $(dod).find(".typ").hide();
        $(dod).find(".sndpm").click(function (e) {
            e.preventDefault();
            sendpm({
                data: {
                    uid: id
                }
            });
        });
        $(dod).find(".microphone").click(function () {
            StartRecorder(id);
        });
        $(dod).find(".pm-window-recorder__cancel").click(function () {
            StopRecorder(false);
        });
        $(dod).find(".pm-window-recorder__send").click(function () {
            StopRecorder(true);
        });
        $(dod).find(".call").click(function () {
            call(id);
        });
        $(dod).find(".videocall").click(function () {
            videoCall(id);
        });
        $(dod).find(".tbox").addClass("tbox" + id).keyup(function (e) {
            if (e.keyCode == 13) {
                e.preventDefault();
                sendpm({
                    data: {
                        uid: id
                    }
                });
            }
            if (updateTypingT) updateTyping(id);
        }).on("focus", function () {
            tbox = $(this).parent().parent().parent();
            tboxid = id;
            tboxl = -1;
        }).on("blur", function () {});
        var ubg = u.bg;
        if (ubg == "") {
            ubg = "#FAFAFA";
        }
        $(dod).find(".head").append(uhead());
        dod.find(".u-ico").attr("src", ico);
        $(".dad").append(dod);
        emopop(".emo" + id);
        pmgiftpop(".giftpm" + id, id);
        $(dod).find(".head .u-pic").css("background-image", "url('" + removegifpic(u.pic) + "')").css("width", "20px").css("height", "20px").parent().click(function () {
            upro(id);
            $("#upro").css("z-index", "2002");
        });
        $(dod).find(".head .u-topic").css("color", u.ucol).css("background-color", ubg).html(u.topic);
        $(dod).find(".pm-window-stage__hero-avatar").css("background-image", "url('" + removegifpic(u.pic) + "')");
        $(dod).find(".pm-window-stage__hero-name").css("color", u.ucol).html(u.topic);
        positionPmWindowToRight(id);
        $(dod).find(".head .phide").click(function () {
            $(dod).removeClass("active").hide();
        });
        $("#c" + id).find(".uzr").click(function () {
            $("#c" + id).removeClass("unread");
            msgs();
        });
        applyPmCallButtonState(id);
        updateu(id);
    }
    if (open) {
        $(".phide").trigger("click");
        $(".w" + id).css("display", "").addClass("active").show();
        positionPmWindowToRight(id);
        $(".pn2").hide();
        setTimeout(function () {
            fixSize(1);
            $(".w" + id).find(".d2").scrollTop($(".w" + id).find(".d2")[0].scrollHeight);
        }, 50);
        $("#dpnl").hide();
    } else {
        if ($(".w" + id).css("display") == "none") {
            $("#c" + id).addClass("unread");
        }
    }
    applyPmCallButtonState(id);
    msgs();
}

function endPmCall(id) {
    if (!socket || !socket.connected) {
        showPmCallNoticeDialog("ط§ظ„ط§طھطµط§ظ„", "ط؛ظٹط± ظ…طھطµظ„ ط¨ط§ظ„ط³ظٹط±ظپط±.");
        return;
    }
    var session = getPmCallSession(id, false);
    var callId = session && session.callId ? session.callId : "";
    cleanupPmCall(id, { preserveStatus: true });
    setPmCallStatus(id, "ended", {
        callId: callId
    });
    socket.emit("msg", {
        cmd: "calldone",
        data: {
            id: id,
            callId: callId
        }
    });
}

function call(id) {
    if (!socket || !socket.connected) {
        showPmCallNoticeDialog("ط§ظ„ط§طھطµط§ظ„", "ط؛ظٹط± ظ…طھطµظ„ ط¨ط§ظ„ط³ظٹط±ظپط±.");
        return;
    }
    var u = getuser(id);
    if (!u) {
        showPmCallNoticeDialog("ط§ظ„ظ…ط³طھط®ط¯ظ…", "ط§ظ„ظ…ط³طھط®ط¯ظ… ط؛ظٹط± ظ…ظˆط¬ظˆط¯.");
        return;
    }
    if (String(id) === String(myid || "")) {
        showPmCallNoticeDialog("ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©", "ظ„ط§ ظٹظ…ظƒظ†ظƒ ط¥ط¬ط±ط§ط، ظ…ظƒط§ظ„ظ…ط© ظ…ط¹ ظ†ظپط³ظƒ.");
        return;
    }
    var currentStatus = String(pmCallStatus[id] || "");
    if (currentStatus === "pending" || currentStatus === "incoming" || currentStatus === "connecting" || currentStatus === "active") {
        showPmDialogForCurrentState(id);
        return;
    }
    var callId = createPmCallId(id);
    setPmCallStatus(id, "pending", {
        callId: callId,
        role: "caller"
    });
    socket.emit("msg", {
        cmd: "call-request",
        data: {
            target: id,
            callId: callId
        }
    });
    showPmPendingCallDialog(id, u.topic);
}

function clearPmMediaElement(mediaEl) {
    if (!mediaEl || !mediaEl.length) {
        return;
    }
    try {
        mediaEl[0].pause();
    } catch (e) {}
    try {
        mediaEl[0].srcObject = null;
    } catch (e) {}
}

function getPmCallDialogMediaElement(selector) {
    var dialog = $("#pmCallDialog");
    if (!dialog.length) {
        return $();
    }
    return dialog.find(selector).first();
}

function setPmCallStatus(id, status, meta) {
    if (!id) {
        return;
    }
    if (status) {
        pmCallStatus[id] = status;
    } else {
        delete pmCallStatus[id];
    }
    if (meta && (meta.callId || meta.role || meta.mediaKind)) {
        var session = ensurePmCallSession(id, meta.callId || "");
        if (session) {
            if (meta.role) {
                session.role = String(meta.role);
            }
            if (meta.mediaKind) {
                session.mediaKind = normalizePmMediaKind(meta.mediaKind);
            } else if (!session.mediaKind) {
                session.mediaKind = "audio";
            }
        }
    }
    applyPmCallButtonState(id);
    syncPmCallDialogToStatus(id, status, meta || {});
    syncPmCallMediaStage(id);
}

function cleanupPmCall(id, options) {
    options = options || {};
    var session = getPmCallSession(id, false);
    if (session) {
        if (session.pc) {
            try {
                session.pc.onicecandidate = null;
                session.pc.ontrack = null;
                session.pc.onconnectionstatechange = null;
                session.pc.oniceconnectionstatechange = null;
                if (typeof session.pc.getTransceivers === "function") {
                    session.pc.getTransceivers().forEach(function (transceiver) {
                        try {
                            transceiver.stop();
                        } catch (e) {}
                    });
                }
                session.pc.close();
            } catch (e) {}
        }
        if (!options.keepLocalStream) {
            stopPmCallStream(session.localStream);
        }
        clearPmMediaElement(session.audioEl || $(".w" + id).find("audio.pm-call-remote"));
        clearPmMediaElement(session.remoteVideoEl || getPmCallDialogMediaElement("video.pm-call-remote-video"));
        clearPmMediaElement(session.localVideoEl || getPmCallDialogMediaElement("video.pm-call-local-video"));
        delete pmCallSessions[String(id)];
    }
    if (!options.preserveStatus) {
        delete pmCallStatus[String(id)];
    }
    applyPmCallButtonState(id);
    syncPmCallMediaStage(id);
}

function applyPmCallButtonState(id) {
    var win = $(".w" + id);
    var audioBtn = win.find(".call").first();
    var videoBtn = win.find(".videocall").first();
    if (!audioBtn.length && !videoBtn.length) {
        return;
    }
    var status = String(pmCallStatus[id] || "");
    var session = getPmCallSession(id, false);
    var mediaKind = normalizePmMediaKind(session && session.mediaKind ? session.mediaKind : "audio");
    var title = mediaKind === "video" ? "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ" : "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©";
    audioBtn.removeClass("btn-success btn-warning btn-danger btn-default btn-info");
    audioBtn.removeClass("fa-phone fa-phone-square fa-phone-slash");
    audioBtn.addClass("fa");
    videoBtn.removeClass("btn-success btn-warning btn-danger btn-default btn-info");
    videoBtn.removeClass("fa-video-camera fa-video");
    videoBtn.addClass("fa");
    switch (status) {
        case "pending":
            title = mediaKind === "video" ? "ط¬ط§ط±ظچ ط¥ط±ط³ط§ظ„ ط·ظ„ط¨ ظ…ظƒط§ظ„ظ…ط© ط§ظ„ظپظٹط¯ظٹظˆ" : "ط¬ط§ط±ظچ ط¥ط±ط³ط§ظ„ ط·ظ„ط¨ ط§ظ„ظ…ظƒط§ظ„ظ…ط© ط§ظ„طµظˆطھظٹط©";
            audioBtn.addClass("btn-warning fa-phone");
            videoBtn.addClass("btn-warning fa-video-camera");
            break;
        case "incoming":
            title = mediaKind === "video" ? "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ ظˆط§ط±ط¯ط©" : "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط© ظˆط§ط±ط¯ط©";
            audioBtn.addClass("btn-warning fa-phone");
            videoBtn.addClass("btn-warning fa-video-camera");
            break;
        case "connecting":
            title = mediaKind === "video" ? "ط¬ط§ط±ظٹ ط¨ط¯ط، ظ…ظƒط§ظ„ظ…ط© ط§ظ„ظپظٹط¯ظٹظˆ" : "ط¬ط§ط±ظٹ ط¨ط¯ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©";
            audioBtn.addClass("btn-warning fa-phone");
            videoBtn.addClass("btn-warning fa-video-camera");
            break;
        case "active":
            title = mediaKind === "video" ? "ط¥ظ†ظ‡ط§ط، ظ…ظƒط§ظ„ظ…ط© ط§ظ„ظپظٹط¯ظٹظˆ" : "ط¥ظ†ظ‡ط§ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط© ط§ظ„طµظˆطھظٹط©";
            audioBtn.addClass("btn-danger fa-phone");
            videoBtn.addClass("btn-danger fa-video-camera");
            break;
        case "rejected":
        case "ended":
            title = mediaKind === "video" ? "ط¥ط¹ط§ط¯ط© ظ…ظƒط§ظ„ظ…ط© ط§ظ„ظپظٹط¯ظٹظˆ" : "ط¥ط¹ط§ط¯ط© ط§ظ„ط§طھطµط§ظ„ ط§ظ„طµظˆطھظٹ";
            audioBtn.addClass("btn-default fa-phone");
            videoBtn.addClass("btn-default fa-video-camera");
            break;
        default:
            audioBtn.addClass("btn-success fa-phone").attr("title", "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©").attr("aria-label", "ظ…ظƒط§ظ„ظ…ط© طµظˆطھظٹط©");
            videoBtn.addClass("btn-info fa-video-camera").attr("title", "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ").attr("aria-label", "ظ…ظƒط§ظ„ظ…ط© ظپظٹط¯ظٹظˆ");
            syncPmCallMediaStage(id);
            return;
    }
    audioBtn.attr("title", title);
    audioBtn.attr("aria-label", title);
    videoBtn.attr("title", title);
    videoBtn.attr("aria-label", title);
    syncPmCallMediaStage(id);
}

function showPmCallError(err, mediaKind) {
    var kind = normalizePmMediaKind(mediaKind || "audio");
    var deviceLabel = kind === "video" ? "ط§ظ„ظƒط§ظ…ظٹط±ط§ ظˆط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ†" : "ط§ظ„ظ…ظٹظƒط±ظˆظپظˆظ†";
    var callLabel = getPmCallLabel(kind);
    var code = String((err && (err.name || err.code)) || "");
    if (code === "NotAllowedError" || code === "PermissionDeniedError" || code === "SecurityError") {
        showPmCallNoticeDialog("ط¥ط°ظ† " + deviceLabel, "طھظ… ط±ظپط¶ ط¥ط°ظ† " + deviceLabel + ". ط§ط³ظ…ط­ ظ„ظ„ظ…طھطµظپط­ ط¨ط§ط³طھط®ط¯ط§ظ… " + deviceLabel + " ط«ظ… ط£ط¹ط¯ ط§ظ„ظ…ط­ط§ظˆظ„ط©.");
        return;
    }
    if (code === "NotFoundError" || code === "DevicesNotFoundError") {
        showPmCallNoticeDialog(deviceLabel, "طھط¹ط°ط± ط§ظ„ط¹ط«ظˆط± ط¹ظ„ظ‰ " + deviceLabel + " ظ…طھطµظ„ ط¨ط§ظ„ط¬ظ‡ط§ط².");
        return;
    }
    showPmCallNoticeDialog("طھط¹ط°ط± ط¨ط¯ط، ط§ظ„ظ…ظƒط§ظ„ظ…ط©", "طھط¹ط°ط± ط¨ط¯ط، " + callLabel + " ط§ظ„ط¢ظ†. ط­ط§ظˆظ„ ظ…ط±ط© ط£ط®ط±ظ‰.");
}

function ensurePmLocalStream(id, callId, mediaKind) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return Promise.reject(new Error("missing-session"));
    }
    var kind = normalizePmMediaKind(mediaKind || session.mediaKind || "audio");
    session.mediaKind = kind;
    if (session.localStream && typeof session.localStream.getTracks === "function") {
        var activeTracks = session.localStream.getTracks().filter(function (track) {
            return track && track.readyState !== "ended";
        });
        var hasVideoTrack = activeTracks.some(function (track) {
            return track.kind === "video";
        });
        if (activeTracks.length && (kind === "audio" || hasVideoTrack)) {
            return Promise.resolve(session.localStream);
        }
        stopPmCallStream(session.localStream);
        session.localStream = null;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
        return Promise.reject(new Error("unsupported-media-devices"));
    }
    return navigator.mediaDevices.getUserMedia(getPmCallConstraints(kind)).then(function (stream) {
        session.localStream = stream;
        syncPmCallMediaStage(id);
        return stream;
    });
}

function ensurePmPeerConnection(id, callId) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return null;
    }
    if (session.pc) {
        return session.pc;
    }
    if (typeof RTCPeerConnection !== "function") {
        showPmCallNoticeDialog(getPmCallLabel(session.mediaKind), "ظ…طھطµظپط­ظƒ ظ„ط§ ظٹط¯ط¹ظ… ظ…ظƒط§ظ„ظ…ط§طھ WebRTC ط§ظ„ظ…ط¨ط§ط´ط±ط©.");
        return null;
    }
    var pc = new RTCPeerConnection({
        iceServers: getPmCallIceServers()
    });
    session.pc = pc;
    session.audioEl = ensurePmRemoteAudio(id);
    session.remoteVideoEl = ensurePmRemoteVideo(id);
    session.localVideoEl = ensurePmLocalPreview(id);
    pc.onicecandidate = function (event) {
        if (!event || !event.candidate) {
            return;
        }
        sendPmCallSignal(id, session.callId, "ice", {
            candidate: event.candidate
        });
    };
    pc.ontrack = function (event) {
        if (!event || !event.streams || !event.streams[0]) {
            return;
        }
        session.remoteStream = event.streams[0];
        if (typeof session.remoteStream.getVideoTracks === "function" && session.remoteStream.getVideoTracks().length) {
            session.mediaKind = "video";
            session.remoteVideoMuted = false;
            bindPmRemoteVideoTrackState(id);
        } else {
            session.remoteVideoMuted = true;
        }
        if (normalizePmMediaKind(session.mediaKind) === "video") {
            session.remoteVideoEl = session.remoteVideoEl || ensurePmRemoteVideo(id);
            clearPmMediaElement(session.audioEl || ensurePmRemoteAudio(id));
            if (session.remoteVideoEl && session.remoteVideoEl.length) {
                try {
                    session.remoteVideoEl[0].srcObject = session.remoteStream;
                } catch (e) {}
                try {
                    session.remoteVideoEl[0].play().catch(function () {});
                } catch (e) {}
            }
        } else {
            session.audioEl = session.audioEl || ensurePmRemoteAudio(id);
            if (session.audioEl && session.audioEl.length) {
                try {
                    session.audioEl[0].srcObject = session.remoteStream;
                } catch (e) {}
                try {
                    session.audioEl[0].play().catch(function () {});
                } catch (e) {}
            }
        }
        syncPmCallMediaStage(id);
        setPmCallStatus(id, "active", {
            callId: session.callId,
            role: session.role,
            mediaKind: session.mediaKind
        });
    };
    var syncState = function () {
        var state = String(pc.connectionState || pc.iceConnectionState || "");
        if (state === "connected" || state === "completed") {
            setPmCallStatus(id, "active", {
                callId: session.callId,
                role: session.role,
                mediaKind: session.mediaKind
            });
            return;
        }
        if (state === "connecting") {
            setPmCallStatus(id, "connecting", {
                callId: session.callId,
                role: session.role,
                mediaKind: session.mediaKind
            });
            return;
        }
        if (state === "failed" || state === "closed") {
            handlePmCallEnded(id, {
                callId: session.callId,
                role: session.role,
                silent: true
            });
        }
    };
    pc.onconnectionstatechange = syncState;
    pc.oniceconnectionstatechange = syncState;
    syncPmCallMediaStage(id);
    return pc;
}

async function startPmCallOffer(id, callId, mediaKind) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return;
    }
    session.role = "caller";
    session.mediaKind = normalizePmMediaKind(mediaKind || session.mediaKind || "audio");
    setPmCallStatus(id, "connecting", {
        callId: session.callId,
        role: session.role,
        mediaKind: session.mediaKind
    });
    try {
        openw(id, true);
        var stream = await ensurePmLocalStream(id, session.callId, session.mediaKind);
        var pc = ensurePmPeerConnection(id, session.callId);
        if (!pc) {
            return;
        }
        addLocalStreamToPmPeer(id, stream);
        syncPmCallMediaStage(id);
        var offer = await pc.createOffer({
            offerToReceiveAudio: true,
            offerToReceiveVideo: session.mediaKind === "video"
        });
        await pc.setLocalDescription(offer);
        sendPmCallSignal(id, session.callId, "offer", {
            sdp: pc.localDescription
        });
    } catch (err) {
        cleanupPmCall(id, { preserveStatus: true });
        setPmCallStatus(id, "ended", {
            callId: session.callId,
            role: session.role,
            mediaKind: session.mediaKind
        });
        showPmCallError(err, session.mediaKind);
    }
}

async function handlePmCallOffer(id, callId, remoteSdp) {
    var session = ensurePmCallSession(id, callId);
    if (!session) {
        return;
    }
    session.role = "callee";
    session.mediaKind = normalizePmMediaKind(session.mediaKind || "audio");
    setPmCallStatus(id, "connecting", {
        callId: session.callId,
        role: session.role,
        mediaKind: session.mediaKind
    });
    try {
        openw(id, true);
        var stream = await ensurePmLocalStream(id, session.callId, session.mediaKind);
        var pc = ensurePmPeerConnection(id, session.callId);
        if (!pc) {
            return;
        }
        remoteSdp = normalizePmSessionDescription(remoteSdp);
        if (!remoteSdp) {
            throw new Error("invalid-offer");
        }
        addLocalStreamToPmPeer(id, stream);
        syncPmCallMediaStage(id);
        await pc.setRemoteDescription(remoteSdp);
        flushPmPendingCandidates(id);
        var answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        sendPmCallSignal(id, session.callId, "answer", {
            sdp: pc.localDescription
        });
    } catch (err) {
        cleanupPmCall(id, { preserveStatus: true });
        setPmCallStatus(id, "ended", {
            callId: session.callId,
            role: session.role,
            mediaKind: session.mediaKind
        });
        showPmCallError(err, session.mediaKind);
    }
}

function startPmCallRequest(id, mediaKind) {
    if (!socket || !socket.connected) {
        showPmCallNoticeDialog("ط§ظ„ط§طھطµط§ظ„", "ط؛ظٹط± ظ…طھطµظ„ ط¨ط§ظ„ط³ظٹط±ظپط±.");
        return;
    }
    var kind = normalizePmMediaKind(mediaKind || "audio");
    var u = getuser(id);
    if (!u) {
        showPmCallNoticeDialog("ط§ظ„ظ…ط³طھط®ط¯ظ…", "ط§ظ„ظ…ط³طھط®ط¯ظ… ط؛ظٹط± ظ…ظˆط¬ظˆط¯.");
        return;
    }
    if (String(id) === String(myid || "")) {
        showPmCallNoticeDialog(getPmCallLabel(kind), "ظ„ط§ ظٹظ…ظƒظ†ظƒ ط¥ط¬ط±ط§ط، ظ…ظƒط§ظ„ظ…ط© ظ…ط¹ ظ†ظپط³ظƒ.");
        return;
    }
    var currentStatus = String(pmCallStatus[id] || "");
    if (currentStatus === "pending" || currentStatus === "incoming" || currentStatus === "connecting" || currentStatus === "active") {
        showPmDialogForCurrentState(id);
        return;
    }
    var callId = createPmCallId(id);
    setPmCallStatus(id, "pending", {
        callId: callId,
        role: "caller",
        mediaKind: kind
    });
    socket.emit("msg", {
        cmd: "call-request",
        data: {
            target: id,
            callId: callId,
            mediaKind: kind
        }
    });
    showPmPendingCallDialog(id, u.topic, kind);
}

function call(id) {
    startPmCallRequest(id, "audio");
}

function videoCall(id) {
    startPmCallRequest(id, "video");
}

window.__appRealOnVoiceNote = onvnot;
window.__appRealOpenWindow = openw;
window.__setPmCallStatus = setPmCallStatus;
window.__startPmCallOffer = startPmCallOffer;
window.__handlePmCallSignal = handlePmCallSignal;
window.__handlePmCallEnded = handlePmCallEnded;
window.__cleanupPmCall = cleanupPmCall;
window.__applyPmCallButtonState = applyPmCallButtonState;
window.__startPmVideoCall = videoCall;
window.__showPmIncomingCallDialog = showPmIncomingCallDialog;
window.__showPmConnectingCallDialog = showPmConnectingCallDialog;
window.__showPmActiveCallDialog = showPmActiveCallDialog;
window.__showPmCallNoticeDialog = showPmCallNoticeDialog;
window.__showPmDialogForCurrentState = showPmDialogForCurrentState;
window.__appPmUiReady = true;
})();

