(function () {
function getRoomMessageThemeMode() {
    var raw = String((window.ROOM_MESSAGE_THEME || "classic")).trim().toLowerCase();
    return raw === "bubble" ? "bubble" : "classic";
}

function shouldUseBubbleMessageTheme(wid, data) {
    if (getRoomMessageThemeMode() !== "bubble") {
        return false;
    }
    if (String(wid || "") !== "#d2") {
        return false;
    }
    if (!data || data.bid != null) {
        return false;
    }
    if (String(data.class || "").indexOf("hmsg") !== -1) {
        return false;
    }
    return true;
}

function applyBubbleMessageTheme(msg) {
    if (!msg || !msg.length) {
        return;
    }
    var msgPic = msg.find(".u-pic");
    var msgAgo = msg.find(".tago");
    var msgReply = msg.find(".u-rply");
    var msgMeta = msg.children(".uzr.fl").first();
    var msgBody = msg.find(".u-msg").first();
    var msgTopic = msg.find(".u-topic").first();
    var msgIcon = msg.find(".u-ico").first();
    var mainWrap = msg.children(".room-msg-theme-bubble-main").first();
    if (!mainWrap.length) {
        mainWrap = $("<div class='room-msg-theme-bubble-main'></div>");
        if (msgPic.length) {
            mainWrap.append(msgPic);
        }
        if (msgMeta.length) {
            mainWrap.append(msgMeta);
        }
        if (msgReply.length) {
            msgReply.after(mainWrap);
        } else {
            msg.append(mainWrap);
        }
    }
    msgMeta = mainWrap.children(".uzr.fl").first();
    var headRow = msgMeta.find("> div.fl").first();
    if (msgAgo.length && headRow.length && msgAgo.parent()[0] !== headRow[0]) {
        msgAgo.prependTo(headRow);
    }
    msgMeta.children("br").first().remove();
    msg.addClass("room-msg-theme-bubble");
    setImportantStyles(msg, {
        display: "block",
        width: "100%",
        "min-height": "0",
        "padding-top": "8px",
        "padding-bottom": "8px",
        "padding-right": "0",
        "padding-left": "0",
        "background-color": "transparent",
        border: "0",
        "box-shadow": "none"
    });
    setImportantStyles(mainWrap, {
        display: "flex",
        "align-items": "flex-start",
        gap: "10px",
        width: "100%",
        direction: "ltr"
    });
    setImportantStyles(msgPic, {
        float: "none",
        display: "block",
        width: "58px",
        height: "58px",
        "min-width": "58px",
        "max-width": "58px",
        margin: "0",
        flex: "0 0 58px",
        "border-radius": "50%",
        overflow: "hidden",
        "background-size": "cover",
        "background-position": "center center"
    });
    setImportantStyles(msgMeta, {
        width: "auto",
        margin: "0",
        padding: "0",
        overflow: "visible"
    });
    setImportantStyles(headRow, {
        display: "flex",
        "align-items": "center",
        "justify-content": "flex-start",
        gap: "6px",
        width: "100%",
        float: "none",
        "flex-wrap": "wrap",
        margin: "0"
    });
    setImportantStyles(msgAgo, {
        float: "none",
        margin: "0 0 0 2px",
        padding: "0",
        color: "#8d95a5",
        "font-size": "11px",
        order: "-1"
    });
    setImportantStyles(msgIcon, {
        margin: "0 0 0 2px"
    });
    setImportantStyles(msgTopic, {
        display: "inline-flex",
        "align-items": "center",
        float: "none",
        padding: "0 2px",
        margin: "0",
        "max-width": "none",
        "white-space": "normal",
        overflow: "visible",
        "text-overflow": "clip"
    });
    setImportantStyles(msgBody, {
        display: "inline-block",
        float: "none",
        clear: "both",
        margin: "8px 0 0 0",
        padding: "12px 18px",
        "min-width": "170px",
        "max-width": "min(100%, 320px)",
        background: "linear-gradient(180deg,#0e9d42,#0b8c39)",
        color: "#ffffff",
        "font-weight": "700",
        "font-size": "16px",
        "text-align": "center",
        "line-height": "1.8",
        "border-radius": "18px",
        "box-shadow": "inset -3px 0 0 #f04452, 0 12px 22px rgba(11,140,57,.18)"
    });
    if (msgReply.length && $.trim(msgReply.text())) {
        setImportantStyles(msgReply, {
            display: "block",
            float: "none",
            width: "100%",
            margin: "0 0 8px 0",
            padding: "8px 12px",
            "background-color": "#f7fafc",
            "border-radius": "14px",
            border: "1px solid #e3e8ef"
        });
    }
}

function AddMsg(wid, data, options) {
    options = options || {};

    if (wid == "stor") {


        return
    }
    var msg = $(umsg);
    var msgPic = msg.find(".u-pic");
    var msgAgo = msg.find(".tago");
    var msgTopic = msg.find(".u-topic");
    var msgReply = msg.find(".u-rply");
    var msgBody = msg.find(".u-msg");
    var msgIcon = msg.find(".u-ico");
    var u = getuser(data.uid);
    msgPic.css("background-image", 'url("' + removegifpic(data.pic) + '")').attr("onclick", `upro('${data.uid}');`);
    msgAgo.attr("ago", data.t);
    msgTopic.html(data.topic).css("color", data.ucol);
    if (data.reply) {
        msg.css("background", "aliceblue");
        msgReply.css("display", "block");
        msgReply.html('<div class="grid-container" style="margin-left:0px;border-radius:0px;border-left:4px solid cornflowerblue">' +
            '<div class="item3" style="text-align:left">' +
            data.reply.topic +
            "</div>" +
            '<div class="item5" style="text-align:left">' +
            data.reply.msg +
            "</div>" +
            '<hr style="margin:0;"></div>');
    }
    data.msg = emo(data.msg);
    var normalizedMsg = typeof data.msg === "string" ? data.msg.replace(/\n/g, "") : "";
    var yt = normalizedMsg.indexOf("youtu") !== -1 ? ytVidId(normalizedMsg) : [];
    if (yt.length > 1 && wid != "#d2") {
        data.msg = data.msg.replace(yt[1], "<button onclick='ytube(\"https://www.youtube.com/embed/" +
            yt[0] +
            "\",this);' style='font-size:40px!important;width:100%;max-width:200px;' class='btn fa fa-youtube'><img style='width:80px;' alt='[YouTube]' onerror='$(this).parent().remove();' src='https://img.youtube.com/vi/" +
            yt[0] +
            "/0.jpg' ></button>");
    }
    if (data.brbWinner) {
        data.msg = renderBrbWinnerMarkup(data.brbWinner, data.msg || "فائز بوت برب");
    }
    msgBody.html(data.msg).css("color", data.mcol);
    if (data.class != null) {
        msg.addClass(data.class);
    }
    msg.addClass("mm");
    if (u != null) {
        var ico = getico(u);
        if (ico != "") {
            msgIcon.attr("src", ico);
        }
        msgTopic.css({
            color: u.ucol,
            "background-color": u.bg
        });
    } else {
        msgIcon.remove();
        msgTopic.css({
            color: data.ucol || "#000",
            "background-color": data.bg || ""
        });
    }
    applySiteBadgeInline(msg, u);
    applyOwnerBadgeInline(msg, u);
    if (shouldUseBubbleMessageTheme(wid, data)) {
        applyBubbleMessageTheme(msg);
    }
    var isbc = wid == ".d2bc";
    if (data.bid != null) {
        msg.find('.uzr').css('width', '78%')
        msg.css({
            width: "100%"
        });
        msg.addClass("bid" + data.bid);
        var vxsa = parseArrayPayload(data.bcc);
        var liks = parseArrayPayload(data.likes);
        if (power.delbc || data.lid == getuser(myid).lid) {
            msg.append('<a id="remove" onclick="send(\'delbc\',{bid:\'' + data.bid + '\'})" style="padding:1px;padding-left:3px;border:2px solid #b01813;background-color:#b01813 !important;border-radius:6px;margin:1px 0 0 1px;" class="btn minix btn-primary fa fa-times ' + (dbcb == false ? "fl" : "fr") + '">&nbsp;</a>');
        }
        var initialLikeCount = resolveWallHeartCount(data, liks);
        msg.append("<a id='like' onclick=\"return wallLikeClick(this,'" + data.bid + "',2,event)\" style=\"padding: 2px;border: 2px solid #d9534f;background: #d9534f;border-radius: 4px;margin: 1px 3px 0 1px;\" class=\"like2 btn minix btn-danger fa fa-heart fr\">" + (initialLikeCount > 0 ? initialLikeCount : "&nbsp;") + "</a>");
        msg.append('<a id="giftbc" tabindex="0" onclick="wallGiftPop(this,\'' + (data.lid || "") + '\',\'' + (data.uid || "") + '\',event);return false;" style="padding:2px;border:2px solid #3d8b5f;background:#3d8b5f !important;border-radius:5px;margin:1px 0px 0 1px;" class="btn minix btn-primary fa fa-gift fr">&nbsp;</a>');
        if (cooment == true) {
            msg.append('<a id="cooment" onclick="$(this).parent().children(\'.sco\').toggle();return false;" style="padding:2px;border:2px solid #47525d;background:#47525d !important;border-radius:5px;margin:1px 0 0 1px;" class="wall-comment-toggle btn minix btn-primary fa fa-comment fr">' + (vxsa.length || 0) + '</a>');
            msg.append('<div class="sco wall-comment-box" style="display: none;width: 100%;"><input class="fl" style="margin-left:10px" placeholder="أكتب تعليقك هنا" type="text" ><button onclick="send(\'sco\',{bid:\'' + data.bid + '\',c:$(this).parent().children(\'input\').val()});$(this).parent().toggle()" style="margin-top:2px;margin-left:2px;" class="fa fa-send sndbc fl btn btn-primary">إرسال</button></div>');
            var mmm = $('<div class="bccos" style="float: right;width: 100%;padding: 2px" ></div>')
            $.each(vxsa, function (i, e) {
                $('<div style="border: 1px solid;float: right;width: 100%;padding: 2px;margin-bottom: -1px;" class="fl"><div class="fl" style="width: 87%;text-align: right;" c><span class="fr" style="width: 100%;">' + e.topic + '</span><span class="fl" style="color: #7e7c7c;width: 100%">' + e.pccus + '</span></div><img class="fr" src="' + e.pic + '" style="width: 30px;"></div>').prependTo(mmm);
            })
        }
        msg.append(mmm);
    }
    if (data.mi != null) {
        msglist.push({
            mi: data.mi,
            like: []
        });
        msg.addClass("mi" + data.mi);
        const iksm = msglist.findIndex((x) => x.mi == data.mi);
        if (iksm != -1) { } else { }
        if (power.delmsg) {
            msg.append('<div onclick="send(\'delmsg\',{mi:\'' + data.mi + '\',topic:$(this).parent().find(\'.u-topic\').text()})" style="display:inline-flex;margin-top:-40px;padding:4px;top:0px;right:-34px;" class="btn minix btn-primary fa fa-times fr">&nbsp;</div>');
        }
        if (!data.reply && isrepl) {
            msg.append('<div onclick="replaymsg({id:\'' + data.mi + '\',msg:$(this).parent().find(\'.u-msg\').text(),topic:$(this).parent().find(\'.u-topic\').text()})" style="display:flex;margin-top:25px;margin-right:2px;padding:4px;" class="btn minix btn-primary fa fa-reply fr">&nbsp;</div>');
        }
    }
    var w = $(wid);
    enhanceMessageMediaLinks(msg);
    if (isbc == true) {
        msg.prependTo(w);
    } else {
        msg.appendTo(w);
    }
    if (data.bid != null) {
        var pendingLikesPayload = pendingWallLikeCounts[String(data.bid)];
        var pendingLikeCount = pendingWallLikeCounts[String(data.bid) + ":count"];
        var initialPayload = {
            bid: data.bid,
            likes: (typeof pendingLikesPayload !== "undefined") ? pendingLikesPayload : data.likes,
            like2_count: (typeof pendingLikeCount !== "undefined") ? pendingLikeCount : data.like2_count
        };
        applyWallLikeCountsFromData(initialPayload);
    }
    trimMessageList(w, isbc);
    if (!options.skipViewportUpdate) {
        keepMessageViewportStable(w, msg, isbc);
    }
    return msg;
}
var isclose = false;
window.__appRealAddMsg = AddMsg;
window.__appMessageRenderReady = true;
})();
