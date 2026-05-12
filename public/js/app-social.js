function checkTopWall() {
    $.get("top10wall", function (d) {

        if (typeof d == "string") {
            d = JSON.parse(d);
        }

    var flag = 0;
    var leng;
    var Walltop = [10];
    Walltop = d;
     Walltop = Walltop.sort((a, b) => b.top - a.top);
     
    leng = 3;
    $(".topWall3 div").addClass("toptop").css("backgroundImage", "").find("span").text("")
    $(".topWall10").html("")
    Walltop.forEach(function (i, x) {
        if (x < 3) {
            var tot2 = i.pc + i.com + i.like;
            var it = $(".topWall3 .top" + (x + 1));
            var it2 = $(".to" + (x + 1));
            it.removeClass("toptop")

            it.css("backgroundImage", "url('" + i.pic + "')")
            it.find("span").text(i.topic)
            it2.find("p").text(i.top);
        } else {
            var tot = i.pc + i.com + i.like;
            var it = $(`<div class="fl top" >
                        <span class="corner fl dots">`+ (x + 1) + `</span>
                        <img style="background-image:url('`+ i.pic + `');" class="fitimg fl u-pic">
                        <div class="fl">
                            <span class="corner dots topic"></span>
                            <div class="fr">
                             
                                <span title="اجمالي عدد منشوراتك" class="fr " style="   margin-top: -11px;width: 19%;    color: #099c0c;border-radius: 4px;  ">`+ i.top + `</span>
                                <span title="اجمالي عدد منشوراتك" class="fr"  style=" margin-top: -11px;width:15%; ">= </span>
                                <span title="اجمالي عدد منشوراتك" class="fr fa fa-pencil-square-o"></span>
                                <span title="اجمالي عدد التعليقات التي حصلت عليها منشوراتك" class="fr fa fa-commenting-o" style="margin: -6px 4px 0;width: 20%;"></span>
                                <span title="اجمالي عدد الايكات التي حصلت عليها منشوراتك" class="fr fa fa-thumbs-up"></span>
                               
                            </div>
                        </div>
                    </div>`).appendTo(".topWall10");
            it.find(".topic").text(i.topic)
            leng += 1;
        }
    })
    for (var i = 0; i < (10 - leng); i++) {
        var ht = `<div class="fl top toptop" >
                <span class="corner fl dots">`+ (i + (leng + 1)) + `</span>
                <img style="" class="fitimg fl u-pic">
                <div class="fl">
                    <span class="corner dots topic"></span>
                    <div class="fr">
                        <span class="fr fa fa-pencil-square-o"></span>
                        <span class="fr fa fa-commenting-o" style="margin: -6px 4px 0;width: 33%;"></span>
                        <span class="fr fa fa-thumbs-up"></span>
                        <span class="fr fa fa-thumbs-up"></span>
                    </div>
                </div>
            </div>`
        $(ht).appendTo(".topWall10");
    }
    $('.dpnl').show();

 });
 
}

function remstor(x,a){
   
    socket.emit('remstorv', {

        sid:x,
        id:a
    
    })
    stories.remove(x);
    ondata("not", { force: true, msg: "" + " : " + "تم حذف القصة بنجاح " + '\n' });
    $(".storiesWrapper2").css("display", "none");
}
function checkstories() {
    $.get("storieswall", function (d) {

        if (typeof d == "string") {
            d = JSON.parse(d);
        }

    var flag = 0;
    var leng;
    var Walltop = [10];
    Walltop = d;
     Walltop = Walltop.sort((a, b) => b.top - a.top);
     
    leng = 3;
    $(".topWall3 div").addClass("toptop").css("backgroundImage", "").find("span").text("")
    $(".storiesWrapper2").html("")
    
    Walltop.forEach(function (i, x) {
 
           
        if(i.sid==getuser(myid).lid){
           
            var xx= JSON.parse(i.item);
       
            if(xx[0].type=="video")
            {
                var it = $(`<div class="fl top" >
                <span class="corner fl dots" style="
                float: right;
                margin: 20px;
            ">`+ (x + 1) + `</span>
                
            <video style="width: 50px;height: 50px;border-radius: 50px;float:right;    margin-top: 7px;" class="fitimg fl u-pic" src="`+xx[0].src+`"></video>
         
                <div class="fl">
                    <span class="corner dots topic" style="
                    float: right;
                    margin: 20px;
                "></span>
                    <div class="fr delsto" onclick="remstor('`+ i.sid+ `','`+ i.id + `')" style="margin: 22px;margin-right: 92px;">
                     
    
                        <span title="قصصك" style="color:red" class="fr fa fa-trash-o"></span>
                       
                    </div>
                </div>
            </div>`).appendTo(".storiesWrapper2");
            it.find(".topic").text(i.name)
            leng += 1;
            }else{
                var it = $(`<div class="fl top" >
                <span class="corner fl dots" style="
                float: right;
                margin: 20px;
            ">`+ (x + 1) + `</span>
                
            
                <img style="background-image:url('`+ xx[0].src+ `');width: 50px;height: 50px;border-radius: 50px;float:right;    margin-top: 7px;" class="fitimg fl u-pic">
                <div class="fl">
                    <span class="corner dots topic" style="
                    float: right;
                    margin: 20px;
                "></span>
                    <div class="fr delsto" onclick="remstor('`+ i.sid+ `','`+ i.id + `')" style="margin: 22px;margin-right: 92px;">
                     
    
                        <span title="قصصك" style="color:red" class="fr fa fa fa-trash-o"></span>
                       
                    </div>
                </div>
            </div>`).appendTo(".storiesWrapper2");
            it.find(".topic").text(i.name)
            leng += 1;
            }
       
        }
           
      
        
    })
    for (var i = 0; i < (10 - leng); i++) {
        var ht = `<div class="fl top toptop" >
                <span class="corner fl dots">`+ (i + (leng + 1)) + `</span>
                <img style="" class="fitimg fl u-pic">
                <div class="fl">
                    <span class="corner dots topic"></span>
                    <div class="fr">
                        <span class="fr fa fa-pencil-square-o"></span>
                        <span class="fr fa fa-commenting-o" style="margin: -6px 4px 0;width: 33%;"></span>
                        <span class="fr fa fa-thumbs-up"></span>
                        <span class="fr fa fa-thumbs-up"></span>
                    </div>
                </div>
            </div>`
        $(ht).appendTo(".storiesvi");
    }
    $('.dpnl').show();

 });
 
}

