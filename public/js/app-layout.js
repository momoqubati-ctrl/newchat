(function () {
var refreshOnlineRequestSeq = 0;
var refreshOnlineTimer = null;
var initialOnlineHydrated = false;
var loginOnlineRenderToken = 0;
var LOGIN_ONLINE_RENDER_BATCH = 12;
function fxi() {
    if (isIphone) {
        $("textarea").on("focus", function () {
            fixI(this);
        });
        $("textarea").on("blur", function () {
            blurI(this);
        });
        document.addEventListener("focusout", function () {
            window.scrollTo(0, 0);
        });
    }
}
function fixI(el) {
    if (isIphone == false) {
        return;
    }
    var sv = $(el).position().top - (document.body.scrollHeight - window.innerHeight) - 10;
    if (sv < document.body.scrollHeight + window.innerHeight) { }
    $(document.body).scrollTop(sv);
}
function blurI() {
    if (isIphone == false) {
        return;
    }
    $(document.body).scrollTop(0);
}
function renderOnlinePayload(d, requestId) {
    if (typeof requestId !== "undefined" && requestId !== null && requestId !== refreshOnlineRequestSeq) {
        return;
    }
    if (typeof d == "string") {
        d = JSON.parse(d);
    }
    var data = d || {};
    var onlineList = $.isArray(data.online) ? data.online : [];
    powers = data.powers || powers;
    onlineList = onlineList.slice().sort(function (a, b) {
        var ar = parseInt((getpower((a && a.power) || {}).rank), 10) || 0;
        var br = parseInt((getpower((b && b.power) || {}).rank), 10) || 0;
        if (ar !== br) {
            return br - ar;
        }
        return String((a && a.topic) || "").localeCompare(String((b && b.topic) || ""));
    });
    var lonline = $(".lonline");
    var loginCardHtml = $("#uhtml").html();
    var nextCount = parseInt(data.onlineCount, 10);
    if (isNaN(nextCount)) {
        nextCount = onlineList.length;
    }
    $(".s1").text(nextCount);
    lonline.children().remove();
    loginOnlineRenderToken += 1;
    var renderToken = loginOnlineRenderToken;
    function renderLoginOnlineUser(e) {
        if (!e || e.s == true) {
            return null;
        }
        var uh = $(loginCardHtml);
        var ico = getico(e);
        var them = getthem(e);
        var cover = getcover(e);
        var stat = "imgs/s" + e.stat + ".png?2";
        if (e.offline === true || parseInt(e.stat, 10) === 3) {
            stat = "imgs/s3.png?2";
        }
        if (e.s) {
            stat = "imgs/s4.png?2";
        }
        if (e.msg == "") {
            e.msg = "..";
        }
        if (them != "") {
            if (them == "them/undefined") {
                uh.find(".u-them").css("height", "0px");
                uh.find(".u-them").css("background-image", "");
            } else {
                uh.find(".u-them").css("background-image", 'url("' + them + '")');
                uh.find(".u-them").css("width", "100%");
                uh.find(".u-them").css("height", "100px");
                uh.find(".u-them").css("background-size", "cover");
                uh.find(".u-them").css("background-position", "center center");
            }
        } else {
            uh.find(".u-them").css("height", "0px");
            uh.find(".u-them").css("background-image", "");
        }
        if (cover != "") {
            if (cover == "cover/undefined") {
                if (them == "them/undefined") {
                    uh.find(".u-them").css("height", "0px");
                }
                uh.find(".u-cover").css("height", "0px");
                uh.find(".u-cover").css("margin", "0px");
                uh.find(".u-pic").css("margin", "2px");
                uh.find(".u-pic").css("width", "44px");
                uh.find(".u-pic").css("height", "44px");
                uh.find(".u-pic").css("border-radius", "6%");
                uh.find(".u-topic").css("margin", "0px");
                uh.find(".u-ico").css("margin-top", "0px");
                uh.find(".ustat").css("width", "8px");
                uh.find(".ustat").css("height", "48px");
                uh.find(".ustat").css("margin", "0px");
                uh.find(".u-msg").css("margin-top", "25px");
            } else {
                uh.find(".u-cover").attr("src", cover);
                uh.find(".u-cover").css("border-radius", "6px%");
                uh.find(".u-cover").css("position", "absolute");
                uh.find(".u-cover").css("left", "0px");
                uh.find(".u-cover").css("top", "0px");
                uh.find(".u-cover").css("height", "70px");
                uh.find(".u-cover").css("margin", "14px");
                uh.find(".u-them").css("width", "100%");
                uh.find(".u-them").css("height", "100px");
                uh.find(".u-them").css("background-size", "cover");
                uh.find(".u-them").css("background-position", "center center");
                uh.find(".u-pic").css("margin", "18px");
                uh.find(".u-pic").css("width", "62px");
                uh.find(".u-pic").css("height", "62px");
                uh.find(".u-pic").css("border-radius", "50%");
                uh.find(".u-topic").css("margin", "20px");
                uh.find(".u-topic").css("margin-top", "2px");
                uh.find(".ustat").css("width", "8px");
                uh.find(".ustat").css("height", "8px");
                uh.find(".ustat").css("margin", "8px");
                uh.find(".u-ico").css("margin-top", "2px");
                uh.find(".u-msg").css("margin-top", "-25px");
            }
        } else {
            uh.find(".u-cover").css("height", "0px");
        }
        uh.find(".ustat").attr("src", stat);
        if (e.co == "--" || e.co == null || e.co == "A1" || e.co == "A2" || e.co == "EU") {
            uh.find(".co").remove();
        } else {
            uh.find(".co").attr("src", "flag/" + (e.co.toLowerCase().replace("il", "ps") || "tn") + ".png");
        }
        uh.find(".muted").toggleClass("fa-ban", !!ismuted(e));
        uh.find(".muteds").toggleClass("fa-ban", !!e.meiut);
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        } else {
            uh.find(".u-ico").removeAttr("src");
        }
        uh.attr("v", getpower(e.power).rank);
        uh.find(".uhash").text(e.idreg);
        uh.find(".u-topic").html(e.topic).css({
            "background-color": e.bg,
            color: e.ucol
        });
        uh.find(".u-msg").html(emo(e.msg));
        uh.find(".u-pic").css("background-image", 'url("' + removegifpic(e.pic) + '")');
        uh.attr("onclick", "upro('" + e.id + "');");
        return uh;
    }
    function appendBatch(startIndex) {
        if (renderToken !== loginOnlineRenderToken) {
            return;
        }
        var frag = $(document.createDocumentFragment());
        var endIndex = Math.min(startIndex + LOGIN_ONLINE_RENDER_BATCH, onlineList.length);
        for (var i = startIndex; i < endIndex; i++) {
            var card = renderLoginOnlineUser(onlineList[i]);
            if (card) {
                frag.append(card);
            }
        }
        lonline.append(frag);
        if (endIndex < onlineList.length) {
            setTimeout(function () {
                appendBatch(endIndex);
            }, 16);
        }
    }
    appendBatch(0);
}
function hydrateInitialOnlinePayload() {
    if (initialOnlineHydrated) {
        return;
    }
    if (!window.INITIAL_ONLINE_PAYLOAD) {
        return;
    }
    initialOnlineHydrated = true;
    renderOnlinePayload(window.INITIAL_ONLINE_PAYLOAD, null);
}
function refreshonline() {
    hydrateInitialOnlinePayload();
    refreshOnlineRequestSeq += 1;
    var requestId = refreshOnlineRequestSeq;
    $.ajax({
        url: "getonline",
        method: "GET",
        cache: false,
        timeout: 8000,
        data: { _: Date.now() }
    }).done(function (d) {
        renderOnlinePayload(d, requestId);
    }).always(function () {
        clearTimeout(refreshOnlineTimer);
        refreshOnlineTimer = setTimeout(function () {
            refreshonline();
        }, 10000);
    });
}
hydrateInitialOnlinePayload();
function getLayoutViewportHeight() {
    var vv = window.visualViewport;
    if (!vv || !vv.height) {
        return $(window).height();
    }
    var offsetTop = typeof vv.offsetTop === "number" ? vv.offsetTop : 0;
    return Math.max(vv.height, vv.height + Math.max(0, offsetTop));
}
function syncViewportHeightToLayout(viewportHeight) {
    var normalizedHeight = Math.max(120, Math.round(viewportHeight) - 2);
    var heightCss = normalizedHeight + "px";
    $(document.documentElement).css({
        height: heightCss,
        minHeight: heightCss,
        maxHeight: heightCss
    });
    $(document.body).css({
        height: heightCss,
        minHeight: heightCss,
        maxHeight: heightCss
    });
    $(".dad").css({
        height: heightCss,
        minHeight: heightCss,
        maxHeight: heightCss
    });
    $("#room,#Hchat").css({
        height: heightCss,
        minHeight: heightCss,
        maxHeight: heightCss
    });
    if (document.documentElement && document.documentElement.style) {
        document.documentElement.style.setProperty("--app-vh", heightCss);
    }
    if (document.body && document.body.style) {
        document.body.style.setProperty("--app-vh", heightCss);
    }
    return normalizedHeight;
}
function syncRoomBottomBarsLayout() {
    var footer = $("#room > .tablebox.footer:visible").first();
    var bottomNav = $("#room > #d0:visible").first();
    var footerHeight = footer.length ? Math.max(0, Math.round(footer.outerHeight(true) || 0)) : 0;
    var bottomNavHeight = bottomNav.length ? Math.max(0, Math.round(bottomNav.outerHeight(true) || 0)) : 0;
    var stackHeight = footerHeight + bottomNavHeight;
    var rootStyle = document.documentElement && document.documentElement.style;
    if (rootStyle) {
        rootStyle.setProperty("--app-footer-height", footerHeight + "px");
        rootStyle.setProperty("--app-d0-height", bottomNavHeight + "px");
        rootStyle.setProperty("--app-bottom-stack-height", stackHeight + "px");
    }
    if ($(document.body).hasClass("keyboard-open")) {
        $("#room > #d2").css({
            paddingBottom: (stackHeight + 8) + "px",
            scrollPaddingBottom: (stackHeight + 8) + "px"
        });
    } else {
        $("#room > #d2").css({
            paddingBottom: "",
            scrollPaddingBottom: ""
        });
    }
}
function fixSize(again) {
    var viewportHeight = getLayoutViewportHeight();
    viewportHeight = syncViewportHeightToLayout(viewportHeight);
    docss();
    startcss();
    syncRoomBottomBarsLayout();
    var lonline = $(".lonline");
    if (lonline.length > 0) {
        lonline.css("height", viewportHeight - lonline.position().top - 5 + "px");
    }
    $("#dpnl").css("left", $(".dad").width() - ($("#dpnl").width() + 2) + "px").css("height", Math.max(0, $("#room").height() - ($("#d0").outerHeight(true) + 2)) + "px").css("top", "0px");
    if (again != 1) {
        setTimeout(function () {
            fixSize(1);
        }, 10);
    } else {
        $("#d2").scrollTop($("#d2")[0].scrollHeight);
    }
}
function startcss() {
    $.each($(".tab-pane"), function (i, e) {
        if ($(e).hasClass("active")) {
            $(e).removeClass("hid");
        } else {
            $(e).addClass("hid");
        }
    });
    $('a[data-toggle="tab"]').on("shown.bs.tab", function (e) {
        $($(e.relatedTarget).attr("href")).addClass("hid");
        $($(e.target).attr("href")).removeClass("hid");
    });
}
function docss() {
    $.each($(".filw"), function (i, e) {
        var par = $(e).parent();
        var wd = 0;
        $.each(par.children(), function (ii, child) {
            if ($(child).hasClass("filw") || $(child).hasClass("popover") || $(child).css("position") == "absolute") {
                return;
            }
            wd += $(child).outerWidth(true);
        });
        $(e).css("width", par.width() - wd - 12 + "px");
    });
    $.each($(".filh"), function (i, e) {
        var par = $(e).parent();
        var wd = 0;
        $.each(par.children(), function (ii, child) {
            if ($(child).hasClass("filh") || $(child).css("position") == "absolute") {
                return;
            }
            wd += $(child).outerHeight(true);
        });
        $(e).css("height", par.height() - wd - 1 + "px");
    });
}
function pickedemo(e) {
    e = $(e);
    var ei = e.attr("title");
    var par = $(e.attr("eid"));
    par.parent().find(".tbox").val($(par).parent().find(".tbox").val() + " ف" + ei);
    par.popover("hide").blur();
}
function pickedgift(e) {
    e = $(e);
    var file = e.attr("data-file") || "";
    var coin = Math.max(1, parseInt(e.attr("data-coin"), 10) || 1);
    if (!file) return;
    $(".giftbox,.giftbc").popover("hide").blur();
    pickGiftTarget(file, coin);
}
function getOnlineGiftTargets() {
    return $.grep(users || [], function (u) {
        if (!u) return false;
        if (!u.id || u.id == myid) return false;
        if (u.s || u.offline) return false;
        if ((u.islogin || "") !== "عضو") return false;
        return true;
    });
}
function pickGiftTarget(file, coin) {
    var targets = getOnlineGiftTargets();
    if (!targets.length) {
        ondata("not", { force: true, msg: "لا يوجد أعضاء متواجدين لإرسال الهدية" });
        return;
    }
    var body = $('<div class="break light" style="min-width:320px;max-width:420px;max-height:350px;overflow:auto;"></div>');
    body.append('<div class="label label-info" style="display:block;margin-bottom:6px;">اختر العضو المراد إرسال الهدية له</div>');
    $.each(targets, function (i, u) {
        var row = $('<div class="borderg hand" style="display:flex;align-items:center;gap:8px;padding:6px;margin:4px 0;border-radius:6px;"></div>');
        row.append('<img src="' + removegifpic(u.pic || "pic.png") + '" style="width:32px;height:32px;border-radius:50%;">');
        row.append('<span class="dots" style="flex:1;">' + (u.topic || u.username || u.idreg || "عضو") + '</span>');
        row.append('<span class="label label-primary">' + coin + " كوين</span>");
        row.on("click", function () {
            gift(u.id, file, coin);
            $(this).closest(".pop").pop("hide");
        });
        body.append(row);
    });
    newpop("إرسال هدية", body);
}
function setRoomMicsVisibility(show) {
    var room = $("#room");
    var btn = $("#roomMicToggle");
    if (!room.length || !btn.length) {
        return;
    }
    if (room.hasClass("xqv-md-1")) {
        return;
    }
    room.toggleClass("xqv-mh-1", !show);
    btn.toggleClass("is-off", !show);
    btn.attr("title", show ? "إخفاء المايكات" : "إظهار المايكات");
    btn.find("iconify-icon").attr("icon", show ? "mdi:microphone" : "mdi:microphone-off");
    btn.find(".xqv-mt-t1").text(show ? "إخفاء المايكات" : "إظهار المايكات");
    try {
        localStorage.setItem("room_mics_hidden", show ? "0" : "1");
    } catch (e) {}
}
function ensureRoomMicsToggleReady() {
    var btn = $("#roomMicToggle");
    if (!btn.length || btn.attr("data-ready") == "1") {
        return;
    }
    btn.attr("data-ready", "1");
    var hidden = false;
    try {
        hidden = localStorage.getItem("room_mics_hidden") == "1";
    } catch (e) {}
    setRoomMicsVisibility(!hidden);
}
function toggleRoomMics() {
    var room = $("#room");
    if (!room.length) {
        return;
    }
    setRoomMicsVisibility(room.hasClass("xqv-mh-1"));
}
function updateTimes() {
    $.each($(".tago"), function (i, e) {
        if ($(e).attr("ago") == null) {
            $(e).attr("ago", new Date().getTime());
        } else {
            $(e).html(agoo(parseInt($(e).attr("ago"))));
        }
    });
    setTimeout(function () {
        updateTimes();
    }, 15000);
    prs();
}
window.__appLayoutFxi = fxi;
window.__appLayoutFixI = fixI;
window.__appLayoutBlurI = blurI;
window.__appLayoutRefreshonline = refreshonline;
window.__appLayoutFixSize = fixSize;
window.__appLayoutStartcss = startcss;
window.__appLayoutDocss = docss;
window.__appLayoutPickedemo = pickedemo;
window.__appLayoutPickedgift = pickedgift;
window.__appLayoutGetOnlineGiftTargets = getOnlineGiftTargets;
window.__appLayoutPickGiftTarget = pickGiftTarget;
window.__appLayoutSetRoomMicsVisibility = setRoomMicsVisibility;
window.__appLayoutEnsureRoomMicsToggleReady = ensureRoomMicsToggleReady;
window.__appLayoutToggleRoomMics = toggleRoomMics;
window.__appLayoutUpdateTimes = updateTimes;
window.__appLayoutReady = true;
})();
