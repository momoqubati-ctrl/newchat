var pendingWallMsgAcks = Object.create(null);
var WALL_PENDING_ECHO_DELAY_MS = 350;

function createWallMessageTraceMeta(msg, link) {
    var cid = "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    pendingWallMsgAcks[cid] = {
        msg: String(msg || ""),
        link: String(link || ""),
        el: null
    };
    return {
        _cid: cid,
        _cts: Date.now()
    };
}

function renderPendingWallLocalEcho(msg, link, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    var pendingMsg = String(msg || "");
    if (link) {
        pendingMsg += ' <a href="' + link + '" target="_blank" class="uplink">' + link + "</a>";
    }
    pendingMsg = '<span class="wall-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>' + pendingMsg;
    var rendered = AddMsg(".d2bc", {
        _cid: traceMeta._cid,
        uid: myid,
        topic: me && me.topic ? me.topic : "",
        pic: me && me.pic ? me.pic : "",
        ucol: me && me.ucol ? me.ucol : "#000",
        bg: me && me.bg ? me.bg : "",
        mcol: me && me.mcol ? me.mcol : "",
        msg: pendingMsg,
        t: Date.now(),
        bid: "pending_" + traceMeta._cid,
        bcc: JSON.stringify([]),
        likes: JSON.stringify([]),
        like2_count: 0,
        numb: 1,
        lid: me && me.lid ? me.lid : ""
    });
    if (rendered && rendered.length) {
        rendered.addClass("wall-local-pending").attr("data-cid", traceMeta._cid);
        if (pendingWallMsgAcks[traceMeta._cid]) {
            pendingWallMsgAcks[traceMeta._cid].el = rendered;
        }
    }
}

function removePendingWallLocalEcho(cid) {
    var pending = pendingWallMsgAcks[cid];
    if (pending && pending.delayId) {
        clearTimeout(pending.delayId);
    }
    if (pending && pending.timeoutId) {
        clearTimeout(pending.timeoutId);
    }
    if (pending && pending.el && pending.el.length) {
        pending.el.remove();
    } else {
        $(".wall-local-pending[data-cid='" + cid + "']").remove();
    }
    delete pendingWallMsgAcks[cid];
}

function resolvePendingWallLocalEcho(data) {
    if (data && data._cid && pendingWallMsgAcks[data._cid]) {
        return data._cid;
    }
    return null;
}

function markPendingWallLocalEchoFailed(cid) {
    var pending = pendingWallMsgAcks[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    pending.el.css({
        border: "1px solid #d9534f"
    });
    pending.el.find(".u-msg").append('<div class="wall-local-failed" style="margin-top:4px;color:#b94a48;font-size:11px;">تعذر تأكيد الإرسال من السيرفر</div>');
}

function renderPendingWallLocalEcho(msg, link, traceMeta) {
    var pending = pendingWallMsgAcks[traceMeta._cid];
    if (!pending) {
        return;
    }
    pending.delayId = setTimeout(function () {
        var currentPending = pendingWallMsgAcks[traceMeta._cid];
        if (!currentPending) {
            return;
        }
        var me = typeof getuser === "function" ? getuser(myid) : null;
        var pendingMsg = String(msg || "");
        if (link) {
            pendingMsg += ' <a href="' + link + '" target="_blank" class="uplink">' + link + "</a>";
        }
        pendingMsg = '<span class="wall-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="ط¨ط§ظ†طھط¸ط§ط± طھط£ظƒظٹط¯ ط§ظ„ط³ظٹط±ظپط±"></i></span>' + pendingMsg;
        var rendered = AddMsg(".d2bc", {
            _cid: traceMeta._cid,
            uid: myid,
            topic: me && me.topic ? me.topic : "",
            pic: me && me.pic ? me.pic : "",
            ucol: me && me.ucol ? me.ucol : "#000",
            bg: me && me.bg ? me.bg : "",
            mcol: me && me.mcol ? me.mcol : "",
            msg: pendingMsg,
            t: Date.now(),
            bid: "pending_" + traceMeta._cid,
            bcc: JSON.stringify([]),
            likes: JSON.stringify([]),
            like2_count: 0,
            numb: 1,
            lid: me && me.lid ? me.lid : ""
        });
        if (rendered && rendered.length) {
            rendered.addClass("wall-local-pending").attr("data-cid", traceMeta._cid);
            currentPending.el = rendered;
        }
        currentPending.delayId = null;
    }, WALL_PENDING_ECHO_DELAY_MS);
    pending.timeoutId = setTimeout(function () {
        markPendingWallLocalEchoFailed(traceMeta._cid);
    }, 15000);
}

function sendbc(wfile) {
    if (wfile) {
        pickedfile = null;
        sendfile("d2bc", function () {
            var msg = $(".tboxbc").val();
            $(".tboxbc").val("");
            var link = pickedfile;
            pickedfile = "";
            if ((msg == "%0A" || msg == "%0a" || msg == "" || msg == "\n") && (link == "" || link == null)) {
                return;
            }
          if(msg ==""){
            var traceMeta = createWallMessageTraceMeta(msg, link);
            renderPendingWallLocalEcho(msg, link, traceMeta);
            send("bc", {
                msg: toEnglishDigits(msg),
                link: link,
                _cid: traceMeta._cid,
                _cts: traceMeta._cts
            });
          }else{
            var traceMeta2 = createWallMessageTraceMeta(msg, link);
            renderPendingWallLocalEcho(msg, link, traceMeta2);
            send("bc2", {
                msg: toEnglishDigits(msg),
                link: link,
                _cid: traceMeta2._cid,
                _cts: traceMeta2._cts
            });
          }
           
            return;
        });
        return;
    } else {
        pickedfile = null;
    }
    var msg = $(".tboxbc").val();
    $(".tboxbc").val("");
    var link = pickedfile;
    pickedfile = "";
    if ((msg == "%0A" || msg == "%0a" || msg == "" || msg == "\n") && (link == "" || link == null)) {
        return;
    }
    var traceMeta3 = createWallMessageTraceMeta(msg, link);
    renderPendingWallLocalEcho(msg, link, traceMeta3);
    send("bc", {
        msg: toEnglishDigits(msg),
        link: link,
        _cid: traceMeta3._cid,
        _cts: traceMeta3._cts
    });
}

function pmsg1() {
    var ht = $("#mnot");
    ht.find(".rsave").show().off().click(function () {
        ht.modal("hide");
        var m = ht.find("textarea").val();
        if (m == "" || m == null) {
            return;
        }
        m = m.split("\n").join(" ");
        if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
            return;
        }
        if (ht.find(".ispp").is(":checked")) {
            send("ppmsghide", {
                msg: m
            });
        } else {
            send("pmsghide", {
                msg: m
            });
        }
    });
    ht.modal({
        backdrop: "static",
        title: "ffff"
    });
    if (power.publicmsg == 0) {
        ht.find(".ispp").attr("disabled", true).prop("checked", false);
    } else {
        ht.find(".ispp").attr("disabled", false).prop("checked", false);
    }
    ht.find("textarea").val("");
}