function giftpop(eid, targetBox) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        placement: "top",
        html: true,
        content: function () {
            var giftWrap = $("<div style='max-width:340px;' class='break corner'></div>");
            var me = getuser(myid) || {};
            var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
            giftWrap.append('<div class="label label-info" style="display:block;margin-bottom:6px;">رصيدك: ' + formatCoinNumber(myCoin) + ' كوين</div>');
            giftWrap.append('<div style="border-top:1px solid #ddd;margin:4px 0 6px 0;"></div>');
            $.each(giftsGit, function (i, g) {
                if (!g || !g.file) return;
                var coin = Math.max(1, parseInt(g.coin, 10) || 1);
                giftWrap.append(
                    '<span style="display:inline-block;margin:2px;padding:2px;border:1px solid #ddd;border-radius:6px;">' +
                    '<img style="width:32px;height:32px;object-fit:cover;cursor:pointer;" src="gifts_git/' + g.file + '" title="إرسال هدية" data-file="' + g.file + '" data-coin="' + coin + '" data-target="' + targetBox + '" onclick="pickedgift(this);return false;">' +
                    '<small style="display:block;text-align:center;color:#444;">' + coin + '</small>' +
                    '</span>'
                );
            });
            if (!giftWrap.children().length) {
                giftWrap.append("<span class='label label-default'>لا توجد هدايا</span>");
            }
            return giftWrap[0].outerHTML;
        },
        title: "",
    });
}
function pmgiftpop(eid, targetId) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        placement: "top",
        html: true,
        content: function () {
            var giftWrap = $("<div style='max-width:340px;max-height:220px;overflow-y:auto;overflow-x:hidden;' class='break corner'></div>");
            var me = getuser(myid) || {};
            var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
            giftWrap.append('<div class="label label-info" style="display:block;margin-bottom:6px;">' + "\u0631\u0635\u064a\u062f\u0643" + ': ' + formatCoinNumber(myCoin) + ' \u0643\u0648\u064a\u0646</div>');
            giftWrap.append('<div style="border-top:1px solid #ddd;margin:4px 0 6px 0;"></div>');
            $.each(giftsGit, function (i, g) {
                if (!g || !g.file) return;
                var coin = Math.max(1, parseInt(g.coin, 10) || 1);
                giftWrap.append(
                    '<span style="display:inline-block;margin:2px;padding:2px;border:1px solid #ddd;border-radius:6px;">' +
                    '<img style="width:32px;height:32px;object-fit:cover;cursor:pointer;" src="gifts_git/' + g.file + '" onmousedown="gift(\'' + targetId + '\',\'' + g.file + '\',\'' + coin + '\');$(\'' + eid + '\').popover(\'hide\');return false;">' +
                    '<small style="display:block;text-align:center;color:#444;">' + coin + '</small>' +
                    '</span>'
                );
            });
            if (!giftWrap.children().length) {
                giftWrap.append("<span class='label label-default'>" + "\u0644\u0627 \u062a\u0648\u062c\u062f \u0647\u062f\u0627\u064a\u0627" + "</span>");
            }
            return giftWrap[0].outerHTML;
        },
        title: "",
    });
}
function initGiftPopovers() {
    giftpop(".giftbox", "#tbox");
    giftpop(".giftbc", ".tboxbc");
}

function addstor(params) {
    stories.update(params);
}

function gift(id, dr3, coin) {
    var rid = "g" + new Date().getTime() + "_" + stringGen(6);
    send("action", {
        cmd: "gift",
        id: id,
        gift: dr3,
        coin: Math.max(1, parseInt(coin || 1, 10) || 1),
        request_id: rid
    });
}
function giftIcon(id, dr3) {
    send("action", {
        cmd: "gift_icon",
        id: id,
        gift: dr3 || ""
    });
}
function resolveWallGiftTargetId(targetLid, fallbackId) {
    var lid = String(targetLid || "");
    if (lid) {
        var byLid = $.grep(users || [], function (u) {
            return u && u.id && String(u.id) != String(myid) && String(u.lid || "") === lid && !u.offline;
        });
        if (byLid.length) return byLid[0].id;
    }
    if (fallbackId && getuser(fallbackId)) return fallbackId;
    return "";
}
function wallGiftPop(trigger, targetLid, fallbackId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    var btn = $(trigger);
    if (!btn.length) return false;
    var targetId = resolveWallGiftTargetId(targetLid, fallbackId);
    if (!targetId) {
        ondata("not", { force: true, msg: "صاحب المنشور غير متصل الآن" });
        return false;
    }
    try {
        btn.popover("destroy");
    } catch (e) {}
    btn.popover({
        container: "body",
        placement: "auto left",
        trigger: "focus",
        html: true,
        template: '<div class="popover wall-gift-pop" role="tooltip"><div class="arrow"></div><div class="popover-content"></div></div>',
        content: function () {
            var me = getuser(myid) || {};
            var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
            var dd = $("<div class='break corner' style='max-width:340px;max-height:110px;overflow-y:auto;overflow-x:hidden;'></div>");
            dd.append('<div class="label label-info" style="display:block;margin-bottom:6px;">رصيدك: ' + formatCoinNumber(myCoin) + ' كوين</div>');
            dd.append('<div style="border-top:1px solid #ddd;margin:4px 0 6px 0;"></div>');
            $.each(giftsGit, function (i, g) {
                if (!g || !g.file) return;
                var coin = Math.max(1, parseInt(g.coin, 10) || 1);
                dd.append(
                    '<span style="display:inline-block;margin:2px;padding:2px;border:1px solid #ddd;border-radius:6px;">' +
                    '<img style="width:32px;height:32px;object-fit:cover;cursor:pointer;" src="gifts_git/' + g.file + '" onmousedown="gift(\'' + targetId + '\',\'' + g.file + '\',\'' + coin + '\');$(\'.wall-gift-pop\').hide();return false;">' +
                    '<small style="display:block;text-align:center;color:#444;">' + coin + '</small>' +
                    '</span>'
                );
            });
            if (!dd.children().length) {
                dd.append("<span class='label label-default'>لا توجد هدايا</span>");
            }
            return dd[0].outerHTML;
        }
    });
    btn.popover("show");
    return false;
}

