(function () {
    function setprofile() {
        var d = {};
        d.topic = $(".stopic").val();
        d.msg = $(".smsg").val();
        d.ucol = "#" + $(".scolor").val().split("#").join("");
        d.mcol = "#" + $(".mcolor").val().split("#").join("");
        d.bg = "#" + $(".sbg").val().split("#").join("");
        d.gcol = "#" + $(".gcolor").val().split("#").join("");
        var u = getuser(myid);
        d.pic = u.pic;
        d.pich = u.pich;
        d.username = u.username;
        var xxx = $(".yp").val();
        d.yp = $(".yp").val();
        if (xxx.includes("youtu.be/")) {
            var str = d.yp;
            var splitted = str.split('youtu.be/'); //this will output ["1234", "56789"]
            var first = splitted[0]; //"1234"
            var second = splitted[1]; //"56789"
            d.yp = splitted[1];
        } else if (xxx.includes("https") || xxx.includes("http")) {
            d.yp = "";
        }
        if (u) {
            u.topic = d.topic;
            u.msg = d.msg;
            u.ucol = d.ucol;
            u.mcol = d.mcol;
            u.bg = d.bg;
            u.gcol = d.gcol;
            u.yp = d.yp;
            if (typeof updateu === "function") {
                updateu(u.id, u);
            }
            if (typeof schedulePresencePanelsRefresh === "function") {
                schedulePresencePanelsRefresh(true);
            }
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
    function getProfileActionPopoverSelectors() {
        return ".ugift, .ugiftico, .ubnr, .uthem, .ucover";
    }
    function getProfileActionPopoverScopedSelectors() {
        return $.map(getProfileActionPopoverSelectors().split(","), function (selector) {
            selector = $.trim(selector || "");
            return selector ? "#upro " + selector : null;
        }).join(", ");
    }
    function destroyProfileActionPopovers(ht) {
        var selectors = getProfileActionPopoverSelectors();
        $(document.body).find(".upro-action-popover").remove();
        if (!ht || !ht.length) {
            return;
        }
        ht.find(selectors).each(function () {
            var trigger = $(this);
            trigger.removeData("upro-popover-open");
            try {
                trigger.popover("destroy");
            } catch (err) { }
        });
    }
    function placeProfileActionPopover(trigger) {
        if (!trigger || !trigger.length) {
            return;
        }
        var instance = trigger.data("bs.popover");
        if (!instance) {
            return;
        }
        var tip = typeof instance.tip === "function" ? instance.tip() : instance.$tip;
        var pop = tip && tip.jquery ? tip : $(tip || []);
        if (!pop.length) {
            return;
        }
        var rect = trigger[0].getBoundingClientRect();
        var viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
        var viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
        var padding = viewportWidth <= 480 ? 10 : 12;
        var gap = 10;
        pop.css({
            position: "fixed",
            inset: "auto",
            left: 0,
            top: 0,
            right: "auto",
            bottom: "auto",
            display: "block"
        });
        var popWidth = pop.outerWidth() || 0;
        var popHeight = pop.outerHeight() || 0;
        var canOpenBelow = rect.bottom + gap + popHeight <= viewportHeight - padding;
        var top = canOpenBelow ? rect.bottom + gap : rect.top - popHeight - gap;
        top = Math.max(padding, Math.min(viewportHeight - popHeight - padding, top));
        var left = rect.right - popWidth;
        left = Math.max(padding, Math.min(viewportWidth - popWidth - padding, left));
        pop.removeClass("upro-action-popover--above upro-action-popover--below");
        pop.addClass(canOpenBelow ? "upro-action-popover--below" : "upro-action-popover--above");
        pop.css({
            top: Math.round(top) + "px",
            left: Math.round(left) + "px"
        });
    }
    function bindProfileActionPopover(ht, selector, title, contentFactory) {
        var trigger = ht.find(selector);
        try {
            trigger.popover("destroy");
        } catch (err) { }
        trigger.off("hidden.bs.popover.uproPopoverState").on("hidden.bs.popover.uproPopoverState", function () {
            $(this).removeData("upro-popover-open");
        });
        trigger.css("background-color", "").off(".uproPopover").on("click.uproPopover", function (event) {
            event.preventDefault();
            event.stopPropagation();
            var btn = $(this);
            var alreadyOpen = btn.data("upro-popover-open") === true;
            destroyProfileActionPopovers(ht);
            if (alreadyOpen) {
                btn.removeData("upro-popover-open");
                return;
            }
            var dd = contentFactory();
            btn.data("upro-popover-open", true);
            btn.popover({
                placement: "bottom",
                container: "body",
                trigger: "manual",
                sanitize: false,
                html: true,
                title: title,
                content: dd[0].outerHTML + "",
                template: '<div class="popover upro-action-popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
            }).popover("show");
            var instance = btn.data("bs.popover");
            var tip = instance && typeof instance.tip === "function" ? instance.tip() : instance && instance.$tip;
            var pop = tip && tip.jquery ? tip : $(tip || []);
            if (pop.length) {
                pop.off(".uproPopover").on("click.uproPopover", function (e) {
                    e.stopPropagation();
                });
                pop.find(".popover-content").html(dd[0].outerHTML);
            }
            placeProfileActionPopover(btn);
        });
    }

    function getAutoPromotionClientRequiredPoints(powerRow) {
        if (!powerRow) {
            return 0;
        }
        var explicitPoints = parseInt(powerRow.auto_points, 10) || 0;
        return explicitPoints > 0 ? explicitPoints : 0;
    }

    function isAutoPromotionClientPower(powerRow) {
        if (!powerRow || !powerRow.name) {
            return false;
        }
        if (!Number(powerRow.auto_enabled || powerRow.auto_promote || 0)) {
            return false;
        }
        return getAutoPromotionClientRequiredPoints(powerRow) > 0;
    }

    function getAutoPromotionClientRules() {
        var source = $.isArray(powers) ? powers : [];
        return $.map(source, function (powerRow) {
            if (!isAutoPromotionClientPower(powerRow)) {
                return null;
            }
            return {
                power: powerRow,
                points: getAutoPromotionClientRequiredPoints(powerRow),
                rank: Math.max(0, parseInt(powerRow.rank, 10) || 0)
            };
        }).sort(function (a, b) {
            if (a.points !== b.points) {
                return a.points - b.points;
            }
            return a.rank - b.rank;
        });
    }

    function renderAutoPromotionProgress(ht, user) {
        var box = ht.find(".upro-auto-progress");
        if (!box.length) {
            console.error("Progress Bar: Box element .upro-auto-progress not found in DOM!");
            return;
        }

        var points = Math.max(0, parseInt(user && user.evaluation, 10) || 0);
        var rules = typeof getAutoPromotionClientRules === "function" ? getAutoPromotionClientRules() : [];

        console.log("Progress Bar Debug:", {
            userId: user ? user.id : "null",
            userPoints: points,
            userPower: user ? user.power : "null",
            rulesCount: rules.length
        });

        if (!user || !rules.length) {
            console.warn("Progress Bar: No user or no rules found. Hiding box.");
            box.addClass("hidden");
            return;
        }

        // Force show if we have rules, even if user is admin
        box.removeClass("hidden");

        var currentRule = null;
        var nextRule = null;
        for (var i = 0; i < rules.length; i++) {
            if (points >= rules[i].points) {
                currentRule = rules[i];
            } else {
                nextRule = rules[i];
                break;
            }
        }

        var startPoints = currentRule ? currentRule.points : 0;
        var endPoints = nextRule ? nextRule.points : Math.max(startPoints, points);
        var percent = 100;

        if (nextRule) {
            var span = Math.max(1, endPoints - startPoints);
            percent = Math.max(0, Math.min(100, Math.round(((points - startPoints) / span) * 100)));
        }

        var currentName = currentRule && currentRule.power ? String(currentRule.power.name || "عضو") : "عضو";
        var nextName = nextRule && nextRule.power ? String(nextRule.power.name || "") : "";
        var remaining = nextRule ? Math.max(0, nextRule.points - points) : 0;


        // Render Rank Icon
        var targetPower = nextRule ? nextRule.power : (currentRule ? currentRule.power : null);
        var medalBox = box.find(".upro-auto-progress-medal");
        var rankLabel = box.find(".rank-visual span");

        if (targetPower) {
            rankLabel.text(targetPower.name || "عضو");
            if (targetPower.ico) {
                if (targetPower.ico.indexOf("/") !== -1 || targetPower.ico.indexOf(".") !== -1) {
                    medalBox.html('<img src="' + targetPower.ico + '" style="width:64px;height:64px;object-fit:contain;">');
                } else {
                    medalBox.html('<i class="' + targetPower.ico + '" style="font-size:50px;"></i>');
                }
            } else {
                medalBox.html("🏅");
            }
        }
        box.find(".upro-auto-progress-heading").text("الترقية الآلية");
        box.find(".upro-auto-progress-title").text(nextRule ? ("نحو رتبة " + nextName) : "وصل إلى أعلى ترقية آلية");
        box.find(".upro-auto-progress-percent").text(percent + "%");
        box.find(".upro-auto-progress-fill").css("width", percent + "%");
        box.find(".upro-auto-progress-current").text("الحالي: " + currentName + " / " + points + " نقطة");
        box.find(".upro-auto-progress-remaining").text(nextRule ? ("المتبقي: " + remaining + " نقطة") : "اكتملت الترقيات");

        console.log("Progress Bar: Rendered successfully with " + percent + "%");
    }

    function upro(id) {
        switchUproView("profile");
        console.log("upro(id) called with:", id);
        var rowner = power.roomowner;
        var u = getuser(id);

        ybshort = "https://youtu.be/" + u.yp;
        // console.log(ybshort);
        ybshortimg = "https://img.youtube.com/vi/1ExUv9x9H4g/0.jpg";
        addElements2(ybshort, ybshortimg);
        if (u == null) {
            return;
        }
        if (u.s && getpower(u.power).rank > power.rank) {
            return;
        }
        var ht = $("#upro");
        ht.attr("data-profile-user-id", id);
        ht.attr("data-profile-user-lid", String((u && u.lid) || ""));
        ht.attr("data-profile-user-uid", String((u && u.uid) || ""));
        ht.find(".city").hide();
        ht.find("#Paris").show();
        ht.find(".tablink").removeClass("w3-red");
        ht.find(".tablink").eq(0).addClass("w3-red");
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
        $("#myadmin").text("شخصيتي");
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
        var publicProfilePic = String(u.pich || "").trim();
        ht.find(".spic2").css("background-image", publicProfilePic ? 'url("' + publicProfilePic + '")' : "").removeClass("fitimg").addClass("fitimg");
        ht.find(".upro-public-cover-image").attr("src", publicProfilePic || "pic.png").toggleClass("hidden", !publicProfilePic);
        ht.find(".u-pic").css("background-image", 'url("' + upic.join(".") + '")').removeClass("fitimg").addClass("fitimg");
        if (ybshort == "https://youtu.be/") {
            ht.find(".proyps").text("لا يوجد");
            ht.find(".upro-yt-play-btn").addClass("hidden").off("click.uproPlay");
        } else {
            ht.find(".proyps").text("تم ضبط أغنية");
            ht.find(".upro-yt-play-btn").removeClass("hidden").off("click.uproPlay").on("click.uproPlay", function(ev) {
                if (typeof openProfileSongPlayerForUser === "function") {
                    return openProfileSongPlayerForUser(u.id, ev);
                }
            });
        }

        if (u.time != null) {
            ht.find(".timetoday").text(new Date(new Date().getTime() - u.time).getTime().time() + " : متصل منذ");
        }
        ht.find(".user-name").text(u.topic).css("color", u.ucol || "#121a2c");
        var isVerified = false;
        // Strict check for verification fields
        if (u.verified == "1" || u.verified === "true" || u.verified === true ||
            u.is_verified == "1" || u.is_verified === true ||
            u.documents == "1" || u.documents === true) {
            isVerified = true;
        }
        // Only call helper if still false
        if (typeof isPresenceUserVerified === "function" && !isVerified) {
            isVerified = isPresenceUserVerified(u);
        }

        var badge = ht.find(".upro-verified-badge");
        if (isVerified) {
            badge.removeClass("hidden").css("display", "grid");
        } else {
            badge.addClass("hidden").css("display", "none");
        }

        // Set color via CSS variable to override !important rules in customize.css
        var nameColor = u.ucol || "#121a2c";
        ht[0].style.setProperty("--upro-name-color", nameColor);
        ht.find(".user-name").text(u.topic);
        // Handle Follow button visibility (hide on own profile)
        if (u.id == myid) {
            ht.find(".upro-follow-btn").hide();
        } else {
            ht.find(".upro-follow-btn").show();
            // Check if already following (if logic exists in ucach or similar)
            var isFollowing = false;
            if (typeof isUserFollowing === "function") { isFollowing = isUserFollowing(u.id); }
            ht.find(".upro-follow-btn").attr("data-following", isFollowing);
            if (isFollowing) {
                ht.find(".upro-follow-btn").text("✓ متابع").css("background", "#f1f5f9").css("color", "#64748b").css("box-shadow", "none");
            } else {
                ht.find(".upro-follow-btn").text("👥 متابعة").css("background", "#7c3aed").css("color", "#fff");
            }
        }

        var userPowerObj = getpower(u.power || "");
        var powerIconHtml = "";
        if (userPowerObj && userPowerObj.ico) {
            powerIconHtml = '<img src="sico/' + userPowerObj.ico + '" style="max-height:18px;max-width:18px;" class="inline-block object-contain" alt=""> ';
        }
        ht.find(".user-pow").html(powerIconHtml + (u.power || "عضو"));
        ht.find(".upro-membership-badge").html(powerIconHtml + (u.power || "عضو"));
        if (u.offline === true || parseInt(u.stat, 10) === 3) {
            ht.find(".user-st").text("غير متصل");
            ht.find(".stat-s").css("color", "gray");
        } else if (u.stat == 0) {
            ht.find(".user-st").text("متصل");
            ht.find(".stat-s").css("color", "green");

        } else if (u.stat == 1) {
            ht.find(".user-st").text("بعيد عن الجهاز");
            ht.find(".stat-s").css("color", "#f0ad4e");
        }
        ht.find(".user-pow").html(powerIconHtml + (u.power || "عضو"));
        var plainStatus = $("<div>" + (u.msg || "") + "</div>").text().trim();
        ht.find(".upro-points-value").text(abbreviateNumber(u.evaluation || 0));
        ht.find(".upro-coins-value").text(formatCoinNumber(u.coin || 0));
        ht.find(".upro-wall-likes-count").text(abbreviateNumber(u.wall_post_likes || 0));
        ht.find(".upro-gifts-received-count").text(abbreviateNumber(u.gifts_received_count || 0));
        ht.find(".upro-quick-views").text(abbreviateNumber(u.rep || 0));
        ht.find(".upro-quick-message").text(plainStatus || "لا توجد رسالة حالة");
        ht.find('.pointtop').text(u.evaluation + ' : النقاط');
        renderAutoPromotionProgress(ht, u);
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
        ht.find(".upro-likes-value").text(abbreviateNumber(u.rep || 0) + "");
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
        var me = typeof getuser === "function" ? getuser(myid) : null;
        var targetId = u && u.uid ? String(u.uid) : String(id || "");
        var targetSocketId = String(id || "");
        var myFollowId = me && me.uid ? String(me.uid) : String(myid || "");
        var canUseFollow = !!(me && me.islogin === "عضو" && u && u.islogin === "عضو");
        var followBtn = ht.find(".upro-follow-btn");

        followBtn.attr("data-following", "false").removeAttr("data-follow-pending");
        if (canUseFollow && targetId && targetId !== myFollowId) {
            followBtn.removeClass("hidden").css("display", "flex");
            ht.off("click.uproFollow", ".upro-follow-btn").on("click.uproFollow", ".upro-follow-btn", function () {
                var btn = $(this);
                if (btn.attr("data-follow-pending") === "1") {
                    return;
                }
                var isFollowing = btn.attr("data-following") === "true";
                btn.attr("data-follow-pending", "1").prop("disabled", true);
                btn.find(".follow-text").text("جاري...");
                if (isFollowing) {
                    send("unfollow_user", { target_id: targetId, target_uid: targetId, target_socket_id: targetSocketId });
                } else {
                    send("follow_user", { target_id: targetId, target_uid: targetId, target_socket_id: targetSocketId });
                }
                setTimeout(function () {
                    if (btn.attr("data-follow-pending") === "1") {
                        updateFollowUI(targetId, isFollowing, null);
                    }
                }, 1500);
            });
            send("get_follow_info", { target_id: targetId, target_uid: targetId, target_socket_id: targetSocketId });
        } else {
            followBtn.addClass("hidden").hide();
            ht.off("click.uproFollow", ".upro-follow-btn");
            if (targetId) {
                send("get_follow_info", { target_id: targetId, target_uid: targetId, target_socket_id: targetSocketId });
            }
        }

        $(document).off("click.uproPopoverProfile").on("click.uproPopoverProfile", function (event) {
            if ($(event.target).closest(".upro-action-popover, " + getProfileActionPopoverScopedSelectors()).length) {
                return;
            }
            destroyProfileActionPopovers($("#upro"));
        });
        $(window).off("resize.uproPopoverProfile").on("resize.uproPopoverProfile", function () {
            destroyProfileActionPopovers($("#upro"));
        });
        ht.off("scroll.uproPopoverProfile").on("scroll.uproPopoverProfile", function () {
            destroyProfileActionPopovers(ht);
        });
        ht.off("hidden.bs.modal.uproPopoverProfile").on("hidden.bs.modal.uproPopoverProfile", function () {
            destroyProfileActionPopovers(ht);
        });
        bindProfileActionPopover(ht, ".ugift", "أرسل هديه !", function () {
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
            return dd;
        });
        bindProfileActionPopover(ht, ".ugiftico", "إهداء أيقونة", function () {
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
            return dd;
        });
        bindProfileActionPopover(ht, ".ubnr", "البنر", function () {
            var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
            $.each(sico, function (i, e) {
                dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='sico/" + e + "' onclick='ubnr(\"" + id + "\",\"" + e + "\");$(this).parent().pop(\"remove\")'>");
            });
            dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban' onclick='ubnr(\"" + id + "\",\"\");$(this).parent().pop(\"remove\")'>إزاله البنر</button>");
            return dd;
        });
        bindProfileActionPopover(ht, ".uthem", "الثيم", function () {
            var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
            $.each(them, function (i, e) {
                dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='them/" + e + "' onclick='uthem(\"" + id + "\",\"" + e + "\");$(this).parent().pop(\"remove\")'>");
            });
            dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban' onclick='uthem(\"" + id + "\",\"\");$(this).parent().pop(\"remove\")'>إزاله الثيم</button>");
            return dd;
        });
        bindProfileActionPopover(ht, ".ucover", "الاطار", function () {
            var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
            $.each(cover, function (i, e) {
                dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='cover/" + e + "' onclick='ucover(\"" + id + "\",\"" + e + "\");$(this).parent().pop(\"remove\")'>");
            });
            dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban' onclick='ucover(\"" + id + "\",\"\");$(this).parent().pop(\"remove\")'>إزاله الاطار</button>");
            return dd;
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
        if (targetId !== myFollowId) {
            if (targetId) {
                socket.emit("record_profile_visit", { owner_id: targetId, owner_socket_id: targetSocketId });
            }
            ht.find(".upro-visitors-container").addClass("hidden");
        } else {
            ht.find(".upro-visitors-container").removeClass("hidden");
            if (me && me.islogin === "عضو") {
                socket.emit("get_profile_visitors_count");
            } else {
                updateProfileVisitorsCount(0);
                $(".upro-visitors-badge").addClass("hidden").text("0");
            }
        }

        ht.find(".upm").off().click(function () {
            ht.modal("hide");
            openw(id, true);
        });
        fixSize(1);
    }
    function openProfileVisitors() {
        if (!myid) return;
        var me = typeof getuser === "function" ? getuser(myid) : null;
        if (!me || me.islogin !== "عضو") {
            $(".upro-visitors-list").empty();
            $(".upro-visitors-empty")
                .removeClass("hidden")
                .html("قم بتسجيل عضوية حتى تتمتع بهذه الميزة والعديد من الميزات الأخرى");
            $("#profileVisitorsModal").modal("show");
            return;
        }
        socket.emit("get_profile_visitors");
        $("#profileVisitorsModal").modal("show");

        // Reset badge
        $(".upro-visitors-badge").addClass("hidden").text("0");
        socket.emit("mark_visits_seen");
    }

    function updateProfileVisitorsCount(count) {
        count = Math.max(0, parseInt(count, 10) || 0);
        $(".upro-visitors-total").text(count);
    }

    function renderProfileVisitors(data) {
        var list = $(".upro-visitors-list");
        var empty = $(".upro-visitors-empty");
        var visitors = $.isArray(data) ? data : (data && $.isArray(data.visitors) ? data.visitors : []);
        var totalCount = data && typeof data === "object" && !$.isArray(data) && data.total_count !== undefined ? data.total_count : visitors.length;
        list.empty();
        updateProfileVisitorsCount(totalCount);

        if (!visitors.length) {
            empty.text("لا توجد مشاهدات حتى الآن").removeClass("hidden");
            return;
        }

        empty.addClass("hidden");
        var topMemberVisitCount = 0;
        $.each(visitors, function (i, visitor) {
            if (visitor && visitor.visitor_type !== "زائر") {
                topMemberVisitCount = Math.max(topMemberVisitCount, parseInt(visitor.visit_count, 10) || 0);
            }
        });
        $.each(visitors, function (i, v) {
            var visitCount = Math.max(1, parseInt(v.visit_count, 10) || 1);
            var visitorType = v.visitor_type === "زائر" ? "زائر" : "عضو";
            var visitorTypeClass = visitorType === "زائر" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700";
            var admirerNote = visitorType === "عضو" && visitCount > 10 && visitCount === topMemberVisitCount
                ? '<div class="mt-1 text-[10px] font-bold text-rose-500">قد يكون معجب بك</div>'
                : "";
            var time = "منذ فترة";
            try {
                if (typeof moment === "function") {
                    time = moment(v.visit_time).fromNow();
                } else {
                    var visitDate = new Date(v.visit_time);
                    if (isNaN(visitDate.getTime()) && v.visit_time) {
                        visitDate = new Date(String(v.visit_time).replace(/\s/, 'T'));
                    }
                    var diff = Date.now() - visitDate.getTime();
                    var mins = Math.floor(diff / 60000);
                    if (isNaN(mins)) {
                        time = "منذ فترة";
                    } else if (mins < 60) {
                        time = "منذ " + mins + " د";
                    } else if (mins < 1440) {
                        time = "منذ " + Math.floor(mins / 60) + " س";
                    } else {
                        time = "منذ " + Math.floor(mins / 1440) + " ي";
                    }
                }
            } catch (e) { }

            var item = $(`
            <div class="flex items-center gap-3 p-4 hover:bg-white transition cursor-pointer" onclick="upro('${v.visitor_id}'); $('#profileVisitorsModal').modal('hide');">
                <div class="relative">
                    <img src="${v.visitor_pic}" class="w-11 h-11 rounded-xl object-cover border border-slate-200 shadow-sm" onerror="this.src='pic.png'">
                    <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 min-w-0">
                        <div class="text-sm font-bold text-slate-800 truncate">${v.visitor_name}</div>
                        <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${visitorTypeClass}">${visitorType}</span>
                    </div>
                    <div class="text-[10px] text-slate-400 mt-0.5 font-medium">${time}</div>
                </div>
                <div class="shrink-0 text-center">
                    <div class="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700" dir="ltr">${visitCount}x</div>
                    ${admirerNote}
                </div>
                <div class="text-slate-300">
                    <i class="fa fa-chevron-left text-xs"></i>
                </div>
            </div>
        `);
            list.append(item);
        });
    }

    window.openProfileVisitors = openProfileVisitors;
    window.renderProfileVisitors = renderProfileVisitors;
    window.updateProfileVisitorsCount = updateProfileVisitorsCount;

    function popdiv(div, title) {
        ensureAppUiLoaded().then(function () {
            if (typeof window.__appRealPopDiv === "function") {
                window.__appRealPopDiv(div, title);
            }
        }).catch(function () { });
    }
    function newpop(title, body) {
        if (typeof window.__appRealNewPop === "function") {
            return window.__appRealNewPop(title, body);
        }
        ensureAppUiLoaded().catch(function () { });
        return null;
    }
    function rusers(rid) {
        if (typeof window.__appRealRoomUsers === "function") {
            return window.__appRealRoomUsers(rid);
        }
        ensureAppRoomAdminLoaded().catch(function () { });
        return [];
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
        if (typeof window.__appRealNormalizeMicLocksForForm === "function") {
            return window.__appRealNormalizeMicLocksForForm(input);
        }
        ensureAppRoomAdminLoaded().catch(function () { });
        return { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    }
    function readMicLocksFromForm(ht) {
        if (typeof window.__appRealReadMicLocksFromForm === "function") {
            return window.__appRealReadMicLocksFromForm(ht);
        }
        ensureAppRoomAdminLoaded().catch(function () { });
        return { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    }
    function applyMicLocksToForm(ht, locks) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealApplyMicLocksToForm === "function") {
                window.__appRealApplyMicLocksToForm(ht, locks);
            }
        }).catch(function () { });
    }
    function refreshMicLocksFormVisibility(ht) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealRefreshMicLocksFormVisibility === "function") {
                window.__appRealRefreshMicLocksFormVisibility(ht);
            }
        }).catch(function () { });
    }
    function parseRoomOwnerMetaForForm(value) {
        if (typeof window.__appRealParseRoomOwnerMetaForForm === "function") {
            return window.__appRealParseRoomOwnerMetaForForm(value);
        }
        ensureAppRoomAdminLoaded().catch(function () { });
        return null;
    }
    function getOwnerBadgeIdFromForm(ht) {
        if (typeof window.__appRealGetOwnerBadgeIdFromForm === "function") {
            return window.__appRealGetOwnerBadgeIdFromForm(ht);
        }
        ensureAppRoomAdminLoaded().catch(function () { });
        return (ht.find(".rbadgeid").val() || "").trim();
    }
    function setOwnerBadgeIdToForm(ht, badgeId) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealSetOwnerBadgeIdToForm === "function") {
                window.__appRealSetOwnerBadgeIdToForm(ht, badgeId);
            }
        }).catch(function () { });
    }
    function loadRoomBadgesCatalog(done) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealLoadRoomBadgesCatalog === "function") {
                window.__appRealLoadRoomBadgesCatalog(done);
            } else if (typeof done === "function") {
                done([]);
            }
        }).catch(function () {
            if (typeof done === "function") {
                done([]);
            }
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
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealPopulateRoomBadgeSelect === "function") {
                window.__appRealPopulateRoomBadgeSelect(ht, selectedBadgeId);
            }
        }).catch(function () { });
    }
    function populateRoomOwnerSelect(ht, roomId, selectedValue) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealPopulateRoomOwnerSelect === "function") {
                window.__appRealPopulateRoomOwnerSelect(ht, roomId, selectedValue);
            }
        }).catch(function () { });
    }
    function mkr() {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealOpenCreateRoom === "function") {
                window.__appRealOpenCreateRoom();
            }
        }).catch(function () { });
    }
    function mkr2() {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealOpenStoriesViewers === "function") {
                window.__appRealOpenStoriesViewers();
            }
        }).catch(function () { });
    }



    function removeimgroom() {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealRemoveRoomImage === "function") {
                window.__appRealRemoveRoomImage();
            }
        }).catch(function () { });
    }
    function redit(e) {
        ensureAppRoomAdminLoaded().then(function () {
            if (typeof window.__appRealEditRoom === "function") {
                window.__appRealEditRoom(e);
            }
        }).catch(function () { });
    }
    window.__appRealSetProfile = setprofile;
    window.__appRealLoadProfile = loadprofile;
    window.__appRealOpenProfile = upro;
    window.__appUsersReady = true;
})();