function sendstor(wfile) {

    var typ = '';
    var msg = $(".tboxbc").val().split('\n').join('');
    if (msg.includes("script")) {
        $(".tboxbc").val("");
        msg = "محاولة اختراق"
    }
    if (wfile) {
        pickedfile = null;
        sendfile('d2bc2', function () {
            var msg = $(".tboxbc").val().split('script').join('');

            $(".tboxbc").val('');
            var link = pickedfile;
            var xxxc = link.split('.').pop();
            if (xxxc == "mp4" || xxxc == "mov" || xxxc == "wmv") {
                typ = 'video';
            } else {
                typ = 'photo';
            }
            pickedfile = '';
            if ((msg == "%0A" || msg == "%0a" || msg == '' || msg == '\n') && (link == '' || link == null)) {
                return;
            }
            send('stori', {
                msg: toEnglishDigits(msg),
                type: typ,
                link: link || ""
            })
            return;
        });
    } else {
        pickedfile = null;
    }
    var mt = myBoot.msg.t - new Date().getTime();
    if (myBoot.msg.msg === msg) {
        $(".tboxbc").val("");
        if (mt > 0)
            return;
        myBoot.msg.t = new Date().getTime() + 1200;
    } else {
        myBoot.msg.t = new Date().getTime() + 1500;
        myBoot.msg.msg = msg;
    }
    $(".tboxbc").val('');
    var link = pickedfile;
    var xxxc = link.split('.').pop();
    if (xxxc == "mp4" || xxxc == "mov" || xxxc == "wmv") {
        typ = 'video';
    } else {
        typ = 'photo';
    }
    pickedfile = '';
    if ((msg == "%0A" || msg == "%0a" || msg == '' || msg == '\n') && (link == '' || link == null)) {
        return;
    }
    send('stori', {
        msg: toEnglishDigits(msg),
        type: typ,
        link: link || ""
    })
    strin = strin + msg;
    var len = strin.length;
    if (len > 200) {

        send('evu', {
            stri: len,
            id: myid
        })
        strin = "";
    }
}

function pmsg() {
    var ht = $("#mnot");
    ht.find(".rsave").show().off().click(function () {
        ht.modal("hide");
        var m = ht.find("textarea").val();
        if (m == "" || m == null) {
            return;
        }
        m = m.split("\n").join(" ");
        if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
            return;
        }
        if (ht.find(".ispp").is(":checked")) {
            send("ppmsg", {
                msg: m
            });
        } else {
            send("pmsg", {
                msg: m
            });
        }
    });
    ht.modal({
        backdrop: "static",
        title: "ffff"
    });
    if (power.publicmsg == 0) {
        ht.find(".ispp").attr("disabled", true).prop("checked", false);
    } else {
        ht.find(".ispp").attr("disabled", false).prop("checked", false);
    }
    ht.find("textarea").val("");
}

window.removePendingWallLocalEcho = removePendingWallLocalEcho;
window.resolvePendingWallLocalEcho = resolvePendingWallLocalEcho;
window.__sendbcDeferredLoader = sendbc;
window.__pmsg1DeferredLoader = pmsg1;
window.__sendstorDeferredLoader = sendstor;
window.__pmsgDeferredLoader = pmsg;
window.__appSendWallReady = true;