function giftMiniEscapeHtml(value) {
    return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
function giftMiniJsString(value) {
    return String(value == null ? "" : value).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}
function getGiftMiniName(gift, index) {
    if (!gift) return "هدية";
    var raw = $.trim(String(gift.name || gift.title || ""));
    if (raw) return raw;
    var file = String(gift.file || "");
    raw = $.trim(file.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " "));
    return raw || ("هدية " + (index + 1));
}
function getGiftMiniCategory(gift) {
    var raw = $.trim(String(gift && (gift.category || gift.section || gift.group) || ""));
    return raw || "افتراضي";
}
function getGiftMiniCategories() {
    var categories = [];
    $.each(giftCategories || [], function (_, category) {
        var safeCategory = $.trim(String(category || ""));
        if (safeCategory && $.inArray(safeCategory, categories) === -1) {
            categories.push(safeCategory);
        }
    });
    $.each(giftsGit || [], function (i, g) {
        if (!g || !g.file) return;
        var category = getGiftMiniCategory(g);
        if ($.inArray(category, categories) === -1) {
            categories.push(category);
        }
    });
    return categories;
}
var GIFT_MINI_FAVORITES_KEY = "gift_mini_favorites_v1";
var giftMiniSelectedQuantityByMode = {
    room: 1,
    pm: 1,
    wall: 1
};
function getGiftMiniSelectedQuantity(mode) {
    var key = String(mode || "room").toLowerCase();
    var qty = parseInt(giftMiniSelectedQuantityByMode[key], 10) || 1;
    if (qty < 1) qty = 1;
    if (qty > 99) qty = 99;
    giftMiniSelectedQuantityByMode[key] = qty;
    return qty;
}
function getGiftMiniFavorites() {
    try {
        var raw = localStorage.getItem(GIFT_MINI_FAVORITES_KEY);
        var arr = JSON.parse(raw || "[]");
        if (!$.isArray(arr)) return [];
        return $.grep(arr, function (x) { return String(x || "").trim() !== ""; });
    } catch (e) {
        return [];
    }
}
function setGiftMiniFavorites(next) {
    try {
        localStorage.setItem(GIFT_MINI_FAVORITES_KEY, JSON.stringify(next || []));
    } catch (e) {}
}
function isGiftMiniFavorite(file) {
    var key = String(file || "").trim();
    if (!key) return false;
    return $.inArray(key, getGiftMiniFavorites()) !== -1;
}
function toggleGiftMiniFavorite(file) {
    var key = String(file || "").trim();
    if (!key) return false;
    var favs = getGiftMiniFavorites();
    var idx = $.inArray(key, favs);
    if (idx === -1) {
        favs.push(key);
        setGiftMiniFavorites(favs);
        return true;
    }
    favs.splice(idx, 1);
    setGiftMiniFavorites(favs);
    return false;
}
function giftMiniSetQuantity(btn, mode, qty) {
    var shell = $(btn).closest(".gift-mini-pop");
    if (!shell.length) return false;
    var key = String(mode || "room").toLowerCase();
    var safeQty = Math.max(1, parseInt(qty, 10) || 1);
    giftMiniSelectedQuantityByMode[key] = safeQty;
    shell.find(".gift-mini-qty").css({ background: "#fff", color: "#1d4ed8" }).removeClass("is-active");
    $(btn).css({ background: "#1d4ed8", color: "#fff" }).addClass("is-active");
    return false;
}
function giftMiniToggleFavorite(ev, btn, mode, targetId, targetBox, giftFile, activeCategory) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (ev && ev.stopPropagation) ev.stopPropagation();
    toggleGiftMiniFavorite(giftFile);
    var shell = $(btn).closest(".gift-mini-pop");
    if (shell.length) {
        shell.find(".gift-mini-grid").html(buildGiftMiniCardsHtml(mode, targetId, targetBox, activeCategory));
    }
    return false;
}
function buildGiftMiniAction(mode, targetId, giftFile, coin) {
    var safeCoin = Math.max(1, parseInt(coin, 10) || 1);
    if (mode === "pm" || mode === "wall") {
        return "var q=getGiftMiniSelectedQuantity('" + giftMiniJsString(mode) + "');gift('" + giftMiniJsString(targetId) + "','" + giftMiniJsString(giftFile) + "','" + safeCoin + "',q,'" + giftMiniJsString(mode) + "');$('.popover').popover('hide');return false;";
    }
    return "var q=getGiftMiniSelectedQuantity('room');this.setAttribute('data-quantity',q);this.setAttribute('data-gift-source','room');pickedgift(this);return false;";
}
function buildGiftMiniCardsHtml(mode, targetId, targetBox, activeCategory) {
    var html = "";
    $.each(giftsGit || [], function (i, g) {
        if (!g || !g.file) return;
        var category = getGiftMiniCategory(g);
        if (activeCategory && category !== activeCategory) return;
        var coin = Math.max(1, parseInt(g.coin, 10) || 1);
        var name = getGiftMiniName(g, i);
        html += '<button type="button" class="gift-mini-card"'
            + ' style="border:1px solid #d9e2f1;background:#fff;border-radius:14px;padding:6px 4px;text-align:center;box-shadow:0 6px 16px rgba(15,23,42,.05);"'
            + ' data-file="' + giftMiniEscapeHtml(g.file) + '"'
            + ' data-coin="' + coin + '"'
            + ' data-target="' + giftMiniEscapeHtml(targetBox || "") + '"'
            + ' onclick="' + buildGiftMiniAction(mode, targetId, g.file, coin) + '">';
        html += '<img style="width:52px;height:52px;object-fit:cover;border-radius:14px;background:#eef2f7;" src="gifts_git/' + giftMiniEscapeHtml(g.file) + '" alt="' + giftMiniEscapeHtml(name) + '">';
        html += '<div style="margin-top:5px;color:#111827;font-size:12px;line-height:1.2;min-height:29px;word-break:break-word;">' + giftMiniEscapeHtml(name) + '</div>';
        html += '<div style="margin-top:2px;color:#6b7280;font-size:12px;">' + coin + ' كوين</div>';
        html += '</button>';
    });
    if (!html) {
        html = "<div style='grid-column:1/-1;text-align:center;color:#6b7280;padding:10px 4px;'>لا توجد هدايا في هذا القسم</div>";
    }
    return html;
}
function giftPopoverSwitchTab(btn, mode, targetId, targetBox, category) {
    var shell = $(btn).closest(".gift-mini-pop");
    if (!shell.length) return false;
    shell.find(".gift-mini-tab").css({ background: "transparent", color: "#1d78f2" }).removeClass("is-active");
    $(btn).css({ background: "#1d78f2", color: "#fff" }).addClass("is-active");
    shell.find(".gift-mini-grid").html(buildGiftMiniCardsHtml(mode, targetId, targetBox, category));
    return false;
}
function buildGiftMiniPopoverContent(mode, targetId, targetBox) {
    var me = getuser(myid) || {};
    var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
    var categories = getGiftMiniCategories();
    var activeCategory = categories.length ? categories[0] : "";
    var html = '<div class="gift-mini-pop break corner" style="width:320px;max-width:320px;">';
    html += '<div style="display:block;margin-bottom:8px;padding:7px 10px;border-radius:999px;background:#eef4ff;color:#1d4ed8;text-align:center;">رصيدك: ' + formatCoinNumber(myCoin) + ' كوين</div>';
    if (categories.length) {
        html += '<div class="gift-mini-tabs" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:10px;padding:4px;border:1px solid #1d78f2;border-radius:10px;background:#fff;">';
        $.each(categories, function (i, category) {
            var active = i === 0;
            html += '<button type="button" class="gift-mini-tab' + (active ? ' is-active' : '') + '"'
                + ' style="border:0;padding:7px 10px;border-radius:8px;background:' + (active ? '#1d78f2' : 'transparent') + ';color:' + (active ? '#fff' : '#1d78f2') + ';font-size:13px;white-space:nowrap;"'
                + ' onclick="return giftPopoverSwitchTab(this,\'' + giftMiniJsString(mode) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(category) + '\');">'
                + giftMiniEscapeHtml(category) + '</button>';
        });
        html += '</div>';
    }
    html += '<div class="gift-mini-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-height:250px;overflow-y:auto;padding-left:2px;">';
    html += buildGiftMiniCardsHtml(mode, targetId, targetBox, activeCategory);
    html += '</div></div>';
    return html;
}
function giftpop(eid, targetBox) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        placement: "top",
        trigger: "click",
        html: true,
        content: function () {
            return buildGiftMiniPopoverContent("room", "", targetBox);
        },
        title: "",
    });
}
function pmgiftpop(eid, targetId) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        placement: "top",
        trigger: "focus",
        html: true,
        content: function () {
            return buildGiftMiniPopoverContent("pm", targetId, "");
        },
        title: "",
    });
}
function gift(id, dr3, coin, quantity, source) {
    var rid = "g" + new Date().getTime() + "_" + stringGen(6);
    send("action", {
        cmd: "gift",
        id: id,
        gift: dr3,
        coin: Math.max(1, parseInt(coin || 1, 10) || 1),
        quantity: Math.max(1, parseInt(quantity || 1, 10) || 1),
        source: String(source || "profile"),
        request_id: rid
    });
}
function wallGiftPop(trigger, targetLid, fallbackId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    var btn = $(trigger);
    if (!btn.length) return false;
    var targetId = resolveWallGiftTargetId(targetLid, fallbackId);
    if (!targetId) {
        ondata("not", { force: true, msg: "صاحب المنشور غير متصل الآن" });
        return false;
    }
    try {
        btn.popover("destroy");
    } catch (e) {}
    btn.popover({
        container: "body",
        placement: "auto left",
        trigger: "focus",
        html: true,
        template: '<div class="popover wall-gift-pop" role="tooltip"><div class="arrow"></div><div class="popover-content"></div></div>',
        content: function () {
            return buildGiftMiniPopoverContent("wall", targetId, "");
        }
    });
    btn.popover("show");
    return false;
}

