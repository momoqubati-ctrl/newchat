var pendingWallMsgAcks = Object.create(null);
var WALL_PENDING_ECHO_DELAY_MS = 350;
var wallYoutubeDialogState = {
    selected: null,
    results: [],
    loading: false,
    composerTarget: "wall",
    activeTab: "videos",
    resultsByTab: {
        videos: [],
        shorts: []
    },
    lastQueryByTab: {
        videos: "",
        shorts: ""
    },
    shortsFeedNonce: 0,
    lastShortsNavAt: 0,
    shortsLoadMode: "replace",
    pendingShortsStep: 0,
    shortsBatchSize: 12
};

function normalizeWallYoutubeComposerTarget(target) {
    return String(target || "").toLowerCase() === "room" ? "room" : "wall";
}

function getWallYoutubeComposerInputValue() {
    return normalizeWallYoutubeComposerTarget(wallYoutubeDialogState.composerTarget) === "room"
        ? ($("#tbox").val() || "")
        : ($(".tboxbc").val() || "");
}

function setWallYoutubeComposerInputValue(value) {
    if (normalizeWallYoutubeComposerTarget(wallYoutubeDialogState.composerTarget) === "room") {
        $("#tbox").val(value || "");
    } else {
        $(".tboxbc").val(value || "");
    }
}

function updateWallYoutubeDialogSendLabel(dialog, tab) {
    var safeTab = normalizeWallYoutubeTab(tab || wallYoutubeDialogState.activeTab);
    var safeTarget = normalizeWallYoutubeComposerTarget(wallYoutubeDialogState.composerTarget);
    var sendText = safeTab === "shorts" ? "إرسال الشورت" : "إرسال المقطع";
    if (safeTarget === "room") {
        sendText += " إلى الغرفة";
    }
    dialog.find(".wall-youtube-dialog__send").text(sendText);
}
var wallTikTokDialogState = {
    selected: null,
    results: [],
    loading: false,
    pendingRequestId: "",
    resolveSeq: 0,
    resolveMeta: {},
    lastNavAt: 0,
    touchStartY: 0
};

function normalizeWallYoutubeTab(tab) {
    var safeTab = String(tab || "").trim().toLowerCase();
    return safeTab === "shorts" ? "shorts" : "videos";
}

function getWallYoutubeTabLabel(tab) {
    return normalizeWallYoutubeTab(tab) === "shorts" ? "الشورت" : "المقاطع";
}

function extractWallYoutubeVideoId(value) {
    var raw = String(value || "").trim();
    if (!raw) {
        return "";
    }
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) {
        return raw;
    }
    var match = raw.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:[^\s"'<>]*?&)?v=))([A-Za-z0-9_-]{11})/i);
    return match && match[1] ? match[1] : "";
}

function buildWallYoutubeCanonicalLink(item) {
    if (!item) {
        return "";
    }
    var currentLink = String(item.link || "").trim();
    var videoId = extractWallYoutubeVideoId(currentLink || item.id || "");
    if (!videoId) {
        return currentLink;
    }
    if (item.isShort || normalizeWallYoutubeTab(item.mode) === "shorts") {
        return "https://www.youtube.com/shorts/" + videoId;
    }
    return currentLink || ("https://www.youtube.com/watch?v=" + videoId);
}

function buildWallYoutubeEmbedUrl(item) {
    var videoId = extractWallYoutubeVideoId(item && (item.link || item.id || ""));
    if (!videoId) {
        return "";
    }
    var isShort = !!(item && (item.isShort || normalizeWallYoutubeTab(item.mode) === "shorts"));
    var params = [
        "rel=0",
        "modestbranding=1",
        "playsinline=1"
    ];
    if (isShort) {
        params.unshift("autoplay=1");
    }
    return "https://www.youtube.com/embed/" + videoId + "?" + params.join("&");
}

function getWallYoutubeResultsForTab(tab) {
    return wallYoutubeDialogState.resultsByTab[normalizeWallYoutubeTab(tab)] || [];
}

function findWallYoutubeResultById(results, id) {
    var safeId = String(id || "").trim();
    if (!safeId || !Array.isArray(results)) {
        return null;
    }
    for (var i = 0; i < results.length; i++) {
        if (extractWallYoutubeVideoId(results[i] && (results[i].link || results[i].id || "")) === safeId) {
            return results[i];
        }
    }
    return null;
}

function mergeWallYoutubeResults(existing, incoming) {
    var merged = [];
    var seen = Object.create(null);
    function append(items) {
        if (!Array.isArray(items)) {
            return;
        }
        items.forEach(function (item) {
            var videoId = extractWallYoutubeVideoId(item && (item.link || item.id || ""));
            if (!videoId || seen[videoId]) {
                return;
            }
            seen[videoId] = true;
            merged.push(item);
        });
    }
    append(existing);
    append(incoming);
    return merged;
}

function getWallYoutubeSelectedIndex(tab) {
    var results = getWallYoutubeResultsForTab(tab || wallYoutubeDialogState.activeTab);
    var selectedId = extractWallYoutubeVideoId(wallYoutubeDialogState.selected && (wallYoutubeDialogState.selected.link || wallYoutubeDialogState.selected.id || ""));
    if (!selectedId || !Array.isArray(results)) {
        return -1;
    }
    for (var i = 0; i < results.length; i++) {
        if (extractWallYoutubeVideoId(results[i] && (results[i].link || results[i].id || "")) === selectedId) {
            return i;
        }
    }
    return -1;
}

function syncWallYoutubeActiveCard() {
    var dialog = getWallYoutubeDialog();
    var list = dialog.find(".wall-youtube-dialog__results");
    var selectedIndex = getWallYoutubeSelectedIndex();
    list.children().removeClass("is-active");
    if (selectedIndex > -1) {
        var activeCard = list.children('[data-index="' + selectedIndex + '"]');
        activeCard.addClass("is-active");
        if (activeCard.length && typeof activeCard[0].scrollIntoView === "function") {
            activeCard[0].scrollIntoView({ block: "nearest", inline: "nearest" });
        }
    }
}

function selectWallYoutubeResult(item) {
    if (!item) {
        return;
    }
    wallYoutubeDialogState.selected = item;
    syncWallYoutubeActiveCard();
    updateWallYoutubeSelectedPreview();
}

function selectWallYoutubeResultByIndex(index, tab) {
    var results = getWallYoutubeResultsForTab(tab || wallYoutubeDialogState.activeTab);
    var nextIndex = parseInt(index, 10);
    if (!Array.isArray(results) || !results.length || !isFinite(nextIndex) || nextIndex < 0 || nextIndex >= results.length) {
        return;
    }
    selectWallYoutubeResult(results[nextIndex]);
}

function stepWallYoutubeShorts(step) {
    var now = Date.now();
    if ((now - wallYoutubeDialogState.lastShortsNavAt) < 240) {
        return;
    }
    var results = getWallYoutubeResultsForTab("shorts");
    if (!Array.isArray(results) || results.length < 2) {
        return;
    }
    var currentIndex = getWallYoutubeSelectedIndex("shorts");
    if (currentIndex < 0) {
        currentIndex = 0;
    }
    var nextIndex = currentIndex + (step > 0 ? 1 : -1);
    if (nextIndex < 0) {
        nextIndex = results.length - 1;
    } else if (nextIndex >= results.length) {
        if (wallYoutubeDialogState.loading || wallYoutubeDialogState.shortsLoadMode === "append") {
            return;
        }
        wallYoutubeDialogState.lastShortsNavAt = now;
        wallYoutubeDialogState.pendingShortsStep = step > 0 ? 1 : -1;
        loadWallYoutubeShortsFeed({
            append: true
        });
        return;
    }
    wallYoutubeDialogState.lastShortsNavAt = now;
    selectWallYoutubeResult(results[nextIndex]);
}

function shareWallYoutubeResult(item) {
    if (!item) {
        return;
    }
    wallYoutubeDialogState.selected = item;
    updateWallYoutubeSelectedPreview();
    sendSelectedWallYoutubeResult();
}

function loadWallYoutubeShortsFeed() {
    wallYoutubeDialogState.shortsFeedNonce += 1;
    setWallYoutubeDialogLoading(true, "جارٍ تحميل الشورت...");
    send("youtube_search", {
        search: "",
        mode: "shorts",
        nonce: wallYoutubeDialogState.shortsFeedNonce
    });
}

function setWallYoutubeDialogTab(tab, options) {
    var dialog = getWallYoutubeDialog();
    var safeTab = normalizeWallYoutubeTab(tab);
    var opts = options || {};
    var queryInput = dialog.find(".wall-youtube-dialog__query");
    wallYoutubeDialogState.activeTab = safeTab;
    dialog.toggleClass("is-shorts-tab", safeTab === "shorts");
    dialog.find(".wall-youtube-dialog__tab").removeClass("is-active");
    dialog.find('.wall-youtube-dialog__tab[data-tab="' + safeTab + '"]').addClass("is-active");
    dialog.find(".wall-youtube-dialog__search").toggle(safeTab !== "shorts");
    dialog.find(".wall-youtube-dialog__title").html('<i class="fa fa-youtube-play"></i> ' + (safeTab === "shorts" ? "استكشاف الشورت" : "يوتيوب"));
    dialog.find(".wall-youtube-dialog__send").text(safeTab === "shorts" ? "إرسال الشورت" : "إرسال المقطع");
    queryInput.val(wallYoutubeDialogState.lastQueryByTab[safeTab] || "");
    renderWallYoutubeSearchResults(getWallYoutubeResultsForTab(safeTab), {
        tab: safeTab,
        keepSelection: true,
        preserveStatus: !!opts.preserveStatus
    });
    if (safeTab === "shorts" && !wallYoutubeDialogState.loading) {
        loadWallYoutubeShortsFeed();
        return;
    }
    if (safeTab === "videos" && !getWallYoutubeResultsForTab("videos").length && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("ابحث ثم اختر المقطع الذي تريد إرساله.");
    } else if (safeTab === "shorts" && !wallYoutubeDialogState.loading && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("تصفّح الشورت، اختر مقطعًا للمعاينة أو شاركه مباشرة.");
    }
}

