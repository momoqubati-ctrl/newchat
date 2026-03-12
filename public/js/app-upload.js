(function () {
function sendpic() {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".spic").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "pic?secid=u&fn=" + $(e).val().split(".").pop(),
            type: "POST",
            data: formData,
            datatype: "json",
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".spic").attr("src", data);
                send("setpic", {
                    pic: data
                });
            },
            error: function () {
                $(".spic").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            }
        });
    });
}
function sendpic2() {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".spic2").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "pic2?secidd=uu&fnn=" + $(e).val().split(".").pop(),
            type: "POST",
            data: formData,
            datatype: "json",
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".spic2").attr("src", data);
                send("setpic2", {
                    pic2: data
                });
            },
            error: function () {
                $(".spic2").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            }
        });
    });
}
function sendpicroom(id) {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".picroom").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "picroom?secid=u&fn=" + $(e).val().split(".").pop(),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".picroom").attr("src", data);
                picroom = data;
            },
            error: function () {
                $(".spic").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            }
        });
    });
}
function sendfile(id, onsend) {
    pickedfile = null;
    var e = $("<div></div>").first();
    if (onsend == "startrecorder") {
        e.append("<input type='file' accept='audio/*' capture style='display:none;'/>");
    } else {
        e.append("<input type='file'  accept='image/*, video/*, audio/*' style='display:none;'/>");
    }
    e.children("input").trigger("click");
    var xx;
    $(e).children("input").on("change", function () {
        var sp = $("<div class='mm msg fl' style='width:100%;'><a class='fn fl'></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>");
        $("#d2" + id).append(sp);
        var formData = new FormData();
        formData.append("photo", $(e).children("input").prop("files")[0]);
        $(sp).find(".cancl").click(function () {
            $(sp).remove();
            xx.abort();
        });
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        $(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children("input").val().split("\\").pop());
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "upload?secid=u&token=" + token + "&fn=" + $(e).children("input").val().split(".").pop(),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                pickedfile = data;
                if (onsend != null && onsend != "startrecorder") {
                    onsend(data);
                } else {
                    send("pm", {
                        msg: "",
                        link: data,
                        id: id
                    });
                }
                $(e).remove();
                $(sp).remove();
            },
            error: function () {
                $(sp).remove();
            }
        });
    });
}
function sendfile2(id, onsend) {
    pickedfile = null;
    var e = $("<div></div>").first();
    if (onsend == "startrecorder") {
        e.append("<input type='file' accept='audio/*' capture style='display:none;'/>");
    } else {
        e.append("<input type='file'  accept='image/*, video/*, audio/*' style='display:none;'/>");
    }
    e.children("input").trigger("click");
    var xx;
    $(e).children("input").on("change", function () {
        var sp = $("<div class='mm msg fl' style='width:100%;'><a class='fn fl'></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>");
        $("#d2" + id).append(sp);
        var formData = new FormData();
        formData.append("photo", $(e).children("input").prop("files")[0]);
        $(sp).find(".cancl").click(function () {
            $(sp).remove();
            xx.abort();
        });
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        $(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children("input").val().split("\\").pop());
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "upload?secid=u&token=" + token + "&fn=" + $(e).children("input").val().split(".").pop(),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                pickedfile = data;
                if (onsend != null && onsend != "startrecorder") {
                    onsend(data);
                } else {
                    send("sevf", {
                        msg: "",
                        link: data,
                        id: id
                    });
                }
                $(e).remove();
                $(sp).remove();
            },
            error: function () {
                $(sp).remove();
            }
        });
    });
}
window.__appRealSendPic = sendpic;
window.__appRealSendPic2 = sendpic2;
window.__appRealSendPicRoom = sendpicroom;
window.__appRealSendFile = sendfile;
window.__appRealSendFile2 = sendfile2;
window.__appUploadReady = true;
})();