giftpop = function (eid, targetBox) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        container: "body",
        placement: "top",
        trigger: "manual",
        html: true,
        template: '<div class="popover gift-sheet-popover" role="tooltip"><div class="arrow"></div><div class="popover-content"></div></div>',
        content: function () {
            return buildGiftMiniPopoverContent("room", "", targetBox);
        },
        title: ""
    });
    giftBtn.off(".giftSheetRoom").on("click.giftSheetRoom keydown.giftSheetRoom", function (ev) {
        if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        ev.stopPropagation();
        $(this).popover("toggle");
    });
};

pmgiftpop = function (eid, targetId) {
    var giftBtn = $(eid);
    if (!giftBtn.length) return;
    try {
        giftBtn.popover("destroy");
    } catch (e) {}
    giftBtn.popover({
        container: "body",
        placement: "top",
        trigger: "manual",
        html: true,
        template: '<div class="popover gift-sheet-popover" role="tooltip"><div class="arrow"></div><div class="popover-content"></div></div>',
        content: function () {
            return buildGiftMiniPopoverContent("pm", targetId, "");
        },
        title: ""
    });
    giftBtn.off(".giftSheetPm").on("click.giftSheetPm keydown.giftSheetPm", function (ev) {
        if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        ev.stopPropagation();
        $(this).popover("toggle");
    });
};

gift = function (id, dr3, coin, quantity, source) {
    var rid = "g" + new Date().getTime() + "_" + stringGen(6);
    send("action", {
        cmd: "gift",
        id: id,
        gift: dr3,
        coin: Math.max(1, parseInt(coin || 1, 10) || 1),
        quantity: Math.max(1, parseInt(quantity || 1, 10) || 1),
        source: String(source || "profile"),
        request_id: rid
    });
};

wallGiftPop = function (trigger, targetLid, fallbackId, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    var btn = $(trigger);
    if (!btn.length) return false;
    var targetId = resolveWallGiftTargetId(targetLid, fallbackId);
    if (!targetId) {
        ondata("not", { force: true, msg: "صاحب المنشور غير متصل الآن" });
        return false;
    }
    try {
        btn.popover("destroy");
    } catch (e) {}
    btn.popover({
        container: "body",
        placement: "auto left",
        trigger: "manual",
        html: true,
        template: '<div class="popover gift-sheet-popover wall-gift-pop" role="tooltip"><div class="arrow"></div><div class="popover-content"></div></div>',
        content: function () {
            return buildGiftMiniPopoverContent("wall", targetId, "");
        }
    });
    btn.popover("show");
    return false;
};

