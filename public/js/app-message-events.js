(function () {

    var pmCallStatus = window.pmCallStatus || {};
    window.pmCallStatus = pmCallStatus;
    var ROOM_MESSAGE_SOUND_MUTED_STORAGE_KEY = "roomMessageSoundMuted";
    var roomMessageSoundMuted = readRoomMessageSoundMutedState();
    var roomMessageSoundAudioContext = null;
    var lastRoomMessageSoundAt = 0;

    function readRoomMessageSoundMutedState() {
        try {
            return window.localStorage && localStorage.getItem(ROOM_MESSAGE_SOUND_MUTED_STORAGE_KEY) === "1";
        } catch (e) {
            return false;
        }
    }

    function writeRoomMessageSoundMutedState(isMuted) {
        roomMessageSoundMuted = !!isMuted;
        try {
            if (window.localStorage) {
                localStorage.setItem(ROOM_MESSAGE_SOUND_MUTED_STORAGE_KEY, roomMessageSoundMuted ? "1" : "0");
            }
        } catch (e) { }
        syncRoomMessageSoundToggle();
    }

    function syncRoomMessageSoundToggle() {
        var btn = document.getElementById("roomMessageSoundToggle");
        if (!btn) {
            return;
        }
        var icon = btn.querySelector(".fa");
        btn.classList.toggle("is-muted", roomMessageSoundMuted);
        btn.setAttribute("aria-pressed", roomMessageSoundMuted ? "true" : "false");
        btn.setAttribute("title", roomMessageSoundMuted ? "تشغيل صوت الرسائل" : "كتم صوت الرسائل");
        if (icon) {
            icon.className = "fa " + (roomMessageSoundMuted ? "fa-volume-off" : "fa-volume-up");
        }
    }

    function getRoomMessageSoundAudioContext() {
        var AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) {
            return null;
        }
        if (!roomMessageSoundAudioContext) {
            roomMessageSoundAudioContext = new AudioContextCtor();
        }
        return roomMessageSoundAudioContext;
    }

    function playRoomMessageTone(ctx) {
        if (!ctx) {
            return;
        }
        var now = ctx.currentTime || 0;
        var master = ctx.createGain();
        var toneA = ctx.createOscillator();
        var toneB = ctx.createOscillator();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(0.055, now + 0.018);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        toneA.type = "sine";
        toneB.type = "sine";
        toneA.frequency.setValueAtTime(660, now);
        toneB.frequency.setValueAtTime(920, now + 0.045);
        toneA.connect(master);
        toneB.connect(master);
        master.connect(ctx.destination);
        toneA.start(now);
        toneA.stop(now + 0.18);
        toneB.start(now + 0.055);
        toneB.stop(now + 0.34);
    }

    function playRoomMessageSound(data) {
        if (roomMessageSoundMuted || !data || String(data.uid || "") === String(myid || "")) {
            return;
        }
        var nowMs = Date.now();
        if (nowMs - lastRoomMessageSoundAt < 350) {
            return;
        }
        lastRoomMessageSoundAt = nowMs;
        var ctx = getRoomMessageSoundAudioContext();
        if (!ctx) {
            return;
        }
        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
            ctx.resume().then(function () {
                playRoomMessageTone(ctx);
            }).catch(function () { });
            return;
        }
        playRoomMessageTone(ctx);
    }

    var renderedLevelPromotionKeys = {};

    function ensureLevelPromotionCardStyles() {
        if (document.getElementById("levelPromotionCardStyles")) {
            return;
        }
        var style = document.createElement("style");
        style.id = "levelPromotionCardStyles";
        style.textContent =
            ".level-promotion-card{direction:rtl;display:flex;align-items:center;gap:12px;max-width:520px;margin:8px auto;padding:12px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.18);background:linear-gradient(135deg,#203d69,#0a6e8c 52%,#203d69);box-shadow:0 14px 32px rgba(15,35,70,.22);color:#fff;position:relative;overflow:hidden}" +
            ".level-promotion-card:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.18),rgba(255,255,255,0));pointer-events:none}" +
            ".level-promotion-card__avatar{width:54px;height:54px;min-width:54px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.78);box-shadow:0 8px 18px rgba(0,0,0,.24);background:#eef2f7}" +
            ".level-promotion-card__body{position:relative;z-index:1;min-width:0;flex:1}" +
            ".level-promotion-card__title{display:flex;align-items:center;gap:7px;font-weight:900;font-size:14px;margin-bottom:4px}" +
            ".level-promotion-card__name{font-size:15px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}" +
            ".level-promotion-card__text{font-size:12.5px;font-weight:700;line-height:1.65;color:rgba(255,255,255,.92)}" +
            ".level-promotion-card__meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}" +
            ".level-promotion-card__pill{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:3px 9px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:800}" +
            ".level-promotion-card__icon{width:34px;height:34px;min-width:34px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);font-size:17px;position:relative;z-index:1}" +
            "@media (max-width:480px){.level-promotion-card{margin:7px 8px;padding:11px;gap:10px}.level-promotion-card__avatar{width:48px;height:48px;min-width:48px}.level-promotion-card__icon{display:none}.level-promotion-card__text{font-size:12px}}";
        document.head.appendChild(style);
    }

    function getPlainLevelPromotionText(value) {
        return $("<div>").html(String(value == null ? "" : value)).text().trim();
    }

    function renderLevelPromotionCard(data) {
        ensureLevelPromotionCardStyles();
        var payload = data && data.promotion && typeof data.promotion === "object" ? data.promotion : {};
        var username = getPlainLevelPromotionText(payload.username || data.topic || "عضو");
        var rankName = getPlainLevelPromotionText(payload.rankName || data.rankName || "رتبة جديدة");
        var points = Math.max(0, parseInt(payload.points != null ? payload.points : data.points, 10) || 0);
        var pic = String(payload.pic || data.pic || "pic.png").trim() || "pic.png";
        if (typeof removegifpic === "function") {
            pic = removegifpic(pic);
        }
        var key = String(payload.key || ((data.uid || username) + ":" + rankName + ":" + points));
        if (renderedLevelPromotionKeys[key]) {
            return false;
        }
        renderedLevelPromotionKeys[key] = true;
        var card = $('<div class="level-promotion-card mm" role="status"></div>');
        var avatar = $('<img class="level-promotion-card__avatar" alt="">').attr("src", pic);
        avatar.on("error", function () {
            this.onerror = null;
            this.src = "pic.webp";
        });
        var body = $('<div class="level-promotion-card__body"></div>');
        body.append($('<div class="level-promotion-card__title"></div>').append($("<span></span>").text("🎉 ترقية جديدة!")));
        body.append($('<div class="level-promotion-card__name"></div>').text(username));
        body.append($('<div class="level-promotion-card__text"></div>').text("تم رفع مستوى العضو " + username + " إلى رتبة " + rankName + " بعد وصوله إلى " + points + " نقطة."));
        body.append($('<div class="level-promotion-card__text"></div>').text("⭐ شارة جديدة تعكس تقدمه داخل المنصة."));
        body.append(
            $('<div class="level-promotion-card__meta"></div>')
                .append($('<span class="level-promotion-card__pill"></span>').text("الرتبة: " + rankName))
                .append($('<span class="level-promotion-card__pill"></span>').text(points + " نقطة"))
        );
        card.append(avatar).append(body).append($('<div class="level-promotion-card__icon"><i class="fa fa-star"></i></div>'));
        var container = $("#d2");
        card.appendTo(container);
        if (typeof keepMessageViewportStable === "function") {
            keepMessageViewportStable(container, card, false, { newRoomMessagesCount: 1 });
        } else if (container.length && container[0]) {
            container.scrollTop(container[0].scrollHeight);
        }
        return true;
    }

    function unlockRoomMessageSoundContext() {
        var ctx = getRoomMessageSoundAudioContext();
        if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
            ctx.resume().catch(function () { });
        }
    }

    function initRoomMessageSoundUi() {
        syncRoomMessageSoundToggle();
        document.addEventListener("pointerdown", unlockRoomMessageSoundContext, { once: true, passive: true });
        document.addEventListener("keydown", unlockRoomMessageSoundContext, { once: true });
    }

    window.toggleRoomMessageSoundMute = function () {
        writeRoomMessageSoundMutedState(!roomMessageSoundMuted);
        unlockRoomMessageSoundContext();
        return false;
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initRoomMessageSoundUi);
    } else {
        initRoomMessageSoundUi();
    }

    function resolvePmPeerIdFromCallData(data) {
        var callerId = String((data && data.caller) || "");
        var calledId = String((data && data.called) || "");
        var selfId = String(myid || "");
        if (selfId && callerId === selfId) {
            return calledId;
        }
        if (selfId && calledId === selfId) {
            return callerId;
        }
        return calledId || callerId;
    }

    function setPmCallUiState(peerId, status, meta) {
        if (!peerId) {
            return;
        }
        if (status) {
            pmCallStatus[peerId] = status;
        } else {
            delete pmCallStatus[peerId];
        }
        if (typeof window.__setPmCallStatus === "function") {
            window.__setPmCallStatus(peerId, status, meta || {});
        }
    }

    function handlePmCallSignalEvent(data) {
        if (!data) {
            return;
        }
        var run = function () {
            if (typeof window.__handlePmCallSignal === "function") {
                window.__handlePmCallSignal(data);
            }
        };
        if (typeof ensureAppPmUiLoaded === "function") {
            ensureAppPmUiLoaded().then(run).catch(function () { });
            return;
        }
        run();
    }

    function showPmCallDialogBridge(fnName) {
        var args = Array.prototype.slice.call(arguments, 1);
        var run = function () {
            if (typeof window[fnName] === "function") {
                window[fnName].apply(window, args);
            }
        };
        if (typeof ensureAppPmUiLoaded === "function") {
            ensureAppPmUiLoaded().then(run).catch(function () { });
            return;
        }
        run();
    }

    function addElements(a) {
        var b = document.createElement("div");
        b.classList.add("vieYoutube"), (b.style.cssText = "z-index: 5;float: left;position: absolute;background-color: white;border: 1px solid black;");
        var c = document.createElement("img");
        (c.style.width = "100%"), (c.src = "https://img.youtube.com/vi/" + a + "/0.jpg");
        var d = document.createElement("button");
        (d.innerText = "ارسال الى الحائط"), (d.style.width = "50%"), (d.style.margin = "2px 0"), (d.onclick = function () {
            var c = "https://www.youtube.com/watch?v=" + a;
            $(".tboxbc").val(c), sendbc(), b.remove();
        });
        var e = document.createElement("button");
        (e.style.width = "50%"), (e.style.margin = "2px 0"), (e.innerText = "الغاء"), (e.onclick = function () {
            b.remove();
        }), b.appendChild(c), b.appendChild(e), b.appendChild(d);
        var f = document.getElementsByClassName("youtubeSearch")[0];
        f.appendChild(b), $(".youtubeLoad").hide();
    }
    function addElements2(a, b) {


    }
    function ondata(cmd, data) {
        if (cmd === "not" || cmd === "pmsg" || cmd === "ppmsg" || cmd === "pmsghide" || cmd === "ppmsghide" || cmd === "action") {
            if (typeof addModernNotification === "function") {
                addModernNotification(data, cmd);
            }
        }

        try {
            switch (cmd) {
                case "youtube":
                    if (myid) {
                        addElements(data);
                    };
                    break;
                case "youtube_search_results":
                    if (myid && typeof window.__handleWallYoutubeSearchResults === "function") {
                        window.__handleWallYoutubeSearchResults(data);
                    }
                    break;
                case "resolve_tiktok_result":
                    if (myid && typeof window.__handleTikTokResolveResult === "function") {
                        window.__handleTikTokResolveResult(data);
                    }
                    if (myid && typeof window.__handleWallTikTokResolveResult === "function") {
                        window.__handleWallTikTokResolveResult(data);
                    }
                    break;
                case "typing":
                    if (myid) {
                        var pmWinTyping = $(".w" + data);
                        if (pmWinTyping.length) {
                            pmWinTyping.find(".typ").show();
                        }
                    };
                    break;
                case "Maxrep":
                    if (myid) {
                        maxrep = data;
                    }
                    break;
                case "rremstori":
                    alert("asdddd");
                    stories.remove(data);
                    break;
                case "IsTv":
                    if (myid) {
                        if (data.tv) {
                            IsMyTV = data.tv;
                        }
                        if (data.pool) {
                            $("#pools").css("display", "block");
                        } else {
                            $("#pools").css("display", "none");
                        }
                        isrepl = data.reply;
                        islove = data.love;
                    };
                    break;
                case "coom":
                    if (myid) {
                        cooment = (data === true);
                        if (typeof window.syncWallCommentControls === "function") {
                            window.syncWallCommentControls();
                        }
                    }
                    break;
                case "stopTyping":
                    if (myid) {
                        var pmWinStopTyping = $(".w" + data);
                        if (pmWinStopTyping.length) {
                            pmWinStopTyping.find(".typ").hide();
                        }
                    };
                    break;
                case "stories":


                    var sd =
                        Zuck.buildTimelineItem(
                            data.lid,
                            data.pic,
                            data.topic,
                            " ",
                            timestamp(),
                            [

                                //[data.itid, data.type, 3,data.src ,data.msg, '', false, false, timestamp()]
                                [data.itid, data.type, 3, data.msg, '', '#', ' ', false, timestamp()]
                            ]
                        );



                    socket.emit('stor', {

                        data: sd
                    })
                    if (stories.internalData.seenItems[data.lid])
                        stories.internalData.seenItems[data.lid] = false;
                    addstor(sd);
                    ondata("not", { force: true, msg: data.topic + " : " + "قام بإضافة قصة جديدة " + '\n' });
                    AddMsg('stor', sd)
                    if (stories.internalData.seenItems[data.lid])
                        stories.internalData.seenItems[data.lid] = false;

                    break;
                case "fildel":
                    $("#d2bc").empty();
                    break;
                case "server":
                    $(".s1").removeClass("label-warning").addClass("label-success").text(data.online);
                    break;
                case "dro3":
                    dro3 = data;
                    break;
                case "gifts_git":
                    giftsGit = $.isArray(data) ? data : ($.isArray(data && data.gifts) ? data.gifts : []);
                    giftCategories = $.isArray(data && data.categories) ? data.categories : [];
                    if (typeof resetEmoRenderCache === "function") {
                        resetEmoRenderCache();
                    }
                    initGiftPopovers();
                    break;
                case "sicos":
                    sico = data;
                    break;
                case "room_badges":
                    if ($.isArray(data)) {
                        roomBadgesCatalog = data;
                        if (typeof rebuildRoomBadgeCatalogIndex === "function") {
                            rebuildRoomBadgeCatalogIndex();
                        }
                    }
                    break;
                case "site_badges":
                    if ($.isArray(data)) {
                        siteBadgesCatalog = data;
                        if (typeof rebuildSiteBadgeCatalogIndex === "function") {
                            rebuildSiteBadgeCatalogIndex();
                        }
                        $.each(users || [], function (i, e) {
                            updateu(e.id, e);
                        });
                    }
                    break;
                case "them":
                    them = data;
                    break;
                case "cover":
                    cover = data;
                    break;
                case "emos":
                    emos = data;
                    if (typeof resetEmoRenderCache === "function") {
                        resetEmoRenderCache();
                    }
                    emopop(".emobox");
                    emopop(".emobc");
                    initGiftPopovers();
                    break;
                case "removede":
                    $("#Hchat button").removeAttr("disabled");
                    break;
                case "alert":
                    alert(data);
                    break;
                case "coin_balance":
                    if (myid) {
                        var nextCoin = Math.max(0, parseInt(data && data.coin, 10) || 0);
                        $(".iscoin").text(formatCoinNumber(nextCoin));
                        if (window.me && typeof window.me === "object") {
                            window.me.coin = nextCoin;
                        }
                    }
                    break;
                case "mail_unread_count":
                case "mail_search_results":
                case "mail_inbox_list":
                case "mail_sent_list":
                case "mail_new_message":
                case "mail_sent_ok":
                case "mail_message_read":
                case "mail_read_receipt":
                case "mail_error":
                    if (typeof window.__handleInternalMailCommand === "function") {
                        window.__handleInternalMailCommand(cmd, data || {});
                    }
                    break;
                case "carrom_state":
                    if (typeof window.handleCarromStateUpdate === "function") {
                        window.handleCarromStateUpdate(data);
                    }
                    break;
                case "carrom_shot_fired":
                    if (typeof window.runCarromPhysicsSimulation === "function") {
                        if (!(window.carromFxState && Number(window.carromFxState.localShotEchoUntil || 0) > Date.now())) {
                            window.runCarromPhysicsSimulation(data.state, data.seat, data.shotData);
                        }
                    }
                    break;
                case "carrom_notice":
                    if (typeof window.handleCarromNotice === "function") {
                        window.handleCarromNotice(data);
                    }
                    break;
                case "carrom_preview":
                    if (typeof window.handleCarromPreviewUpdate === "function") {
                        window.handleCarromPreviewUpdate(data);
                    }
                    break;
                case "profile_visit_new":
                    if (myid) {
                        var count = typeof data === "object" && data !== null ? parseInt(data.unseen_count, 10) || 0 : parseInt(data, 10) || 0;
                        var badge = $(".upro-visitors-badge");
                        if (count > 0) {
                            badge.text(count).removeClass("hidden");
                        } else {
                            badge.addClass("hidden");
                        }
                        if (typeof data === "object" && data !== null && typeof updateProfileVisitorsCount === "function") {
                            updateProfileVisitorsCount(data.total_count);
                        }
                    }
                    break;
                case "profile_visitors_count":
                    if (myid && typeof updateProfileVisitorsCount === "function") {
                        updateProfileVisitorsCount(data);
                    }
                    break;
                case "follow_info":
                    if (typeof updateFollowUI === "function") {
                        updateFollowUI(data.target_id, data.is_following, data.stats);
                    }
                    break;
                case "follow_updated":
                    if (typeof updateFollowUI === "function") {
                        updateFollowUI(data.target_id, data.following, data.stats);
                    }
                    break;
                case "profile_visitors_list":
                    if (myid) {
                        if (typeof renderProfileVisitors === "function") {
                            renderProfileVisitors(data);
                        }
                    }
                    break;
                case "savepic":
                    if (myid) {
                        $(".spic").attr("src", data);
                    };
                    break;
                case "savepic2":
                    if (myid) {
                        $(".spic2").attr("src", data);
                    };
                    break;
                case "lavedon":
                    if (myid) {
                        send("rleave", {});
                    }
                    break;
                case "ok":

                    $(".ovr div").attr("class", "label-success").find("div").text("متصل ..");
                    tried = 0;
                    setTimeout(function () {
                        $(".ovr").remove();
                    }, 1000);
                    cpend = false;
                    requestPresenceResync(true);
                    // Handle reconnection-specific data
                    if (data && data.rc === true) {
                        if (typeof appTrace === "function") {
                            appTrace("rc:ok:received", { roomId: data.roomId || "" });
                        }
                        // Save roomId for future reconnections
                        if (data.roomId) {
                            try {
                                sessionStorage.setItem("app:lastRoomId", data.roomId);
                            } catch (e) { }
                        }
                        if (typeof window.__appLstat === "function") {
                            window.__appLstat("success", "تم إعادة الاتصال بنجاح");
                            setTimeout(function() {
                                window.__appLstat("success", "");
                            }, 3000);
                        }
                    }
                    if (pendingReconnectRoomSync) {
                        pendingReconnectRoomSync = false;
                        // Server now handles socket.join, so just request presence refresh
                        if (typeof forceGlobalPresenceRefresh === "function") {
                            setTimeout(function () {
                                forceGlobalPresenceRefresh(true);
                            }, 300);
                        }
                    }
                    flushOutboundMsgQueue("postauth");
                    break;
                case "rc_room_state":
                    if (myid && data) {
                        if (typeof appTrace === "function") {
                            appTrace("rc:room_state:received", {
                                roomId: data.roomId || "",
                                memberCount: data.memberCount || 0
                            });
                        }
                        // Update room header with latest room info
                        if (data.roomId) {
                            myroom = typeof normalizeRoomId === "function" ? normalizeRoomId(data.roomId) : data.roomId;
                            try {
                                sessionStorage.setItem("app:lastRoomId", data.roomId);
                            } catch (e) { }
                        }
                        // Refresh room members display
                        if (data.members && data.members.length > 0) {
                            for (var rci = 0; rci < data.members.length; rci++) {
                                var rcMember = data.members[rci];
                                if (rcMember && rcMember.id) {
                                    var existingIdx = -1;
                                    for (var uii = 0; uii < (users || []).length; uii++) {
                                        if (users[uii] && users[uii].id === rcMember.id) {
                                            existingIdx = uii;
                                            break;
                                        }
                                    }
                                    if (existingIdx !== -1) {
                                        users[existingIdx] = rcMember;
                                    } else {
                                        users.push(rcMember);
                                    }
                                    if (typeof updateu === "function") {
                                        updateu(rcMember.id, rcMember);
                                    }
                                }
                            }
                        }
                        needUpdate = true;
                        needSort = true;
                        if (typeof schedulePresencePanelsRefresh === "function") {
                            schedulePresencePanelsRefresh(true);
                        }
                        if (typeof updateRoomHeader === "function") {
                            updateRoomHeader();
                        }
                    }
                    break;
                case "sagin":

                    $("#Hchat button").removeAttr("disabled");
                    switch (data.msg) {
                        case "ok":

                            yp = data.yp;
                            $(".smsg").val(gettext($("<div>" + (data.profile_msg || "") + "</div>")));
                            appTrace("auth:sagin:ok", {
                                previousMyId: myid,
                                nextMyId: data.id,
                                token: data.ttoken ? "set" : "",
                                room: data.room || null,
                                uid: data.uid || ""
                            });
                            presenceConsoleTrace("auth:sagin:ok", {
                                previousMyId: myid,
                                nextMyId: data.id,
                                token: data.ttoken ? "set" : "",
                                room: data.room || null,
                                uid: data.uid || ""
                            });
                            if (data.id) {
                                removeDuplicatePresenceUsers({
                                    id: data.id,
                                    uid: data.uid || "",
                                    lid: data.lid || "",
                                    idreg: data.idreg || ""
                                }, data.id);
                            }
                            if (myid && myid !== data.id) {
                                removePresenceUserById(myid, {
                                    syncRoomCounts: true
                                });
                            }
                            myid = data.id;
                            window.__mailAuthUid = String(data.uid || "");
                            token = data.ttoken;
                            authAccessToken = (data.auth && data.auth.accessToken) || data.accessToken || "";
                            authResumeToken = (data.auth && data.auth.resumeToken) || data.resumeToken || authResumeToken || "";
                            myroom = normalizeRoomId(data.room);
                            if (myroom) {
                                try {
                                    sessionStorage.setItem("app:lastRoomId", myroom);
                                } catch (e) { }
                            }
                            nopm = !!data.nopm;
                            nopmcall = !!data.nopmcall;
                            nopmvideocall = !!data.nopmvideocall;
                            nonot = !!data.alerts;
                            if (typeof syncPrivatePreferenceToggles === "function") {
                                syncPrivatePreferenceToggles();
                            }
                            presenceConsoleTrace("auth:sagin:set-myroom", {
                                myid: myid || null,
                                myroom: myroom || null
                            });
                            $('.ispoint').text(' ' + abbreviateNumber(data.point || 0));
                            $('.iscoin').text(formatCoinNumber(data.coin || 0));
                            $(".gcolor").val(data.gcol || "#FFFFFF").css("background-color", data.gcol || "#FFFFFF");

                            $(".spic").attr("src", data.pic);
                            $(".spic2").attr("src", data.pich);
                            window.onbeforeunload = confirmOnPageExit;
                            $(".dad").css("max-width", "100%");
                            $("#Hchat,.lonline").remove();
                            $("body").removeClass("entry-split");
                            $("#d2,.footer,#d0").show();
                            try {
                                document.dispatchEvent(new CustomEvent("app:auth-state-changed"));
                            } catch (authStateEventError) { }
                            try {
                                document.dispatchEvent(new CustomEvent("app:mail-auth-changed", {
                                    detail: {
                                        uid: String(data.uid || ""),
                                        socketId: String(data.id || "")
                                    }
                                }));
                            } catch (mailAuthEventError) { }
                            fixSize(1);
                            if (data.uid) {
                                $("#chngpass").css("display", "block");
                            }
                            getMicBarRoot().css("padding", "0px");
                            $("#d2").css("padding-top", "0px");
                            stors(xxp);
                            loadRoomBadgesCatalog();
                            loadSiteBadgesCatalog();
                            flushOutboundMsgQueue("postauth");
                            updateRoomHeader();
                            schedulePresencePanelsRefresh(true);

                            let timerValue = localStorage.getItem('timer') || 500000000000000000000000000;
                            const wait = (ms) => new Promise(r => setTimeout(r, ms));

                            run();


                            async function run() {
                                while (true) {
                                    if (timerValue <= 0) break;
                                    timerValue--;
                                    localStorage.setItem('timer', timerValue);
                                    await wait(1000);
                                }

                                localStorage.setItem('timer', null);
                            }
                            break;
                        case "sviw":

                            sviw = data.data;
                            break;
                        case "noname":
                            lstat("warning", "هذا الإسم غير مسجل !");
                            break;
                        case "badname":
                            lstat("warning", "يرجى إختيار أسم آخر");
                            break;
                        case "usedname":
                            lstat("danger", "هذا الإسم مسجل من قبل");
                            break;
                        case "banduser":
                            lstat("danger", "تم حظرك من الدردشة");
                            break;
                        case "badpass":
                            lstat("warning", "كلمه المرور غير مناسبه");
                        case "wrong":
                            lstat("danger", "كلمه المرور غير صحيحه");
                            break;
                        case "vpn":
                            lstat("danger", "(vpn) تم حظر الدول الاجنبيه");
                            break;
                        case "reg":
                            lstat("success", "تم تسجيل العضويه بنجاح !");
                            $("#u2").val($("#u3").val());
                            $("#pass1").val($("#pass2").val());
                            sagin(2);
                            break;
                    }
                    break;
                case "powers":
                    if (myid) {
                        powers = data;
                        for (var i = 0; i < powers.length; i++) {
                            var pname = powers[i].name;
                            if (pname == "") {
                                pname = "_";
                            }
                            powers[pname] = powers[i];
                        }
                        var u = getuser(myid);
                        if (u != null) {
                            power = getpower(u.power || "");
                            __injectSettingsCpButton(power);
                            __injectSettingsPmsgButton(power);
                            __injectSettingsReditButton(power);
                            if (power.publicmsghide > 0) {
                                $(".pmsghide").show();
                            } else {
                                $(".pmsghide").hide();
                            }
                        }
                        toggleBrbBotButton();
                        for (var i = 0; i < users.length; i++) {
                            var e = users[i];
                            updateu(e.id, e);
                        }
                        needUpdate = true;
                        schedulePresencePanelsRefresh(true);
                    };
                    break;
                case "rops":
                    var r = getroom(getuser(myid).roomid);
                    r.ops = [];
                    $.each(data, function (i, e) {
                        r.ops.push(e.lid);
                    });
                    break;
                case "power":
                    if (myid) {
                        power = data;
                        __injectSettingsCpButton(power);
                        __injectSettingsPmsgButton(power);
                        __injectSettingsReditButton(power);
                        if (power.publicmsghide > 0) {
                            $(".pmsghide").show();
                        } else {
                            $(".pmsghide").hide();
                        }
                        toggleBrbBotButton();
                        $.each(users, function (i, e) {
                            if (e.power == power.name || e.s != null) {
                                updateu(e.id, e);
                            }
                        });
                    };
                    break;
                case "gift_room_fx":
                    if (myid && data && typeof window.__appLayoutShowGiftOverlay === "function") {
                        try {
                            var qtyFx = Math.max(1, parseInt(data.quantity, 10) || 1);
                            var coinFx = Math.max(0, parseInt(data.coin, 10) || 0);
                            var fromNameFx = String(data.from_name || "مستخدم");
                            var toNameFx = String(data.to_name || "عضو");
                            var giftFileFx = String(data.file || "");
                            var giftMetaFx = null;
                            $.each(giftsGit || [], function (_, giftItem) {
                                if (giftItem && String(giftItem.file || "") === giftFileFx) {
                                    giftMetaFx = giftItem;
                                    return false;
                                }
                            });
                            var giftNameFx = $.trim(String(giftMetaFx && (giftMetaFx.name || giftMetaFx.title) || ""));
                            if (!giftNameFx) {
                                giftNameFx = giftFileFx.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim() || "هدية";
                            }
                            window.__appLayoutShowGiftOverlay({
                                file: giftFileFx,
                                quantity: qtyFx,
                                coin: coinFx,
                                avatar: String(data.from_pic || ""),
                                memberName: fromNameFx,
                                toAvatar: String(data.to_pic || ""),
                                toName: toNameFx,
                                title: giftNameFx,
                                subtitle: "إلى " + toNameFx + (qtyFx > 1 ? (" • كومبو x" + qtyFx) : ""),
                                key: String(data.file || "gift-room") + "|" + String(data.from_id || "") + "|" + String(data.to_id || "")
                            });
                        } catch (giftRoomFxErr) { }
                    }
                    break;
                case "not":
                    if (roomSavePending && data && data.force == 1) {
                        roomSavePending = false;
                        roomSavePendingMode = "";
                        roomSavePendingRoomId = "";
                    }
                    if (data.user != null && data.force != 1 && nonot == true) {
                        send("nonot", {
                            id: data.user
                        });
                        return;
                    }
                    var not = $($("#not").html()).first();
                    var user = getuser(data.user);
                    if (data.topic == "مراقبة") {
                        not.find("#isfil").text("مراقبة");
                    } else if (data.topic == "ممنوعة") {
                        not.find("#isfil").text("ممنوعة");
                    } else if (data.topic == "إعجاب") {
                        not.find("#isfil").text("إعجاب");
                        if (islove) {
                            StartLove();
                        }
                    } else {
                        not.find("#isfil").text("تنبيه");
                    }
                    if (user != null) {
                        if (ismuted(user)) {
                            return;
                        }
                        var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                        uh.append("<img src='" + user.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            user.topic +
                            '<span class="fr" style="color:grey;font-size:70%!important;">' +
                            user.idreg +
                            "</span>" +
                            "</div>");
                        uh.find(".u-topic").css({
                            "background-color": user.bg,
                            color: user.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh, user, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh, user);
                        var ico = getico(user);
                        if (ico != "") {
                            uh.find(".u-ico").attr("src", ico);
                        }
                        not.append(uh);
                    }
                    not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                    if (typeof window.__appLayoutHandleGiftOverlayFromNotice === "function") {
                        try {
                            window.__appLayoutHandleGiftOverlayFromNotice(data);
                        } catch (giftFxErr) { }
                    }
                    not.css("margin-left", "+=" + notpos);
                    notpos += 2;
                    if (notpos >= 6) {
                        notpos = 0;
                    }
                    $(".dad").append(not);

                    var notf = $($("#notf").html());
                    var user = getuser(data.user);
                    if (data.topic == 'مراقبة') {
                        notf.find('#isfil').text('مراقبة');
                    } else if (data.topic == 'ممنوعة') {
                        notf.find('#isfil').text('ممنوعة');
                    } else {
                        notf.find('#isfil').text('تنبيه');
                    };
                    if (user != null) {
                        if (ismuted(user)) {
                            return;
                        }

                        var uh1 = $('<div onclick="upro(`' + user.id + '`);" class="notification seohost" style="width:100%;"></div>');
                        uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                        uh1.append("<img src='" + user.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            user.topic +
                            "</div>" +
                            "<br>" +
                            '<span class="seohost">' + emo(data.msg) +
                            "</span>");
                        uh1.find(".u-topic").css({
                            "background-color": user.bg,
                            color: user.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh1, user, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh1, user);

                        var ico = getico(user);
                        if (ico != "") {
                            uh1.find(".u-ico").attr("src", ico);
                        }
                        if (data.topic == 'مراقبة') {
                            uh1.find('#isfil').text('مراقبة');
                        } else if (data.topic == 'ممنوعة') {
                            uh1.find('#isfil').text('ممنوعة');
                        } else {
                            uh1.find('#isfil').text('تنبيه');
                        };
                        $("#notficse").prepend(uh1);

                        var audio = document.getElementById("audio");
                        audio.play();

                        // var element = document.getElementById("tnbeh");
                        // element.classList.add("label-warning");
                    }
                    // notf.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                    notf.css("margin-left", "+=" + notpos);
                    notpos += 2;
                    if (notpos >= 6) {
                        notpos = 0;
                    }
                    // $("#notf").prepend(notf);


                    break;
                case "delbc":
                    if (myid) {
                        $(".bid" + data.bid).remove();
                    };
                    break;
                case "bclist":
                    if (myid) {
                        $.each(data, function (i, e) {
                            queueMessageRender(".d2bc", e);
                        });
                    };
                    break;
                case "bc^":
                    if (myid) {
                        if (data.likes) {
                            applyWallLikeCountsFromData(data);
                        }
                    };
                    break;
                case "bcco":
                    if (myid) {
                        var ee = $(".bid" + data.bid + "  .bccos");
                        if (typeof window.createWallCommentNode === "function") {
                            var nextIndex = ee.children(".wall-comment-item").length;
                            if (!data.time) { data.time = "الآن"; }
                            window.createWallCommentNode(data, data.bid, nextIndex).prependTo(ee);
                        } else {
                            $('<div style="border-top: 1px solid rgba(0,0,0,0.1);width: 100%;padding: 2px" class="fl"><div class="fl" style="width: 87%;text-align: right;" c><span class="fr" style="width: 100%;">' +
                                data.topic +
                                '</span><span class="fl" style="color: #7e7c7c;width: 100%">' +
                                data.pccus +
                                '</span></div><img class="fr" src="' +
                                data.pic +
                                '" style="width: 30px;height: 37px;border-radius: 50%;border: 1px solid #616161;"></div>').prependTo(ee);
                        }
                    };
                    break;
                case "bcco_reply":
                    if (myid) {
                        var card = $(".bid" + data.bid);
                        var target = $();
                        if (data.cid) {
                            target = card.find('.wall-comment-item[data-comment-cid="' + String(data.cid).replace(/"/g, '\\"') + '"]').first();
                        }
                        if (!target.length) {
                            target = card.find(".wall-comment-item").eq(parseInt(data.index, 10) || 0);
                        }
                        if (target.length && typeof window.createWallReplyNode === "function") {
                            var repliesBox = target.find(".wall-comment-replies").first();
                            if (!repliesBox.length) {
                                repliesBox = $('<div class="wall-comment-replies" style="display:none;"></div>').appendTo(target.find(".wall-comment-bubble").first());
                            }
                            repliesBox.append(window.createWallReplyNode(data));
                            repliesBox.stop(true, true).slideDown(160);
                            var toggle = target.find(".wall-comment-replies-toggle").first();
                            var count = repliesBox.children(".wall-comment-reply").length;
                            if (!toggle.length) {
                                $('<span class="wall-comment-replies-toggle" onclick="return toggleWallCommentReplies(this,event)">📌 عرض الردود (' + count + ')</span>').appendTo(target.find(".wall-comment-actions").first());
                            } else {
                                toggle.text("📌 عرض الردود (" + count + ")");
                            }
                        }
                    };
                    break;
                case "bc":
                    if (myid) {
                        var pendingWallCid = (typeof resolvePendingWallLocalEcho === "function") ? resolvePendingWallLocalEcho(data) : null;
                        if (pendingWallCid && typeof removePendingWallLocalEcho === "function") {
                            removePendingWallLocalEcho(pendingWallCid);
                        }
                        queueMessageRender(".d2bc", data);
                        if (data.numb == 1) {
                            if ($(".dpnl").is(":visible") == false || !$("#wall").hasClass("active")) {
                                bcc++;
                                hl($(".bwall").text(bcc).parent(), "warning");
                            }
                        }
                    };
                    break;
                case "ty":
                    var v = $(".tbox" + data[0]);
                    if (v.length) {
                        v = v.parent().parent().parent().find(".typ");
                        if (data[1] == 1) {
                            v.show();
                        } else {
                            v.hide();
                        }
                    }
                    break;
                case "pmf":
                    if (myid) {
                        send("pm", {
                            msg: "",
                            link: data.file,
                            id: data.id
                        });
                    };
                    break;
                case "pm":
                    if (myid) {
                        if (ismuted(getuser(data.uid))) {
                            return;
                        }
                        var pendingPmCid = (typeof resolvePendingPmLocalEcho === "function") ? resolvePendingPmLocalEcho(data) : null;
                        if (pendingPmCid && typeof removePendingPmLocalEcho === "function") {
                            removePendingPmLocalEcho(pendingPmCid);
                        }
                        if (data.force != 1 && nopm == true && $("#c" + data.pm).length == 0) {
                            send("nopm", {
                                id: data.uid
                            });
                            return;
                        }
                        openw(data.pm, false);
                        queueMessageRender("#d2" + data.pm, data, function () {
                            $(".w" + data.pm).find(".typ").hide();
                            var previewNode = $("#c" + data.pm).find(".u-msg");
                            var previewHtml = summarizePmMessageForChatList(data);
                            if (previewHtml) {
                                previewNode.html($(previewHtml));
                            } else {
                                previewNode.text(gettext($("<div>" + data.msg + "</div>")));
                            }
                            $("#c" + data.pm).insertAfter("#chats .chatsh");
                        });
                    };
                    break;
                case "call-request":
                    if (!myid || !data || !data.caller) {
                        break;
                    }
                    var incomingCallerId = data.caller;
                    var incomingCallerName = data.callerName || "المستخدم";
                    if (typeof openw === "function") {
                        openw(incomingCallerId, true);
                    }
                    setPmCallUiState(incomingCallerId, "incoming", {
                        callId: data.callId,
                        role: "callee",
                        mediaKind: data.mediaKind || "audio"
                    });
                    showPmCallDialogBridge("__showPmIncomingCallDialog", incomingCallerId, incomingCallerName, data.callId, data.mediaKind || "audio");
                    break;
                case "call-accepted":
                    if (!myid || !data) {
                        break;
                    }
                    var acceptedByName = data.calledName || "المستخدم";
                    var acceptedPeer = resolvePmPeerIdFromCallData(data);
                    if (acceptedPeer) {
                        if (typeof openw === "function") {
                            openw(acceptedPeer, true);
                        }
                        setPmCallUiState(acceptedPeer, "connecting", {
                            callId: data.callId,
                            role: String(data.caller || "") === String(myid || "") ? "caller" : "callee",
                            mediaKind: data.mediaKind || "audio"
                        });
                        showPmCallDialogBridge("__showPmConnectingCallDialog", acceptedPeer, acceptedByName, data.mediaKind || "audio");
                        if (String(data.caller || "") === String(myid || "") && typeof ensureAppPmUiLoaded === "function") {
                            ensureAppPmUiLoaded().then(function () {
                                if (typeof window.__startPmCallOffer === "function") {
                                    window.__startPmCallOffer(acceptedPeer, data.callId, data.mediaKind || "audio");
                                }
                            }).catch(function () { });
                        }
                    }
                    break;
                case "call-rejected":
                    if (!myid || !data) {
                        break;
                    }
                    var rejectedByName = data.calledName || "المستخدم";
                    var rejectedPeer = resolvePmPeerIdFromCallData(data);
                    if (rejectedPeer) {
                        if (typeof window.__handlePmCallEnded === "function") {
                            window.__handlePmCallEnded(rejectedPeer, {
                                callId: data.callId,
                                silent: true
                            });
                        }
                        setPmCallUiState(rejectedPeer, "rejected", {
                            callId: data.callId
                        });
                    }
                    if (String(data.caller || "") === String(myid || "")) {
                        showPmCallDialogBridge("__showPmCallNoticeDialog", "تم رفض المكالمة", "تم رفض المكالمة بواسطة " + rejectedByName + ".", {
                            peerId: rejectedPeer,
                            callId: data.callId
                        });
                    }
                    break;
                case "calldeny":
                    if (!myid || !data) {
                        break;
                    }
                    var state = data.state;
                    var denyMessage = String(data.msg || "").trim();
                    if (state == 1) {
                        if (data.id) {
                            setPmCallUiState(String(data.id), "ended", {
                                callId: data.callId
                            });
                        }
                        showPmCallDialogBridge("__showPmCallNoticeDialog", "تعذر الاتصال", denyMessage || "تم رفض الاتصال من الطرف الآخر أو غير متاح.", {
                            peerId: data.id || "",
                            callId: data.callId
                        });
                    } else if (state == 2) {
                        showPmCallDialogBridge("__showPmCallNoticeDialog", "تعذر الاتصال", denyMessage || "تم رفض طلب الاتصال الخاص بك.", {
                            peerId: data.id || "",
                            callId: data.callId
                        });
                    }
                    break;
                case "donecall":
                    if (!myid || !data) {
                        break;
                    }
                    var endedPeer = String(data.id || data.caller || "");
                    if (endedPeer && typeof window.__handlePmCallEnded === "function") {
                        window.__handlePmCallEnded(endedPeer, {
                            callId: data.callId,
                            silent: true
                        });
                    }
                    if (endedPeer) {
                        setPmCallUiState(endedPeer, "ended", {
                            callId: data.callId
                        });
                    }
                    showPmCallDialogBridge("__showPmCallNoticeDialog", "انتهت المكالمة", "تم إنهاء المكالمة.", {
                        peerId: endedPeer,
                        callId: data.callId
                    });
                    break;
                case "pm-call-signal":
                    if (!myid || !data) {
                        break;
                    }
                    handlePmCallSignalEvent(data);
                    break;
                case "ppmsg":
                    if (myid) {
                        if (power.publicmsg == 0) {
                            return;
                        }
                        data.class = "ppmsgc";
                        queueMessageRender("#d2", data, function (e) {
                            e.find(".u-msg").append('<label style="margin-top:2px;color:blue" class="fl chroo fa fa-bullhorn">خاص</label>');
                        });
                    }
                    break;
                case "pmsg":
                    if (myid) {
                        data.class = "pmsgc";
                        queueMessageRender("#d2", data, function (e) {
                            e.find(".u-msg").append('<label style="margin-top:2px;color:blue" class="fl chroo fa fa-bullhorn">إعلان</label>');
                        });
                    }
                    break;
                case "pmsghide":
                    if (myid) {
                        var pmsgUser = getuser(data.id || "");
                        var not = $($("#not").html()).first();

                        not.find("#isfil").text("إعلان مهم");

                        var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                        uh.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            data.topic +
                            "</div>");
                        uh.find(".u-topic").css({
                            "background-color": data.bg,
                            color: data.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh, pmsgUser || data, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh, pmsgUser);

                        not.append(uh);
                        not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                        not.css("margin-left", "+=" + notpos);
                        notpos += 2;
                        if (notpos >= 6) {
                            notpos = 0;
                        }
                        $(".dad").append(not);
                        var notf = $($("#notf").html());

                        var uh1 = $('<div onclick="upro(`' + data.id + '`);" class="notification seohost" style="width:100%;"></div>');
                        uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                        uh1.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            data.topic +
                            "</div>" +
                            "<br>" +
                            '<span class="seohost">' + emo(data.msg) +
                            "</span>");
                        uh1.find(".u-topic").css({
                            "background-color": data.bg,
                            color: data.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh1, pmsgUser || data, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh1, pmsgUser);

                        notf.find("p#isfil").text("إعلان مهم");

                        $("#notficse").prepend(uh1);
                    }
                    break;
                case "ppmsghide":
                    if (myid) {
                        if (power.publicmsg == 0) {
                            return;
                        }
                        var ppmsgUser = getuser(data.id || "");
                        var not = $($("#not").html()).first();

                        not.find("#isfil").text("إعلان مهم للسوابر");

                        var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                        uh.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            data.topic +
                            "</div>");
                        uh.find(".u-topic").css({
                            "background-color": data.bg,
                            color: data.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh, ppmsgUser || data, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh, ppmsgUser);

                        not.append(uh);
                        not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                        not.css("margin-left", "+=" + notpos);
                        notpos += 2;
                        if (notpos >= 6) {
                            notpos = 0;
                        }
                        $(".dad").append(not);
                        var notf = $($("#notf").html());

                        var uh1 = $('<div onclick="upro(`' + data.id + '`);" class="notification seohost" style="width:100%;"></div>');
                        uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                        uh1.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                        uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                            data.topic +
                            "</div>" +
                            "<br>" +
                            '<span class="seohost">' + emo(data.msg) +
                            "</span>");
                        uh1.find(".u-topic").css({
                            "background-color": data.bg,
                            color: data.ucol
                        });
                        if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
                            applyVerifiedBadgeToAvatarWrap(uh1, ppmsgUser || data, {
                                picSelector: "img.corner.borderg.fl:first",
                                size: 24,
                                badgeSize: 12,
                                badgeLeft: "14px",
                                badgeTop: "14px",
                                display: "inline-block",
                                float: "left",
                                margin: "0 0 0 0"
                            });
                        }
                        applySiteBadgeToTopicWrap(uh1, ppmsgUser);

                        notf.find("p#isfil").text("إعلان مهم للسوابر");

                        $("#notficse").prepend(uh1);
                    }
                    break;
                case "lvel":
                    if (myid) {
                        if (renderLevelPromotionCard(data)) {
                            new Audio("/imgs/win.mp3").play();
                        }
                        break;
                        data.class = "pmsgc";
                        queueMessageRender("#d2", data, function (e) {
                            if (!e || !e.length) {
                                return;
                            }
                            e.css({
                                "background": "linear-gradient(135deg, #fff4d6, #f6deb0)",
                                "border": "1px solid #c89a45",
                                "box-shadow": "0 10px 24px rgba(84, 54, 12, 0.18)"
                            });
                            e.find(".u-msg").css({
                                "color": "#111",
                                "font-weight": "700",
                                "line-height": "1.9",
                                "text-shadow": "none"
                            });
                            e.find(".u-topic").css({
                                "color": "#231200",
                                "background": "rgba(255,255,255,0.35)",
                                "padding": "2px 8px",
                                "border": "1px solid rgba(160, 102, 18, 0.22)"
                            });
                            e.find(".u-rply").html(
                                '<div style="display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#7c4a0f,#d4a54c);color:#111;padding:4px 12px;border-radius:999px;font-weight:700;box-shadow:0 4px 10px rgba(82,51,10,0.18);">' +
                                '<i class="fa fa-star" style="color:#2a1700;"></i>' +
                                '<span>ترقية مستوى</span>' +
                                '</div>'
                            ).show();
                        });
                    }
                    new Audio("/imgs/win.mp3").play();
                    break;
                case "microp":
                    istalkmicro = data;
                    break;
                case "muted":
                    if (myid) {
                        muteit(getuser(data.uid));
                        if (data.ism == true) {
                            $("#tbox").css("background-color", "#AAAAAF");
                        } else {
                            $("#tbox").css("background-color", "#FFFFFF");
                        }
                    };
                    break;
                case "msg":
                    if (myid) {
                        var roomMsgRenderStartedAt = Date.now();
                        var u = getuser(data.uid || "");
                        var pendingRoomEchoRemovalCid = "";
                        if (u != null && ismuted(u)) {
                            return;
                        }
                        playRoomMessageSound(data);
                        var roomAck = noteRoomMessageAck(data);
                        if (roomAck && typeof removePendingRoomLocalEcho === "function") {
                            if (typeof hasRenderedPendingRoomLocalEcho === "function" && hasRenderedPendingRoomLocalEcho(roomAck.cid)) {
                                pendingRoomEchoRemovalCid = roomAck.cid;
                            } else {
                                removePendingRoomLocalEcho(roomAck.cid);
                            }
                        }
                        var finalizeRoomMessageRender = function (rendered) {
                            if (pendingRoomEchoRemovalCid) {
                                if (typeof finalizePendingRoomLocalEcho === "function" && finalizePendingRoomLocalEcho(pendingRoomEchoRemovalCid, rendered)) {
                                } else if (typeof removePendingRoomLocalEcho === "function") {
                                    removePendingRoomLocalEcho(pendingRoomEchoRemovalCid);
                                }
                            }
                            if (roomAck && typeof noteRoomMessageRenderComplete === "function") {
                                noteRoomMessageRenderComplete(roomAck.cid, {
                                    renderedAt: Date.now(),
                                    renderStartedAt: roomMsgRenderStartedAt,
                                    hadPendingLocalEcho: !!pendingRoomEchoRemovalCid
                                });
                            }
                            if (String(data.uid || "") === String(myid || "") && typeof forceRoomFeedToLatestReliable === "function") {
                                forceRoomFeedToLatestReliable($("#d2"), {
                                    messageEl: rendered
                                });
                            }
                            if (window.__roomMsgLatencyDebugEnabled) {
                                var renderCost = Date.now() - roomMsgRenderStartedAt;
                                if (renderCost > 40) {
                                    window.__lastRoomMsgRenderCost = renderCost;
                                }
                            }
                        };
                        var roomRenderOptions = {
                            deferEnhancements: false,
                            atomicRoomRender: true
                        };
                        if (String(data.uid || "") === String(myid || "")) {
                            roomRenderOptions.syncViewportUpdate = true;
                            roomRenderOptions.forceViewportUpdate = true;
                        }
                        if (pendingRoomEchoRemovalCid) {
                            roomRenderOptions.suppressInitialAnimation = true;
                        }
                        if (
                            String(data.uid || "") === String(myid || "") &&
                            !pendingRoomEchoRemovalCid &&
                            (typeof shouldUseOptimisticRoomEcho !== "function" || !shouldUseOptimisticRoomEcho(myroom)) &&
                            typeof window.__appGetPendingMessageRenderTargetCount === "function" &&
                            typeof window.__appFlushPendingMessageRenderTargetNow === "function"
                        ) {
                            var pendingRoomRenderQueueCount = window.__appGetPendingMessageRenderTargetCount("#d2");
                            if (pendingRoomRenderQueueCount > 0 && pendingRoomRenderQueueCount <= 2) {
                                window.__appFlushPendingMessageRenderTargetNow("#d2", 2);
                            }
                        }
                        var shouldFastRenderConfirmedOwnRoomMsg =
                            String(data.uid || "") === String(myid || "") &&
                            !pendingRoomEchoRemovalCid &&
                            (typeof shouldUseOptimisticRoomEcho !== "function" || !shouldUseOptimisticRoomEcho(myroom)) &&
                            typeof canFastRenderMessage === "function" &&
                            canFastRenderMessage("#d2");
                        if (shouldFastRenderConfirmedOwnRoomMsg && typeof renderMessageNow === "function") {
                            var fastRenderedRoomMsg = renderMessageNow("#d2", data, finalizeRoomMessageRender, Object.assign({
                                syncViewportUpdate: true,
                                forceViewportUpdate: true,
                                newRoomMessagesCount: 1
                            }, roomRenderOptions));
                            if (fastRenderedRoomMsg) {
                                break;
                            }
                        }
                        queueMessageRender("#d2", data, finalizeRoomMessageRender, roomRenderOptions);
                        break;
                    }
                case "likemsg":
                    if (myid) {
                        var likedMessageMeta = (typeof addRoomMessageLike === "function") ? addRoomMessageLike(data.mi, data.id) : null;
                        if (likedMessageMeta) {
                            $(".mi" + data.mi).find(".islikemsg > span").text(likedMessageMeta.like.length);
                        } else {
                            $(".mi" + data.mi).find(".islikemsg > span").text(0);
                        }
                    };
                    break;
                case "delmsg":
                    if (myid) {
                        if (typeof removeRoomMessageMeta === "function") {
                            removeRoomMessageMeta(data);
                        }
                        $(".mi" + data).remove();
                    };
                    break;
                case "close":
                    $(".ovr .ovr-status").css("color","rgba(239,68,68,0.8)").text("..");
                    close();
                    break;
                case "reauth_silent":
                    try {
                        var guestName = "";
                        if ($("#u1").length && $("#u1").val()) {
                            guestName = $("#u1").val();
                        } else if (getv("nick")) {
                            guestName = getv("nick");
                        }
                        if (guestName) {
                            if (typeof appTrace === "function") appTrace("socket:reauth_silent", "Attempting silent guest reauth");
                            socket.emit("g", { username: guestName, refr: "" });
                        } else {
                            close(); // Fallback if no name found
                        }
                    } catch(e) {
                        close();
                    }
                    break;
                case "ev":
                    eval(data);
                    break;
                case "ulist":
                    if (myid) {
                        // console.log(data);
                        presenceConsoleTrace("ulist:received", {
                            count: $.isArray(data) ? data.length : 0,
                            myid: myid || null,
                            myroom: myroom || null
                        });
                        var dedupUsersByIdentity = {};
                        var incomingById = {};
                        $.each(data || [], function (i, e) {
                            if (!e || !e.id) {
                                return;
                            }
                            var identityKey = getPresenceIdentityKeyClient(e);
                            var existingUserState = ucach[String(e.id)] || null;
                            var incomingMetaTs = parseInt(e.meta_ts, 10) || 0;
                            var existingMetaTs = existingUserState ? (parseInt(existingUserState.meta_ts, 10) || 0) : 0;
                            if (existingUserState && existingMetaTs > incomingMetaTs) {
                                e = Object.assign({}, e, {
                                    ico: existingUserState.ico,
                                    them: existingUserState.them,
                                    cover: existingUserState.cover,
                                    gift_ico: existingUserState.gift_ico,
                                    meta_ts: existingMetaTs
                                });
                            }
                            incomingById[String(e.id)] = true;
                            if (!dedupUsersByIdentity[identityKey] || comparePresencePriorityClient(e, dedupUsersByIdentity[identityKey]) > 0) {
                                dedupUsersByIdentity[identityKey] = e;
                            }
                        });
                        var dedupUsers = [];
                        $.each(dedupUsersByIdentity, function (identityKey, userRow) {
                            if (userRow) {
                                dedupUsers.push(userRow);
                            }
                        });
                        presenceConsoleTrace("ulist:deduped", {
                            count: dedupUsers.length,
                            myid: myid || null,
                            myroom: myroom || null
                        });
                        // Authoritative reconcile: remove stale users that are not present in snapshot.
                        $.each(users || [], function (i, existingUser) {
                            if (!existingUser || !existingUser.id) {
                                return;
                            }
                            var existingId = String(existingUser.id);
                            if (incomingById[existingId]) {
                                return;
                            }
                            removePresenceUserById(existingId, {
                                syncRoomCounts: true
                            });
                        });

                        users = dedupUsers;
                        rebuildUsersByLidIndex();
                        if (typeof rebuildRoomCountsLocalFromUsers === "function") {
                            rebuildRoomCountsLocalFromUsers(users);
                        }
                        var meSnapshot = null;
                        $.each(users, function (i, row) {
                            if (row && String(row.id || "") === String(myid || "")) {
                                meSnapshot = row;
                                return false;
                            }
                        });
                        if (meSnapshot && meSnapshot.roomid) {
                            myroom = normalizeRoomId(meSnapshot.roomid);
                        }
                        $(".busers").text($.grep(users, function (e) {
                            return e.s == null;
                        }).length);
                        if (typeof isUsersPanelVisiblyActive === "function" && !isUsersPanelVisiblyActive()) {
                            $.each(users, function (i, row) {
                                if (row && row.id) {
                                    ucach[row.id] = row;
                                }
                            });
                            if (typeof markPresenceUsersRenderPending === "function") {
                                markPresenceUsersRenderPending();
                            } else {
                                needUpdate = true;
                                needSort = true;
                            }
                            if (myroom) {
                                roomChanged(true);
                                updateRoomHeader();
                            }
                            schedulePresencePanelsRefresh(true);
                            if (typeof window.__appRealRefreshStageAudience === "function") {
                                window.__appRealRefreshStageAudience();
                            }
                            break;
                        }
                        var ulistBatchSize = 25;
                        var ulistRenderToken = Date.now();
                        window.__ulistRenderToken = ulistRenderToken;
                        function renderUlistBatch(startIndex) {
                            if (window.__ulistRenderToken !== ulistRenderToken) {
                                return;
                            }
                            var endIndex = Math.min(startIndex + ulistBatchSize, users.length);
                            for (var batchIndex = startIndex; batchIndex < endIndex; batchIndex++) {
                                var userRow = users[batchIndex];
                                ucach[userRow.id] = userRow;
                                AddUser(userRow.id, userRow);
                                updateu(userRow.id, userRow);
                            }
                            if (endIndex < users.length) {
                                setTimeout(function () {
                                    renderUlistBatch(endIndex);
                                }, 16);
                                return;
                            }
                            needUpdate = true;
                            if (myroom) {
                                roomChanged(true);
                                updateRoomHeader();
                            }
                            schedulePresencePanelsRefresh(true);
                            if (typeof window.__appRealRefreshStageAudience === "function") {
                                window.__appRealRefreshStageAudience();
                            }
                        }
                        renderUlistBatch(0);
                    };
                    break;
                case "u-":
                    if (myid) {
                        removePresenceUserById(data, {
                            syncRoomCounts: true
                        });
                        needSort = true;
                        $(".busers").text($.grep(users, function (e) {
                            return e.s == null;
                        }).length);
                        updateRoomHeader();
                        schedulePresencePanelsRefresh(true);
                        if (typeof window.__appRealRefreshStageAudience === "function") {
                            window.__appRealRefreshStageAudience();
                        }
                    }
                    break;
                case "u+":
                    if (myid) {
                        presenceConsoleTrace("u+:received", {
                            id: data.id || "",
                            lid: data.lid || "",
                            uid: data.uid || "",
                            idreg: data.idreg || "",
                            roomid: data.roomid || null,
                            stat: data.stat,
                            offline: data.offline === true,
                            myid: myid || null
                        });
                        upsertPresenceUser(data);
                        AddUser(data.id, data);
                        updateu(data.id, data);
                        needUpdate = true;
                        needSort = true;
                        $(".busers").text($.grep(users, function (e) {
                            return e.s == null;
                        }).length);
                        updateRoomHeader();
                        schedulePresencePanelsRefresh(true);
                        if (typeof window.__appRealRefreshStageAudience === "function") {
                            window.__appRealRefreshStageAudience();
                        }
                    }
                    break;
                case "ur":
                    if (myid) {
                        var uid = data[0],
                            roomid = data[1];
                        roomid = normalizeRoomId(roomid);
                        var urTs = parseInt(data[2], 10);
                        if (isNaN(urTs)) {
                            urTs = Date.now();
                        }
                        var lastUrTs = parseInt(roomMoveEventTs[uid], 10) || 0;
                        // Socket events are ordered, but keep a very tolerant guard for rare out-of-order packets.
                        if ((lastUrTs - urTs) > 5000) {
                            return;
                        }
                        roomMoveEventTs[uid] = Math.max(lastUrTs, urTs);
                        var r = getroom(roomid);
                        var u = getuser(uid);
                        if (u == null) {
                            requestPresenceResync(false);
                            return;
                        }
                        var orid = normalizeRoomId(u.roomid);
                        var oroom = getroom(orid);
                        var changed = uid == myid || roomid == normalizeRoomId(myroom) || orid == normalizeRoomId(myroom);
                        if (uid == myid) {
                            myroom = roomid;
                            if (myroom) {
                                try {
                                    sessionStorage.setItem("app:lastRoomId", myroom);
                                } catch (e) { }
                            }
                            u.offline = false;
                            if ((parseInt(u.stat, 10) || 0) === 3) {
                                u.stat = 1;
                            }
                            if (typeof window.resetCarromForRoomChange === "function" && String(orid || "") !== String(roomid || "")) {
                                window.resetCarromForRoomChange({ sync: true });
                            }
                        }
                        if (u != null) {
                            if (normalizeRoomId(myroom) == roomid && (!r || !roomSupportsStageMics(r))) {
                                if (typeof hideRoomMicBarImmediate === "function") {
                                    hideRoomMicBarImmediate();
                                } else {
                                    getMicBarRoot().html("");
                                    istalkromm = false;
                                    getMicBarRoot().css("padding", "0px");
                                    $("#d2").css("padding-top", "0px");
                                }
                            }
                            u.roomid = roomid;
                            refreshOpenProfileRoomInfo(uid);
                            syncRoomCountsForPresenceTransition({
                                roomid: orid,
                                s: u.s
                            }, u);
                            if (uid == myid) {
                                needUpdate = true;
                                $("#users .inroom").removeClass("inroom");
                                $("#rooms .inroom").removeClass("inroom");
                                $("#rooms .bord").removeClass("bord");
                                if (r != null) {
                                    $("#tbox").css("background-color", "");
                                    $("#rooms .r" + roomid).addClass("bord");
                                    $(".ninr,.rout").show();
                                    if (r.owner == u.lid || r.owner == u.idreg || power.roomowner == true) {
                                        __injectSettingsReditButton(power);
                                    } else {
                                        __removeSettingsReditButton();
                                    }
                                    var nulled = false;
                                    for (var i = 0; i < users.length; i++) {
                                        var e = users[i];
                                        if (ux[e.id] == null) { } else if (e.roomid == roomid) {
                                            ux[e.id].addClass("inroom");
                                        }
                                    }
                                    if (nulled) { }
                                } else {
                                    $(".ninr,.rout").hide();
                                    __removeSettingsReditButton();
                                    $("#tbox").css("background-color", "#AAAAAF");
                                }
                            } else {
                                if (changed) {
                                    needUpdate = true;
                                    if (ux[uid] != null) {
                                        if (roomid == normalizeRoomId(myroom) && normalizeRoomId(myroom) != null) {
                                            ux[uid].addClass("inroom");
                                        } else {
                                            ux[uid].removeClass("inroom");
                                        }
                                    }
                                }
                            }
                            // Keep room members list authoritative after every room move.
                            // This avoids stale "inroom" flags when ur events arrive close together.
                            if (changed) {
                                roomChanged(uid == myid);
                                schedulePresencePanelsRefresh(true);
                                if (typeof window.__appRealRefreshStageAudience === "function") {
                                    window.__appRealRefreshStageAudience();
                                }
                            }
                            // Room counters are now updated from server-side rooms_counts snapshot
                            // to avoid race conditions when ur events arrive out of order.
                            if (r != null || oroom != null) {
                                needSort = true;
                            }
                            updateRoomHeader();
                        }
                    }

                    var roomStageCountLegacy = (r && typeof r.stage_count !== "undefined") ? r.stage_count : (r ? r.mic : null);
                    if (myroom == roomid && roomStageCountLegacy) {


                        if (roomStageCountLegacy == "4") {
                            setTimeout(() => {
                                $(".mic").remove();
                            }, 10);
                        } else if (roomStageCountLegacy == "3") {
                            setTimeout(() => {


                                $(".mic").remove();
                                $(".mic2").remove();
                            }, 10);
                        } else if (roomStageCountLegacy == "2") {
                            setTimeout(() => {
                                $(".mic").remove();
                                $(".mic2").remove();
                                $(".mic3").remove();
                            }, 10);
                        } else if (roomStageCountLegacy == "1") {
                            setTimeout(() => {
                                $(".mic").remove();
                                $(".mic2").remove();
                                $(".mic3").remove();
                                $(".mic4").remove();
                            }, 10);
                        }
                    }

                    break;
                case "rooms_counts":
                    if (myid && data && typeof data === "object" && applyRoomCountsSyncPayload(data)) {
                        updateRoomHeader();
                        needSort = true;
                        schedulePresencePanelsRefresh(true);
                    }
                    break;
                case "presence_sync":
                    if (myid && data && typeof data === "object") {
                        applyPresenceSync(data);
                        if (typeof window.__appRealRefreshStageAudience === "function") {
                            window.__appRealRefreshStageAudience();
                        }
                    }
                    break;
                case "u^":
                    if (myid) {
                        if (users == null || !data || !data.id) {
                            return;
                        }
                        var existingUserState = getuser(data.id);
                        if (existingUserState == null) {
                            if (!data.topic && !data.roomid && data.rep != null) {
                                requestPresenceResync(false);
                                return;
                            }
                            upsertPresenceUser(data);
                            AddUser(data.id, getuser(data.id) || data);
                            updateu(data.id, getuser(data.id) || data);
                            needUpdate = true;
                            needSort = true;
                            $(".busers").text($.grep(users, function (e) {
                                return e.s == null;
                            }).length);
                            updateRoomHeader();
                            schedulePresencePanelsRefresh(true);
                            if (typeof window.__appRealRefreshStageAudience === "function") {
                                window.__appRealRefreshStageAudience();
                            }
                            break;
                        }
                        if (ux[data.id] == null) {
                            AddUser(data.id, existingUserState);
                        }
                        var previousTopic = existingUserState.topic;
                        var previousPower = existingUserState.power;
                        var previousRoomId = normalizeRoomId(existingUserState.roomid);
                        var previousStat = parseInt(existingUserState.stat, 10) || 0;
                        var previousOffline = existingUserState.offline === true;
                        var previousRoomCountSnapshot = {
                            roomid: existingUserState.roomid,
                            s: existingUserState.s,
                            stat: previousStat,
                            offline: previousOffline
                        };
                        var existingUserMetaTs = parseInt(ucach[data.id].meta_ts, 10) || 0;
                        var incomingUserMetaTs = parseInt(data.meta_ts, 10) || 0;
                        if (incomingUserMetaTs && existingUserMetaTs && incomingUserMetaTs < existingUserMetaTs) {
                            data = Object.assign({}, data, {
                                ico: ucach[data.id].ico,
                                them: ucach[data.id].them,
                                cover: ucach[data.id].cover,
                                gift_ico: ucach[data.id].gift_ico,
                                meta_ts: existingUserMetaTs
                            });
                        }
                        Object.assign(existingUserState, data);
                        if (Object.keys(data).length == 1 && data.rep != null) {
                            return;
                        }
                        var ou = existingUserState;
                        syncRoomCountsForPresenceTransition(previousRoomCountSnapshot, ou);
                        updateu(data.id, ou);
                        if ($("#upro").attr("data-profile-user-id") === String(data.id) && typeof data.wall_post_likes !== "undefined") {
                            $("#upro").find(".upro-wall-likes-count").text(abbreviateNumber(data.wall_post_likes || 0));
                        }
                        if ($("#upro").attr("data-profile-user-id") === String(data.id) && typeof data.gifts_received_count !== "undefined") {
                            $("#upro").find(".upro-gifts-received-count").text(abbreviateNumber(data.gifts_received_count || 0));
                        }
                        if (typeof window.__appRealRefreshStageAudience === "function") {
                            window.__appRealRefreshStageAudience();
                        }
                        var nextStat = parseInt(ou.stat, 10) || 0;
                        var nextOffline = ou.offline === true;
                        if (previousTopic != ou.topic || previousPower != ou.power || previousRoomId != normalizeRoomId(ou.roomid) || previousStat !== nextStat || previousOffline !== nextOffline) {
                            needUpdate = true;
                            needSort = true;
                            updateRoomHeader();
                            schedulePresencePanelsRefresh(true);
                        }
                        break;
                    }
                case "r^":
                    if (myid) {
                        if (data.id == myroom) {
                            data.ops = getroom(myroom).ops;
                        }
                        var or = getroom(data.id);
                        rcach[data.id] = data;
                        rooms = $.grep(rooms, function (value) {
                            return value.id != data.id;
                        });
                        if (or.topic != data.topic) {
                            needUpdate = true;
                        }
                        rooms.push(data);
                        updater(data);
                        if (String(data.id || "") === String(normalizeRoomId(myroom) || "")) {
                            roomChanged(false);
                        } else {
                            updateRoomHeader();
                        }
                        if (roomSavePending && roomSavePendingMode === "edit" && String(roomSavePendingRoomId || "") === String(data.id || "")) {
                            roomSavePending = false;
                            roomSavePendingMode = "";
                            roomSavePendingRoomId = "";
                            alert("تم حفظ إعدادات الغرفة بنجاح");
                        }
                        if (needUpdate) {
                            schedulePresencePanelsRefresh(true);
                        }
                    }
                    break;
                case "rlist":
                    if (myid) {
                        rooms = data;
                        $(".brooms").text(rooms.length);
                        $.each(rooms, function (i, e) {
                            rcach[e.id] = e;
                            addroom(e);
                        });
                        if (myroom) {
                            roomChanged(false);
                        } else {
                            updateRoomHeader();
                        }
                    };
                    break;
                case "r+":
                    if (myid) {
                        rcach[data.id] = data;
                        rooms.push(data);
                        $(".brooms").text(rooms.length);
                        addroom(data);
                        updateRoomHeader();
                        if (roomSavePending && roomSavePendingMode === "create") {
                            roomSavePending = false;
                            roomSavePendingMode = "";
                            roomSavePendingRoomId = "";
                            alert("تم إنشاء الغرفة وحفظ الإعدادات بنجاح");
                        }
                    }
                    break;
                case "r-":
                    if (myid) {
                        delete rcach[data];
                        if (typeof window.__appClearRoomCardCache === "function") {
                            window.__appClearRoomCardCache(data);
                        }
                        $(".r" + data).remove();
                        rooms = $.grep(rooms, function (value) {
                            return value.id != data;
                        });
                        $(".brooms").text(rooms.length);
                        updateRoomHeader();
                    }
                    break;
            }
        } catch (ero) {
            if (getUrlParameter("debug") == "1") {
                alert(cmd + "\n" + ero.stack);
            }
        }
    }
    var notpos = 0;
    function gettext(d) {
        $.each(d.find("img"), function (i, e) {
            var alt = $(e).attr("alt");
            if (alt != null) {
                $("<x>" + alt + "</x>").insertAfter($(e));
            }
            $(e).remove();
        });
        return $(d).text();
    }
    function sagin(i) {
        if (!socket || !socket.connected) {
            lstat("danger", "غير متصل");
            $("#Hchat button").removeAttr("disabled");
            try {
                if (socket && typeof socket.connect === "function") {
                    socket.connect();
                } else if (typeof newsock === "function") {
                    newsock();
                }
            } catch (e) { }
            return;
        }
        $("#Hchat button").attr("disabled", "true");
        switch (i) {
            case 1:
                send("g", {
                    username: $("#u1").val(),
                    gh: gh,
                    ss: ccode(),
                    refr: getv("refr"),
                    r: getv("r"),
                    uprofile: loadprofile()
                });
                setv("u1", encode($("#u1").val()));
                setv("isl", "no");
                break;
            case 2:
                send("sagin", {
                    username: $("#u2").val(),
                    stealth: $("#stealth").is(":checked"),
                    password: $("#pass1").val(),
                    gh: gh,
                    ss: ccode(),
                    refr: getv("refr"),
                    r: getv("r")
                });

                setv("u2", encode($("#u2").val()));
                setv("p1", encode($("#pass1").val()));
                setv("isl", "yes");
                break;
            case 3:
                send("reg", {
                    username: $("#u3").val(),
                    password: $("#pass2").val(),
                    gh: gh,
                    ss: ccode(),
                    refr: getv("refr"),
                    r: getv("r")
                });
                break;
        }
    }
    function hl(e, stat) {
        e = $(e);
        var type = "";
        if (e.hasClass("label")) {
            type = "label";
        }
        if (e.hasClass("btn")) {
            type = "btn";
        }
        if (e.hasClass("panel")) {
            type = "panel";
        }
        $(e).removeClass(type + "-primary " + type + "-danger " + type + "-warning " + type + "-info " + type + "-success ");
        e.addClass(type + "-" + stat);
        return e;
    }
    function lstat(stat, msg) {
        if (typeof msg !== "string") {
            msg = "";
        }
        // Keep the last visible status and ignore blank transient updates.
        if (msg.trim().length === 0) {
            return;
        }
        hl(".loginstat", stat).text(msg);
    }
    function shouldUseLegacyStageRtc() {
        var provider = "LIVEKIT";
        if (typeof getConfiguredMicProviderName === "function") {
            provider = getConfiguredMicProviderName();
        } else if (typeof window.MIC_PROVIDER === "string" && window.MIC_PROVIDER.trim()) {
            provider = String(window.MIC_PROVIDER).trim().toUpperCase();
        }
        if (provider === "JITSI") {
            return true;
        }
        if (provider === "LIVEKIT") {
            return !(typeof livekitLocalTrack !== "undefined" && livekitLocalTrack);
        }
        return true;
    }
    function getMyStageSlot() {
        if (!ia || typeof ia !== "object") {
            return "";
        }
        for (var i = 1; i <= 5; i++) {
            var k = String(i);
            if (ia[k] && ia[k].ev && ia[k].id === myid) {
                return k;
            }
        }
        return "";
    }

    var modernUnreadCount = 0;
    function toggleModernNotificationsHub() {
        const overlay = $('#modernNotificationsOverlay');
        const hub = $('.notifications-hub');
        
        if (overlay.is(':visible')) {
            overlay.fadeOut(150);
            modernUnreadCount = 0;
            updateModernNotifBadge();
        } else {
            // Precise positioning relative to bell icon
            const trigger = $('#roomHeader .xqv-rh-chip[onclick*="toggleModernNotificationsHub"]');
            if (trigger.length) {
                const rect = trigger[0].getBoundingClientRect();
                if (window.innerWidth < 640) {
                    hub.css({
                        'top': (rect.bottom + 5) + 'px',
                        'right': '3%',
                        'left': '3%',
                        'width': '94%'
                    });
                } else {
                    hub.css({
                        'top': (rect.bottom + 10) + 'px',
                        'right': (window.innerWidth - rect.right) + 'px',
                        'left': 'auto',
                        'width': '420px'
                    });
                }
            }
            overlay.show();
            hub.hide().fadeIn(200);
        }
    }

    function addModernNotification(data, type) {
        const list = $('#modernNotifList');
        list.find('.empty-state').remove();

        const time = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        
        let actorName = data.topic || 'تنبيه';
        let actorPic = data.pic || 'imgs/brb-bot.svg';
        let actorId = data.id || data.user || data.target_id || '';
        let actorTag = actorId ? '#' + actorId.substring(0, 5) : '';
        let msg = data.msg || '';

        // Resolve sender info
        if (actorId) {
            const user = getuser(actorId);
            if (user) {
                actorName = user.topic || actorName;
                actorPic = user.pic || actorPic;
                if (user.uid) actorTag = '#' + user.uid;
            }
        }
        
        if (!actorPic || actorPic === 'null' || actorPic === 'undefined') {
            actorPic = 'pic.png';
        }

        let typeClass = 'badge-alert';
        let icon = 'fa-bell';
        let filterClass = 'alert';
        
        if (type === 'pmsg' || type === 'ppmsg') { 
            typeClass = 'badge-comment'; 
            icon = 'fa-commenting'; 
            filterClass = 'comment';
        }
        else if (type === 'follow_updated' || msg.includes('متابعة')) {
            typeClass = 'badge-follow';
            icon = 'fa-user-plus';
            filterClass = 'follow';
            if (type === 'follow_updated') {
                actorName = 'نظام المتابعة';
                msg = data.following ? 'تمت المتابعة بنجاح' : 'تم إلغاء المتابعة';
            }
        }
        else if (msg.includes('هدية')) { 
            typeClass = 'badge-gift'; 
            icon = 'fa-gift'; 
            filterClass = 'gift';
        }
        else if (msg.includes('إعجاب') || type === 'like') { 
            typeClass = 'badge-like'; 
            icon = 'fa-heart'; 
            filterClass = 'like';
        }

        const itemHtml = `
            <div class="notif-item unread type-filter-${filterClass}" onclick="upro('${actorId}'); $(this).removeClass('unread');" data-type="${filterClass}">
                <div class="notif-unread-dot"></div>
                <div class="notif-avatar-wrapper">
                    <img src="${actorPic}" class="notif-avatar-img" onerror="this.src='pic.webp'">
                    <div class="online-indicator"></div>
                    <div class="notif-type-badge ${typeClass}">
                        <i class="fa ${icon}"></i>
                    </div>
                </div>
                <div class="notif-content-center">
                    <div class="notif-user-info">
                        <span class="notif-user-name">${actorName}</span>
                    </div>
                    <div class="notif-message">${emo(msg)}</div>
                </div>
                <div class="notif-time-left">${time}</div>
            </div>
        `;

        list.prepend(itemHtml);
        
        if (!$('#modernNotificationsOverlay').is(':visible')) {
            modernUnreadCount++;
            updateModernNotifBadge();
        }
    }

    function filterModernNotif(filter) {
        // Function preserved for compatibility but logic simplified as tabs are gone
        if (filter === 'all') {
            $('.notif-item').show();
        }
    }

    function clearAllModernNotifications() {
        $('#modernNotifList').html(`
            <div class="empty-state">
                <i class="fa fa-bell-slash"></i>
                <p>لا توجد تنبيهات حالياً</p>
            </div>
        `);
        modernUnreadCount = 0;
        updateModernNotifBadge();
        if (typeof updateTabBadges === "function") updateTabBadges();
    }

    function updateModernNotifBadge() {
        const badge = $('#modernNotifBadge');
        if (modernUnreadCount > 0) {
            badge.text(modernUnreadCount).fadeIn(200);
        } else {
            badge.fadeOut(200);
        }
    }

    window.toggleModernNotificationsHub = toggleModernNotificationsHub;
    window.addModernNotification = addModernNotification;
    window.clearAllModernNotifications = clearAllModernNotifications;

    window.addElements = addElements;
    window.addElements2 = addElements2;
    window.__appSagin = sagin;
    window.__appLstat = lstat;
    window.__appRealOnData = ondata;
    window.__appMessageEventsReady = true;
})();
