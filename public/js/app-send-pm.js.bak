var pendingPmLocalEchoes = Object.create(null);
var PM_PENDING_ECHO_DELAY_MS = 350;

function createPmTraceMeta(uid, msg) {
    var cid = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    pendingPmLocalEchoes[cid] = {
        uid: String(uid || ""),
        msg: String(msg || ""),
        el: null
    };
    return {
        _cid: cid,
        _cts: Date.now()
    };
}

function renderPendingPmLocalEcho(targetId, msg, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    var rendered = AddMsg("#d2" + targetId, {
        _cid: traceMeta._cid,
        uid: myid,
        topic: me && me.topic ? me.topic : "",
        pic: me && me.pic ? me.pic : "",
        ucol: me && me.ucol ? me.ucol : "#000",
        bg: me && me.bg ? me.bg : "",
        mcol: me && me.mcol ? me.mcol : "",
        msg: '<span class="pm-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>' + toEnglishDigits(msg),
        t: Date.now(),
        pm: targetId
    });
    if (rendered && rendered.length) {
        rendered.addClass("pm-local-pending").attr("data-cid", traceMeta._cid);
        if (pendingPmLocalEchoes[traceMeta._cid]) {
            pendingPmLocalEchoes[traceMeta._cid].el = rendered;
        }
    }
}

function removePendingPmLocalEcho(cid) {
    var pending = pendingPmLocalEchoes[cid];
    if (pending && pending.delayId) {
        clearTimeout(pending.delayId);
    }
    if (pending && pending.timeoutId) {
        clearTimeout(pending.timeoutId);
    }
    if (pending && pending.el && pending.el.length) {
        pending.el.remove();
    } else {
        $(".pm-local-pending[data-cid='" + cid + "']").remove();
    }
    delete pendingPmLocalEchoes[cid];
}

function resolvePendingPmLocalEcho(data) {
    if (data && data._cid && pendingPmLocalEchoes[data._cid]) {
        return data._cid;
    }
    return null;
}

function markPendingPmLocalEchoFailed(cid) {
    var pending = pendingPmLocalEchoes[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    pending.el.css({
        border: "1px solid #d9534f"
    });
    pending.el.find(".u-msg").append('<div class="pm-local-failed" style="margin-top:4px;color:#b94a48;font-size:11px;">تعذر تأكيد الإرسال من السيرفر</div>');
}

function renderPendingPmLocalEcho(targetId, msg, traceMeta) {
    var pending = pendingPmLocalEchoes[traceMeta._cid];
    if (!pending) {
        return;
    }
    pending.delayId = setTimeout(function () {
        var currentPending = pendingPmLocalEchoes[traceMeta._cid];
        if (!currentPending) {
            return;
        }
        var me = typeof getuser === "function" ? getuser(myid) : null;
        var rendered = AddMsg("#d2" + targetId, {
            _cid: traceMeta._cid,
            uid: myid,
            topic: me && me.topic ? me.topic : "",
            pic: me && me.pic ? me.pic : "",
            ucol: me && me.ucol ? me.ucol : "#000",
            bg: me && me.bg ? me.bg : "",
            mcol: me && me.mcol ? me.mcol : "",
            msg: '<span class="pm-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="ط¨ط§ظ†طھط¸ط§ط± طھط£ظƒظٹط¯ ط§ظ„ط³ظٹط±ظپط±"></i></span>' + toEnglishDigits(msg),
            t: Date.now(),
            pm: targetId
        });
        if (rendered && rendered.length) {
            rendered.addClass("pm-local-pending").attr("data-cid", traceMeta._cid);
            currentPending.el = rendered;
        }
        currentPending.delayId = null;
    }, PM_PENDING_ECHO_DELAY_MS);
    pending.timeoutId = setTimeout(function () {
        markPendingPmLocalEchoFailed(traceMeta._cid);
    }, 15000);
}

function sendpm(d) {
    if (ismuted(getuser(d.data.uid))) {
        alert("لا يمكنك الدردشه مع شخص قمت بـ تجاهله\nيرجى إلغاء التجاهل");
        return;
    }
    var m = $(".tbox" + d.data.uid).val();
    $(".tbox" + d.data.uid).val("");
    $(".tbox" + d.data.uid).focus();
    if (typeof window.__appRuntimeSyncLegacyPmTypingState === "function") {
        window.__appRuntimeSyncLegacyPmTypingState(true);
    }
    if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
        return;
    }
    var traceMeta = createPmTraceMeta(d.data.uid, m);
    renderPendingPmLocalEcho(d.data.uid, m, traceMeta);
    send("pm", {
        msg: toEnglishDigits(m),
        id: d.data.uid,
        _cid: traceMeta._cid,
        _cts: traceMeta._cts
    });
}

window.removePendingPmLocalEcho = removePendingPmLocalEcho;
window.resolvePendingPmLocalEcho = resolvePendingPmLocalEcho;
window.__appSendPmReady = true;