buildGiftMiniCardsHtml = function (mode, targetId, targetBox, activeCategory) {
    var html = "";
    $.each(giftsGit || [], function (i, g) {
        if (!g || !g.file) return;
        var category = getGiftMiniCategory(g);
        if (activeCategory && category !== activeCategory) return;
        var coin = Math.max(1, parseInt(g.coin, 10) || 1);
        var name = getGiftMiniName(g, i);
        html += '<button type="button" class="gift-mini-card"'
            + ' style="border:1px solid #d9e2f1;background:#fff;border-radius:12px;padding:6px 4px 7px;text-align:center;box-shadow:0 4px 12px rgba(15,23,42,.05);"'
            + ' data-file="' + giftMiniEscapeHtml(g.file) + '"'
            + ' data-coin="' + coin + '"'
            + ' data-target="' + giftMiniEscapeHtml(targetBox || "") + '"'
            + ' onmousedown="' + buildGiftMiniAction(mode, targetId, g.file, coin) + '">';
        html += '<img style="width:46px;height:46px;object-fit:cover;border-radius:12px;background:#eef2f7;" src="gifts_git/' + giftMiniEscapeHtml(g.file) + '" alt="' + giftMiniEscapeHtml(name) + '">';
        html += '<div style="margin-top:4px;color:#111827;font-size:12px;line-height:1.1;min-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + giftMiniEscapeHtml(name) + '</div>';
        html += '<div style="margin-top:5px;display:inline-flex;align-items:center;gap:3px;padding:3px 6px;border-radius:999px;background:linear-gradient(135deg,#fff6d8,#ffe89a);color:#8a5a00;font-size:11px;box-shadow:inset 0 0 0 1px rgba(214,167,34,.25);">'
            + '<img src="imgs/gold.png" alt="" style="width:12px;height:12px;object-fit:contain;">'
            + '<span>' + coin + '</span>'
            + '</div>';
        html += '</button>';
    });
    if (!html) {
        html = "<div style='grid-column:1/-1;text-align:center;color:#6b7280;padding:10px 4px;'>لا توجد هدايا في هذا القسم</div>";
    }
    return html;
};

giftPopoverSwitchTab = function (btn, mode, targetId, targetBox, category) {
    var shell = $(btn).closest(".gift-mini-pop");
    if (!shell.length) return false;
    shell.find(".gift-mini-tab").css({ background: "transparent", color: "#1d78f2" }).removeClass("is-active");
    $(btn).css({ background: "#1d78f2", color: "#fff" }).addClass("is-active");
    shell.find(".gift-mini-grid").html(buildGiftMiniCardsHtml(mode, targetId, targetBox, category));
    return false;
};

buildGiftMiniPopoverContent = function (mode, targetId, targetBox) {
    var me = getuser(myid) || {};
    var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
    var categories = getGiftMiniCategories();
    var favorites = getGiftMiniFavorites();
    if (favorites.length && $.inArray("المفضلة", categories) === -1) {
        categories.unshift("المفضلة");
    }
    var activeCategory = categories.length ? categories[0] : "";
    var html = '<div class="gift-mini-pop break corner" style="width:300px;max-width:300px;">';
    html += '<div style="display:block;margin-bottom:8px;padding:7px 10px;border-radius:999px;background:#eef4ff;color:#1d4ed8;text-align:center;">رصيدك: ' + formatCoinNumber(myCoin) + ' كوين</div>';
    var selectedQty = getGiftMiniSelectedQuantity(mode);
    html += '<div style="display:flex;align-items:center;gap:5px;margin-bottom:8px;padding:4px;border:1px solid #c7dbff;border-radius:9px;background:#f8fbff;">';
    html += '<span style="font-size:11px;color:#1d4ed8;padding:0 4px;">الكمية</span>';
    $.each([1, 5, 10], function (_, q) {
        var activeQty = selectedQty === q;
        html += '<button type="button" class="gift-mini-qty' + (activeQty ? ' is-active' : '') + '"'
            + ' style="border:0;padding:4px 8px;border-radius:7px;background:' + (activeQty ? '#1d4ed8' : '#fff') + ';color:' + (activeQty ? '#fff' : '#1d4ed8') + ';font-size:11px;line-height:1;"'
            + ' onmousedown="return giftMiniSetQuantity(this,\'' + giftMiniJsString(mode) + '\',' + q + ');">x' + q + '</button>';
    });
    html += '</div>';
    if (categories.length) {
        html += '<div class="gift-mini-tabs" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:10px;padding:4px;border:1px solid #1d78f2;border-radius:10px;background:#fff;">';
        $.each(categories, function (i, category) {
            var active = i === 0;
            var categoryKey = category === "المفضلة" ? "__fav__" : category;
            html += '<button type="button" class="gift-mini-tab' + (active ? ' is-active' : '') + '"'
                + ' style="border:0;padding:5px 8px;border-radius:8px;background:' + (active ? '#1d78f2' : 'transparent') + ';color:' + (active ? '#fff' : '#1d78f2') + ';font-size:12px;white-space:nowrap;"'
                + ' onmousedown="return giftPopoverSwitchTab(this,\'' + giftMiniJsString(mode) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(categoryKey) + '\');">'
                + giftMiniEscapeHtml(category) + '</button>';
        });
        html += '</div>';
    }
    html += '<div class="gift-mini-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-height:250px;overflow-y:auto;padding-left:2px;">';
    html += buildGiftMiniCardsHtml(mode, targetId, targetBox, activeCategory);
    html += '</div></div>';
    return html;
};

buildGiftMiniCardsHtml = function (mode, targetId, targetBox, activeCategory) {
    var html = "";
    var favorites = getGiftMiniFavorites();
    var cards = [];
    $.each(giftsGit || [], function (i, g) {
        if (!g || !g.file) return;
        var category = getGiftMiniCategory(g);
        var file = String(g.file || "");
        var fav = $.inArray(file, favorites) !== -1;
        if (activeCategory === "__fav__" && !fav) return;
        if (activeCategory && activeCategory !== "__fav__" && category !== activeCategory) return;
        cards.push({ g: g, i: i, fav: fav, file: file, category: category });
    });
    cards.sort(function (a, b) {
        if (a.fav === b.fav) return a.i - b.i;
        return a.fav ? -1 : 1;
    });
    $.each(cards, function (_, card) {
        var g = card.g;
        var coin = Math.max(1, parseInt(g.coin, 10) || 1);
        var name = getGiftMiniName(g, card.i);
        var favorite = card.fav;
        html += '<button type="button" class="gift-mini-card"'
            + ' style="position:relative;border:1px solid #d9e2f1;background:#fff;border-radius:12px;padding:5px 4px 7px;text-align:center;box-shadow:0 4px 12px rgba(15,23,42,.05);min-height:112px;"'
            + ' data-file="' + giftMiniEscapeHtml(card.file) + '"'
            + ' data-coin="' + coin + '"'
            + ' data-quantity="' + getGiftMiniSelectedQuantity(mode) + '"'
            + ' data-target="' + giftMiniEscapeHtml(targetBox || "") + '"'
            + ' onclick="' + buildGiftMiniAction(mode, targetId, card.file, coin) + '">';
        html += '<span class="gift-mini-card__favorite' + (favorite ? ' is-active' : '') + '" style="position:absolute;top:6px;left:6px;width:22px;height:22px;line-height:22px;text-align:center;font-size:12px;border-radius:999px;background:#fff;border:1px solid #d9e2f1;color:' + (favorite ? '#f59e0b' : '#94a3b8') + ';display:grid;place-items:center;cursor:pointer;"'
            + ' onclick="event.stopPropagation(); return giftMiniToggleFavorite(event,this,\'' + giftMiniJsString(mode) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(card.file) + '\',\'' + giftMiniJsString(activeCategory || "") + '\');">&#9733;</span>';
        html += '<img style="width:64px;height:64px;object-fit:cover;border-radius:14px;background:#eef2f7;display:block;margin:0 auto;" src="gifts_git/' + giftMiniEscapeHtml(card.file) + '" alt="' + giftMiniEscapeHtml(name) + '">';
        html += '<div style="margin-top:5px;color:#111827;font-size:11px;line-height:1.1;min-height:24px;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;">' + giftMiniEscapeHtml(name) + '</div>';
        html += '<div style="margin-top:5px;display:inline-flex;align-items:center;gap:2px;padding:2px 5px;border-radius:999px;background:linear-gradient(135deg,#fff6d8,#ffe89a);color:#8a5a00;font-size:9px;line-height:1;box-shadow:inset 0 0 0 1px rgba(214,167,34,.25);">'
            + '<img src="imgs/coin-icon.jpg" alt="" style="width:14px;height:14px;object-fit:contain;">'
            + '<span>' + coin + '</span>'
            + '</div>';
        html += '</button>';
    });
    if (!html) {
        html = "<div style='grid-column:1/-1;text-align:center;color:#6b7280;padding:10px 4px;'>لا توجد هدايا في هذا القسم</div>";
    }
    return html;
};