function ensureWallYoutubeDialog() {
    var dialog = $("#wall-youtube-dialog");
    if (dialog.length) {
        return dialog;
    }
    dialog = $(
        '<div id="wall-youtube-dialog" class="wall-youtube-dialog" style="display:none;">' +
            '<div class="wall-youtube-dialog__panel">' +
                '<div class="wall-youtube-dialog__head">' +
                    '<span class="wall-youtube-dialog__title"><i class="fa fa-youtube-play"></i> بحث يوتيوب</span>' +
                    '<button type="button" class="wall-youtube-dialog__close">×</button>' +
                '</div>' +
                '<div class="wall-youtube-dialog__search">' +
                    '<button type="button" class="wall-youtube-dialog__search-btn"><span>بحث</span><i class="fa fa-search"></i></button>' +
                    '<input type="text" class="wall-youtube-dialog__query" placeholder="ابحث عن أغنية أو فيديو" />' +
                '</div>' +
                '<div class="wall-youtube-dialog__tabs">' +
                    '<button type="button" class="wall-youtube-dialog__tab is-active" data-tab="videos"><i class="fa fa-play-circle"></i> المقاطع</button>' +
                    '<button type="button" class="wall-youtube-dialog__tab" data-tab="shorts"><i class="fa fa-bolt"></i> الشورت</button>' +
                '</div>' +
                '<div class="wall-youtube-dialog__status"></div>' +
                '<div class="wall-youtube-dialog__viewer"></div>' +
                '<div class="wall-youtube-dialog__results"></div>' +
                '<div class="wall-youtube-dialog__composer">' +
                    '<textarea class="wall-youtube-dialog__message" placeholder="اكتب نص الرسالة مع المقطع..."></textarea>' +
                    '<div class="wall-youtube-dialog__selected"></div>' +
                    '<div class="wall-youtube-dialog__actions">' +
                        '<button type="button" class="wall-youtube-dialog__cancel btn btn-default">إلغاء</button>' +
                        '<button type="button" class="wall-youtube-dialog__send btn btn-danger" disabled>إرسال المقطع</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
    $("body").append(dialog);
    dialog.on("click", function (ev) {
        if ($(ev.target).is("#wall-youtube-dialog")) {
            closeWallYoutubeSearchDialog();
        }
    });
    dialog.find(".wall-youtube-dialog__close, .wall-youtube-dialog__cancel").on("click", function () {
        closeWallYoutubeSearchDialog();
    });
    dialog.find(".wall-youtube-dialog__search-btn").on("click", function () {
        performWallYoutubeSearch();
    });
    dialog.find(".wall-youtube-dialog__query").on("keydown", function (ev) {
        if (ev.key === "Enter") {
            ev.preventDefault();
            performWallYoutubeSearch();
        }
    });
    dialog.find(".wall-youtube-dialog__tab").on("click", function () {
        var nextTab = normalizeWallYoutubeTab($(this).attr("data-tab"));
        if (nextTab === wallYoutubeDialogState.activeTab) {
            if (nextTab === "shorts") {
                loadWallYoutubeShortsFeed();
            }
            return;
        }
        setWallYoutubeDialogTab(nextTab);
    });
    dialog.on("click", ".wall-youtube-result-card", function (ev) {
        if ($(ev.target).closest(".wall-youtube-result-card__actions").length) {
            return;
        }
        var index = parseInt($(this).attr("data-index"), 10);
        if (isFinite(index)) {
            selectWallYoutubeResultByIndex(index);
        }
    });
    dialog.find(".wall-youtube-dialog__message").on("input", function () {
        setWallYoutubeComposerInputValue($(this).val());
    });
    dialog.find(".wall-youtube-dialog__send").on("click", function () {
        sendSelectedWallYoutubeResult();
    });
    return dialog;
}

function getWallYoutubeDialog() {
    return ensureWallYoutubeDialog();
}

function setWallYoutubeDialogLoading(loading, message) {
    var dialog = getWallYoutubeDialog();
    wallYoutubeDialogState.loading = !!loading;
    dialog.toggleClass("is-loading", !!loading);
    dialog.find(".wall-youtube-dialog__search-btn").prop("disabled", !!loading);
    dialog.find(".wall-youtube-dialog__query").prop("disabled", !!loading);
    dialog.find(".wall-youtube-dialog__tab").prop("disabled", !!loading);
    dialog.find(".wall-youtube-dialog__status").text(message || "");
}

function updateWallYoutubeSelectedPreview() {
    var dialog = getWallYoutubeDialog();
    var selectedBox = dialog.find(".wall-youtube-dialog__selected");
    var viewerBox = dialog.find(".wall-youtube-dialog__viewer");
    var sendBtn = dialog.find(".wall-youtube-dialog__send");
    selectedBox.empty();
    viewerBox.empty();
    if (!wallYoutubeDialogState.selected) {
        sendBtn.prop("disabled", true);
        return;
    }
    var item = wallYoutubeDialogState.selected;
    var isShort = !!item.isShort || wallYoutubeDialogState.activeTab === "shorts";
    var selectedIndex = getWallYoutubeSelectedIndex();
    var totalResults = getWallYoutubeResultsForTab(wallYoutubeDialogState.activeTab).length;
    var preview = $('<div class="wall-youtube-selected-card"></div>');
    var embedUrl = buildWallYoutubeEmbedUrl(item);
    if (isShort && embedUrl) {
        preview.addClass("wall-youtube-selected-card--shorts");
        preview.append(
            $('<div class="wall-youtube-selected-card__player"></div>').append(
                $('<iframe class="wall-youtube-selected-card__iframe" allowfullscreen loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share"></iframe>').attr("src", embedUrl)
            )
        );
    } else {
        preview.append($('<img class="wall-youtube-selected-card__thumb" alt="">').attr("src", item.thumbnail || ""));
    }
    var meta = $('<div class="wall-youtube-selected-card__meta"></div>');
    meta.append($('<div class="wall-youtube-selected-card__badge"></div>').text(isShort ? "Shorts" : "YouTube"));
    meta.append($('<div class="wall-youtube-selected-card__title"></div>').text(item.title || ""));
    if (item.time) {
        meta.append($('<div class="wall-youtube-selected-card__time"></div>').text(item.time));
    }
    preview.append(meta);
    if (isShort && totalResults > 1) {
        var nav = $('<div class="wall-youtube-selected-card__nav"></div>');
        var nextBtn = $('<button type="button" class="wall-youtube-selected-card__nav-btn is-next btn btn-danger"></button>').text("التالي");
        var prevBtn = $('<button type="button" class="wall-youtube-selected-card__nav-btn is-prev btn btn-default"></button>').text("السابق");
        var counter = $('<div class="wall-youtube-selected-card__nav-count"></div>').text((selectedIndex + 1) + " / " + totalResults);
        var hint = $('<div class="wall-youtube-selected-card__nav-hint"></div>').text("اسحب لأعلى أو لأسفل للتقليب بين المقاطع");
        nextBtn.on("click", function () {
            stepWallYoutubeShorts(1);
        });
        prevBtn.on("click", function () {
            stepWallYoutubeShorts(-1);
        });
        nav.append(prevBtn, counter, nextBtn);
        preview.append(nav, hint);
        (function bindShortsSwipe(target) {
            var touchStartY = null;
            target.on("touchstart", function (ev) {
                var touch = ev.originalEvent && ev.originalEvent.touches && ev.originalEvent.touches[0];
                touchStartY = touch ? touch.clientY : null;
            });
            target.on("touchend", function (ev) {
                var touch = ev.originalEvent && ev.originalEvent.changedTouches && ev.originalEvent.changedTouches[0];
                var endY = touch ? touch.clientY : null;
                if (touchStartY == null || endY == null) {
                    touchStartY = null;
                    return;
                }
                var deltaY = endY - touchStartY;
                touchStartY = null;
                if (Math.abs(deltaY) < 45) {
                    return;
                }
                stepWallYoutubeShorts(deltaY < 0 ? 1 : -1);
            });
            target.on("wheel", function (ev) {
                if (!ev || !ev.originalEvent) {
                    return;
                }
                if (Math.abs(ev.originalEvent.deltaY || 0) < 18) {
                    return;
                }
                ev.preventDefault();
                stepWallYoutubeShorts(ev.originalEvent.deltaY > 0 ? 1 : -1);
            });
        }(preview));
    }
    if (isShort) {
        viewerBox.append(preview);
    } else {
        selectedBox.append(preview);
    }
    sendBtn.prop("disabled", false);
}

function renderWallYoutubeSearchResults(results) {
    var dialog = getWallYoutubeDialog();
    var list = dialog.find(".wall-youtube-dialog__results");
    list.empty();
    wallYoutubeDialogState.results = Array.isArray(results) ? results : [];
    if (!wallYoutubeDialogState.results.length) {
        dialog.find(".wall-youtube-dialog__status").text("لم يتم العثور على نتائج مناسبة.");
        wallYoutubeDialogState.selected = null;
        updateWallYoutubeSelectedPreview();
        return;
    }
    dialog.find(".wall-youtube-dialog__status").text("اختر مقطعًا من النتائج التالية:");
    wallYoutubeDialogState.results.forEach(function (item, index) {
        var card = $('<button type="button" class="wall-youtube-result-card"></button>');
        card.attr("data-index", String(index));
        card.append($('<img class="wall-youtube-result-card__thumb" alt="">').attr("src", item.thumbnail || ""));
        var meta = $('<span class="wall-youtube-result-card__meta"></span>');
        meta.append($('<span class="wall-youtube-result-card__title"></span>').text(item.title || ""));
        meta.append($('<span class="wall-youtube-result-card__time"></span>').text(item.time || ""));
        card.append(meta);
        card.on("click", function () {
            wallYoutubeDialogState.selected = item;
            list.children(".is-active").removeClass("is-active");
            card.addClass("is-active");
            updateWallYoutubeSelectedPreview();
        });
        list.append(card);
    });
    wallYoutubeDialogState.selected = wallYoutubeDialogState.results[0];
    list.children().first().addClass("is-active");
    updateWallYoutubeSelectedPreview();
}

function performWallYoutubeSearch() {
    var dialog = getWallYoutubeDialog();
    var query = String(dialog.find(".wall-youtube-dialog__query").val() || "").trim();
    if (!query) {
        setWallYoutubeDialogLoading(false, "اكتب كلمة البحث أولاً.");
        dialog.find(".wall-youtube-dialog__results").empty();
        wallYoutubeDialogState.selected = null;
        updateWallYoutubeSelectedPreview();
        return;
    }
    setWallYoutubeDialogLoading(true, "جارِ البحث في يوتيوب...");
    send("youtube_search", {
        search: query
    });
}

function openWallYoutubeSearchDialog() {
    var dialog = getWallYoutubeDialog();
    wallYoutubeDialogState.selected = null;
    wallYoutubeDialogState.results = [];
    dialog.find(".wall-youtube-dialog__results").empty();
    dialog.find(".wall-youtube-dialog__status").text("ابحث ثم اختر المقطع الذي تريد إرساله.");
    dialog.find(".wall-youtube-dialog__message").val($(".tboxbc").val() || "");
    updateWallYoutubeSelectedPreview();
    dialog.show();
    setTimeout(function () {
        dialog.find(".wall-youtube-dialog__query").focus();
    }, 30);
}

function closeWallYoutubeSearchDialog() {
    var dialog = $("#wall-youtube-dialog");
    if (!dialog.length) {
        return;
    }
    setWallYoutubeDialogLoading(false, "");
    dialog.hide();
}

function sendSelectedWallYoutubeResult() {
    if (!wallYoutubeDialogState.selected || !wallYoutubeDialogState.selected.link) {
        return;
    }
    var dialog = getWallYoutubeDialog();
    var messageText = dialog.find(".wall-youtube-dialog__message").val() || "";
    $(".tboxbc").val(messageText);
    var selectedLink = wallYoutubeDialogState.selected.link;
    closeWallYoutubeSearchDialog();
    dispatchWallBroadcastMessage(messageText, selectedLink);
    $(".tboxbc").val("");
}

function handleWallYoutubeSearchResults(results) {
    setWallYoutubeDialogLoading(false, "");
    renderWallYoutubeSearchResults(results);
}

function renderWallYoutubeSearchResults(results, options) {
    var dialog = getWallYoutubeDialog();
    var list = dialog.find(".wall-youtube-dialog__results");
    var opts = options || {};
    var tab = normalizeWallYoutubeTab(opts.tab || wallYoutubeDialogState.activeTab);
    var previousId = extractWallYoutubeVideoId(wallYoutubeDialogState.selected && (wallYoutubeDialogState.selected.link || wallYoutubeDialogState.selected.id || ""));
    var normalizedResults = Array.isArray(results) ? results.map(function (item) {
        var normalized = $.extend({}, item);
        normalized.mode = tab;
        normalized.isShort = !!normalized.isShort || tab === "shorts";
        normalized.link = buildWallYoutubeCanonicalLink(normalized);
        return normalized;
    }) : [];
    wallYoutubeDialogState.resultsByTab[tab] = normalizedResults;
    if (tab !== wallYoutubeDialogState.activeTab) {
        return;
    }
    list.empty();
    list.toggleClass("is-shorts-feed", tab === "shorts");
    wallYoutubeDialogState.results = normalizedResults;
    if (!wallYoutubeDialogState.results.length) {
        if (!opts.preserveStatus) {
            dialog.find(".wall-youtube-dialog__status").text(tab === "shorts" ? "لا توجد مقاطع شورت متاحة الآن." : "لم يتم العثور على نتائج مناسبة.");
        }
        wallYoutubeDialogState.selected = null;
        updateWallYoutubeSelectedPreview();
        return;
    }
    if (!opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text(tab === "shorts" ? "تصفّح الشورت، اضغط على أي مقطع للمعاينة أو شاركه مباشرة." : "اختر مقطعًا من النتائج التالية:");
    }
    wallYoutubeDialogState.results.forEach(function (item, index) {
        var card = $('<div class="wall-youtube-result-card"></div>');
        if (item.isShort) {
            card.addClass("wall-youtube-result-card--shorts");
        }
        card.attr("data-index", String(index));
        card.append($('<img class="wall-youtube-result-card__thumb" alt="">').attr("src", item.thumbnail || ""));
        var meta = $('<div class="wall-youtube-result-card__meta"></div>');
        meta.append($('<span class="wall-youtube-result-card__badge"></span>').text(item.isShort ? "Shorts" : "YouTube"));
        meta.append($('<span class="wall-youtube-result-card__title"></span>').text(item.title || ""));
        meta.append($('<span class="wall-youtube-result-card__time"></span>').text(item.time || (item.isShort ? "مقطع قصير" : "")));
        var actions = $('<div class="wall-youtube-result-card__actions"></div>');
        var pickBtn = $('<button type="button" class="wall-youtube-result-card__pick btn btn-default"></button>').text(item.isShort ? "معاينة" : "اختيار");
        var shareBtn = $('<button type="button" class="wall-youtube-result-card__share btn btn-danger"></button>').text("مشاركة");
        pickBtn.on("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            selectWallYoutubeResult(item);
        });
        shareBtn.on("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            shareWallYoutubeResult(item);
        });
        actions.append(pickBtn, shareBtn);
        card.append(meta);
        card.append(actions);
        card.on("click", function () {
            selectWallYoutubeResult(item);
        });
        list.append(card);
    });
    wallYoutubeDialogState.selected = (opts.keepSelection && previousId ? findWallYoutubeResultById(wallYoutubeDialogState.results, previousId) : null) || wallYoutubeDialogState.results[0];
    syncWallYoutubeActiveCard();
    updateWallYoutubeSelectedPreview();
}

