(function () {
function popdiv(div, title) {
    if ($("#uh").length) {
        $("#uh").parent().parent().remove();
    }
    newpop(title, div);
}
function newpop(title, body) {
    var p = $($("#pop").html());
    p.find(".title").append(title);
    p.find(".pphide").addClass("phide");
    p.find(".body").append(body);
    $(".dad").append(p);
    p.show();
    return p;
}
function wclose(id) {
    $("#c" + id).remove();
    $(".w" + id).remove();
    msgs();
}
function popover(el, data, pos) {
    var e = $(el);
    e.popover({
        placement: pos || "top",
        html: true,
        content: function () {
            return $(data)[0].outerHTML;
        },
        title: ""
    });
}
function msgs() {
    var co = $("#chats").find(".unread").length;
    if (co != 0) {
        $(".chats").find(".badge").text(co);
        hl($(".chats"), "warning");
    } else {
        $(".chats").find(".badge").text("");
        hl($(".chats"), "primary");
    }
}
var uhd = "*";
function uhead() {
    if (uhd == "*") {
        uhd = $("#uhead").html();
    }
    return uhd;
}
window.__appRealPopDiv = popdiv;
window.__appRealNewPop = newpop;
window.__appRealWClose = wclose;
window.__appRealPopover = popover;
window.__appRealMsgs = msgs;
window.__appRealUHead = uhead;
window.__appUiReady = true;
})();
