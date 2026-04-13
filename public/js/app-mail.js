(function () {
var mailState = {
    authUid: "",
    unreadCount: 0,
    inbox: [],
    sent: [],
    searchQuery: "",
    searchResults: [],
    selectedTarget: null,
    composeBody: "",
    activeTab: "inbox",
    selectedInboxId: 0,
    selectedSentId: 0,
    modalOpen: false
};
var searchTimer = null;
var root = null;

function captureMailFocusState() {
    var active = document.activeElement;
    if (!active || !root || !root.length || !root.find(active).length) {
        return null;
    }
    return {
        id: active.id || "",
        value: typeof active.value === "string" ? active.value : "",
        selectionStart: typeof active.selectionStart === "number" ? active.selectionStart : null,
        selectionEnd: typeof active.selectionEnd === "number" ? active.selectionEnd : null
    };
}

function restoreMailFocusState(state) {
    if (!state || !state.id || !root || !root.length) {
        return;
    }
    var target = root.find("#" + state.id);
    if (!target.length) {
        return;
    }
    var node = target[0];
    try {
        node.focus();
        if (typeof node.value === "string" && node.value !== state.value) {
            node.value = state.value;
        }
        if (typeof state.selectionStart === "number" && typeof node.setSelectionRange === "function") {
            node.setSelectionRange(state.selectionStart, state.selectionEnd == null ? state.selectionStart : state.selectionEnd);
        }
    } catch (e) {}
}

function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char] || char;
    });
}

function nl2brSafe(value) {
    return escapeHtml(value).replace(/\n/g, "<br>");
}

function notifyMail(message, type) {
    if (typeof window.showCpToast === "function") {
        window.showCpToast(message, type || "info");
        return;
    }
    alert(message);
}