var giftMiniSelectedGiftByMode = { room: "", pm: "", wall: "" };
var giftMiniActiveCategoryByMode = { room: "", pm: "", wall: "" };

function getGiftMiniModeKey(mode) {
    var key = String(mode || "room").toLowerCase();
    return key === "pm" || key === "wall" ? key : "room";
}
function getGiftMiniFavoritesLabel() {
    return "\u0627\u0644\u0645\u0641\u0636\u0644\u0629";
}
function giftMiniGetText(key) {
    var map = {
        balance: "\u0631\u0635\u064a\u062f\u0643",
        quantity: "\u0627\u0644\u0643\u0645\u064a\u0629",
        selectedGift: "\u0627\u0644\u0647\u062f\u064a\u0629 \u0627\u0644\u0645\u062d\u062f\u062f\u0629",
        total: "\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a",
        send: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0647\u062f\u064a\u0629",
        recharge: "\u0634\u062d\u0646 \u0627\u0644\u0631\u0635\u064a\u062f",
        chooseGift: "\u0627\u062e\u062a\u0631 \u0647\u062f\u064a\u0629 \u0644\u0644\u0645\u062a\u0627\u0628\u0639\u0629",
        noGifts: "\u0644\u0627 \u062a\u0648\u062c\u062f \u0647\u062f\u0627\u064a\u0627 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645",
        coins: "\u0643\u0648\u064a\u0646"
    };
    return map[key] || "";
}
function getGiftMiniAllCategories() {
    var categories = getGiftMiniCategories();
    if (getGiftMiniFavorites().length && $.inArray(getGiftMiniFavoritesLabel(), categories) === -1) {
        categories.unshift(getGiftMiniFavoritesLabel());
    }
    return categories;
}
function getGiftMiniCardsData(activeCategory) {
    var favorites = getGiftMiniFavorites();
    var cards = [];
    $.each(giftsGit || [], function (i, g) {
        if (!g || !g.file) return;
        var category = getGiftMiniCategory(g);
        var file = String(g.file || "");
        var fav = $.inArray(file, favorites) !== -1;
        if (activeCategory === "__fav__" && !fav) return;
        if (activeCategory && activeCategory !== "__fav__" && category !== activeCategory) return;
        cards.push({
            file: file,
            fav: fav,
            coin: Math.max(1, parseInt(g.coin, 10) || 1),
            name: getGiftMiniName(g, i)
        });
    });
    cards.sort(function (a, b) {
        if (a.fav === b.fav) return 0;
        return a.fav ? -1 : 1;
    });
    return cards;
}
function getGiftMiniActiveCategory(mode) {
    var key = getGiftMiniModeKey(mode);
    var categories = getGiftMiniAllCategories();
    var activeCategory = String(giftMiniActiveCategoryByMode[key] || "");
    if (!categories.length) {
        giftMiniActiveCategoryByMode[key] = "";
        return "";
    }
    if (activeCategory === "__fav__" && $.inArray(getGiftMiniFavoritesLabel(), categories) !== -1) {
        return activeCategory;
    }
    if (activeCategory && $.inArray(activeCategory, categories) !== -1) {
        return activeCategory;
    }
    activeCategory = categories[0] === getGiftMiniFavoritesLabel() ? "__fav__" : categories[0];
    giftMiniActiveCategoryByMode[key] = activeCategory;
    return activeCategory;
}
function getGiftMiniSelectedCard(mode, activeCategory) {
    var key = getGiftMiniModeKey(mode);
    var cards = getGiftMiniCardsData(activeCategory);
    var selectedFile = String(giftMiniSelectedGiftByMode[key] || "");
    var selectedCard = null;
    $.each(cards, function (_, card) {
        if (!selectedCard && card.file === selectedFile) {
            selectedCard = card;
        }
    });
    if (!selectedCard && cards.length) {
        selectedCard = cards[0];
        giftMiniSelectedGiftByMode[key] = selectedCard.file;
    }
    if (!cards.length) {
        giftMiniSelectedGiftByMode[key] = "";
    }
    return { card: selectedCard, cards: cards };
}
function giftMiniHideShell(shell) {
    var pop = $(shell).closest(".popover");
    pop.removeClass("in").hide();
    setTimeout(function () {
        pop.remove();
    }, 120);
}
giftMiniOpenRecharge = function () {
    try {
        $(".gift-sheet-popover, .popover").removeClass("in").hide();
        setTimeout(function () {
            $(".gift-sheet-popover, .popover").remove();
        }, 120);
    } catch (e) { }
    if (typeof openCoinTopupModal === "function") {
        openCoinTopupModal();
        return false;
    }
    if (typeof openCoinWalletCenterModal === "function") {
        openCoinWalletCenterModal();
        return false;
    }
    return false;
};
buildGiftMiniCardsHtml = function (mode, targetId, targetBox, activeCategory) {
    var selection = getGiftMiniSelectedCard(mode, activeCategory);
    var html = "";
    $.each(selection.cards, function (_, card) {
        var isSelected = selection.card && selection.card.file === card.file;
        html += '<button type="button" class="gift-mini-card' + (isSelected ? ' is-selected' : '') + '" data-file="' + giftMiniEscapeHtml(card.file) + '" data-coin="' + card.coin + '" data-quantity="' + getGiftMiniSelectedQuantity(mode) + '" onmousedown="return giftMiniSelectCard(this,\'' + giftMiniJsString(mode) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\');">';
        html += '<span class="gift-mini-card__favorite' + (card.fav ? ' is-active' : '') + '" onmousedown="return giftMiniToggleFavorite(event,this,\'' + giftMiniJsString(mode) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(card.file) + '\');">&#9733;</span>';
        html += '<div class="gift-mini-card__body">';
        html += '<div class="gift-mini-card__media"><img class="gift-mini-card__img" src="gifts_git/' + giftMiniEscapeHtml(card.file) + '" alt="' + giftMiniEscapeHtml(card.name) + '"></div>';
        html += '<div class="gift-mini-card__name">' + giftMiniEscapeHtml(card.name) + '</div>';
        html += '</div>';
        html += '<div class="gift-mini-card__price"><img src="imgs/coin-icon.jpg" alt="" class="gift-mini-card__coin"><span>' + card.coin + '</span></div>';
        html += "</button>";
    });
    if (!html) {
        html = '<div class="gift-mini-empty">' + giftMiniEscapeHtml(giftMiniGetText("noGifts")) + "</div>";
    }
    return html;
};
giftPopoverSwitchTab = function (btn, mode, targetId, targetBox, category) {
    var shell = $(btn).closest(".gift-mini-pop");
    if (!shell.length) return false;
    giftMiniActiveCategoryByMode[getGiftMiniModeKey(mode)] = String(category || "");
    shell.replaceWith(buildGiftMiniPopoverContent(mode, targetId, targetBox));
    return false;
};
buildGiftMiniPopoverContent = function (mode, targetId, targetBox) {
    var key = getGiftMiniModeKey(mode);
    var me = getuser(myid) || {};
    var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
    var categories = getGiftMiniAllCategories();
    var activeCategory = getGiftMiniActiveCategory(key);
    var selectedQty = getGiftMiniSelectedQuantity(key);
    var selectedCard = getGiftMiniSelectedCard(key, activeCategory).card;
    var totalCost = selectedCard ? selectedCard.coin * selectedQty : 0;
    var html = '<div class="gift-mini-pop" dir="rtl" data-mode="' + giftMiniEscapeHtml(key) + '" data-target-id="' + giftMiniEscapeHtml(targetId || "") + '" data-target-box="' + giftMiniEscapeHtml(targetBox || "") + '">';
    html += '<div class="gift-mini-pop__handle"></div><div class="gift-mini-pop__body"><div class="gift-mini-pop__topbar">';
    html += '<div class="gift-mini-balance"><span class="gift-mini-balance__label">' + giftMiniEscapeHtml(giftMiniGetText("balance")) + '</span><span class="gift-mini-balance__value">' + giftMiniEscapeHtml(formatCoinNumber(myCoin)) + " " + giftMiniEscapeHtml(giftMiniGetText("coins")) + "</span></div>";
    html += '<div class="gift-mini-qty-group"><span class="gift-mini-qty-group__label">' + giftMiniEscapeHtml(giftMiniGetText("quantity")) + "</span>";
    $.each([1, 5, 10], function (_, q) {
        html += '<button type="button" class="gift-mini-qty' + (selectedQty === q ? ' is-active' : '') + '" onmousedown="return giftMiniSetQuantity(this,\'' + giftMiniJsString(key) + '\',' + q + ');">x' + q + "</button>";
    });
    html += "</div></div>";
    if (categories.length) {
        html += '<div class="gift-mini-tabs">';
        $.each(categories, function (_, category) {
            var categoryKey = category === getGiftMiniFavoritesLabel() ? "__fav__" : category;
            html += '<button type="button" class="gift-mini-tab' + (activeCategory === categoryKey ? ' is-active' : '') + '" onmousedown="return giftPopoverSwitchTab(this,\'' + giftMiniJsString(key) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(categoryKey) + '\');">' + giftMiniEscapeHtml(category) + "</button>";
        });
        html += "</div>";
    }
    html += '<div class="gift-mini-grid">' + buildGiftMiniCardsHtml(key, targetId, targetBox, activeCategory) + '</div>';
    html += '<div class="gift-mini-footer"><div class="gift-mini-footer__actions"><button type="button" class="gift-mini-action gift-mini-action--secondary" onmousedown="return giftMiniOpenRecharge();">' + giftMiniEscapeHtml(giftMiniGetText("recharge")) + '</button><button type="button" class="gift-mini-action gift-mini-action--primary' + (selectedCard ? '' : ' is-disabled') + '" onmousedown="return giftMiniConfirmSend(this,\'' + giftMiniJsString(key) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\');">' + giftMiniEscapeHtml(giftMiniGetText("send")) + "</button></div>";
    html += '<div class="gift-mini-footer__info"><span>x' + selectedQty + '</span><span>•</span><span>' + (selectedCard ? giftMiniEscapeHtml(selectedCard.name) : giftMiniEscapeHtml(giftMiniGetText("chooseGift"))) + '</span></div></div></div>';
    return html;
};
giftMiniSetQuantity = function (btn, mode, qty) {
    var shell = $(btn).closest(".gift-mini-pop");
    var key = getGiftMiniModeKey(mode);
    giftMiniSelectedQuantityByMode[key] = Math.max(1, parseInt(qty, 10) || 1);
    if (shell.length) {
        shell.replaceWith(buildGiftMiniPopoverContent(key, shell.attr("data-target-id") || "", shell.attr("data-target-box") || ""));
    }
    return false;
};
giftMiniSelectCard = function (btn, mode, targetId, targetBox) {
    var card = $(btn).closest(".gift-mini-card");
    if (!card.length) return false;
    giftMiniSelectedGiftByMode[getGiftMiniModeKey(mode)] = String(card.attr("data-file") || "");
    var shell = card.closest(".gift-mini-pop");
    if (shell.length) {
        shell.replaceWith(buildGiftMiniPopoverContent(mode, targetId, targetBox));
    }
    return false;
};
giftMiniToggleFavorite = function (ev, btn, mode, targetId, targetBox, giftFile) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (ev && ev.stopPropagation) ev.stopPropagation();
    toggleGiftMiniFavorite(giftFile);
    var shell = $(btn).closest(".gift-mini-pop");
    if (shell.length) {
        shell.replaceWith(buildGiftMiniPopoverContent(mode, targetId, targetBox));
    }
    return false;
};
giftMiniConfirmSend = function (btn, mode, targetId, targetBox) {
    var key = getGiftMiniModeKey(mode);
    var selectedCard = getGiftMiniSelectedCard(key, getGiftMiniActiveCategory(key)).card;
    var shell = $(btn).closest(".gift-mini-pop");
    if (!selectedCard) return false;
    if (key === "room") {
        pickedgift($('<button data-file="' + giftMiniEscapeHtml(selectedCard.file) + '" data-coin="' + selectedCard.coin + '" data-quantity="' + getGiftMiniSelectedQuantity(key) + '" data-gift-source="room"></button>'));
    } else {
        gift(targetId, selectedCard.file, selectedCard.coin, getGiftMiniSelectedQuantity(key), key);
    }
    if (shell.length) {
        giftMiniHideShell(shell);
    }
    return false;
};