function performWallYoutubeSearch() {
    var dialog = getWallYoutubeDialog();
    if (wallYoutubeDialogState.activeTab === "shorts") {
        loadWallYoutubeShortsFeed();
        return;
    }
    var query = String(dialog.find(".wall-youtube-dialog__query").val() || "").trim();
    wallYoutubeDialogState.lastQueryByTab.videos = query;
    if (!query) {
        setWallYoutubeDialogLoading(false, "اكتب كلمة البحث أولًا.");
        dialog.find(".wall-youtube-dialog__results").empty();
        wallYoutubeDialogState.selected = null;
        updateWallYoutubeSelectedPreview();
        return;
    }
    setWallYoutubeDialogLoading(true, "جارٍ البحث في يوتيوب...");
    send("youtube_search", {
        search: query,
        mode: "videos"
    });
}

function openWallYoutubeSearchDialog() {
    var dialog = getWallYoutubeDialog();
    wallYoutubeDialogState.composerTarget = normalizeWallYoutubeComposerTarget(arguments[0]);
    wallYoutubeDialogState.selected = null;
    wallYoutubeDialogState.results = [];
    wallYoutubeDialogState.activeTab = "videos";
    dialog.find(".wall-youtube-dialog__results").empty().removeClass("is-shorts-feed");
    dialog.find(".wall-youtube-dialog__message").val(getWallYoutubeComposerInputValue());
    dialog.find(".wall-youtube-dialog__query").val(wallYoutubeDialogState.lastQueryByTab.videos || "");
    updateWallYoutubeSelectedPreview();
    dialog.show();
    setWallYoutubeDialogTab("videos");
    setTimeout(function () {
        dialog.find(".wall-youtube-dialog__query").focus();
    }, 30);
}

function sendSelectedWallYoutubeResult() {
    if (!wallYoutubeDialogState.selected || !wallYoutubeDialogState.selected.link) {
        return;
    }
    var dialog = getWallYoutubeDialog();
    var messageText = dialog.find(".wall-youtube-dialog__message").val() || "";
    setWallYoutubeComposerInputValue(messageText);
    var selectedLink = buildWallYoutubeCanonicalLink(wallYoutubeDialogState.selected);
    closeWallYoutubeSearchDialog();
    if (normalizeWallYoutubeComposerTarget(wallYoutubeDialogState.composerTarget) === "room" && typeof window.dispatchRoomComposerMessage === "function") {
        window.dispatchRoomComposerMessage(messageText, selectedLink);
    } else {
        dispatchWallBroadcastMessage(messageText, selectedLink);
    }
    setWallYoutubeComposerInputValue("");
}

function handleWallYoutubeSearchResults(results) {
    var payload = results;
    var tab = wallYoutubeDialogState.activeTab;
    var list = [];
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        tab = normalizeWallYoutubeTab(payload.mode || tab);
        list = Array.isArray(payload.results) ? payload.results : [];
    } else {
        list = Array.isArray(payload) ? payload : [];
    }
    setWallYoutubeDialogLoading(false, "");
    renderWallYoutubeSearchResults(list, {
        tab: tab,
        keepSelection: true
    });
}

function loadWallYoutubeShortsFeed(options) {
    var opts = options || {};
    wallYoutubeDialogState.shortsFeedNonce += 1;
    wallYoutubeDialogState.shortsLoadMode = opts.append ? "append" : "replace";
    setWallYoutubeDialogLoading(true, "جارٍ تحميل الشورت...");
    send("youtube_search", {
        search: "",
        mode: "shorts",
        nonce: wallYoutubeDialogState.shortsFeedNonce,
        count: wallYoutubeDialogState.shortsBatchSize
    });
}

function setWallYoutubeDialogTab(tab, options) {
    var dialog = getWallYoutubeDialog();
    var safeTab = normalizeWallYoutubeTab(tab);
    var opts = options || {};
    var queryInput = dialog.find(".wall-youtube-dialog__query");
    wallYoutubeDialogState.activeTab = safeTab;
    dialog.toggleClass("is-shorts-tab", safeTab === "shorts");
    dialog.find(".wall-youtube-dialog__tab").removeClass("is-active");
    dialog.find('.wall-youtube-dialog__tab[data-tab="' + safeTab + '"]').addClass("is-active");
    dialog.find(".wall-youtube-dialog__search").toggle(safeTab !== "shorts");
    dialog.find(".wall-youtube-dialog__viewer").toggle(safeTab === "shorts");
    dialog.find(".wall-youtube-dialog__title").html('<i class="fa fa-youtube-play"></i> ' + (safeTab === "shorts" ? "استكشاف الشورت" : "يوتيوب"));
    dialog.find(".wall-youtube-dialog__send").text(safeTab === "shorts" ? "إرسال الشورت" : "إرسال المقطع");
    queryInput.val(wallYoutubeDialogState.lastQueryByTab[safeTab] || "");
    renderWallYoutubeSearchResults(getWallYoutubeResultsForTab(safeTab), {
        tab: safeTab,
        keepSelection: true,
        preserveStatus: !!opts.preserveStatus
    });
    if (safeTab === "shorts" && !getWallYoutubeResultsForTab("shorts").length && !wallYoutubeDialogState.loading) {
        loadWallYoutubeShortsFeed();
        return;
    }
    if (safeTab === "videos" && !getWallYoutubeResultsForTab("videos").length && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("ابحث ثم اختر المقطع الذي تريد إرساله.");
    } else if (safeTab === "shorts" && !wallYoutubeDialogState.loading && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("تصفّح الشورت، اختر مقطعًا للمعاينة أو شاركه مباشرة.");
    }
}