function formatMailTime(ts) {
    var value = parseInt(ts, 10) || 0;
    if (!value) {
        return "";
    }
    try {
        return new Date(value).toLocaleString("ar-EG", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    } catch (e) {
        return new Date(value).toLocaleString();
    }
}

function findMailRow(list, id) {
    var safeId = parseInt(id, 10) || 0;
    for (var i = 0; i < list.length; i += 1) {
        if ((parseInt(list[i] && list[i].id, 10) || 0) === safeId) {
            return list[i];
        }
    }
    return null;
}

function upsertMailRow(list, row) {
    if (!row || !(parseInt(row.id, 10) || 0)) {
        return list;
    }
    var next = [];
    var found = false;
    for (var i = 0; i < list.length; i += 1) {
        var current = list[i];
        if ((parseInt(current && current.id, 10) || 0) === (parseInt(row.id, 10) || 0)) {
            next.push($.extend({}, current, row));
            found = true;
        } else {
            next.push(current);
        }
    }
    if (!found) {
        next.unshift(row);
    }
    next.sort(function (a, b) {
        return (parseInt(b && b.created_at, 10) || 0) - (parseInt(a && a.created_at, 10) || 0);
    });
    return next;
}

function ensureMailTrigger() {
    if ($("#mailNavTrigger").length) {
        return;
    }
    var chatsNode = $(".chats").first();
    if (!chatsNode.length || !chatsNode.parent().length) {
        return;
    }
    var trigger = $(
        '<label id="mailNavTrigger" title="ط§ظ„ط¨ط±ظٹط¯ ط§ظ„ط¯ط§ط®ظ„ظٹ" class="ae label label-primary mailbox-nav-trigger" style="display:none;">' +
            '<i class="fa fa-envelope-o" style="font-size:20px !important;"></i>' +
            '<span class="mailbox-nav-badge minix badge border" style="margin-top:-8px;padding:1px 4px;"></span>' +
        '</label>'
    );
    chatsNode.after(trigger);
    trigger.on("click", function () {
        openMailModal("inbox");
    });
}

function ensureMailRoot() {
    ensureMailTrigger();
    if (root && root.length) {
        return root;
    }
    root = $(
        '<div id="internalMailRoot" class="hidden fixed inset-0 z-[4000] overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]" dir="rtl">' +
            '<div class="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"></div>' +
            '<div class="relative z-10 flex min-h-full items-start justify-center p-2 sm:items-center sm:p-6">' +
                '<div class="my-4 flex max-h-[calc(100vh-1rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-slate-100 shadow-[0_30px_120px_rgba(8,47,73,0.55)] sm:my-0 sm:max-h-[88vh] sm:rounded-[28px]">' +
                    '<div class="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/90 px-3 py-3 backdrop-blur sm:px-6 sm:py-4">' +
                        '<div>' +
                            '<div class="text-xs font-semibold tracking-[0.3em] text-cyan-300/80">INTERNAL MAIL</div>' +
                            '<div class="mt-1 text-2xl font-black text-white">ط§ظ„ط¨ط±ظٹط¯ ط§ظ„ط¯ط§ط®ظ„ظٹ</div>' +
                        '</div>' +
                        '<div class="flex items-center gap-2 self-start sm:self-auto">' +
                            '<button type="button" data-mail-action="refresh" class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-100 transition hover:border-cyan-300/50 hover:bg-cyan-400/10">طھط­ط¯ظٹط«</button>' +
                            '<button type="button" data-mail-action="close" class="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-rose-500/10 text-rose-100 transition hover:border-rose-300/40 hover:bg-rose-500/20"><i class="fa fa-times"></i></button>' +
                        '</div>' +
                    '</div>' +
                    '<div id="internalMailBody" class="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_25%)] [-webkit-overflow-scrolling:touch]"></div>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
    $("body").append(root);
    root.on("click", "[data-mail-action='close']", function () {
        closeMailModal();
    });
    root.on("click", function (event) {
        if (event.target === root[0] || $(event.target).is(".absolute.inset-0")) {
            closeMailModal();
        }
    });
    root.on("click", "[data-mail-tab]", function () {
        mailState.activeTab = String($(this).attr("data-mail-tab") || "inbox");
        if (mailState.activeTab !== "compose") {
            requestMailFolder(mailState.activeTab);
        }
        renderMailBody();
    });
    root.on("click", "[data-mail-target]", function () {
        var uid = String($(this).attr("data-mail-target") || "");
        for (var i = 0; i < mailState.searchResults.length; i += 1) {
            if (String(mailState.searchResults[i] && mailState.searchResults[i].uid || "") === uid) {
                mailState.selectedTarget = mailState.searchResults[i];
                mailState.searchResults = [];
                mailState.searchQuery = mailState.selectedTarget.topic || mailState.selectedTarget.username || "";
                break;
            }
        }
        renderMailBody();
    });
    root.on("input", "#mailSearchInput", function () {
        mailState.searchQuery = String($(this).val() || "");
        if (searchTimer) {
            clearTimeout(searchTimer);
        }
        if (mailState.searchQuery.trim().length < 2) {
            mailState.searchResults = [];
            return;
        }
        searchTimer = setTimeout(function () {
            send("mail_search_users", {
                query: mailState.searchQuery
            });
        }, 250);
    });
    root.on("input", "#mailComposeBody", function () {
        mailState.composeBody = String($(this).val() || "");
    });
    root.on("click", "[data-mail-clear-target]", function () {
        mailState.selectedTarget = null;
        mailState.searchQuery = "";
        mailState.searchResults = [];
        renderMailBody();
    });
    root.on("click", "[data-mail-send]", function () {
        submitMailCompose();
    });
    root.on("click", "[data-mail-open-inbox]", function () {
        selectMailMessage(parseInt($(this).attr("data-mail-open-inbox"), 10) || 0, "inbox");
    });
    root.on("click", "[data-mail-open-sent]", function () {
        selectMailMessage(parseInt($(this).attr("data-mail-open-sent"), 10) || 0, "sent");
    });
    root.on("click", "[data-mail-action='refresh']", function () {
        requestMailFolder("inbox");
        requestMailFolder("sent");
        renderMailBody();
    });
    return root;
}

function updateMailTrigger() {
    ensureMailTrigger();
    var trigger = $("#mailNavTrigger");
    if (!trigger.length) {
        return;
    }
    if (!mailState.authUid) {
        trigger.hide();
        return;
    }
    trigger.show();
    var badge = trigger.find(".mailbox-nav-badge");
    if (mailState.unreadCount > 0) {
        badge.text(mailState.unreadCount > 99 ? "99+" : String(mailState.unreadCount));
        trigger.css({
            background: "#0f766e",
            borderColor: "#67e8f9"
        });
    } else {
        badge.text("");
        trigger.css({
            background: "",
            borderColor: ""
        });
    }
}

function openMailModal(tab) {
    if (!mailState.authUid) {
        notifyMail("ظ‡ط°ظ‡ ط§ظ„ظ…ظٹط²ط© ظ…طھط§ط­ط© ظ„ظ„ط£ط¹ط¶ط§ط، ظپظ‚ط·", "warning");
        return;
    }
    ensureMailRoot();
    if (tab) {
        mailState.activeTab = tab;
    }
    mailState.modalOpen = true;
    root.removeClass("hidden");
    requestMailFolder("inbox");
    requestMailFolder("sent");
    renderMailBody();
}

function closeMailModal() {
    if (!root || !root.length) {
        return;
    }
    mailState.modalOpen = false;
    root.addClass("hidden");
}

function requestMailFolder(kind) {
    if (kind === "sent") {
        send("mail_sent", {});
        return;
    }
    send("mail_inbox", {});
}

function selectMailMessage(id, folder) {
    var safeId = parseInt(id, 10) || 0;
    if (!safeId) {
        return;
    }
    if (folder === "sent") {
        mailState.activeTab = "sent";
        mailState.selectedSentId = safeId;
        renderMailBody();
        return;
    }
    mailState.activeTab = "inbox";
    mailState.selectedInboxId = safeId;
    var row = findMailRow(mailState.inbox, safeId);
    if (row && !row.is_read) {
        send("mail_mark_read", { id: safeId });
    }
    renderMailBody();
}

function renderSidebarButton(tab, label, icon, badge) {
    var active = mailState.activeTab === tab;
    var badgeHtml = badge > 0 ? ('<span class="rounded-full bg-amber-300 px-2 py-0.5 text-xs font-black text-slate-900">' + (badge > 99 ? "99+" : badge) + '</span>') : "";
    return '' +
        '<button type="button" data-mail-tab="' + tab + '" class="flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-right transition ' +
        (active ? 'border-cyan-300/50 bg-cyan-400/15 text-white shadow-[0_12px_35px_rgba(34,211,238,0.15)]' : 'border-white/10 bg-white/5 text-slate-200 hover:border-cyan-300/30 hover:bg-white/10') + '">' +
            '<span class="flex items-center gap-3">' +
                '<i class="fa ' + icon + ' text-base"></i>' +
                '<span class="text-sm font-bold">' + label + '</span>' +
            '</span>' +
            badgeHtml +
        '</button>';
}

function renderComposePanel() {
    var target = mailState.selectedTarget;
    var resultsHtml = "";
    if (mailState.searchQuery.trim().length >= 2 && !target) {
        if (mailState.searchResults.length) {
            for (var i = 0; i < mailState.searchResults.length; i += 1) {
                var row = mailState.searchResults[i] || {};
                resultsHtml += '' +
                    '<button type="button" data-mail-target="' + escapeHtml(row.uid) + '" class="flex w-full items-center gap-3 rounded-[22px] border border-white/10 bg-slate-900/60 px-3 py-3 text-right transition duration-200 hover:border-cyan-300/35 hover:bg-slate-800/80">' +
                        '<img src="' + escapeHtml(row.pic || "pic.png") + '" class="h-12 w-12 rounded-[18px] border border-white/10 object-cover" alt="">' +
                        '<span class="min-w-0 flex-1">' +
                            '<span class="block truncate text-sm font-black text-white">' + escapeHtml(row.topic || row.username || "ط¹ط¶ظˆ") + '</span>' +
                            '<span class="mt-1 block truncate text-xs text-slate-400">@' + escapeHtml(row.username || "") + '</span>' +
                        '</span>' +
                    '</button>';
            }
        } else {
            resultsHtml = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/50 px-4 py-5 text-center text-sm text-slate-400">ظ„ط§ طھظˆط¬ط¯ ظ†طھط§ط¦ط¬ ظ…ط·ط§ط¨ظ‚ط© ط­ط§ظ„ظٹط§ظ‹</div>';
        }
    }
    return '' +
        '<div class="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)] sm:gap-5">' +
            '<div class="rounded-[28px] border border-white/10 bg-slate-950/50 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.16)] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-sm">' +
                '<div class="mb-3 text-sm font-black text-white">ط§ط¨ط­ط« ط¹ظ† ط§ظ„ط¹ط¶ظˆ</div>' +
                '<div class="rounded-[22px] border border-white/10 bg-white/[0.055] px-3 py-3">' +
                    '<div class="mb-2 text-xs font-semibold text-slate-400">ظٹظ…ظƒظ†ظƒ ط§ظ„ط¨ط­ط« ط¨ط§ط³ظ… ط§ظ„ط¹ط¶ظˆ ط£ظˆ ط¬ط²ط، ظ…ظ† ط§ظ„ط§ط³ظ…</div>' +
                    '<input id="mailSearchInput" autocomplete="off" class="w-full bg-transparent text-sm font-bold text-white outline-none placeholder:text-slate-500" placeholder="ط§ط¨ط¯ط£ ط¨ظƒطھط§ط¨ط© ط§ظ„ط§ط³ظ…..." value="' + escapeHtml(target ? "" : mailState.searchQuery) + '">' +
                '</div>' +
                '<div class="mt-4 max-h-[360px] space-y-2 overflow-auto pr-1">' + resultsHtml + '</div>' +
            '</div>' +
            '<div class="rounded-[30px] border border-white/10 bg-white/[0.045] p-4 shadow-[0_22px_55px_rgba(8,47,73,0.14)] sm:p-5">' +
                '<div class="mb-4 flex flex-wrap items-start justify-between gap-3">' +
                    '<div>' +
                        '<div class="text-xs font-semibold tracking-[0.25em] text-cyan-200/70">COMPOSE</div>' +
                        '<div class="mt-1 text-2xl font-black text-white">ط¥ط±ط³ط§ظ„ ط¨ط±ظٹط¯ ط¬ط¯ظٹط¯</div>' +
                    '</div>' +
                    '<div class="w-full rounded-[22px] border border-emerald-300/20 bg-gradient-to-l from-emerald-400/15 to-cyan-400/10 px-4 py-3 text-xs font-bold leading-7 text-emerald-100 sm:w-auto sm:text-sm">ط³ظٹط¸ظ‡ط± ظ‡ط°ط§ ط§ظ„ط¨ط±ظٹط¯ ظ„ظ„ط¹ط¶ظˆ ظپظˆط± ط¯ط®ظˆظ„ظ‡ ط£ظˆ ط§طھطµط§ظ„ظ‡ ط¨ط§ظ„ظ…ظˆظ‚ط¹</div>' +
                '</div>' +
                (target ? (
                    '<div class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-cyan-300/25 bg-gradient-to-l from-cyan-400/12 to-emerald-300/8 px-4 py-4">' +
                        '<div class="flex items-center gap-3">' +
                            '<img src="' + escapeHtml(target.pic || "pic.png") + '" class="h-12 w-12 rounded-[18px] border border-cyan-200/20 object-cover sm:h-14 sm:w-14 sm:rounded-2xl" alt="">' +
                            '<div>' +
                                '<div class="text-sm font-black text-white">' + escapeHtml(target.topic || target.username || "ط¹ط¶ظˆ") + '</div>' +
                                '<div class="mt-1 text-xs text-cyan-100/80">@' + escapeHtml(target.username || "") + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<button type="button" data-mail-clear-target="1" class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black text-slate-200 transition hover:border-rose-300/40 hover:bg-rose-500/10">طھط؛ظٹظٹط± ط§ظ„ط¹ط¶ظˆ</button>' +
                    '</div>'
                ) : (
                    '<div class="mb-4 rounded-[24px] border border-dashed border-white/10 bg-slate-950/45 px-4 py-6 text-center text-sm font-bold text-slate-400">ط§ط®طھط± ط§ظ„ط¹ط¶ظˆ ط£ظˆظ„ط§ظ‹ ظ…ظ† ظ†طھط§ط¦ط¬ ط§ظ„ط¨ط­ط« ط¹ظ„ظ‰ ط§ظ„ظٹظ…ظٹظ†</div>'
                )) +
                '<div class="rounded-[28px] border border-white/10 bg-slate-950/50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">' +
                    '<div class="mb-3 text-sm font-black text-white">ظ†طµ ط§ظ„ط±ط³ط§ظ„ط©</div>' +
                    '<textarea id="mailComposeBody" class="min-h-[180px] w-full resize-none rounded-[24px] border border-white/10 bg-slate-900/75 px-4 py-4 text-sm leading-8 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/40 sm:min-h-[220px]" placeholder="ط§ظƒطھط¨ ط§ظ„ط¨ط±ظٹط¯ ظ‡ظ†ط§...">' + escapeHtml(mailState.composeBody) + '</textarea>' +
                    '<div class="mt-4 flex flex-wrap items-center justify-between gap-3">' +
                        '<div class="text-xs font-semibold text-slate-400">ظٹطھظ… ط­ظپط¸ ط§ظ„ط¨ط±ظٹط¯ ظ…ط¹ ط­ط§ظ„ط© ط§ظ„ظ‚ط±ط§ط،ط©طŒ ظˆط³ظٹط¸ظ‡ط± ظ„ظƒ ظ„ط§ط­ظ‚ط§ظ‹ ظ‡ظ„ طھظ…طھ ظ‚ط±ط§ط،طھظ‡ ط£ظ… ظ„ط§.</div>' +
                        '<button type="button" data-mail-send="1" class="w-full rounded-[20px] bg-gradient-to-l from-cyan-400 via-sky-400 to-emerald-300 px-6 py-3 text-sm font-black text-slate-950 shadow-[0_14px_30px_rgba(34,211,238,0.28)] transition hover:scale-[1.01] sm:w-auto">ط¥ط±ط³ط§ظ„ ط§ظ„ط¨ط±ظٹط¯</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';
}

function renderFolderList(kind, list, selectedId) {
    if (!list.length) {
        return '<div class="rounded-[24px] border border-dashed border-white/10 bg-slate-950/45 px-4 py-10 text-center text-sm font-bold text-slate-400">ظ„ط§ طھظˆط¬ط¯ ط±ط³ط§ط¦ظ„ ظپظٹ ظ‡ط°ط§ ط§ظ„ظ‚ط³ظ… ط­طھظ‰ ط§ظ„ط¢ظ†</div>';
    }
    var rowsHtml = "";
    for (var i = 0; i < list.length; i += 1) {
        var row = list[i] || {};
        var peerName = kind === "sent" ? (row.to_topic || row.to_username || "ط¹ط¶ظˆ") : (row.from_topic || row.from_username || "ط¹ط¶ظˆ");
        var peerPic = kind === "sent" ? (row.to_pic || "pic.png") : (row.from_pic || "pic.png");
        var active = (parseInt(selectedId, 10) || 0) === (parseInt(row.id, 10) || 0);
        var unreadTone = !row.is_read && kind === "inbox";
        rowsHtml += '' +
            '<button type="button" data-mail-open-' + kind + '="' + (parseInt(row.id, 10) || 0) + '" class="mb-3 flex w-full items-start gap-3 rounded-[24px] border px-3 py-3 text-right transition ' +
                (active ? 'border-cyan-300/50 bg-cyan-400/12' : unreadTone ? 'border-amber-300/30 bg-amber-300/10' : 'border-white/10 bg-white/[0.04] hover:border-cyan-300/25 hover:bg-white/[0.07]') + '">' +
                '<img src="' + escapeHtml(peerPic) + '" class="h-14 w-14 rounded-2xl border border-white/10 object-cover" alt="">' +
                '<span class="min-w-0 flex-1">' +
                    '<span class="flex items-center justify-between gap-2">' +
                        '<span class="truncate text-sm font-black text-white">' + escapeHtml(peerName) + '</span>' +
                        '<span class="shrink-0 text-[11px] font-semibold text-slate-400">' + escapeHtml(formatMailTime(row.created_at)) + '</span>' +
                    '</span>' +
                    '<span class="mt-2 block line-clamp-2 text-xs leading-6 ' + (unreadTone ? 'text-amber-100' : 'text-slate-300') + '">' + escapeHtml(String(row.body || "").slice(0, 120)) + '</span>' +
                    '<span class="mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-black ' + (kind === "sent" ? (row.is_read ? 'bg-emerald-300/15 text-emerald-200' : 'bg-slate-200/10 text-slate-300') : (row.is_read ? 'bg-slate-200/10 text-slate-300' : 'bg-amber-300/20 text-amber-100')) + '">' +
                        (kind === "sent" ? (row.is_read ? "طھظ…طھ ط§ظ„ظ‚ط±ط§ط،ط©" : "ط¨ط§ظ†طھط¸ط§ط± ط§ظ„ظ‚ط±ط§ط،ط©") : (row.is_read ? "ظ…ظ‚ط±ظˆط،ط©" : "ط¬ط¯ظٹط¯ط©")) +
                    '</span>' +
                '</span>' +
            '</button>';
    }
    return rowsHtml;
}

function renderFolderPreview(kind, row) {
    if (!row) {
        return '<div class="flex min-h-[300px] items-center justify-center rounded-[28px] border border-dashed border-white/10 bg-slate-950/40 px-6 text-center text-sm font-bold leading-7 text-slate-400 sm:min-h-[420px]">ط§ط®طھط± ط±ط³ط§ظ„ط© ظ…ظ† ط§ظ„ظ‚ط§ط¦ظ…ط© ظ„ط¹ط±ط¶ ظ…ط­طھظˆط§ظ‡ط§ ظ‡ظ†ط§</div>';
    }
    var peerName = kind === "sent" ? (row.to_topic || row.to_username || "ط¹ط¶ظˆ") : (row.from_topic || row.from_username || "ط¹ط¶ظˆ");
    var peerPic = kind === "sent" ? (row.to_pic || "pic.png") : (row.from_pic || "pic.png");
    var statusText = kind === "sent" ? (row.is_read ? "طھظ…طھ ط§ظ„ظ‚ط±ط§ط،ط©" : "ط¨ط§ظ†طھط¸ط§ط± ط§ظ„ظ‚ط±ط§ط،ط©") : (row.is_read ? "ظ…ظ‚ط±ظˆط،ط©" : "ط¬ط¯ظٹط¯ط©");
    var statusClass = kind === "sent" ? (row.is_read ? 'bg-emerald-300/15 text-emerald-200 border-emerald-300/20' : 'bg-slate-200/10 text-slate-300 border-white/10') : (row.is_read ? 'bg-slate-200/10 text-slate-300 border-white/10' : 'bg-amber-300/20 text-amber-100 border-amber-300/20');
    var extraTime = row.read_at ? ('<div class="text-xs text-slate-400">ظˆظ‚طھ ط§ظ„ظ‚ط±ط§ط،ط©: ' + escapeHtml(formatMailTime(row.read_at)) + '</div>') : "";
    return '' +
        '<div class="rounded-[30px] border border-white/10 bg-white/[0.045] p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-5">' +
            '<div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">' +
                '<div class="flex items-center gap-3">' +
                    '<img src="' + escapeHtml(peerPic) + '" class="h-12 w-12 rounded-[20px] border border-white/10 object-cover sm:h-16 sm:w-16 sm:rounded-[24px]" alt="">' +
                    '<div>' +
                        '<div class="text-xs font-semibold tracking-[0.25em] text-cyan-200/70">' + (kind === "sent" ? "TO" : "FROM") + '</div>' +
                        '<div class="mt-1 text-xl font-black text-white">' + escapeHtml(peerName) + '</div>' +
                        '<div class="mt-1 text-xs text-slate-400">' + escapeHtml(formatMailTime(row.created_at)) + '</div>' +
                    '</div>' +
                '</div>' +
                '<span class="rounded-full border px-3 py-1 text-xs font-black ' + statusClass + '">' + statusText + '</span>' +
            '</div>' +
            '<div class="mt-5 rounded-[28px] border border-white/10 bg-slate-950/50 p-4 text-sm leading-8 text-slate-100 sm:p-5">' + nl2brSafe(row.body || "") + '</div>' +
            '<div class="mt-4 flex flex-wrap items-center justify-between gap-3">' +
                '<div class="text-xs text-slate-400">ط±ظ‚ظ… ط§ظ„ط¨ط±ظٹط¯: #' + (parseInt(row.id, 10) || 0) + '</div>' +
                extraTime +
            '</div>' +
        '</div>';
}

function renderFolderPanel(kind) {
    var list = kind === "sent" ? mailState.sent : mailState.inbox;
    var selectedId = kind === "sent" ? mailState.selectedSentId : mailState.selectedInboxId;
    var selectedRow = findMailRow(list, selectedId) || list[0] || null;
    if (selectedRow) {
        if (kind === "sent") {
            mailState.selectedSentId = parseInt(selectedRow.id, 10) || 0;
        } else {
            mailState.selectedInboxId = parseInt(selectedRow.id, 10) || 0;
        }
    }
    return '' +
        '<div class="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)] sm:gap-5">' +
            '<div class="rounded-[28px] border border-white/10 bg-slate-950/50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">' +
                '<div class="mb-4 flex items-center justify-between">' +
                    '<div>' +
                        '<div class="text-xs font-semibold tracking-[0.25em] text-cyan-200/70">' + (kind === "sent" ? "SENT" : "INBOX") + '</div>' +
                        '<div class="mt-1 text-xl font-black text-white">' + (kind === "sent" ? "ط§ظ„ط¨ط±ظٹط¯ ط§ظ„ظ…ط±ط³ظ„" : "طµظ†ط¯ظˆظ‚ ط§ظ„ظˆط§ط±ط¯") + '</div>' +
                    '</div>' +
                    '<div class="rounded-full bg-white/5 px-3 py-1 text-xs font-black text-slate-300">' + list.length + ' ط±ط³ط§ظ„ط©</div>' +
                '</div>' +
                '<div class="max-h-[520px] overflow-auto pr-1">' + renderFolderList(kind, list, selectedId) + '</div>' +
            '</div>' +
            renderFolderPreview(kind, selectedRow) +
        '</div>';
}

function renderMailBody() {
    var focusState = captureMailFocusState();
    ensureMailRoot();
    if (!mailState.modalOpen) {
        updateMailTrigger();
        return;
    }
    var inboxUnread = 0;
    for (var i = 0; i < mailState.inbox.length; i += 1) {
        if (!mailState.inbox[i].is_read) {
            inboxUnread += 1;
        }
    }
    var content = mailState.activeTab === "compose" ? renderComposePanel() : renderFolderPanel(mailState.activeTab === "sent" ? "sent" : "inbox");
    root.find("#internalMailBody").html(
        '<div class="grid gap-4 p-3 sm:gap-5 sm:p-6 lg:grid-cols-[220px_minmax(0,1fr)]">' +
            '<div class="rounded-[30px] border border-white/10 bg-slate-950/50 p-3 shadow-[0_18px_45px_rgba(8,47,73,0.14)] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-4">' +
                '<div class="mb-6 rounded-[24px] border border-cyan-300/20 bg-gradient-to-l from-cyan-400/12 to-emerald-300/10 px-4 py-4">' +
                    '<div class="text-xs font-semibold tracking-[0.25em] text-cyan-200/75">MAIL STATUS</div>' +
                    '<div class="mt-2 text-2xl font-black text-white sm:text-3xl">' + (mailState.unreadCount > 99 ? "99+" : mailState.unreadCount) + '</div>' +
                    '<div class="mt-2 text-xs font-semibold text-slate-300">ط¹ط¯ط¯ ط§ظ„ط±ط³ط§ط¦ظ„ ط؛ظٹط± ط§ظ„ظ…ظ‚ط±ظˆط،ط©</div>' +
                '</div>' +
                '<div class="space-y-3">' +
                    renderSidebarButton("compose", "ط¥ظ†ط´ط§ط، ط¨ط±ظٹط¯", "fa-pencil-square-o", 0) +
                    renderSidebarButton("inbox", "ط§ظ„ظˆط§ط±ط¯", "fa-inbox", inboxUnread) +
                    renderSidebarButton("sent", "ط§ظ„ظ…ط±ط³ظ„", "fa-paper-plane-o", 0) +
                '</div>' +
            '</div>' +
            '<div>' + content + '</div>' +
        '</div>'
    );
    restoreMailFocusState(focusState);
    updateMailTrigger();
}

function submitMailCompose() {
    if (!mailState.selectedTarget || !mailState.selectedTarget.uid) {
        notifyMail("ط§ط®طھط± ط§ظ„ط¹ط¶ظˆ ط£ظˆظ„ط§ظ‹", "warning");
        return;
    }
    if (!String(mailState.composeBody || "").trim()) {
        notifyMail("ط§ظƒطھط¨ ظ†طµ ط§ظ„ط¨ط±ظٹط¯ ظ‚ط¨ظ„ ط§ظ„ط¥ط±ط³ط§ظ„", "warning");
        return;
    }
    send("mail_send", {
        to_uid: mailState.selectedTarget.uid,
        body: mailState.composeBody
    });
}

function setMailAuthUid(uid) {
    mailState.authUid = String(uid || "").trim();
    if (!mailState.authUid) {
        mailState.unreadCount = 0;
        mailState.inbox = [];
        mailState.sent = [];
        mailState.selectedInboxId = 0;
        mailState.selectedSentId = 0;
    }
    updateMailTrigger();
}

window.__handleInternalMailCommand = function (cmd, data) {
    switch (cmd) {
        case "mail_unread_count":
            mailState.unreadCount = Math.max(0, parseInt(data && data.count, 10) || 0);
            updateMailTrigger();
            renderMailBody();
            break;
        case "mail_search_results":
            mailState.searchResults = $.isArray(data && data.rows) ? data.rows : [];
            renderMailBody();
            break;
        case "mail_inbox_list":
            mailState.inbox = $.isArray(data && data.rows) ? data.rows : [];
            if (!mailState.selectedInboxId && mailState.inbox.length) {
                mailState.selectedInboxId = parseInt(mailState.inbox[0].id, 10) || 0;
            }
            renderMailBody();
            break;
        case "mail_sent_list":
            mailState.sent = $.isArray(data && data.rows) ? data.rows : [];
            if (!mailState.selectedSentId && mailState.sent.length) {
                mailState.selectedSentId = parseInt(mailState.sent[0].id, 10) || 0;
            }
            renderMailBody();
            break;
        case "mail_new_message":
            if (data && data.row) {
                mailState.inbox = upsertMailRow(mailState.inbox, data.row);
                if (!mailState.selectedInboxId) {
                    mailState.selectedInboxId = parseInt(data.row.id, 10) || 0;
                }
                notifyMail("ظˆطµظ„طھظƒ ط±ط³ط§ظ„ط© ط¨ط±ظٹط¯ ط¬ط¯ظٹط¯ط©", "success");
                renderMailBody();
            }
            break;
        case "mail_sent_ok":
            if (data && data.row) {
                mailState.sent = upsertMailRow(mailState.sent, data.row);
                mailState.composeBody = "";
                mailState.searchQuery = "";
                mailState.searchResults = [];
                mailState.selectedTarget = null;
                mailState.activeTab = "sent";
                mailState.selectedSentId = parseInt(data.row.id, 10) || 0;
                notifyMail("طھظ… ط¥ط±ط³ط§ظ„ ط§ظ„ط¨ط±ظٹط¯ ط¨ظ†ط¬ط§ط­", "success");
                renderMailBody();
            }
            break;
        case "mail_message_read":
            if (data && data.row) {
                mailState.inbox = upsertMailRow(mailState.inbox, data.row);
                renderMailBody();
            }
            break;
        case "mail_read_receipt":
            if (data && data.row) {
                mailState.sent = upsertMailRow(mailState.sent, data.row);
                notifyMail("طھظ…طھ ظ‚ط±ط§ط،ط© ط£ط­ط¯ ط±ط³ط§ط¦ظ„ظƒ ط§ظ„ط¨ط±ظٹط¯ظٹط©", "info");
                renderMailBody();
            }
            break;
        case "mail_error":
            notifyMail((data && data.message) || "طھط¹ط°ط± طھظ†ظپظٹط° ط§ظ„ط¹ظ…ظ„ظٹط©", "warning");
            break;
    }
};

$(function () {
    ensureMailRoot();
    setMailAuthUid(window.__mailAuthUid || "");
    $(document).on("keydown", function (event) {
        if (event.keyCode === 27 && mailState.modalOpen) {
            closeMailModal();
        }
    });
    document.addEventListener("app:mail-auth-changed", function (event) {
        setMailAuthUid(event && event.detail ? event.detail.uid : "");
    });
    document.addEventListener("app:auth-state-changed", function () {
        setMailAuthUid(window.__mailAuthUid || "");
    });
});

window.__openInternalMailModal = openMailModal;
window.__closeInternalMailModal = closeMailModal;
window.__appInternalMailReady = true;
})();
