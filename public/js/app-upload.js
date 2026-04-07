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
function sendfile(id, onsend, options) {
    pickedfile = null;
    var e = $("<div></div>").first();
    var opts = options || {};
    var audioRecordMode = onsend == "startrecorder" || String(opts.mode || "").toLowerCase() === "audio-record";
    if (audioRecordMode) {
        e.append("<input type='file' accept='audio/*' capture style='display:none;'/>");
    } else {
        e.append("<input type='file'  accept='image/*, video/*, audio/*' style='display:none;'/>");
    }
    e.children("input").trigger("click");
    var xx;
    $(e).children("input").on("change", function () {
        var selectedFile = $(e).children("input").prop("files")[0];
        var isWallUpload = String(id || "") === "d2bc";
        var sp = isWallUpload ? $() : $("<div class='mm msg fl' style='width:100%;'><a class='fn fl'></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>");
        var wallProgress = isWallUpload ? $("#wallUploadProgress") : $();
        var fileName = String($(e).children("input").val() || "").split("\\").pop();
        if (!selectedFile) {
            return;
        }
        if (!isWallUpload) {
            $("#d2" + id).append(sp);
        }
        var formData = new FormData();
        formData.append("photo", selectedFile);
        function updateWallUploadProgress(percent) {
            if (!wallProgress.length) {
                return;
            }
            var safePercent = Math.max(0, Math.min(100, parseInt(percent, 10) || 0));
            wallProgress.addClass("is-active").show();
            wallProgress.find(".wall-upload-progress__name").text(fileName || "جاري رفع الملف...");
            wallProgress.find(".wall-upload-progress__fill").css("width", safePercent + "%");
            wallProgress.find(".wall-upload-progress__value").text(safePercent + "%");
        }
        function resetWallUploadProgress() {
            if (!wallProgress.length) {
                return;
            }
            wallProgress.removeClass("is-active").hide();
            wallProgress.find(".wall-upload-progress__name").text("جاري رفع الملف...");
            wallProgress.find(".wall-upload-progress__fill").css("width", "0%");
            wallProgress.find(".wall-upload-progress__value").text("0%");
            wallProgress.find(".wall-upload-progress__cancel").off("click");
        }
        if (isWallUpload) {
            updateWallUploadProgress(0);
            wallProgress.find(".wall-upload-progress__cancel").off("click").on("click", function () {
                if (xx && typeof xx.abort === "function") {
                    xx.abort();
                }
            });
        } else {
            $(sp).find(".cancl").click(function () {
                $(sp).remove();
                xx.abort();
            });
        }
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        var percentValue = parseInt(percentComplete * 100);
                        if (isWallUpload) {
                            updateWallUploadProgress(percentValue);
                        } else {
                            $(sp.find(".fn")).text("%" + percentValue + " | " + fileName);
                        }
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
                if (onsend != null && !audioRecordMode) {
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
                resetWallUploadProgress();
            },
            error: function () {
                $(sp).remove();
                resetWallUploadProgress();
            }
        });
    });
}
function sendfile2(id, onsend, options) {
    pickedfile = null;
    var e = $("<div></div>").first();
    var opts = options || {};
    var audioRecordMode = onsend == "startrecorder" || String(opts.mode || "").toLowerCase() === "audio-record";
    if (audioRecordMode) {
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
                if (onsend != null && !audioRecordMode) {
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