function handleWallYoutubeSearchResults(results) {
    var payload = results;
    var tab = wallYoutubeDialogState.activeTab;
    var incoming = [];
    var merged = [];
    var previousLength = 0;
    var firstNewItem = null;
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        tab = normalizeWallYoutubeTab(payload.mode || tab);
        incoming = Array.isArray(payload.results) ? payload.results : [];
    } else {
        incoming = Array.isArray(payload) ? payload : [];
    }
    setWallYoutubeDialogLoading(false, "");
    if (tab === "shorts" && wallYoutubeDialogState.shortsLoadMode === "append") {
        previousLength = getWallYoutubeResultsForTab("shorts").length;
        merged = mergeWallYoutubeResults(getWallYoutubeResultsForTab("shorts"), incoming);
        if (merged.length > previousLength) {
            firstNewItem = merged[previousLength];
        }
        renderWallYoutubeSearchResults(merged, {
            tab: tab,
            keepSelection: true
        });
        wallYoutubeDialogState.shortsLoadMode = "replace";
        if (firstNewItem && wallYoutubeDialogState.pendingShortsStep >= 0) {
            selectWallYoutubeResult(firstNewItem);
        }
        wallYoutubeDialogState.pendingShortsStep = 0;
        return;
    }
    wallYoutubeDialogState.shortsLoadMode = "replace";
    wallYoutubeDialogState.pendingShortsStep = 0;
    renderWallYoutubeSearchResults(incoming, {
        tab: tab,
        keepSelection: true
    });
}

function extractWallTikTokInfo(value) {
    if (typeof extractTikTokInfo === "function") {
        return extractTikTokInfo(value);
    }
    var raw = String(value || "").trim();
    if (!raw) {
        return null;
    }
    var match = raw.match(/((?:https?:\/\/)?(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\/[^\s]+)/i);
    if (!match || !match[1]) {
        return null;
    }
    var normalizedUrl = String(match[1] || "").trim().replace(/[)\],.!?]+$/g, "");
    if (normalizedUrl && !/^https?:\/\//i.test(normalizedUrl)) {
        normalizedUrl = "https://" + normalizedUrl.replace(/^\/+/, "");
    }
    var idMatch = normalizedUrl.match(/tiktok\.com\/(?:@[^\/]+\/video\/|v\/|embed\/v2\/)(\d{8,24})/i);
    return {
        raw: raw,
        url: normalizedUrl,
        id: idMatch && idMatch[1] ? idMatch[1] : "",
        matchedText: normalizedUrl,
        handle: "",
        host: "",
        isShortLink: /(?:vm|vt)\.tiktok\.com\//i.test(normalizedUrl)
    };
}

function buildWallTikTokEmbedUrl(videoInfo) {
    if (typeof buildTikTokEmbedUrl === "function") {
        return buildTikTokEmbedUrl(videoInfo);
    }
    if (!videoInfo || !videoInfo.id) {
        return "";
    }
    return "https://www.tiktok.com/embed/v2/" + videoInfo.id;
}

function buildWallTikTokResultKey(videoInfo) {
    var info = videoInfo || {};
    if (info.id) {
        return "id-" + String(info.id);
    }
    return "url-" + String(info.url || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 120);
}

function buildWallTikTokCanonicalLink(videoInfo) {
    var safeInfo = videoInfo || {};
    var safeUrl = String(safeInfo.url || safeInfo.link || "").trim();
    if (safeUrl) {
        if (!/^https?:\/\//i.test(safeUrl)) {
            safeUrl = "https://" + safeUrl.replace(/^\/+/, "");
        }
        return safeUrl;
    }
    if (safeInfo.id) {
        if (safeInfo.handle) {
            return "https://www.tiktok.com/" + String(safeInfo.handle).replace(/^@?/, "@") + "/video/" + safeInfo.id;
        }
        return "https://www.tiktok.com/embed/v2/" + safeInfo.id;
    }
    return "";
}

function canStepWallTikTokResult() {
    var now = Date.now();
    if ((now - wallTikTokDialogState.lastNavAt) < 240) {
        return false;
    }
    wallTikTokDialogState.lastNavAt = now;
    return true;
}

function mergeWallTikTokResultsList(list, item) {
    var nextList = Array.isArray(list) ? list.slice() : [];
    var safeItem = item || null;
    var safeKey = buildWallTikTokResultKey(safeItem);
    var replaced = false;
    if (!safeItem || !safeKey) {
        return nextList;
    }
    for (var i = 0; i < nextList.length; i++) {
        if (buildWallTikTokResultKey(nextList[i]) === safeKey || (safeItem.id && nextList[i] && nextList[i].id === safeItem.id)) {
            nextList[i] = safeItem;
            replaced = true;
            break;
        }
    }
    if (!replaced) {
        nextList.unshift(safeItem);
    }
    return nextList;
}

function collectWallTikTokOpenCandidates(initialInfo, collected) {
    var candidates = [];
    var seen = Object.create(null);
    function add(item) {
        var safeItem = item ? $.extend({}, item) : null;
        var key = buildWallTikTokResultKey(safeItem);
        if (!safeItem || !key || seen[key]) {
            return;
        }
        seen[key] = true;
        candidates.push(safeItem);
    }
    add(initialInfo);
    (Array.isArray(collected) ? collected : []).forEach(add);
    candidates.sort(function (a, b) {
        function score(item) {
            if (!item) {
                return 0;
            }
            if (item.id) {
                return 3;
            }
            if (!item.isShortLink) {
                return 2;
            }
            return 1;
        }
        return score(b) - score(a);
    });
    return candidates;
}

function getWallTikTokTitle(videoInfo) {
    var info = videoInfo || {};
    var handleText = String(info.handle || "").trim();
    if (handleText) {
        return handleText + " / TikTok";
    }
    if (info.id) {
        return "مقطع TikTok #" + String(info.id).slice(-6);
    }
    if (info.isShortLink) {
        return "رابط TikTok مختصر";
    }
    return "مقطع TikTok";
}

function getWallTikTokSummary(videoInfo) {
    var link = buildWallTikTokCanonicalLink(videoInfo);
    if (!link) {
        return "اختر المقطع ثم أرسله إلى الحائط.";
    }
    return link.replace(/^https?:\/\//i, "");
}

function collectWallTikTokDialogResults() {
    var results = [];
    var seen = Object.create(null);
    function appendCandidate(value) {
        var info = extractWallTikTokInfo(value);
        var key;
        if (!info) {
            return;
        }
        info.url = buildWallTikTokCanonicalLink(info);
        key = buildWallTikTokResultKey(info);
        if (!key || seen[key]) {
            return;
        }
        seen[key] = true;
        results.push(info);
    }
    $("#d2bc .u-msg").each(function () {
        appendCandidate($(this).html());
        appendCandidate($(this).text());
    });
    $("#d2bc a[href*='tiktok.com']").each(function () {
        appendCandidate($(this).attr("href"));
    });
    return results;
}

function ensureWallTikTokDialog() {
    var dialog = $("#wall-tiktok-dialog");
    if (dialog.length) {
        return dialog;
    }
    dialog = $(
        '<div id="wall-tiktok-dialog" class="wall-youtube-dialog wall-tiktok-dialog" style="display:none;">' +
            '<div class="wall-youtube-dialog__panel">' +
                '<div class="wall-youtube-dialog__head">' +
                    '<span class="wall-youtube-dialog__title"><i class="fa fa-music"></i> TikTok</span>' +
                    '<button type="button" class="wall-youtube-dialog__close">×</button>' +
                '</div>' +
                '<div class="wall-youtube-dialog__search">' +
                    '<button type="button" class="wall-youtube-dialog__search-btn wall-tiktok-dialog__search-btn"><span>معاينة</span><i class="fa fa-play"></i></button>' +
                    '<input type="text" class="wall-youtube-dialog__query wall-tiktok-dialog__query" placeholder="الصق رابط TikTok هنا" />' +
                '</div>' +
                '<div class="wall-youtube-dialog__status"></div>' +
                '<div class="wall-youtube-dialog__viewer wall-tiktok-dialog__viewer"></div>' +
                '<div class="wall-youtube-dialog__results wall-tiktok-dialog__results"></div>' +
                '<div class="wall-youtube-dialog__composer">' +
                    '<textarea class="wall-youtube-dialog__message wall-tiktok-dialog__message" placeholder="اكتب نص الرسالة مع المقطع..."></textarea>' +
                    '<div class="wall-youtube-dialog__selected wall-tiktok-dialog__selected"></div>' +
                    '<div class="wall-youtube-dialog__actions">' +
                        '<button type="button" class="wall-youtube-dialog__cancel btn btn-default">إلغاء</button>' +
                        '<button type="button" class="wall-youtube-dialog__send btn btn-danger" disabled>إرسال المقطع</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
    $("#wall").append(dialog);
    dialog.find(".wall-tiktok-dialog__search-btn span").text("تشغيل");
    dialog.find(".wall-tiktok-dialog__query").attr("placeholder", "ألصق رابط TikTok أو تصفح مقاطع الشات");
    dialog.on("click", function (ev) {
        if ($(ev.target).is("#wall-tiktok-dialog")) {
            closeWallTikTokDialog();
        }
    });
    dialog.find(".wall-youtube-dialog__close, .wall-youtube-dialog__cancel").on("click", function () {
        closeWallTikTokDialog();
    });
    dialog.find(".wall-youtube-dialog__search-btn").on("click", function () {
        previewWallTikTokFromInput();
    });
    dialog.find(".wall-youtube-dialog__query").on("keydown", function (ev) {
        if (ev.key === "Enter") {
            ev.preventDefault();
            previewWallTikTokFromInput();
        }
    });
    dialog.find(".wall-youtube-dialog__message").on("input", function () {
        $(".tboxbc").val($(this).val());
    });
    dialog.on("wheel", ".wall-youtube-dialog__viewer", function (ev) {
        var deltaY = ev.originalEvent && typeof ev.originalEvent.deltaY === "number" ? ev.originalEvent.deltaY : 0;
        if (Math.abs(deltaY) < 20 || !canStepWallTikTokResult()) {
            return;
        }
        ev.preventDefault();
        stepWallTikTokResult(deltaY > 0 ? 1 : -1);
    });
    dialog.on("touchstart", ".wall-youtube-dialog__viewer", function (ev) {
        var touch = ev.originalEvent && ev.originalEvent.touches && ev.originalEvent.touches[0];
        wallTikTokDialogState.touchStartY = touch ? touch.clientY : 0;
    });
    dialog.on("touchend", ".wall-youtube-dialog__viewer", function (ev) {
        var touch = ev.originalEvent && ev.originalEvent.changedTouches && ev.originalEvent.changedTouches[0];
        var endY = touch ? touch.clientY : 0;
        var deltaY = endY - wallTikTokDialogState.touchStartY;
        if (Math.abs(deltaY) < 42 || !canStepWallTikTokResult()) {
            return;
        }
        stepWallTikTokResult(deltaY < 0 ? 1 : -1);
    });
    dialog.on("click", ".wall-tiktok-result-card", function (ev) {
        if ($(ev.target).closest(".wall-youtube-result-card__actions").length) {
            return;
        }
        var index = parseInt($(this).attr("data-index"), 10);
        if (isFinite(index)) {
            selectWallTikTokResultByIndex(index);
        }
    });
    dialog.on("click", ".wall-tiktok-result-card__choose", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var index = parseInt($(this).closest(".wall-tiktok-result-card").attr("data-index"), 10);
        if (isFinite(index)) {
            selectWallTikTokResultByIndex(index);
        }
    });
    dialog.on("click", ".wall-tiktok-result-card__send", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var index = parseInt($(this).closest(".wall-tiktok-result-card").attr("data-index"), 10);
        if (isFinite(index)) {
            selectWallTikTokResultByIndex(index);
            sendSelectedWallTikTokResult();
        }
    });
    dialog.find(".wall-youtube-dialog__send").on("click", function () {
        sendSelectedWallTikTokResult();
    });
    return dialog;
}

