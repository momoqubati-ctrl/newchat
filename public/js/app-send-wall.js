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
            send("bc", {
                msg: toEnglishDigits(msg),
                link: link
            });
          }else{
            send("bc2", {
                msg: toEnglishDigits(msg),
                link: link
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
    send("bc", {
        msg: toEnglishDigits(msg),
        link: link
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

window.__appSendWallReady = true;
