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
                    '<img style="width:32px;height:32px;object-fit:cover;cursor:pointer;" src="gifts_git/' + g.file + '" title="إرسال هدية" data-file="' + g.file + '" data-coin="' + coin + '" data-target="' + targetBox + '" onmousedown="pickedgift(this);return false;">' +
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