function getWallTikTokDialog() {
    return ensureWallTikTokDialog();
}

function setWallTikTokDialogLoading(loading, message) {
    var dialog = getWallTikTokDialog();
    wallTikTokDialogState.loading = !!loading;
    dialog.toggleClass("is-loading", !!loading);
    dialog.find(".wall-youtube-dialog__search-btn").prop("disabled", !!loading);
    dialog.find(".wall-youtube-dialog__query").prop("disabled", !!loading);
    dialog.find(".wall-youtube-dialog__status").text(message || "");
}

function createWallTikTokResultCard(item, index) {
    var activeKey = buildWallTikTokResultKey(wallTikTokDialogState.selected);
    var itemKey = buildWallTikTokResultKey(item);
    var card = $('<button type="button" class="wall-youtube-result-card wall-tiktok-result-card"></button>').attr("data-index", index);
    var thumb = $('<span class="wall-tiktok-result-card__thumb"></span>').text(String(item.handle || "").trim() || (item.isShortLink ? "رابط مختصر" : "TikTok"));
    var meta = $('<div class="wall-youtube-result-card__meta"></div>');
    var actions = $('<div class="wall-youtube-result-card__actions"></div>');
    if (activeKey && itemKey && activeKey === itemKey) {
        card.addClass("is-active");
    }
    meta.append($('<div class="wall-youtube-result-card__badge wall-tiktok-result-card__badge"></div>').text("TikTok"));
    meta.append($('<div class="wall-youtube-result-card__title"></div>').text(getWallTikTokTitle(item)));
    meta.append($('<div class="wall-youtube-result-card__time"></div>').text(getWallTikTokSummary(item)));
    actions.append('<button type="button" class="btn btn-default wall-tiktok-result-card__choose">اختيار</button>');
    actions.append('<button type="button" class="btn btn-danger wall-tiktok-result-card__send">إرسال</button>');
    card.append(thumb, meta, actions);
    return card;
}

function renderWallTikTokResults(results, options) {
    var dialog = getWallTikTokDialog();
    var opts = options || {};
    var selectedKey = buildWallTikTokResultKey(wallTikTokDialogState.selected);
    var box = dialog.find(".wall-youtube-dialog__results");
    var normalized = Array.isArray(results) ? results.filter(Boolean) : [];
    box.empty();
    wallTikTokDialogState.results = normalized;
    if (!normalized.length) {
        wallTikTokDialogState.selected = null;
        updateWallTikTokSelectedPreview();
        if (!opts.preserveStatus) {
            dialog.find(".wall-youtube-dialog__status").text("ألصق رابط TikTok أو اختر مقطعًا من المقاطع الظاهرة هنا.");
        }
        return;
    }
    normalized.forEach(function (item, index) {
        box.append(createWallTikTokResultCard(item, index));
    });
    if (selectedKey) {
        for (var i = 0; i < normalized.length; i++) {
            if (buildWallTikTokResultKey(normalized[i]) === selectedKey) {
                wallTikTokDialogState.selected = normalized[i];
                updateWallTikTokSelectedPreview();
                return;
            }
        }
    }
    wallTikTokDialogState.selected = normalized[0];
    updateWallTikTokSelectedPreview();
}

function syncWallTikTokSelectedIntoResults(item) {
    var safeItem = item || wallTikTokDialogState.selected;
    if (!buildWallTikTokResultKey(safeItem)) {
        return;
    }
    renderWallTikTokResults(mergeWallTikTokResultsList(wallTikTokDialogState.results, safeItem), {
        preserveStatus: true
    });
}

function requestWallTikTokResolution(item, options) {
    var safeItem = item || wallTikTokDialogState.selected;
    var opts = options || {};
    var requestId;
    if (!safeItem || safeItem.id || !safeItem.url) {
        return "";
    }
    safeItem._resolveFailed = false;
    wallTikTokDialogState.resolveSeq += 1;
    requestId = "wall_tiktok_" + Date.now().toString(36) + "_" + wallTikTokDialogState.resolveSeq;
    wallTikTokDialogState.pendingRequestId = requestId;
    wallTikTokDialogState.resolveMeta[requestId] = {
        key: buildWallTikTokResultKey(safeItem),
        silent: !!opts.silent,
        activate: opts.activate !== false,
        callback: typeof opts.callback === "function" ? opts.callback : null
    };
    if (!opts.silent) {
        setWallTikTokDialogLoading(true, "جاري تجهيز مقطع TikTok داخل الحائط...");
    }
    send("resolve_tiktok", {
        url: safeItem.url,
        requestId: requestId
    });
    return requestId;
}

function warmWallTikTokFeed(items, limit) {
    var queue = Array.isArray(items) ? items : [];
    var maxItems = Math.max(0, Math.min(parseInt(limit, 10) || 0, queue.length));
    var requested = 0;
    for (var i = 0; i < queue.length && requested < maxItems; i++) {
        if (!queue[i] || queue[i].id || queue[i]._resolveFailed || !queue[i].url) {
            continue;
        }
        requestWallTikTokResolution(queue[i], {
            silent: true,
            activate: false
        });
        requested += 1;
    }
}

function updateWallTikTokSelectedPreview() {
    var dialog = getWallTikTokDialog();
    var viewerBox = dialog.find(".wall-youtube-dialog__viewer");
    var selectedBox = dialog.find(".wall-youtube-dialog__selected");
    var sendBtn = dialog.find(".wall-youtube-dialog__send");
    var item = wallTikTokDialogState.selected;
    var totalResults = Array.isArray(wallTikTokDialogState.results) ? wallTikTokDialogState.results.length : 0;
    var selectedIndex = getWallTikTokSelectedIndex();
    viewerBox.empty();
    selectedBox.empty();
    if (!item) {
        sendBtn.prop("disabled", true);
        viewerBox.append('<div class="wall-tiktok-empty-state">ألصق رابط TikTok أو اختر مقطعًا من القائمة.</div>');
        return;
    }
    var embedUrl = buildWallTikTokEmbedUrl(item);
    var viewerCard = $('<div class="wall-youtube-selected-card wall-youtube-selected-card--shorts wall-tiktok-selected-card"></div>');
    if (embedUrl) {
        viewerCard.append(
            $('<div class="wall-youtube-selected-card__player"></div>').append(
                $('<iframe class="wall-youtube-selected-card__iframe" allowfullscreen loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen"></iframe>').attr("src", embedUrl)
            )
        );
    } else {
        viewerCard.append(
            $('<div class="wall-youtube-selected-card__player wall-tiktok-selected-card__placeholder"></div>').append(
                $('<span class="wall-tiktok-selected-card__placeholder-text"></span>').text("يتم تجهيز المعاينة أو هذا الرابط يحتاج حلًّا أولًا.")
            )
        );
    }
    viewerCard.append(
        $('<div class="wall-youtube-selected-card__meta"></div>')
            .append($('<div class="wall-youtube-selected-card__badge wall-tiktok-result-card__badge"></div>').text("TikTok"))
            .append($('<div class="wall-youtube-selected-card__title"></div>').text(getWallTikTokTitle(item)))
            .append($('<div class="wall-youtube-selected-card__time"></div>').text(getWallTikTokSummary(item)))
    );
    if (totalResults > 1 && selectedIndex > -1) {
        var nav = $('<div class="wall-youtube-selected-card__nav"></div>');
        var nextBtn = $('<button type="button" class="wall-youtube-selected-card__nav-btn is-next btn btn-danger"></button>').text("التالي");
        var prevBtn = $('<button type="button" class="wall-youtube-selected-card__nav-btn is-prev btn btn-default"></button>').text("السابق");
        var counter = $('<div class="wall-youtube-selected-card__nav-count"></div>').text((selectedIndex + 1) + " / " + totalResults);
        nextBtn.on("click", function () {
            stepWallTikTokResult(1);
        });
        prevBtn.on("click", function () {
            stepWallTikTokResult(-1);
        });
        nav.append(prevBtn, counter, nextBtn);
        nav.append($('<div class="wall-youtube-selected-card__nav-hint"></div>').text("اسحب لأعلى أو لأسفل للتنقل بين مقاطع الشات"));
        viewerCard.append(nav);
    }
    viewerBox.append(viewerCard);
    selectedBox.append(
        $('<div class="wall-youtube-selected-card wall-youtube-selected-card--compact"></div>')
            .append($('<span class="wall-tiktok-result-card__thumb wall-tiktok-result-card__thumb--compact"></span>').text(String(item.handle || "").trim() || "TikTok"))
            .append(
                $('<div class="wall-youtube-selected-card__meta"></div>')
                    .append($('<div class="wall-youtube-selected-card__badge wall-tiktok-result-card__badge"></div>').text("TikTok"))
                    .append($('<div class="wall-youtube-selected-card__title"></div>').text(getWallTikTokTitle(item)))
                    .append($('<div class="wall-youtube-selected-card__time"></div>').text(getWallTikTokSummary(item)))
            )
    );
    sendBtn.prop("disabled", !buildWallTikTokCanonicalLink(item));
    getWallTikTokDialog().find(".wall-youtube-dialog__results .wall-tiktok-result-card").removeClass("is-active");
    getWallTikTokDialog().find('.wall-youtube-dialog__results .wall-tiktok-result-card[data-index="' + getWallTikTokSelectedIndex() + '"]').addClass("is-active");
    if (!embedUrl && item.url && !item._resolveFailed && !wallTikTokDialogState.loading) {
        requestWallTikTokResolution(item);
    } else if (!embedUrl && item._resolveFailed && !wallTikTokDialogState.loading) {
        dialog.find(".wall-youtube-dialog__status").text("تعذر تجهيز هذا الرابط داخل الحائط. جرّب رابط الفيديو الكامل.");
    } else if (!wallTikTokDialogState.loading) {
        dialog.find(".wall-youtube-dialog__status").text("يمكنك مشاهدة المقطع ثم إرساله إلى الحائط.");
    }
}