buildGiftMiniPopoverContent = function (mode, targetId, targetBox) {
    var key = getGiftMiniModeKey(mode);
    var me = getuser(myid) || {};
    var myCoin = Math.max(0, parseInt(me.coin, 10) || 0);
    var categories = getGiftMiniAllCategories();
    var activeCategory = getGiftMiniActiveCategory(key);
    var selectedQty = getGiftMiniSelectedQuantity(key);
    var selectedCard = getGiftMiniSelectedCard(key, activeCategory).card;
    var totalCost = selectedCard ? selectedCard.coin * selectedQty : 0;
    var html = '<div class="gift-mini-pop" dir="rtl" data-mode="' + giftMiniEscapeHtml(key) + '" data-target-id="' + giftMiniEscapeHtml(targetId || "") + '" data-target-box="' + giftMiniEscapeHtml(targetBox || "") + '">';
    html += '<div class="gift-mini-pop__handle"></div><div class="gift-mini-pop__body"><div class="gift-mini-pop__topbar">';
    html += '<div class="gift-mini-balance"><span class="gift-mini-balance__label">' + giftMiniEscapeHtml(giftMiniGetText("balance")) + '</span><span class="gift-mini-balance__value">' + giftMiniEscapeHtml(formatCoinNumber(myCoin)) + " " + giftMiniEscapeHtml(giftMiniGetText("coins")) + "</span></div>";
    html += '<div class="gift-mini-qty-group"><span class="gift-mini-qty-group__label">' + giftMiniEscapeHtml(giftMiniGetText("quantity")) + "</span>";
    $.each([1, 5, 10], function (_, q) {
        html += '<button type="button" class="gift-mini-qty' + (selectedQty === q ? ' is-active' : '') + '" onmousedown="return giftMiniSetQuantity(this,\'' + giftMiniJsString(key) + '\',' + q + ');">x' + q + "</button>";
    });
    html += "</div></div>";
    if (categories.length) {
        html += '<div class="gift-mini-tabs">';
        $.each(categories, function (_, category) {
            var categoryKey = category === getGiftMiniFavoritesLabel() ? "__fav__" : category;
            html += '<button type="button" class="gift-mini-tab' + (activeCategory === categoryKey ? ' is-active' : '') + '" onmousedown="return giftPopoverSwitchTab(this,\'' + giftMiniJsString(key) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\',\'' + giftMiniJsString(categoryKey) + '\');">' + giftMiniEscapeHtml(category) + "</button>";
        });
        html += "</div>";
    }
    html += '<div class="gift-mini-grid">' + buildGiftMiniCardsHtml(key, targetId, targetBox, activeCategory) + '</div>';
    html += '<div class="gift-mini-footer"><div class="gift-mini-footer__actions"><button type="button" class="gift-mini-action gift-mini-action--secondary" onmousedown="return giftMiniOpenRecharge();">' + giftMiniEscapeHtml(giftMiniGetText("recharge")) + '</button><button type="button" class="gift-mini-action gift-mini-action--primary' + (selectedCard ? '' : ' is-disabled') + '" onmousedown="return giftMiniConfirmSend(this,\'' + giftMiniJsString(key) + '\',\'' + giftMiniJsString(targetId || "") + '\',\'' + giftMiniJsString(targetBox || "") + '\');">' + giftMiniEscapeHtml(giftMiniGetText("send")) + "</button></div>";
    html += '<div class="gift-mini-footer__info"><span>x' + selectedQty + '</span><span>•</span><span>' + (selectedCard ? giftMiniEscapeHtml(selectedCard.name) : giftMiniEscapeHtml(giftMiniGetText("chooseGift"))) + '</span></div></div></div>';
    return html;
};

