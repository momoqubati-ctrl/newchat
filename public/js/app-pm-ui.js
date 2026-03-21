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
        $("#c" + id).append(uhh).append('<div onclick="wclose(\'' + id + '\')" style="margin-top: -30px;margin-right: 2px;" class="label border mini label-danger fr fa fa-times">حذف</div>').find(".uzr").css("width", "100%").attr("onclick", "openw('" + id + "',true);").find(".u-msg").addClass("dots");
        var dod = $($("#cw").html());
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
        $(dod).find(".stopmico").click(function () {
            StopRecorder();
        });
        $(dod).find(".call").click(function () {
            call(id);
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
        $(dod).find(".head .phide").click(function () {
            $(dod).removeClass("active").hide();
        });
        $("#c" + id).find(".uzr").click(function () {
            $("#c" + id).removeClass("unread");
            msgs();
        });
        updateu(id);
    }
    if (open) {
        $(".phide").trigger("click");
        $(".w" + id).css("display", "").addClass("active").show();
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
    msgs();
}
function call(id) {
    if (!socket || !socket.connected) {
        alert("غير متصل بالسيرفر");
        return;
    }
    var u = getuser(id);
    if (!u) {
        alert("المستخدم غير موجود");
        return;
    }
    // Send call request
    socket.emit("msg", {
        cmd: "call-request",
        target: id
    });
    alert("تم إرسال طلب مكالمة إلى " + u.topic);
}
window.__appRealOnVoiceNote = onvnot;
window.__appRealOpenWindow = openw;
window.__appPmUiReady = true;
})();