function getWallTikTokSelectedIndex() {
    var selectedKey = buildWallTikTokResultKey(wallTikTokDialogState.selected);
    if (!selectedKey || !Array.isArray(wallTikTokDialogState.results)) {
        return -1;
    }
    for (var i = 0; i < wallTikTokDialogState.results.length; i++) {
        if (buildWallTikTokResultKey(wallTikTokDialogState.results[i]) === selectedKey) {
            return i;
        }
    }
    return -1;
}

function selectWallTikTokResult(item) {
    wallTikTokDialogState.selected = item || null;
    updateWallTikTokSelectedPreview();
}

function selectWallTikTokResultByIndex(index) {
    if (!Array.isArray(wallTikTokDialogState.results) || !wallTikTokDialogState.results[index]) {
        return;
    }
    selectWallTikTokResult(wallTikTokDialogState.results[index]);
}

function stepWallTikTokResult(step) {
    var list = Array.isArray(wallTikTokDialogState.results) ? wallTikTokDialogState.results : [];
    var currentIndex = getWallTikTokSelectedIndex();
    var nextIndex;
    if (!list.length) {
        return;
    }
    if (currentIndex < 0) {
        selectWallTikTokResult(list[0]);
        return;
    }
    nextIndex = currentIndex + (step > 0 ? 1 : -1);
    if (nextIndex < 0) {
        nextIndex = list.length - 1;
    } else if (nextIndex >= list.length) {
        nextIndex = 0;
    }
    selectWallTikTokResult(list[nextIndex]);
    warmWallTikTokFeed([
        list[nextIndex],
        list[(nextIndex + 1) % list.length],
        list[(nextIndex + 2) % list.length]
    ], 3);
}

function previewWallTikTokFromInput() {
    var dialog = getWallTikTokDialog();
    var query = String(dialog.find(".wall-youtube-dialog__query").val() || "").trim();
    var info = extractWallTikTokInfo(query);
    if (!info) {
        dialog.find(".wall-youtube-dialog__status").text("ألصق رابط TikTok صالحًا لعرضه داخل الحائط.");
        dialog.find(".wall-youtube-dialog__query").focus();
        return;
    }
    info.url = buildWallTikTokCanonicalLink(info);
    wallTikTokDialogState.selected = info;
    syncWallTikTokSelectedIntoResults(info);
    dialog.find(".wall-youtube-dialog__status").text("تم تجهيز رابط TikTok للمعاينة.");
}

function openWallTikTokDialog() {
    var dialog = getWallTikTokDialog();
    var currentText = $(".tboxbc").val() || "";
    var initialInfo = extractWallTikTokInfo(currentText);
    var collected = collectWallTikTokDialogResults();
    var candidates = collectWallTikTokOpenCandidates(initialInfo, collected);
    var preferred = candidates[0] ? $.extend({}, candidates[0]) : null;
    var opened = false;
    function finalizeOpen(preparedItem) {
        var prepared = preparedItem ? $.extend({}, preparedItem) : null;
        var resultList = collected.slice();
        if (prepared) {
            prepared.url = buildWallTikTokCanonicalLink(prepared);
            resultList = mergeWallTikTokResultsList(resultList, prepared);
        }
        wallTikTokDialogState.selected = null;
        wallTikTokDialogState.pendingRequestId = "";
        dialog.find(".wall-youtube-dialog__message").val(currentText);
        dialog.find(".wall-youtube-dialog__query").val(prepared && prepared.url ? prepared.url : (initialInfo && initialInfo.url ? initialInfo.url : ""));
        dialog.show();
        opened = true;
        renderWallTikTokResults(resultList);
        if (prepared) {
            wallTikTokDialogState.selected = prepared;
            syncWallTikTokSelectedIntoResults(prepared);
        }
        setWallTikTokDialogLoading(false, "");
        dialog.find(".wall-youtube-dialog__status").text(resultList.length ? "تتصفح الآن مقاطع TikTok الموجودة في الشات." : "ألصق رابط TikTok ليظهر هنا داخل الحائط.");
        warmWallTikTokFeed(resultList, 8);
        setTimeout(function () {
            if (!resultList.length) {
                dialog.find(".wall-youtube-dialog__query").focus();
            }
        }, 30);
    }
    if (preferred && preferred.url && !preferred.id) {
        candidates.slice(0, 8).forEach(function (candidate) {
            if (!candidate || candidate.id || !candidate.url) {
                return;
            }
            requestWallTikTokResolution(candidate, {
                silent: true,
                activate: false,
                callback: function (resolvedItem) {
                    if (!opened && resolvedItem && resolvedItem.id) {
                        finalizeOpen(resolvedItem);
                    }
                }
            });
        });
        setTimeout(function () {
            if (!opened) {
                finalizeOpen(preferred);
            }
        }, 1800);
        return false;
    }
    finalizeOpen(preferred);
    return false;
}

function closeWallTikTokDialog() {
    var dialog = getWallTikTokDialog();
    wallTikTokDialogState.loading = false;
    wallTikTokDialogState.pendingRequestId = "";
    dialog.hide();
    dialog.find(".wall-youtube-dialog__viewer").empty();
    dialog.find(".wall-youtube-dialog__status").empty();
}

function handleWallTikTokResolveResult(data) {
    var payload = data && typeof data === "object" ? data : {};
    var requestId = String(payload.requestId || "").trim();
    var result = payload.result && typeof payload.result === "object" ? payload.result : null;
    var meta = requestId ? wallTikTokDialogState.resolveMeta[requestId] : null;
    var selectedKey = buildWallTikTokResultKey(wallTikTokDialogState.selected);
    var merged = null;
    var shouldActivate = false;
    if (!requestId || !meta) {
        return;
    }
    delete wallTikTokDialogState.resolveMeta[requestId];
    if (requestId === wallTikTokDialogState.pendingRequestId) {
        wallTikTokDialogState.pendingRequestId = "";
        if (!meta.silent) {
            setWallTikTokDialogLoading(false, "");
        }
    }
    if (selectedKey && meta.key && selectedKey === meta.key && wallTikTokDialogState.selected) {
        merged = $.extend({}, wallTikTokDialogState.selected, result || {});
    } else {
        for (var i = 0; i < wallTikTokDialogState.results.length; i++) {
            if (buildWallTikTokResultKey(wallTikTokDialogState.results[i]) === meta.key) {
                merged = $.extend({}, wallTikTokDialogState.results[i], result || {});
                break;
            }
        }
    }
    if (!merged) {
        merged = $.extend({}, result || {});
    }
    shouldActivate = meta.activate !== false || (!!selectedKey && !!meta.key && selectedKey === meta.key);
    if (!result) {
        merged._resolveFailed = true;
        if (shouldActivate) {
            wallTikTokDialogState.selected = merged;
            getWallTikTokDialog().find(".wall-youtube-dialog__status").text("تعذر تجهيز هذا الرابط داخل الحائط. جرّب رابط الفيديو الكامل.");
            updateWallTikTokSelectedPreview();
        } else {
            renderWallTikTokResults(mergeWallTikTokResultsList(wallTikTokDialogState.results, merged), {
                preserveStatus: true
            });
        }
        if (meta.callback) {
            meta.callback(null);
        }
        return;
    }
    if (!merged.id) {
        merged._resolveFailed = true;
        if (shouldActivate) {
            wallTikTokDialogState.selected = merged;
            getWallTikTokDialog().find(".wall-youtube-dialog__status").text("تعذر تجهيز هذا الرابط داخل الحائط. جرّب رابط الفيديو الكامل.");
            syncWallTikTokSelectedIntoResults(merged);
        } else {
            renderWallTikTokResults(mergeWallTikTokResultsList(wallTikTokDialogState.results, merged), {
                preserveStatus: true
            });
        }
        if (meta.callback) {
            meta.callback(null);
        }
        return;
    }
    merged._resolveFailed = false;
    merged.url = buildWallTikTokCanonicalLink(merged);
    if (shouldActivate) {
        wallTikTokDialogState.selected = merged;
        syncWallTikTokSelectedIntoResults(merged);
        getWallTikTokDialog().find(".wall-youtube-dialog__status").text("أصبحت المعاينة جاهزة داخل الحائط.");
    } else {
        renderWallTikTokResults(mergeWallTikTokResultsList(wallTikTokDialogState.results, merged), {
            preserveStatus: true
        });
    }
    if (meta.callback) {
        meta.callback(merged);
    }
}

function sendSelectedWallTikTokResult() {
    if (!wallTikTokDialogState.selected) {
        return;
    }
    var dialog = getWallTikTokDialog();
    var messageText = dialog.find(".wall-youtube-dialog__message").val() || "";
    var selectedLink = buildWallTikTokCanonicalLink(wallTikTokDialogState.selected);
    if (!selectedLink) {
        dialog.find(".wall-youtube-dialog__status").text("اختر مقطع TikTok صالحًا أولًا.");
        return;
    }
    $(".tboxbc").val(messageText);
    closeWallTikTokDialog();
    dispatchWallBroadcastMessage(messageText, selectedLink);
    $(".tboxbc").val("");
}

function createWallMessageTraceMeta(msg, link) {
    var cid = "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    pendingWallMsgAcks[cid] = {
        msg: String(msg || ""),
        link: String(link || ""),
        el: null
    };
    return {
        _cid: cid,
        _cts: Date.now()
    };
}

