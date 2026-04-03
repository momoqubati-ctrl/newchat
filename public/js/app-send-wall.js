var pendingWallMsgAcks = Object.create(null);
var WALL_PENDING_ECHO_DELAY_MS = 350;
var wallYoutubeDialogState = {
    selected: null,
    results: [],
    loading: false,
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
    $("#wall").append(dialog);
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
        $(".tboxbc").val($(this).val());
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
    wallYoutubeDialogState.selected = null;
    wallYoutubeDialogState.results = [];
    wallYoutubeDialogState.activeTab = "videos";
    dialog.find(".wall-youtube-dialog__results").empty().removeClass("is-shorts-feed");
    dialog.find(".wall-youtube-dialog__message").val($(".tboxbc").val() || "");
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
    $(".tboxbc").val(messageText);
    var selectedLink = buildWallYoutubeCanonicalLink(wallYoutubeDialogState.selected);
    closeWallYoutubeSearchDialog();
    dispatchWallBroadcastMessage(messageText, selectedLink);
    $(".tboxbc").val("");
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

window.removePendingWallLocalEcho = removePendingWallLocalEcho;
window.resolvePendingWallLocalEcho = resolvePendingWallLocalEcho;
window.__sendbcDeferredLoader = sendbc;
window.__openWallYoutubeSearchDeferredLoader = openWallYoutubeSearchDialog;
window.__handleWallYoutubeSearchResults = handleWallYoutubeSearchResults;
window.__pmsg1DeferredLoader = pmsg1;
window.__sendstorDeferredLoader = sendstor;
window.__pmsgDeferredLoader = pmsg;
window.__appSendWallReady = true;
