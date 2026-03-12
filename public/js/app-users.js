(function () {
function setprofile() {
    var d = {};
    d.topic = $(".stopic").val();
    d.msg = $(".smsg").val();
    d.ucol = "#" + $(".scolor").val().split("#").join("");
    d.mcol = "#" + $(".mcolor").val().split("#").join("");
    d.bg = "#" + $(".sbg").val().split("#").join("");
    var u = getuser(myid);
    d.pic = u.pic;
    d.pich = u.pich;
    d.username = u.username;
    var xxx = $(".yp").val();
    d.yp = $(".yp").val();
    if(xxx.includes("youtu.be/")){
        var str= d.yp;
        var splitted = str.split('youtu.be/'); //this will output ["1234", "56789"]
        var first = splitted[0]; //"1234"
        var second = splitted[1]; //"56789"
        d.yp=splitted[1];
    }else if(xxx.includes("https") ||xxx.includes("http")  ){
        d.yp="";
    }
    setv("uprofile", JSON.stringify(d));
    send("setprofile", d);
}
function loadprofile() {
    var d = getv("uprofile");
    if (d == "") {
        return null;
    }
    try {
        return JSON.parse(getv("uprofile"));
    } catch (er) {
        return null;
    }
}

function upro(id) {
    var rowner = power.roomowner;
    var u = getuser(id);
    requestPresenceResync(true);
    
    ybshort="https://youtu.be/"+u.yp;
    // console.log(ybshort);
    ybshortimg="https://img.youtube.com/vi/1ExUv9x9H4g/0.jpg";
    addElements2(ybshort,ybshortimg);
    if (u == null) {
        return;
    }
    if (u.s && getpower(u.power).rank > power.rank) {
        return;
    }
    var ht = $("#upro");
    ht.attr("data-profile-user-id", id);
    ht.attr("data-profile-user-lid", String((u && u.lid) || ""));
    var upic = u.pic.split(".");
    if (u.pic.split("/").pop().split(".").length > 2) {
        upic.splice(upic.length - 1, 1);
    }
    ht.find(".star").html("");
    ht.find(".timetoday").text();
    ht.find(".pointtop").text();
    istogladmin = true;
    $(".isadmin").hide();
    $(".notadmin").show();
    $("#myadmin").text("أدوات إداريه");
    if (u.evaluation >= 0 && u.evaluation < 2000) {
        ht.find(".star").html('<i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 2000 && u.evaluation < 4000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 4000 && u.evaluation < 6000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 6000 && u.evaluation < 8000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 8000 && u.evaluation < 10000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation > 10000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i>');
    }
    ht.find(".spic2").css("background-image", 'url("' + u.pich + '")').removeClass("fitimg").addClass("fitimg");
    ht.find(".u-pic").css("background-image", 'url("' + upic.join(".") + '")').removeClass("fitimg").addClass("fitimg");
    if(ybshort == "https://youtu.be/")
    {
        ht.find(".proyps").text(" ");
        ht.find(".proyps2").text("لايوجد ");
      
    }else{
        ht.find(".proyps").text(ybshort);
        ht.find(".proyps2").text("قم بنسخ الرابط ولصقة في الحائط للاستماع ");
    }
  
    if (u.time != null) {
        ht.find(".timetoday").text(new Date(new Date().getTime() - u.time).getTime().time() + " : متصل منذ");
    }
    ht.find(".user-name").text(u.topic);
    ht.find(".user-pow").text(u.power);
    if(u.stat==0){
        ht.find(".user-st").text("متصل");
        ht.find(".stat-s").css("color","green");
        
    }else if(u.stat==1){
        ht.find(".user-st").text("بعيد عن الجهاز");
        ht.find(".stat-s").css("color","#f0ad4e");
    }
    ht.find(".user-pow").text(u.power);
    ht.find('.pointtop').text(u.evaluation + ' : النقاط');
    ht.find(".u-msg").html(u.msg);
    if (uf[(u.co || "").toLocaleLowerCase()] != null) {
        ht.find(".u-co").text(uf[u.co.toLocaleLowerCase()]).append('<img class="fl" src="flag/' + (u.co.toLowerCase().replace("il", "ps") || "tn") + '.png">');
    } else {
        ht.find(".u-co").text("--");
    }
    var ico = getico(u);
    var rtxt = "بدون غرفه";
    var room = getroom(normalizeRoomId(u.roomid));
    if (power.unick == true || (power.mynick == true && id == myid)) {
        $(".u-topic").val(u.topic);
     
        
        $("#myadmin").show();
        ht.find(".nickbox").show();
        ht.find(".u-nickc").off().click(function () {
            send("unick", {
                id: id,
                nick: ht.find(".u-topic").val()
            });
        });
    } else {
        ht.find(".nickbox").hide();
    }
    if (power.loveu) {
        ht.find(".roomzbox").show();
        $("#myadmin").show();
        ht.find(".rpwd").val("");
        var pba = ht.find(".roomz");
        pba.empty();
        for (var i = 0; i < rooms.length; i++) {
            var hh = $("<option></option>");
            hh.attr("value", rooms[i].id);
            if (rooms[i].id == myroom) {
                hh.css("color", "blue");
                hh.attr("selected", "true");
            }
            hh.text("[" +
                $("#rooms .r" + rooms[i].id).attr("v").padStart(2, "0") +
                "]" +
                rooms[i].topic);
            pba.append(hh);
        }
        var options = $("#rooms .roomz option");
        var arr = options.map(function (_, o) {
            return {
                t: $(o).text(),
                v: o.value
            };
        }).get();
        arr.sort(function (o1, o2) {
            var t1 = o1.t.toLowerCase(),
                t2 = o2.t.toLowerCase();
            return t1 > t2 ? -1 : t1 < t2 ? 1 : 0;
        });
        ht.find(".uroomz").off().click(function () {
            send("action", {
                cmd: "rinvite",
                id: id,
                rid: pba.val(),
                pwd: ht.find(".rpwd").val()
            });
        });
    } else {
        ht.find(".roomzbox").hide();
    }
    if (power.ulike) {
        $("#myadmin").show();
        ht.find(".likebox").show();
        ht.find(".likebox .likec").val(u.rep);
        ht.find(".ulikec").off().click(function () {
            var likes = parseInt(ht.find(".likebox .likec").val()) || 0;
            send("setLikes", {
                id: u.id,
                likes: likes
            });
        });
    } else {
        ht.find(".likebox").hide();
    }
    if (power.unick) {
        ht.find(".msgbox").show();
        $("#myadmin").show();
        ht.find(".msgbox .usmsg").val(u.msg);
        ht.find(".usmsgs").off().click(function () {
            var msgs = ht.find(".msgbox .usmsg").val();
            send("setMsg", {
                id: u.id,
                msg: msgs
            });
        });
    } else {
        ht.find(".msgbox").hide();
    }
    if (power.edituser) {
        ht.find(".sitebadgebox").show();
        $("#myadmin").show();
        var selectedSiteBadgeId = (u.site_badge_id || "").toString().trim();
        if (!selectedSiteBadgeId) {
            var parsedUserBadge = parseSiteBadgeValue(u.site_badge || {});
            selectedSiteBadgeId = parsedUserBadge && parsedUserBadge.id ? String(parsedUserBadge.id).trim() : "";
        }
        loadSiteBadgesCatalog(function () {
            populateUserSiteBadgeSelect(ht, selectedSiteBadgeId);
        });
        ht.find(".usitebadge").off().click(function () {
            send("setSiteBadge", {
                id: u.id,
                badgeId: (ht.find(".user-site-badge").val() || "").trim()
            });
        });
    } else {
        ht.find(".sitebadgebox").hide();
    }
    if (power.setpower) {
        powers = powers.sort(function (a, b) {
            return b.rank - a.rank;
        });
        ht.find(".powerbox").show();
        $("#myadmin").show();
        var pb = ht.find(".userpower");
        pb.empty();
        pb.append("<option></option>");
        for (var i = 0; i < powers.length; i++) {
            var hh = $("<option></option>");
            if (powers[i].rank > power.rank) {
                hh = $("<option style='display:none'></option>");
            }
            hh.attr("value", powers[i].name);
            if (powers[i].name == u.power) {
                hh.css("color", "blue");
                hh.attr("selected", "true");
            }
            hh.text("[" + powers[i].rank + "] " + powers[i].name);
            pb.append(hh);
        }
        ht.find(".powerbox .userdays").val(0);
        ht.find(".upower").off().click(function () {
            var days = parseInt(ht.find(".userdays").val()) || 0;
            $.get("cp.nd?cmd=setpower&token=" + token + "&id=" + u.idreg.split("#")[1] + "&power=" + pb.val() + "&days=" + days, function (d) {
                var jq = JSON.parse(d);
                if (jq.err == true) {
                    alert(jq.msg);
                } else {
                    alert("تم ترقيه العضو");
                    send("setpoweron", {
                        id: u.id,
                        power: pb.val()
                    });
                }
            });
        });
    } else {
        ht.find(".powerbox").hide();
    }
    if (room != null) {
        if (room.ops != null) {
            if (room.ops.indexOf(getuser(myid).lid) != -1 || room.owner == getuser(myid).lid || power.roomowner) {
                rowner = true;
            }
        }
        rtxt = '<div class="fl btn btn-primary dots roomh border" style="padding:0px 5px;max-width:180px;" onclick="rjoin(\'' + room.id + '\')"><img style="max-width:24px;" src=\'' + room.pic + "'>" + room.topic + "</div>";
        ht.find(".u-room").html(rtxt);
        ht.find(".u-room").show();
    } else {
        ht.find(".u-room").hide();
    }
    renderProfileRoomSection(ht, id);
    ht.off("hidden.bs.modal.profileRoomWatch").on("hidden.bs.modal.profileRoomWatch", function () {
        ht.removeAttr("data-profile-user-id");
        ht.removeAttr("data-profile-user-lid");
    });
    if (rowner) {
        ht.find(".urkick,.umod").show();
    } else {
        ht.find(".urkick,.umod").hide();
    }
    if (ismuted(u)) {
        ht.find(".umute").hide();
        ht.find(".uunmute").show();
    } else {
        ht.find(".umute").show();
        ht.find(".uunmute").hide();
    }
    ht.find(".ureport").hide();
    if (power.setpower != true) {
        ht.find(".uthem").hide();
        ht.find(".ucover").hide();
        ht.find(".ubnr").hide();
    } else {
        ht.find(".ubnr").show();
        ht.find(".uthem").show();
        ht.find(".ucover").show();
    }
    if (power.history != true) {
        ht.find(".uh").hide();
    } else {
        ht.find(".uh").show();
    }
    if (power.kick < 1) {
        ht.find(".ukick").hide();
        ht.find(".udelpic").hide();
    } else {
        ht.find(".ukick").show();
        ht.find(".udelpic").show();
    }
    if (!power.ban) {
        ht.find(".uban").hide();
    } else {
        ht.find(".uban").show();
    }
    if (power.upgrades < 1) {
        ht.find(".ugift").hide();
        ht.find(".ugiftico").hide();
    } else {
        ht.find(".ugift").show();
        ht.find(".ugiftico").show();
    }
    if (!power.meiut) {
        ht.find(".meiut").hide();
    } else {
        ht.find(".meiut").show();
    }
    ht.find(".uh").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        ht.modal("hide");
        var div = $('<div style="height:100%;" class="u-div break light"></div>');
        popdiv(div, "كشف النكات");
        $.get("uh?token=" + token + "&u2=" + id, function (d) {
            if (typeof d == "object") {
                $.each(d, function (i, e) {
                    var dd = $("<div class='borderg'></div>");
                    dd.append($("<div></div>").text(e.username));
                    dd.append($("<div></div>").text(e.topic));
                    dd.append($("<div></div>").text(e.ip));
                    dd.append($("<div></div>").text(e.fp));
                    div.append(dd);
                });
            } else {
                div.text(d);
            }
        });
    });
    ht.find(".umute").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        muteit(u);
        ht.find(".umute").hide();
        ht.find(".uunmute").show();
    });
    ht.find(".uunmute").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        unmute(u);
        ht.find(".umute").show();
        ht.find(".uunmute").hide();
    });
    ht.find(".umod").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("op+", {
            lid: u.lid
        });
    });
    ht.find(".ffff").css("background-color", "").off().click(function () {
        var btn = $(this);
        if (btn.attr("data-like-pending") === "1") {
            return;
        }
        btn.attr("data-like-pending", "1").css("background-color", "indianred");
        applyOptimisticProfileLike(id);
        send("action", {
            cmd: "like",
            id: id
        });
        setTimeout(function () {
            btn.removeAttr("data-like-pending");
        }, 1200);
    })
    ht.find(".ulike").css("background-color", "").off().click(function () {
        var btn = $(this);
        if (btn.attr("data-like-pending") === "1") {
            return;
        }
        btn.attr("data-like-pending", "1").css("background-color", "indianred");
        applyOptimisticProfileLike(id);
        send("action", {
            cmd: "like",
            id: id
        });
        setTimeout(function () {
            btn.removeAttr("data-like-pending");
        }, 1200);
    }).text(abbreviateNumber(u.rep || 0) + "");
    ht.find(".pointtop").text((u.evaluation || 0) + " : النقاط | " + (u.rep || 0) + " : اللايكات | " + formatCoinNumber(u.coin || 0) + " : كوين");
    ht.find(".ureport").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "report",
            id: id
        });
    });
    ht.find(".ukick").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "kick",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".udelpic").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "delpic",
            id: id
        });
    });
    ht.find(".urkick").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "roomkick",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".meiut").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred").text(!u.meiut ? "الغاء الاسكات" : "اسكات");
        send("action", {
            cmd: "meiut",
            id: id
        });
        ht.modal("hide");
    });
    if (u.meiut) {
        $(".meiut").css("background-color", "indianred").text("الغاء الاسكات");
    } else {
        $(".meiut").css("background-color", "").text("اسكات");
    }
    ht.find(".uban").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "ban",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".unot").css("background-color", "").off().click(function () {
        var m = prompt("اكتب رسالتك", "");
        if (m == null || m == "") {
            return;
        }
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "not",
            id: id,
            msg: m
        });
    });
    ht.find(".ugift").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break fl" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(giftsGit, function (i, g) {
            if (!g || !g.file) return;
            var coin = Math.max(1, parseInt(g.coin, 10) || 1);
            dd.append(
                '<span style="display:inline-block;padding:2px;margin:3px;border:1px solid #ddd;border-radius:6px;">' +
                '<img style="padding:2px;margin:2px;max-width:80px;max-height:40px;" class="btn hand borderg corner" src="gifts_git/' + g.file + '" onclick="gift(\'' + id + '\',\'' + g.file + '\',\'' + coin + '\');$(\'.ugift\').popover(\'hide\');">' +
                '<small style="display:block;text-align:center;">' + coin + "</small></span>"
            );
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='gift(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الهديه</button>');
        ht.find(".ugift").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "أرسل هديه !",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ugiftico").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break fl" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(dro3, function (i, e) {
            if (!e) return;
            dd.append(
                "<img style='padding:5px;margin:4px;max-width:80px;max-height:40px;' class='btn hand borderg corner' src='dro3/" +
                e +
                "' onclick='giftIcon(\"" +
                id +
                "\",\"" +
                e +
                "\");$(\".ugiftico\").popover(\"hide\");'>"
            );
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban' onclick='giftIcon(\"" + id + "\",\"\");$(this).parent().pop(\"remove\")'>إزاله الهدية</button>");
        ht.find(".ugiftico").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "إهداء أيقونة",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ubnr").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(sico, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='sico/" + e + "' onclick='ubnr(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='ubnr(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله البنر</button>');
        ht.find(".ubnr").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "البنر",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".uthem").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(them, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='them/" + e + "' onclick='uthem(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='uthem(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الثيم</button>');
        ht.find(".uthem").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "الثيم",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ucover").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(cover, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='cover/" + e + "' onclick='ucover(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='ucover(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الاطار</button>');
        ht.find(".ucover").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "الاطار",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.modal({
        backdrop: "static"
    });
    var uico = "";
    var giftIco = getGiftIco(u);
    if (giftIco != "") {
        uico += '<img class="fl u-gico" alt="" src="' + giftIco + '" style="max-height:18px;margin-right:2px;">';
    }
    if (ico != "") {
        uico += '<img class="fl u-ico"  alt="" src="' + ico + '">';
    }
    ht.find(".modal-title").html("<img style='width:18px;height:18px;' src='" + u.pic + "'>" + uico + u.topic);
    ht.find(".upm").off().click(function () {
        ht.modal("hide");
        openw(id, true);
    });
    fixSize(1);
}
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
function rusers(rid) {
    var targetRoomId = normalizeRoomId(rid);
    var r = getroom(targetRoomId);
    if (r == null) {
        return [];
    }
    return $.grep(users, function (e) {
        return normalizeRoomId(e.roomid) === targetRoomId;
    });
}
function getUrlParameter(sParam) {
    var sPageURL = window.location.search.substring(1);
    var sURLVariables = sPageURL.split("&");
    for (var i = 0; i < sURLVariables.length; i++) {
        var sParameterName = sURLVariables[i].split("=");
        if (sParameterName[0] == sParam) {
            return ("" + decodeURIComponent(sParameterName[1])).split("<").join("&#x3C;");
        }
    }
}
function ChangePassword() {
    var ChangePass = prompt("الرجاء إدخال كلمة المرور الجديدة");
    if (ChangePass != null) {
        send("chpass", {
            pass: ChangePass
        });
    }
}
function normalizeMicLocksForForm(input) {
    var locks = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    if (input && typeof input === "object") {
        for (var i = 1; i <= 5; i++) {
            var key = String(i);
            locks[key] = input[key] ? 1 : 0;
        }
    }
    return locks;
}
function readMicLocksFromForm(ht) {
    var locks = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    ht.find(".miclock").each(function () {
        var slot = String($(this).attr("data-slot") || "");
        if (!slot) return;
        locks[slot] = $(this).val() === "1" ? 1 : 0;
    });
    return locks;
}
function applyMicLocksToForm(ht, locks) {
    var norm = normalizeMicLocksForForm(locks);
    ht.find(".miclock").each(function () {
        var slot = String($(this).attr("data-slot") || "");
        $(this).val(norm[slot] ? "1" : "0");
    });
}
function refreshMicLocksFormVisibility(ht) {
    var micCount = parseInt(ht.find(".micnumber").val(), 10);
    if (isNaN(micCount)) micCount = 0;
    if (micCount < 0) micCount = 0;
    if (micCount > 5) micCount = 5;
    var micEnabled = ht.find(".broadcast").prop("checked");
    ht.find(".miclock-row").each(function () {
        var row = $(this);
        var slot = parseInt(row.attr("data-slot"), 10);
        var visible = micEnabled && slot >= 1 && slot <= micCount;
        row.toggle(visible);
        if (!visible) {
            row.find(".miclock").val("0");
        }
    });
}
function parseRoomOwnerMetaForForm(value) {
    if (!value) {
        return null;
    }
    if (typeof value === "object") {
        return value;
    }
    if (typeof value === "string") {
        try {
            return JSON.parse(value);
        } catch (e) {
            return null;
        }
    }
    return null;
}
function getOwnerBadgeIdFromForm(ht) {
    return (ht.find(".rbadgeid").val() || "").trim();
}
function setOwnerBadgeIdToForm(ht, badgeId) {
    ht.find(".rbadgeid").val((badgeId || "").toString());
}
function loadRoomBadgesCatalog(done) {
    $.get("/room_badges", function (raw) {
        var parsed = raw;
        if (typeof parsed === "string") {
            try {
                parsed = JSON.parse(parsed);
            } catch (e) {
                parsed = {};
            }
        }
        var list = [];
        if (parsed && parsed.data && $.isArray(parsed.data)) {
            list = parsed.data;
        }
        roomBadgesCatalog = list;
        if (typeof done === "function") done(list);
    }).fail(function () {
        roomBadgesCatalog = [];
        if (typeof done === "function") done([]);
    });
}
function loadSiteBadgesCatalog(done) {
    $.get("/site_badges", function (raw) {
        var parsed = raw;
        if (typeof parsed === "string") {
            try {
                parsed = JSON.parse(parsed);
            } catch (e) {
                parsed = {};
            }
        }
        var list = [];
        if (parsed && parsed.data && $.isArray(parsed.data)) {
            list = parsed.data;
        }
        siteBadgesCatalog = list;
        if (typeof done === "function") done(list);
    }).fail(function () {
        siteBadgesCatalog = [];
        if (typeof done === "function") done([]);
    });
}
function populateUserSiteBadgeSelect(ht, selectedBadgeId) {
    var select = ht.find(".user-site-badge");
    if (!select.length) {
        return;
    }
    var selected = (selectedBadgeId || "").toString().trim();
    select.html("");
    select.append($("<option></option>").val("").text("بدون شارة"));
    $.each(siteBadgesCatalog || [], function (i, badge) {
        var id = (badge && badge.id) ? String(badge.id).trim() : "";
        if (!id) {
            return;
        }
        var name = (badge && badge.name) ? String(badge.name).trim() : id;
        select.append($("<option></option>").val(id).text(name));
    });
    select.val(selected);
}
function populateRoomBadgeSelect(ht, selectedBadgeId) {
    var select = ht.find(".rbadgeid");
    if (!select.length) {
        return;
    }
    var selected = (selectedBadgeId || "").toString().trim();
    select.html("");
    select.append($("<option></option>").val("").text("بدون شارة"));
    $.each(roomBadgesCatalog || [], function (i, badge) {
        var id = (badge && badge.id) ? String(badge.id).trim() : "";
        if (!id) {
            return;
        }
        var name = (badge && badge.name) ? String(badge.name).trim() : id;
        select.append($("<option></option>").val(id).text(name));
    });
    select.val(selected);
}
function populateRoomOwnerSelect(ht, roomId, selectedValue) {
    var select = ht.find(".rowneruser");
    if (!select.length) {
        return;
    }
    var target = (selectedValue || "system").toString().trim();
    if (!target) {
        target = "system";
    }
    var targetKey = target.toLowerCase();
    select.html("");
    select.append($("<option></option>").val("system").text("system"));
    var added = { "system": true };
    function appendMember(member) {
        var idreg = ((member && member.idreg) ? String(member.idreg) : "").trim();
        if (!idreg) {
            return;
        }
        var key = "#" + idreg.replace(/^#/, "");
        if (added[key]) {
            return;
        }
        added[key] = true;
        var title = (member && member.topic) ? String(member.topic).trim() : "";
        var uname = ((member && member.username) ? String(member.username).trim() : "");
        if (!title) {
            title = uname || "Member";
        }
        var caption = uname ? (title + " (" + uname + ")") : (title + " (" + key + ")");
        select.append($("<option></option>").val(key).text(caption));
    }
    if (roomId) {
        var members = rusers(roomId) || [];
        $.each(members, function (i, member) {
            appendMember(member);
        });
    }
    if (typeof users !== "undefined" && $.isArray(users)) {
        $.each(users, function (i, member) {
            appendMember(member);
        });
    }
    if (!added[targetKey]) {
        var extraLabel = target;
        if (target !== "system") {
            extraLabel = "Selected (" + target + ")";
        }
        select.append($("<option></option>").val(target).text(extraLabel));
    }
    select.val(target);
}
function mkr() {
    picroom = "room.png";
    $("#ops").children().remove();
    var ht = $("#mkr");
    ht.find(".rsave").hide();
    ht.find(".rdelete").hide();
    ht.find(".modal-title").text("إنشاء غرفه جديدة");
    ht.modal({
        backdrop: "static"
    });
    ht.find(".rtopic").val("");
    ht.find(".rabout").val("");
    ht.find(".rpwd").val("");
    ht.find(".picroom").attr("src", "room.png");
    ht.find(".picroom").attr("onclick", "sendpicroom();");
    ht.find(".rwelcome").val("");
    ht.find(".rmax").val("");
    ht.find(".rlike").val("");
    ht.find(".micnumber").val("");
    populateRoomOwnerSelect(ht, null, "system");
    populateRoomBadgeSelect(ht, "");
    loadRoomBadgesCatalog(function () {
        populateRoomBadgeSelect(ht, "");
    });
    ht.find(".rdel").prop("checked", false).parent().show();
    ht.find(".broadcast").prop("checked", false).parent().show();
    applyMicLocksToForm(ht, null);
    ht.find(".micnumber, .broadcast").off(".miclocks").on("input.miclocks change.miclocks", function () {
        refreshMicLocksFormVisibility(ht);
    });
    refreshMicLocksFormVisibility(ht);
    ht.find(".rmake").show().off().click(function () {
        if (ht.find(".rtopic").val().trim().length <= 0) return alert("لا يمكن ترك اسم الغرفة فارغاً ");
        if (ht.find(".rabout").val().trim().length <= 0) return alert("لا يمكن ترك وصف الغرفة فارغاً ");
        if (ht.find(".rwelcome").val().trim().length <= 0) return alert("لا يمكن ترك  رسالة الترحيب فارغا");
        if (ht.find(".micnumber").val().trim().length <= 0) return alert("لايمكن ترك عدد المايكات فارغ");
        if (ht.find(".rmax").val().trim().length <= 0 || ht.find(".rmax").val() > 40 || ht.find(".rmax").val() < 2) return alert("يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2");
        roomSavePending = true;
        roomSavePendingMode = "create";
        roomSavePendingRoomId = "";
        send("r+", {
            topic: ht.find(".rtopic").val(),
            about: ht.find(".rabout").val(),
            welcome: ht.find(".rwelcome").val(),
            pass: ht.find(".rpwd").val(),
            max: ht.find(".rmax").val(),
            like: ht.find(".rlike").val(),
            delete: ht.find(".rdel").prop("checked"),
            broadcast: ht.find(".broadcast").prop("checked"),
            mic: ht.find(".micnumber").val(),
            micLocks: readMicLocksFromForm(ht),
            ownerTargetUser: (ht.find(".rowneruser").val() || "system").trim(),
            ownerBadgeId: getOwnerBadgeIdFromForm(ht),
            pic: picroom,
            color: ht.find(".colorrooms").val(),
        });
        ht.modal("hide");
    });
}
function mkr2() {
    
    picroom = "room.png";
    $("#ops").children().remove();
    var ht = $("#mkr2");
    
    ht.find(".rsave").hide();
    ht.find(".rdelete").hide();
    ht.find(".modal-title").text("إنشاء غرفه جديدة");
    ht.modal({
        backdrop: "static"
    });
    ht.find(".bodys").children().remove();;
  var cc= ht.find(".bodys");
    $.get("stor10", function (d) {
        if (typeof d == "string") {
            d = JSON.parse(d);
        }
        var data = d;
      
           
        var utop = $("#utop").html();
    
      var sv;
      var x=0;
        $.each(data, function (i, e) {
            // console.log(e.sid+ ":"+sid1);
            // console.log(e.item+ ":"+item1);
            
            if (e.item==item1) {
           
                
                 sv=i;
                  x++;
               
                    var uh = $(utop);
                    uh.find(".ntop").text(x);
                    uh.find(".u-topic").text(e.topic);
                    var p=getuserbylid(e.sid);
                    uh.find(".u-pic").css("background-image", 'url("' + e.photo + '")');
                   
              
                    cc.append(uh);
               
                   
            };
            ht.find(".modal-title").text("   شاهدها    "+ x);
       
        });
    });
    
 
}
    


function removeimgroom() {
    picroom = "room.png";
    $(".picroom").attr("src", "room.png");
}
function redit(e) {

    $("#ops").children().remove();
    if (e == null) {
        e = myroom;
    }
    var r = getroom(e);
    if (r == null) {
        return;
    }
    var ht = $("#mkr");
    ht.find(".modal-title").text("إداره الغرفه");
    ht.find(".rsave").show().off().click(function () {
        if (ht.find(".rtopic").val().trim().length <= 0) return alert("لا يمكن ترك اسم الغرفة فارغاً ");
        if (ht.find(".rabout").val().trim().length <= 0) return alert("لا يمكن ترك وصف الغرفة فارغاً ");
        if (ht.find(".rwelcome").val().trim().length <= 0) return alert("لا يمكن ترك  رسالة الترحيب فارغا");
        if (ht.find(".rmax").val().trim().length <= 0 || ht.find(".rmax").val() > 40 || ht.find(".rmax").val() < 2) return alert("يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2");
        roomSavePending = true;
        roomSavePendingMode = "edit";
        roomSavePendingRoomId = e;
        send("r^", {
            id: e,
            topic: ht.find(".rtopic").val(),
            about: ht.find(".rabout").val(),
            welcome: ht.find(".rwelcome").val(),
            broadcast: ht.find(".broadcast").prop("checked"),
            pass: ht.find(".rpwd").val(),
            max: ht.find(".rmax").val(),
            like: ht.find(".rlike").val(),
            mic: ht.find(".micnumber").val(),
            micLocks: readMicLocksFromForm(ht),
            ownerTargetUser: (ht.find(".rowneruser").val() || "").trim(),
            ownerBadgeId: getOwnerBadgeIdFromForm(ht),
            pic: picroom,
            color: ht.find(".colorrooms").val(),
        });
        ht.modal("hide");
    });

    ht.find(".rdelete").show().off().click(function () {
        send("r-", {
            id: e
        });
        ht.modal("hide");
    });
    ht.modal({
        backdrop: "static",
        title: "ffff"
    });
    ht.find(".rpwd").val("");
    ht.find(".rtopic").val(r.topic);
    ht.find(".rabout").val(r.about);
    ht.find(".rwelcome").val(r.welcome);
    ht.find(".broadcast").prop("checked", r.broadcast);
    ht.find(".rmax").val(r.max);
    ht.find(".rlike").val(r.rmli);
    var roomStageCount = (typeof r.stage_count !== "undefined") ? r.stage_count : r.mic;
    ht.find(".colorrooms").val(r.color).css("background-color", r.color),
        ht.find(".micnumber").val(roomStageCount),
        setTimeout(function () {
            ht.find(".picroom").attr("src", r.pic + "?1");
            picroom = r.pic;
        }, 50);
    var sourceLocks = null;
    if (r.micLocks && typeof r.micLocks === "object") {
        sourceLocks = r.micLocks;
    } else if (r.stage_state) {
        try {
            sourceLocks = (typeof r.stage_state === "string") ? JSON.parse(r.stage_state) : r.stage_state;
        } catch (err) {
            sourceLocks = null;
        }
    } else if (e == myroom && typeof roomLockedSlots !== "undefined") {
        sourceLocks = roomLockedSlots;
    }
    applyMicLocksToForm(ht, sourceLocks);
    ht.find(".micnumber, .broadcast").off(".miclocks").on("input.miclocks change.miclocks", function () {
        refreshMicLocksFormVisibility(ht);
    });
    refreshMicLocksFormVisibility(ht);
    var ownerMeta = parseRoomOwnerMetaForForm(r.room_owner_meta);
    var ownerFieldValue = "system";
    if (ownerMeta && ownerMeta.ownerId && ownerMeta.ownerId != "#1") {
        ownerFieldValue = ownerMeta.ownerId;
    } else if (r.owner && r.owner != "#1") {
        ownerFieldValue = String(r.owner).startsWith("#") ? r.owner : ("#" + r.owner);
    }
    populateRoomOwnerSelect(ht, e, ownerFieldValue);
    var selectedBadgeId = "";
    if (ownerMeta && ownerMeta.badge_id) {
        selectedBadgeId = String(ownerMeta.badge_id || "").trim();
    }
    populateRoomBadgeSelect(ht, selectedBadgeId);
    loadRoomBadgesCatalog(function () {
        populateRoomBadgeSelect(ht, selectedBadgeId);
    });
    ht.find(".picroom").attr("onclick", "sendpicroom('" + r.id + "');");
    ht.find(".rmake").hide();
    ht.find(".rdel").parent().hide();
    send("ops", {});
}
window.__appRealSetProfile = setprofile;
window.__appRealLoadProfile = loadprofile;
window.__appRealOpenProfile = upro;
window.__appUsersReady = true;
})();