try {
    if (typeof initGiftPopovers === "function") {
        initGiftPopovers();
    }
} catch (giftPopoverInitError) {}

function stors(stor) {
    ensureZuckStylesLoaded();
    var currentSkin = getCurrentSkin();
    stories = new Zuck('stories', {
        skin: 'snapgram',
        avatars: true,
        list: true,
        openEffect: true,
        cubeEffect: false,
        autoFullScreen: true,
        backButton: true,
        backNative: true,
        previousTap: true,
        localStorage: true,
        rtl: true,
        callbacks: {
    onOpen: function (storyId, callback) {
      callback();
     
      socket.emit("sviw");

      
    },
    onView: function (storyId) {
     
        var sdar =stories.data[storyId].items.length

        alert(sdar);
        if(sdar ==1){
            socket.emit('storvi', {

                sid:storyId,
                item:0
            
            })
            sid1 =storyId;
        item1=0;
        }else{
            socket.emit('storvi', {

                sid:storyId,
                item:sdar-1
            
            })
            sid1 =storyId;
        item1=sdar-1;
        }
        
        
    
        if(storyId === getuser(myid).lid){
         
            $(".eas").css("display", "block");
          
        }else{
            $(".eas").css("display", "none");
        }
    },
    onEnd: function (storyId, callback) {
      callback();
     
    },
    onClose: function (storyId, callback) {
      callback();
    
    },
    onNextItem: function (storyId, nextStoryId, callback) {
      callback();

    },
    onNavigateItem: function (storyId, nextStoryId, callback) {
        callback();

        if(storyId === getuser(myid).lid){
          
            $(".eas").css("display", "block");
         
        }else{
            $(".eas").css("display", "none");
        }
     
     
      var sda= stories.data[storyId].currentItem;
  
     sid1 =storyId;
        item1=sda;
      socket.emit('storvi', {

        sid:storyId,
        item:sda
    
    })
    }
  },

        stories: stor,

    });
}

window.__appSocialReady = true;