function stripWallLinkDuplicatesFromText(msg, link) {
    var safeMsg = String(msg || "");
    var safeLink = String(link || "").trim();
    if (!safeMsg || !safeLink) {
        return safeMsg.trim();
    }
    var candidates = [safeLink];
    if (/^https?:\/\//i.test(safeLink)) {
        candidates.push(safeLink.replace(/^https?:\/\//i, ""));
    } else {
        candidates.push("https://" + safeLink.replace(/^\/+/, ""));
        candidates.push("http://" + safeLink.replace(/^\/+/, ""));
    }
    candidates.forEach(function (candidate) {
        var value = String(candidate || "").trim();
        if (!value) {
            return;
        }
        safeMsg = safeMsg.split(value).join(" ");
        if (value.charAt(value.length - 1) === "/") {
            safeMsg = safeMsg.split(value.slice(0, -1)).join(" ");
        } else {
            safeMsg = safeMsg.split(value + "/").join(" ");
        }
    });
    return safeMsg.replace(/\s{2,}/g, " ").trim();
}

function renderPendingWallLocalEcho(msg, link, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    var pendingMsg = String(msg || "");
    if (link) {
        pendingMsg += ' <a href="' + link + '" class="uplink">' + link + "</a>";
    }
    pendingMsg = '<span class="wall-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>' + pendingMsg;
    var rendered = AddMsg(".d2bc", {
        _cid: traceMeta._cid,
        uid: myid,
        topic: me && me.topic ? me.topic : "",
        pic: me && me.pic ? me.pic : "",
        ucol: me && me.ucol ? me.ucol : "#000",
        bg: me && me.bg ? me.bg : "",
        mcol: me && me.mcol ? me.mcol : "",
        msg: pendingMsg,
        t: Date.now(),
        bid: "pending_" + traceMeta._cid,
        bcc: JSON.stringify([]),
        likes: JSON.stringify([]),
        like2_count: 0,
        numb: 1,
        lid: me && me.lid ? me.lid : ""
    });
    if (rendered && rendered.length) {
        rendered.addClass("wall-local-pending").attr("data-cid", traceMeta._cid);
        if (pendingWallMsgAcks[traceMeta._cid]) {
            pendingWallMsgAcks[traceMeta._cid].el = rendered;
        }
    }
}

function removePendingWallLocalEcho(cid) {
    var pending = pendingWallMsgAcks[cid];
    if (pending && pending.delayId) {
        clearTimeout(pending.delayId);
    }
    if (pending && pending.timeoutId) {
        clearTimeout(pending.timeoutId);
    }
    if (pending && pending.el && pending.el.length) {
        pending.el.remove();
    } else {
        $(".wall-local-pending[data-cid='" + cid + "']").remove();
    }
    delete pendingWallMsgAcks[cid];
}

function resolvePendingWallLocalEcho(data) {
    if (data && data._cid && pendingWallMsgAcks[data._cid]) {
        return data._cid;
    }
    return null;
}

function markPendingWallLocalEchoFailed(cid) {
    var pending = pendingWallMsgAcks[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    pending.el.css({
        border: "1px solid #d9534f"
    });
    pending.el.find(".u-msg").append('<div class="wall-local-failed" style="margin-top:4px;color:#b94a48;font-size:11px;">تعذر تأكيد الإرسال من السيرفر</div>');
}

function renderPendingWallLocalEcho(msg, link, traceMeta) {
    var pending = pendingWallMsgAcks[traceMeta._cid];
    if (!pending) {
        return;
    }
    pending.delayId = setTimeout(function () {
        var currentPending = pendingWallMsgAcks[traceMeta._cid];
        if (!currentPending) {
            return;
        }
        var me = typeof getuser === "function" ? getuser(myid) : null;
        var pendingMsg = String(msg || "");
        if (link) {
            pendingMsg += ' <a href="' + link + '" class="uplink">' + link + "</a>";
        }
        pendingMsg = '<span class="wall-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="ط¨ط§ظ†طھط¸ط§ط± طھط£ظƒظٹط¯ ط§ظ„ط³ظٹط±ظپط±"></i></span>' + pendingMsg;
        var rendered = AddMsg(".d2bc", {
            _cid: traceMeta._cid,
            uid: myid,
            topic: me && me.topic ? me.topic : "",
            pic: me && me.pic ? me.pic : "",
            ucol: me && me.ucol ? me.ucol : "#000",
            bg: me && me.bg ? me.bg : "",
            mcol: me && me.mcol ? me.mcol : "",
            msg: pendingMsg,
            t: Date.now(),
            bid: "pending_" + traceMeta._cid,
            bcc: JSON.stringify([]),
            likes: JSON.stringify([]),
            like2_count: 0,
            numb: 1,
            lid: me && me.lid ? me.lid : ""
        });
        if (rendered && rendered.length) {
            rendered.addClass("wall-local-pending").attr("data-cid", traceMeta._cid);
            currentPending.el = rendered;
        }
        currentPending.delayId = null;
    }, WALL_PENDING_ECHO_DELAY_MS);
    pending.timeoutId = setTimeout(function () {
        markPendingWallLocalEchoFailed(traceMeta._cid);
    }, 15000);
}

function dispatchWallBroadcastMessage(msg, link, forceCommand) {
    var safeMsg = String(msg || "");
    var safeLink = String(link || "");
    if (!safeLink) {
        var inlineYoutubeMatch = safeMsg.match(/((?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?[^\s]*v=|shorts\/|live\/|embed\/)|youtu\.be\/)[^\s]+)/i);
        if (inlineYoutubeMatch && inlineYoutubeMatch[1]) {
            safeLink = String(inlineYoutubeMatch[1] || "").trim();
            if (safeLink && !/^https?:\/\//i.test(safeLink)) {
                safeLink = "https://" + safeLink.replace(/^\/+/, "");
            }
            safeMsg = safeMsg.replace(inlineYoutubeMatch[1], "").replace(/\s{2,}/g, " ").trim();
        }
    }
    if (!safeLink) {
        var inlineTikTokMatch = safeMsg.match(/((?:https?:\/\/)?(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\/[^\s]+)/i);
        if (inlineTikTokMatch && inlineTikTokMatch[1]) {
            safeLink = String(inlineTikTokMatch[1] || "").trim();
            if (safeLink && !/^https?:\/\//i.test(safeLink)) {
                safeLink = "https://" + safeLink.replace(/^\/+/, "");
            }
            safeMsg = safeMsg.replace(inlineTikTokMatch[1], "").replace(/\s{2,}/g, " ").trim();
        }
    }
    safeMsg = stripWallLinkDuplicatesFromText(safeMsg, safeLink);
    if ((safeMsg == "%0A" || safeMsg == "%0a" || safeMsg == "" || safeMsg == "\n") && (safeLink == "" || safeLink == null)) {
        return;
    }
    var command = forceCommand || ((safeMsg && safeLink) ? "bc2" : "bc");
    var traceMeta = createWallMessageTraceMeta(safeMsg, safeLink);
    renderPendingWallLocalEcho(safeMsg, safeLink, traceMeta);
    send(command, {
        msg: toEnglishDigits(safeMsg),
        link: safeLink,
        _cid: traceMeta._cid,
        _cts: traceMeta._cts
    });
}

function sendbc(wfile) {
    if (wfile) {
        pickedfile = null;
        sendfile("d2bc", function () {
            var msg = $(".tboxbc").val();
            $(".tboxbc").val("");
            var link = pickedfile;
            pickedfile = "";
            dispatchWallBroadcastMessage(msg, link);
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
    dispatchWallBroadcastMessage(msg, link);
}
function sendWallAudioRecord() {
    startWallVoiceRecorder();
}
var wallVoiceRecorderState = {
    stream: null,
    recorder: null,
    chunks: [],
    startedAt: 0,
    timerId: null,
    mimeType: "",
    active: false
};
function getWallVoiceRecorderRoot() {
    return $("#wallVoiceRecorder");
}
function formatWallVoiceRecorderDuration(ms) {
    var totalSeconds = Math.max(0, Math.floor((parseInt(ms, 10) || 0) / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}
function updateWallVoiceRecorderClock() {
    var root = getWallVoiceRecorderRoot();
    if (!root.length) {
        return;
    }
    root.find(".wall-voice-recorder__time").text(formatWallVoiceRecorderDuration(Date.now() - (wallVoiceRecorderState.startedAt || Date.now())));
}
function stopWallVoiceRecorderStream() {
    if (wallVoiceRecorderState.stream) {
        try {
            wallVoiceRecorderState.stream.getTracks().forEach(function (track) {
                track.stop();
            });
        } catch (e) {}
    }
    wallVoiceRecorderState.stream = null;
}
function resetWallVoiceRecorderUi() {
    clearInterval(wallVoiceRecorderState.timerId);
    wallVoiceRecorderState.timerId = null;
    wallVoiceRecorderState.startedAt = 0;
    wallVoiceRecorderState.active = false;
    $("#wall").removeClass("wall-voice-recording");
    getWallVoiceRecorderRoot().find(".wall-voice-recorder__time").text("0:00");
}
function cancelWallVoiceRecorder() {
    try {
        if (wallVoiceRecorderState.recorder && wallVoiceRecorderState.recorder.state !== "inactive") {
            wallVoiceRecorderState.recorder.onstop = null;
            wallVoiceRecorderState.recorder.stop();
        }
    } catch (e) {}
    wallVoiceRecorderState.recorder = null;
    wallVoiceRecorderState.chunks = [];
    stopWallVoiceRecorderStream();
    resetWallVoiceRecorderUi();
}
function resolveWallVoiceMimeType() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
        return "";
    }
    var candidates = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus"
    ];
    for (var i = 0; i < candidates.length; i++) {
        if (MediaRecorder.isTypeSupported(candidates[i])) {
            return candidates[i];
        }
    }
    return "";
}
function uploadWallVoiceBlob(blob, mimeType) {
    var deferred = $.Deferred();
    var wallProgress = $("#wallUploadProgress");
    var extension = "webm";
    var safeMimeType = String(mimeType || blob.type || "").toLowerCase();
    var fileName;
    if (safeMimeType.indexOf("mp4") !== -1 || safeMimeType.indexOf("m4a") !== -1) {
        extension = "m4a";
    } else if (safeMimeType.indexOf("ogg") !== -1) {
        extension = "ogg";
    }
    fileName = "wall-voice-" + Date.now() + "." + extension;
    function updateProgress(percent) {
        var safePercent = Math.max(0, Math.min(100, parseInt(percent, 10) || 0));
        wallProgress.addClass("is-active").show();
        wallProgress.find(".wall-upload-progress__name").text("جاري رفع التسجيل الصوتي...");
        wallProgress.find(".wall-upload-progress__fill").css("width", safePercent + "%");
        wallProgress.find(".wall-upload-progress__value").text(safePercent + "%");
    }
    function resetProgress() {
        wallProgress.removeClass("is-active").hide();
        wallProgress.find(".wall-upload-progress__name").text("جاري رفع الملف...");
        wallProgress.find(".wall-upload-progress__fill").css("width", "0%");
        wallProgress.find(".wall-upload-progress__value").text("0%");
        wallProgress.find(".wall-upload-progress__cancel").off("click");
    }
    var formData = new FormData();
    formData.append("photo", blob, fileName);
    var request = $.ajax({
        xhr: function () {
            var xhr = new window.XMLHttpRequest();
            xhr.upload.addEventListener("progress", function (evt) {
                if (evt.lengthComputable) {
                    updateProgress(parseInt((evt.loaded / evt.total) * 100));
                }
            }, false);
            return xhr;
        },
        timeout: 0,
        url: "upload?secid=u&token=" + token + "&fn=" + extension,
        type: "POST",
        data: formData,
        cache: false,
        processData: false,
        contentType: false,
        success: function (data) {
            resetProgress();
            deferred.resolve(data);
        },
        error: function () {
            resetProgress();
            deferred.reject();
        }
    });
    wallProgress.find(".wall-upload-progress__cancel").off("click").on("click", function () {
        try {
            request.abort();
        } catch (e) {}
        resetProgress();
        deferred.reject();
    });
    updateProgress(0);
    return deferred.promise();
}
function finishWallVoiceRecorderAndSend() {
    if (!wallVoiceRecorderState.recorder || wallVoiceRecorderState.recorder.state === "inactive") {
        return;
    }
    var recorder = wallVoiceRecorderState.recorder;
    recorder.onstop = function () {
        var blob = new Blob(wallVoiceRecorderState.chunks, {
            type: wallVoiceRecorderState.mimeType || "audio/webm"
        });
        wallVoiceRecorderState.recorder = null;
        wallVoiceRecorderState.chunks = [];
        stopWallVoiceRecorderStream();
        resetWallVoiceRecorderUi();
        uploadWallVoiceBlob(blob, wallVoiceRecorderState.mimeType).done(function (link) {
            dispatchWallBroadcastMessage("", link);
        }).fail(function () {});
    };
    try {
        recorder.stop();
    } catch (e) {
        cancelWallVoiceRecorder();
    }
}
function startWallVoiceRecorder() {
    if (wallVoiceRecorderState.active) {
        return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function" || typeof MediaRecorder === "undefined") {
        alert("التسجيل الصوتي غير مدعوم في هذا المتصفح");
        return;
    }
    navigator.mediaDevices.getUserMedia({
        audio: true
    }).then(function (stream) {
        var mimeType = resolveWallVoiceMimeType();
        var recorder = mimeType ? new MediaRecorder(stream, {
            mimeType: mimeType
        }) : new MediaRecorder(stream);
        wallVoiceRecorderState.stream = stream;
        wallVoiceRecorderState.recorder = recorder;
        wallVoiceRecorderState.chunks = [];
        wallVoiceRecorderState.mimeType = mimeType || recorder.mimeType || "audio/webm";
        wallVoiceRecorderState.startedAt = Date.now();
        wallVoiceRecorderState.active = true;
        $("#wall").addClass("wall-voice-recording");
        updateWallVoiceRecorderClock();
        clearInterval(wallVoiceRecorderState.timerId);
        wallVoiceRecorderState.timerId = setInterval(updateWallVoiceRecorderClock, 250);
        recorder.ondataavailable = function (evt) {
            if (evt.data && evt.data.size > 0) {
                wallVoiceRecorderState.chunks.push(evt.data);
            }
        };
        recorder.onstop = function () {
            stopWallVoiceRecorderStream();
        };
        recorder.start();
    }).catch(function () {
        alert("تعذر الوصول إلى الميكروفون");
        cancelWallVoiceRecorder();
    });
}

setWallYoutubeDialogTab = function (tab, options) {
    var dialog = getWallYoutubeDialog();
    var safeTab = normalizeWallYoutubeTab(tab);
    var opts = options || {};
    var queryInput = dialog.find(".wall-youtube-dialog__query");
    wallYoutubeDialogState.activeTab = safeTab;
    dialog.toggleClass("is-shorts-tab", safeTab === "shorts");
    dialog.find(".wall-youtube-dialog__tab").removeClass("is-active");
    dialog.find('.wall-youtube-dialog__tab[data-tab="' + safeTab + '"]').addClass("is-active");
    dialog.find(".wall-youtube-dialog__search").toggle(safeTab !== "shorts");
    dialog.find(".wall-youtube-dialog__title").html('<i class="fa fa-youtube-play"></i> ' + (safeTab === "shorts" ? "استكشاف الشورت" : "يوتيوب"));
    updateWallYoutubeDialogSendLabel(dialog, safeTab);
    queryInput.val(wallYoutubeDialogState.lastQueryByTab[safeTab] || "");
    renderWallYoutubeSearchResults(getWallYoutubeResultsForTab(safeTab), {
        tab: safeTab,
        keepSelection: true,
        preserveStatus: !!opts.preserveStatus
    });
    if (safeTab === "shorts" && !wallYoutubeDialogState.loading) {
        loadWallYoutubeShortsFeed();
        return;
    }
    if (safeTab === "videos" && !getWallYoutubeResultsForTab("videos").length && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("ابحث ثم اختر المقطع الذي تريد إرساله.");
    } else if (safeTab === "shorts" && !wallYoutubeDialogState.loading && !opts.preserveStatus) {
        dialog.find(".wall-youtube-dialog__status").text("تصفّح الشورت، اختر مقطعًا للمعاينة أو شاركه مباشرة.");
    }
};

openWallYoutubeSearchDialog = function (targetMode) {
    var dialog = getWallYoutubeDialog();
    wallYoutubeDialogState.composerTarget = normalizeWallYoutubeComposerTarget(targetMode);
    wallYoutubeDialogState.selected = null;
    wallYoutubeDialogState.results = [];
    wallYoutubeDialogState.activeTab = "videos";
    dialog.find(".wall-youtube-dialog__results").empty().removeClass("is-shorts-feed");
    dialog.find(".wall-youtube-dialog__message").val(getWallYoutubeComposerInputValue());
    dialog.find(".wall-youtube-dialog__query").val(wallYoutubeDialogState.lastQueryByTab.videos || "");
    updateWallYoutubeSelectedPreview();
    dialog.show();
    setWallYoutubeDialogTab("videos");
    setTimeout(function () {
        dialog.find(".wall-youtube-dialog__query").focus();
    }, 30);
};

sendSelectedWallYoutubeResult = function () {
    if (!wallYoutubeDialogState.selected || !wallYoutubeDialogState.selected.link) {
        return;
    }
    var dialog = getWallYoutubeDialog();
    var messageText = dialog.find(".wall-youtube-dialog__message").val() || "";
    setWallYoutubeComposerInputValue(messageText);
    var selectedLink = buildWallYoutubeCanonicalLink(wallYoutubeDialogState.selected);
    closeWallYoutubeSearchDialog();
    if (normalizeWallYoutubeComposerTarget(wallYoutubeDialogState.composerTarget) === "room" && typeof window.dispatchRoomComposerMessage === "function") {
        window.dispatchRoomComposerMessage(messageText, selectedLink);
    } else {
        dispatchWallBroadcastMessage(messageText, selectedLink);
    }
    setWallYoutubeComposerInputValue("");
};
window.__openWallYoutubeSearchDeferredLoader = openWallYoutubeSearchDialog;

function ensureBroadcastModalLayout() {
    var modal = $("#mnot");
    if (!modal.length) {
        return modal;
    }
    if (modal.attr("data-broadcast-redesign") === "1") {
        return modal;
    }
    modal.attr({
        dir: "rtl",
        "data-broadcast-redesign": "1"
    });
    modal.html([
        '<div class="modal-dialog" style="max-width: 560px; width: calc(100vw - 24px); margin: 24px auto;">',
        '  <div class="modal-content overflow-hidden rounded-2xl border-0 bg-slate-50 shadow-2xl" style="border-radius:24px;">',
        '    <div class="modal-header border-0 bg-gradient-to-l from-slate-900 via-indigo-900 to-violet-800 px-4 py-4 text-white sm:px-5">',
        '      <div class="flex w-full items-start justify-between gap-4">',
        '        <div class="flex items-center gap-3">',
        '          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/20 backdrop-blur"><i class="fa fa-bullhorn text-lg"></i></div>',
        '          <div>',
        '            <h3 class="modal-title m-0 text-lg font-black text-white">إرسال إعلان</h3>',
        '            <p class="mt-1 mb-0 text-xs font-medium text-slate-200">نافذة حديثة وسريعة لإرسال إعلان عام أو خاص للسوابر.</p>',
        '          </div>',
        '        </div>',
        '        <button type="button" class="broadcast-modal-close inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40"><i class="fa fa-times"></i></button>',
        '      </div>',
        '    </div>',
        '    <div class="modal-body bg-gradient-to-b from-slate-50 to-white px-4 py-4 sm:px-5">',
        '      <div class="space-y-4">',
        '        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">',
        '          <div class="mb-3 flex items-center justify-between gap-3">',
        '            <div><div class="text-sm font-black text-slate-900">محتوى الإعلان</div><div class="mt-1 text-xs font-medium text-slate-500">اكتب الرسالة بشكل واضح ومختصر ثم اختر نوع الإرسال.</div></div>',
        '            <span class="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">إعلان مباشر</span>',
        '          </div>',
        '          <textarea placeholder="اكتب رسالتك هنا" class="broadcast-message block min-h-[140px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"></textarea>',
        '          <div class="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">',
        '            <label class="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-extrabold text-slate-700">',
        '              <input class="ispp h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" type="checkbox" value="" />',
        '              <span>إعلان خاص للسوابر</span>',
        '            </label>',
        '            <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-500">سيتم إرسال الإعلان فورًا حسب نوعه المختار.</div>',
        '          </div>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <div class="modal-footer flex flex-col-reverse gap-3 border-0 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">',
        '      <button type="button" class="broadcast-modal-close inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-black text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-100"><i class="fa fa-times-circle-o"></i><span>إلغاء</span></button>',
        '      <button type="button" class="rsave inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-sky-600 to-indigo-600 px-5 text-sm font-black text-white shadow-lg shadow-sky-200 transition hover:from-sky-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"><i class="fa fa-send"></i><span>إرسال الإعلان</span></button>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join(""));
    modal.off("click.broadcastModal").on("click.broadcastModal", ".broadcast-modal-close", function () {
        modal.modal("hide");
    });
    return modal;
}
function openBroadcastModal(sendCommand, sendPrivateCommand) {
    var ht = ensureBroadcastModalLayout();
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
            send(sendPrivateCommand, {
                msg: m
            });
        } else {
            send(sendCommand, {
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
function pmsg1() {
    openBroadcastModal("pmsghide", "ppmsghide");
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
    openBroadcastModal("pmsg", "ppmsg");
}

window.removePendingWallLocalEcho = removePendingWallLocalEcho;
window.resolvePendingWallLocalEcho = resolvePendingWallLocalEcho;
window.__sendbcDeferredLoader = sendbc;
window.__openWallYoutubeSearchDeferredLoader = openWallYoutubeSearchDialog;
window.__openWallTikTokSearchDeferredLoader = openWallTikTokDialog;
window.__handleWallYoutubeSearchResults = handleWallYoutubeSearchResults;
window.__handleWallTikTokResolveResult = handleWallTikTokResolveResult;
window.__pmsg1DeferredLoader = pmsg1;
window.__sendstorDeferredLoader = sendstor;
window.__pmsgDeferredLoader = pmsg;
window.__appSendWallReady = true;