function updateFollowUI(targetId, isFollowing, stats) {
    var ht = $('#upro');
    if (stats) {
        ht.find('.upro-followers-count').text(abbreviateNumber(stats.followers || 0));
        ht.find('.upro-following-count').text(abbreviateNumber(stats.following || 0));
    }

    var btn = ht.find('.upro-follow-btn');
    btn.removeAttr('data-follow-pending').prop('disabled', false);

    if (typeof updateFollowButtonState === "function") {
        updateFollowButtonState(btn, isFollowing);
    }

    if (typeof addModernNotification === "function") {
        addModernNotification({ target_id: targetId, following: isFollowing }, "follow_updated");
    }
}
window.updateFollowUI = updateFollowUI;


function updateFollowButtonState(btn, isFollowing) {
    if (isFollowing) {
        btn.addClass("following").removeClass("not-following");
        btn.html("👥 إلغاء");
        btn.attr("data-following", "true");
    } else {
        btn.addClass("not-following").removeClass("following");
        btn.html("👥 متابعة");
        btn.attr("data-following", "false");
    }
}



function switchUproView(viewName) {
    $("#upro-dropdown").hide();
    $(".upro-view").addClass("hidden");

    if (viewName === "more") {
        $("#upro-more-view").removeClass("hidden");
        $(".upro-header-title").text("بيانات أكثر");
    } else {
        $("#upro-profile-view").removeClass("hidden");
        $(".upro-header-title").text("ملف المستخدم");
    }
}

$(document).on("click", function (e) {
    if (!$(e.target).closest(".top-btn.more").length) {
        $("#upro-dropdown").hide();
    }
});
