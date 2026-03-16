var pendingPmLocalEchoes = Object.create(null);

function createPmTraceMeta(uid, msg) {
    var cid = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    pendingPmLocalEchoes[cid] = {
        uid: String(uid || ""),
        msg: String(msg || "")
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
    }
}

function removePendingPmLocalEcho(cid) {
    $(".pm-local-pending[data-cid='" + cid + "']").remove();
    delete pendingPmLocalEchoes[cid];
}

function resolvePendingPmLocalEcho(data) {
    if (data && data._cid && pendingPmLocalEchoes[data._cid]) {
        return data._cid;
    }
    if (!data || String(data.uid || "") !== String(myid || "")) {
        return null;
    }
    var keys = Object.keys(pendingPmLocalEchoes);
    for (var i = 0; i < keys.length; i++) {
        var cid = keys[i];
        var item = pendingPmLocalEchoes[cid];
        if (!item) continue;
        if (String(item.uid) === String(data.pm || "") && String(item.msg) === String(data.msg || "").replace(/<[^>]+>/g, "")) {
            return cid;
        }
    }
    return null;
}

function sendpm(d) {
    if (ismuted(getuser(d.data.uid))) {
        alert("لا يمكنك الدردشه مع شخص قمت بـ تجاهله\nيرجى إلغاء التجاهل");
        return;
    }
    var m = $(".tbox" + d.data.uid).val();
    $(".tbox" + d.data.uid).val("");
    $(".tbox" + d.data.uid).focus();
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
