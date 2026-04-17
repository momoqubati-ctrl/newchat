(function () {
    var sessionKey = "agent_topup_session_v1";
    var session = {
        sid: "",
        expiresAt: 0
    };
    var dashboardState = {
        agent: null,
        wallet: null,
        report: null,
        paymentMethods: [],
        pendingOrders: [],
        recentOrders: [],
        recentTransfers: [],
        recentLedger: []
    };
    var dashboardPollTimer = null;
    var dashboardRequestInFlight = false;
    var dashboardReadyOnce = false;
    var knownPendingOrderIds = [];
    var liveAlertHideTimer = null;
    var notificationAudioContext = null;
    var titleFlashTimer = null;
    var baseDocumentTitle = document.title || "لوحة الوكيل";
    var AGENT_DASHBOARD_POLL_MS = 5000;

    function escapeHtml(value) {
        return $("<div>").text(value == null ? "" : String(value)).html();
    }

    function readStoredSession() {
        try {
            var raw = localStorage.getItem(sessionKey);
            if (!raw) return;
            var parsed = JSON.parse(raw);
            session.sid = String(parsed.sid || "");
            session.expiresAt = parseInt(parsed.expiresAt, 10) || 0;
        } catch (e) {}
    }

    function persistSession() {
        try {
            localStorage.setItem(sessionKey, JSON.stringify(session));
        } catch (e) {}
    }

    function clearSession() {
        session.sid = "";
        session.expiresAt = 0;
        try {
            localStorage.removeItem(sessionKey);
        } catch (e) {}
    }

    function formatCoins(value) {
        var num = Math.max(0, parseInt(value, 10) || 0);
        try {
            return num.toLocaleString("en-US") + " coin";
        } catch (e) {
            return String(num) + " coin";
        }
    }

    function formatDateTime(value) {
        var ts = parseInt(value, 10) || 0;
        if (!ts) return "-";
        try {
            return new Date(ts).toLocaleString();
        } catch (e) {
            return "-";
        }
    }

    function formatMoney(value, currency) {
        var amount = Number(value || 0);
        if (!isFinite(amount)) {
            amount = 0;
        }
        var text = (Math.round(amount * 100) / 100).toFixed(amount % 1 === 0 ? 0 : 2);
        return text + (currency ? (" " + currency) : "");
    }

    function normalizeCommissionType(value) {
        value = $.trim(String(value || "")).toLowerCase();
        if (value === "percent" || value === "fixed") {
            return value;
        }
        return "spread";
    }

    function buildCommissionLabel(agent) {
        var commissionType = normalizeCommissionType(agent && agent.commission_type);
        var commissionValue = Number(agent && agent.commission_value || 0);
        if (!isFinite(commissionValue)) {
            commissionValue = 0;
        }
        if (commissionType === "percent") {
            return "العمولة: " + ((commissionValue % 1 === 0) ? commissionValue.toFixed(0) : commissionValue.toFixed(2)) + "%";
        }
        if (commissionType === "fixed") {
            return "العمولة: قيمة ثابتة " + formatMoney(commissionValue, "");
        }
        return "العمولة: قيمة إضافية " + formatMoney(commissionValue, "");
    }

    function getReportCurrency(report) {
        if (!report) {
            return "";
        }
        if (report.approved_currency_mixed) {
            return "متعدد";
        }
        return report.approved_currency || "";
    }

    function buildOrderPriceSummary(order) {
        var basePrice = Number(order && order.package_price_local || 0);
        var finalPrice = Number(order && (order.customer_price_local != null ? order.customer_price_local : order.package_price_local) || 0);
        var profit = Number(order && (order.agent_profit_local != null ? order.agent_profit_local : (finalPrice - basePrice)) || 0);
        var currency = order && order.currency ? order.currency : "";
        var parts = ["السعر: " + formatMoney(finalPrice, currency)];
        if (Math.abs(finalPrice - basePrice) >= 0.0001) {
            parts.push("الأساسي: " + formatMoney(basePrice, currency));
        }
        if (Math.abs(profit) >= 0.0001) {
            parts.push("هامش الوكيل: " + formatMoney(profit, currency));
        }
        return parts.join(" | ");
    }

    function buildMethodDisplay(methodName, accountName, identifier) {
        var parts = [];
        if (methodName) {
            parts.push(String(methodName));
        }
        if (accountName) {
            parts.push(String(accountName));
        }
        if (identifier) {
            parts.push(String(identifier));
        }
        return parts.join(" | ");
    }

    function buildReceiptUrl(receiptPath) {
        var value = $.trim(String(receiptPath || ""));
        if (!value) {
            return "";
        }
        return encodeURI(value);
    }

    function getStatusLabel(status) {
        switch (String(status || "").toLowerCase()) {
            case "approved": return "تم الاعتماد";
            case "rejected": return "مرفوض";
            case "cancelled": return "ملغي";
            default: return "بانتظار الاعتماد";
        }
    }

    function getStatusColor(status) {
        switch (String(status || "").toLowerCase()) {
            case "approved": return "#15803d";
            case "rejected": return "#b91c1c";
            case "cancelled": return "#6b7280";
            default: return "#b36b00";
        }
    }

    function normalizeApiResponse(raw) {
        if (raw && typeof raw === "object") {
            return raw;
        }
        try {
            return JSON.parse(raw || "{}");
        } catch (e) {
            return { err: true, msg: "تعذر قراءة رد السيرفر" };
        }
    }

    function apiGet(params, done) {
        $.get("/agent/topup.nd?" + params, function (d) {
            done(normalizeApiResponse(d));
        }).fail(function () {
            done({ err: true, msg: "تعذر الاتصال بالسيرفر" });
        });
    }

    function setLoginMessage(msg, isError) {
        $("#agentLoginMsg").text(msg || "").css("color", isError ? "#b91c1c" : "#14517d");
    }

    function hideLiveAlert() {
        if (liveAlertHideTimer) {
            clearTimeout(liveAlertHideTimer);
            liveAlertHideTimer = null;
        }
        $("#agentLiveAlert").stop(true, true).hide();
        $("#agentLiveAlertText").text("");
    }

    function showLiveAlert(message) {
        var text = $.trim(message || "");
        if (!text) {
            hideLiveAlert();
            return;
        }
        if (liveAlertHideTimer) {
            clearTimeout(liveAlertHideTimer);
            liveAlertHideTimer = null;
        }
        $("#agentLiveAlertText").text(text);
        $("#agentLiveAlert").stop(true, true).hide().fadeIn(160, function () {
            $(this).css("display", "flex");
        });
        liveAlertHideTimer = setTimeout(function () {
            $("#agentLiveAlert").fadeOut(220);
            liveAlertHideTimer = null;
        }, 12000);
    }

    function stopTitleFlash() {
        if (titleFlashTimer) {
            clearInterval(titleFlashTimer);
            titleFlashTimer = null;
        }
        document.title = baseDocumentTitle;
    }

    function flashDocumentTitle(message, durationMs) {
        var text = $.trim(message || "");
        var ms = Math.max(4000, parseInt(durationMs, 10) || 15000);
        var showAlt = false;
        if (!text) {
            stopTitleFlash();
            return;
        }
        stopTitleFlash();
        titleFlashTimer = setInterval(function () {
            document.title = showAlt ? baseDocumentTitle : text;
            showAlt = !showAlt;
        }, 1000);
        setTimeout(function () {
            stopTitleFlash();
        }, ms);
    }

    function prepareNotificationAudio() {
        var AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) {
            return;
        }
        if (!notificationAudioContext) {
            try {
                notificationAudioContext = new AudioCtor();
            } catch (e) {
                notificationAudioContext = null;
            }
        }
        if (notificationAudioContext && notificationAudioContext.state === "suspended") {
            notificationAudioContext.resume().catch(function () {});
        }
    }

    function playNotificationTone() {
        if (!notificationAudioContext) {
            return;
        }
        try {
            if (notificationAudioContext.state === "suspended") {
                notificationAudioContext.resume().catch(function () {});
            }
            var now = notificationAudioContext.currentTime;
            var oscillator = notificationAudioContext.createOscillator();
            var gain = notificationAudioContext.createGain();
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(920, now);
            oscillator.frequency.linearRampToValueAtTime(660, now + 0.2);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
            oscillator.connect(gain);
            gain.connect(notificationAudioContext.destination);
            oscillator.start(now);
            oscillator.stop(now + 0.28);
        } catch (e) {}
    }

    function notifyNewPendingOrders(newOrders) {
        var count = $.isArray(newOrders) ? newOrders.length : 0;
        var message = "";
        if (count < 1) {
            return;
        }
        message = count === 1
            ? "وصل طلب شحن جديد بانتظار اعتمادك."
            : ("وصل " + count + " طلبات شحن جديدة بانتظار اعتمادك.");
        showLiveAlert(message);
        playNotificationTone();
        flashDocumentTitle(message, 15000);
    }

    function resetDashboardRuntime() {
        dashboardReadyOnce = false;
        knownPendingOrderIds = [];
        hideLiveAlert();
        stopTitleFlash();
    }

    function stopDashboardPolling() {
        if (dashboardPollTimer) {
            clearInterval(dashboardPollTimer);
            dashboardPollTimer = null;
        }
    }

    function startDashboardPolling() {
        if (dashboardPollTimer || !session.sid) {
            return;
        }
        dashboardPollTimer = setInterval(function () {
            loadDashboard({ silent: true, poll: true });
        }, AGENT_DASHBOARD_POLL_MS);
    }

    function showLoginView() {
        hideLiveAlert();
        $("#agentLoginView").show();
        $("#agentDashboardView").hide();
    }

    function showDashboardView() {
        $("#agentLoginView").hide();
        $("#agentDashboardView").show();
    }

    function handleSessionMeta(resp) {
        if (resp && resp.session) {
            if (resp.session.sid) {
                session.sid = String(resp.session.sid || "");
            }
            if (resp.session.expiresAt) {
                session.expiresAt = Number(resp.session.expiresAt || 0);
            }
            persistSession();
        }
    }

    function handleAuthFailure(resp) {
        if (!resp || !resp.err) {
            return false;
        }
        var message = String(resp.msg || "");
        if (message.indexOf("الجلسة") !== -1 || message.indexOf("غير مفعل") !== -1) {
            stopDashboardPolling();
            resetDashboardRuntime();
            clearSession();
            showLoginView();
            setLoginMessage(message || "انتهت الجلسة، سجل دخول من جديد", true);
            return true;
        }
        return false;
    }

    function resetMethodForm(methodRow) {
        var row = methodRow || {};
        $("#agentMethodId").val(row.id || "");
        $("#agentMethodName").val(row.method_name || "");
        $("#agentMethodAccountName").val(row.account_name || "");
        $("#agentMethodIdentifier").val(row.account_identifier || "");
        $("#agentMethodInstructions").val(row.instructions || "");
        $("#agentMethodSortOrder").val(row.sort_order || 0);
    }

    function renderMethods() {
        var list = $("#agentMethodsList");
        list.empty();
        if (!dashboardState.paymentMethods.length) {
            list.html("<div class='agent-item'><div class='agent-item-meta'>لا توجد وسائل دفع بعد</div></div>");
            return;
        }
        $.each(dashboardState.paymentMethods, function (_, method) {
            var item = $('<div class="agent-item"></div>');
            item.append(
                '<div class="agent-item-title">' +
                escapeHtml(method.method_name || "-") +
                ' <span class="agent-badge" style="background:' + (method.is_active ? '#dff7e7' : '#eceff3') + ';color:' + (method.is_active ? '#1d7a42' : '#65758a') + ';">' +
                (method.is_active ? 'مفعلة' : 'موقفة') +
                "</span></div>"
            );
            item.append('<div class="agent-item-meta">' + escapeHtml(method.account_name || "") + (method.account_identifier ? (" | " + escapeHtml(method.account_identifier)) : "") + "</div>");
            if (method.instructions) {
                item.append('<div class="agent-item-meta">' + escapeHtml(method.instructions) + "</div>");
            }
            var actions = $('<div class="agent-actions"></div>');
            $('<button class="btn btn-primary btn-sm">تعديل</button>').on("click", function () {
                resetMethodForm(method);
            }).appendTo(actions);
            $('<button class="btn btn-sm ' + (method.is_active ? 'btn-warning' : 'btn-success') + '">' + (method.is_active ? 'إيقاف' : 'تفعيل') + '</button>').on("click", function () {
                togglePaymentMethod(method.id, !method.is_active);
            }).appendTo(actions);
            item.append(actions);
            list.append(item);
        });
    }

    function renderPendingOrders() {
        var list = $("#agentPendingOrders");
        list.empty();
        if (!dashboardState.pendingOrders.length) {
            list.html("<div class='agent-item'><div class='agent-item-meta'>لا توجد طلبات معلقة</div></div>");
            return;
        }
        $.each(dashboardState.pendingOrders, function (_, order) {
            var item = $('<div class="agent-item"></div>');
            item.append('<div class="agent-item-title">' + escapeHtml(order.order_no || ("طلب #" + order.id)) + ' <span class="agent-status-pill" style="color:' + getStatusColor(order.status) + ';">' + escapeHtml(getStatusLabel(order.status)) + "</span></div>");
            item.append('<div class="agent-item-meta">المستخدم: ' + escapeHtml(order.user_topic || order.user_username || "-") + "</div>");
            item.append('<div class="agent-item-meta">' + escapeHtml(order.package_title || "-") + " | " + formatCoins(order.package_coins || 0) + (order.currency ? (" | " + escapeHtml(buildOrderPriceSummary(order))) : "") + "</div>");
            item.append('<div class="agent-item-meta">' + formatDateTime(order.requested_at) + (order.payment_reference ? (" | المرجع: " + escapeHtml(order.payment_reference)) : "") + "</div>");
            if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
                item.append('<div class="agent-item-meta" style="color:#14517d;">وسيلة الدفع: ' + escapeHtml(buildMethodDisplay(order.payment_method_name, order.payment_method_account_name, order.payment_method_identifier) || "-") + "</div>");
            }
            if (order.receipt_path) {
                item.append('<div class="agent-item-meta"><a href="' + buildReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
                item.append('<div class="agent-item-meta"><a href="' + buildReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener"><img src="' + buildReceiptUrl(order.receipt_path) + '" alt="سند الدفع" style="max-width:100%;max-height:160px;border-radius:12px;border:1px solid #d8eaf6;"></a></div>');
            }
            if (order.payment_note) {
                item.append('<div class="agent-item-meta">' + escapeHtml(order.payment_note) + "</div>");
            }
            var actions = $('<div class="agent-actions"></div>');
            $('<button class="btn btn-success btn-sm">اعتماد</button>').on("click", function () {
                approveOrder(order.id);
            }).appendTo(actions);
            $('<button class="btn btn-danger btn-sm">رفض</button>').on("click", function () {
                rejectOrder(order.id);
            }).appendTo(actions);
            item.append(actions);
            list.append(item);
        });
    }

    function renderRecentOrders() {
        var list = $("#agentRecentOrders");
        list.empty();
        if (!dashboardState.recentOrders.length) {
            list.html("<div class='agent-item'><div class='agent-item-meta'>لا توجد طلبات حتى الآن</div></div>");
            return;
        }
        $.each(dashboardState.recentOrders, function (_, order) {
            var item = $('<div class="agent-item"></div>');
            item.append('<div class="agent-item-title">' + escapeHtml(order.order_no || ("طلب #" + order.id)) + ' <span class="agent-status-pill" style="color:' + getStatusColor(order.status) + ';">' + escapeHtml(getStatusLabel(order.status)) + "</span></div>");
            item.append('<div class="agent-item-meta">' + escapeHtml(order.user_topic || "-") + " | " + escapeHtml(order.package_title || "-") + (order.currency ? (" | " + escapeHtml(buildOrderPriceSummary(order))) : "") + "</div>");
            item.append('<div class="agent-item-meta">' + formatDateTime(order.requested_at) + (order.processed_at ? (" | المعالجة: " + formatDateTime(order.processed_at)) : "") + "</div>");
            if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
                item.append('<div class="agent-item-meta" style="color:#14517d;">وسيلة الدفع: ' + escapeHtml(buildMethodDisplay(order.payment_method_name, order.payment_method_account_name, order.payment_method_identifier) || "-") + "</div>");
            }
            if (order.receipt_path) {
                item.append('<div class="agent-item-meta"><a href="' + buildReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
                item.append('<div class="agent-item-meta"><a href="' + buildReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener"><img src="' + buildReceiptUrl(order.receipt_path) + '" alt="سند الدفع" style="max-width:100%;max-height:140px;border-radius:12px;border:1px solid #d8eaf6;"></a></div>');
            }
            if (order.reject_reason) {
                item.append('<div class="agent-item-meta" style="color:#b91c1c;">سبب الرفض: ' + escapeHtml(order.reject_reason) + "</div>");
            } else if (order.processed_note) {
                item.append('<div class="agent-item-meta">' + escapeHtml(order.processed_note) + "</div>");
            }
            list.append(item);
        });
    }

    function renderLedger() {
        var list = $("#agentLedgerList");
        list.empty();
        if (!dashboardState.recentLedger.length) {
            list.html("<div class='agent-item'><div class='agent-item-meta'>لا توجد حركات رصيد بعد</div></div>");
            return;
        }
        $.each(dashboardState.recentLedger, function (_, row) {
            var amount = parseInt(row.amount, 10) || 0;
            var color = amount >= 0 ? "#15803d" : "#b91c1c";
            var sign = amount >= 0 ? "+" : "";
            var item = $('<div class="agent-item"></div>');
            item.append('<div class="agent-item-title">' + escapeHtml(row.event_type || "-") + ' <span style="color:' + color + ';">' + sign + formatCoins(amount) + "</span></div>");
            item.append('<div class="agent-item-meta">قبل: ' + formatCoins(row.before_balance || 0) + " | بعد: " + formatCoins(row.after_balance || 0) + "</div>");
            item.append('<div class="agent-item-meta">' + formatDateTime(row.created_at) + (row.note ? (" | " + escapeHtml(row.note)) : "") + "</div>");
            list.append(item);
        });
    }

    function renderReportSummary() {
        var list = $("#agentReportSummary");
        var report = dashboardState.report || {};
        var agent = dashboardState.agent || {};
        var reportCurrency = getReportCurrency(report);
        list.empty();
        list.append('<div class="agent-item"><div class="agent-item-title">إعداد التسعير</div><div class="agent-item-meta">' + escapeHtml(buildCommissionLabel(agent)) + '</div></div>');
        list.append('<div class="agent-item"><div class="agent-item-title">اليوم</div><div class="agent-item-meta">الطلبات المعتمدة: ' + escapeHtml(String(parseInt(report.approved_orders_today, 10) || 0)) + ' | المبيعات: ' + escapeHtml(formatCoins(report.approved_coins_today || 0)) + ' | الربح: ' + escapeHtml(formatMoney(report.approved_profit_today_local || 0, reportCurrency)) + '</div></div>');
        list.append('<div class="agent-item"><div class="agent-item-title">هذا الأسبوع</div><div class="agent-item-meta">الطلبات المعتمدة: ' + escapeHtml(String(parseInt(report.approved_orders_week, 10) || 0)) + ' | المبيعات: ' + escapeHtml(formatCoins(report.approved_coins_week || 0)) + ' | الربح: ' + escapeHtml(formatMoney(report.approved_profit_week_local || 0, reportCurrency)) + '</div></div>');
        list.append('<div class="agent-item"><div class="agent-item-title">هذا الشهر</div><div class="agent-item-meta">الطلبات المعتمدة: ' + escapeHtml(String(parseInt(report.approved_orders_month, 10) || 0)) + ' | المبيعات: ' + escapeHtml(formatCoins(report.approved_coins_month || 0)) + ' | الربح: ' + escapeHtml(formatMoney(report.approved_profit_month_local || 0, reportCurrency)) + '</div></div>');
        list.append('<div class="agent-item"><div class="agent-item-title">كشف الحساب المختصر</div><div class="agent-item-meta">إجمالي التمويل: ' + escapeHtml(formatCoins(report.funded_coins_total || 0)) + ' | إجمالي المبيعات: ' + escapeHtml(formatCoins(report.approved_coins_total || 0)) + ' | الربح الكلي: ' + escapeHtml(formatMoney(report.approved_profit_total_local || 0, reportCurrency)) + ' | الطلبات المرفوضة: ' + escapeHtml(String(parseInt(report.rejected_orders_total, 10) || 0)) + '</div></div>');
    }

    function renderRecentTransfers() {
        var list = $("#agentRecentTransfers");
        list.empty();
        if (!dashboardState.recentTransfers.length) {
            list.html("<div class='agent-item'><div class='agent-item-meta'>لا توجد تحويلات تمويل بعد</div></div>");
            return;
        }
        $.each(dashboardState.recentTransfers, function (_, row) {
            var item = $('<div class="agent-item"></div>');
            item.append('<div class="agent-item-title">' + escapeHtml(formatCoins(row.coins_amount || 0)) + '</div>');
            item.append('<div class="agent-item-meta">' + formatDateTime(row.created_at || row.approved_at) + (row.currency ? (" | " + escapeHtml(row.currency)) : "") + (row.settlement_amount_local ? (" | " + escapeHtml(String(row.settlement_amount_local))) : "") + "</div>");
            if (row.note) {
                item.append('<div class="agent-item-meta">' + escapeHtml(row.note) + "</div>");
            }
            list.append(item);
        });
    }

    function renderDashboard() {
        var agent = dashboardState.agent || {};
        var wallet = dashboardState.wallet || {};
        var report = dashboardState.report || {};
        var reportCurrency = getReportCurrency(report);
        $("#agentDashName").text(agent.name || agent.username || "الوكيل");
        $("#agentDashMeta").text(
            (agent.code || "-") +
            " | " +
            (agent.username || "-") +
            (agent.phone ? (" | " + agent.phone) : "") +
            (agent.city ? (" | " + agent.city) : "") +
            " | " +
            buildCommissionLabel(agent)
        );
        $("#agentWalletBalance").text(formatCoins(wallet.balance_coins || 0));
        $("#agentPendingCount").text(String((dashboardState.pendingOrders || []).length || 0));
        $("#agentWalletStatus").text(wallet.status === "active" ? "نشطة" : (wallet.status || "-"));
        $("#agentApprovedCoinsToday").text(formatCoins(report.approved_coins_today || 0));
        $("#agentApprovedCoinsMonth").text(formatCoins(report.approved_coins_month || 0));
        $("#agentProfitTodayLocal").text(formatMoney(report.approved_profit_today_local || 0, reportCurrency));
        $("#agentProfitMonthLocal").text(formatMoney(report.approved_profit_month_local || 0, reportCurrency));
        $("#agentFundedCoinsTotal").text(formatCoins(report.funded_coins_total || 0));
        $("#agentApprovedOrdersTotal").text(String(parseInt(report.approved_orders_total, 10) || 0));
        renderReportSummary();
        renderMethods();
        renderPendingOrders();
        renderRecentOrders();
        renderRecentTransfers();
        renderLedger();
    }

    function loadDashboard(options) {
        options = options || {};
        if (!session.sid) {
            stopDashboardPolling();
            resetDashboardRuntime();
            showLoginView();
            return;
        }
        if (dashboardRequestInFlight) {
            return;
        }
        dashboardRequestInFlight = true;
        apiGet("cmd=dashboard&sid=" + encodeURIComponent(session.sid), function (resp) {
            dashboardRequestInFlight = false;
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                if (!options.silent) {
                    alert(resp.msg || "تعذر تحميل لوحة الوكيل");
                }
                return;
            }
            handleSessionMeta(resp);
            var nextPendingOrders = $.isArray(resp.data && resp.data.pendingOrders) ? resp.data.pendingOrders : [];
            var nextPendingOrderIds = $.map(nextPendingOrders, function (order) {
                var id = parseInt(order && order.id, 10) || 0;
                return id > 0 ? String(id) : null;
            });
            var newPendingOrders = [];
            if (dashboardReadyOnce) {
                $.each(nextPendingOrders, function (_, order) {
                    var id = String(parseInt(order && order.id, 10) || 0);
                    if (id && $.inArray(id, knownPendingOrderIds) === -1) {
                        newPendingOrders.push(order);
                    }
                });
            }
            knownPendingOrderIds = nextPendingOrderIds;
            dashboardReadyOnce = true;
            dashboardState.agent = resp.data && resp.data.agent ? resp.data.agent : null;
            dashboardState.wallet = resp.data && resp.data.wallet ? resp.data.wallet : null;
            dashboardState.report = resp.data && resp.data.report ? resp.data.report : null;
            dashboardState.paymentMethods = $.isArray(resp.data && resp.data.paymentMethods) ? resp.data.paymentMethods : [];
            dashboardState.pendingOrders = nextPendingOrders;
            dashboardState.recentOrders = $.isArray(resp.data && resp.data.recentOrders) ? resp.data.recentOrders : [];
            dashboardState.recentTransfers = $.isArray(resp.data && resp.data.recentTransfers) ? resp.data.recentTransfers : [];
            dashboardState.recentLedger = $.isArray(resp.data && resp.data.recentLedger) ? resp.data.recentLedger : [];
            showDashboardView();
            renderDashboard();
            startDashboardPolling();
            if (newPendingOrders.length) {
                notifyNewPendingOrders(newPendingOrders);
            }
        });
    }

    function login() {
        var username = $.trim($("#agentLoginUsername").val() || "");
        var password = $("#agentLoginPassword").val() || "";
        if (!username || !password) {
            setLoginMessage("اسم المستخدم وكلمة المرور مطلوبان", true);
            return;
        }
        setLoginMessage("جاري تسجيل الدخول...", false);
        apiGet("cmd=login&username=" + encodeURIComponent(username) + "&password=" + encodeURIComponent(password), function (resp) {
            if (resp.err) {
                setLoginMessage(resp.msg || "فشل تسجيل الدخول", true);
                return;
            }
            session.sid = String(resp.session && resp.session.sid || "");
            session.expiresAt = Number(resp.session && resp.session.expiresAt || 0);
            persistSession();
            prepareNotificationAudio();
            $("#agentLoginPassword").val("");
            setLoginMessage("");
            resetDashboardRuntime();
            loadDashboard();
        });
    }

    function logout() {
        if (!session.sid) {
            stopDashboardPolling();
            resetDashboardRuntime();
            clearSession();
            showLoginView();
            return;
        }
        apiGet("cmd=logout&sid=" + encodeURIComponent(session.sid), function () {
            stopDashboardPolling();
            resetDashboardRuntime();
            clearSession();
            showLoginView();
            setLoginMessage("تم تسجيل الخروج", false);
        });
    }

    function savePaymentMethod() {
        var payload = {
            id: $("#agentMethodId").val() || "",
            method_name: $("#agentMethodName").val() || "",
            account_name: $("#agentMethodAccountName").val() || "",
            account_identifier: $("#agentMethodIdentifier").val() || "",
            instructions: $("#agentMethodInstructions").val() || "",
            sort_order: $("#agentMethodSortOrder").val() || 0,
            is_active: 1
        };
        if (!$.trim(payload.method_name) || !$.trim(payload.account_identifier)) {
            alert("اسم الوسيلة والمعرف مطلوبان");
            return;
        }
        apiGet("cmd=payment_method_save&sid=" + encodeURIComponent(session.sid) + "&data=" + encodeURIComponent(JSON.stringify(payload)), function (resp) {
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                alert(resp.msg || "تعذر حفظ وسيلة الدفع");
                return;
            }
            handleSessionMeta(resp);
            resetMethodForm();
            loadDashboard();
        });
    }

    function togglePaymentMethod(id, nextActive) {
        apiGet("cmd=payment_method_toggle&sid=" + encodeURIComponent(session.sid) + "&id=" + encodeURIComponent(id) + "&active=" + encodeURIComponent(nextActive ? "1" : "0"), function (resp) {
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                alert(resp.msg || "تعذر تحديث حالة وسيلة الدفع");
                return;
            }
            handleSessionMeta(resp);
            loadDashboard();
        });
    }

    function approveOrder(orderId) {
        var note = window.prompt("ملاحظة الاعتماد (اختيارية):", "");
        if (note === null) return;
        apiGet("cmd=order_approve&sid=" + encodeURIComponent(session.sid) + "&id=" + encodeURIComponent(orderId) + "&note=" + encodeURIComponent(note), function (resp) {
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                alert(resp.msg || "تعذر اعتماد الطلب");
                return;
            }
            handleSessionMeta(resp);
            loadDashboard();
        });
    }

    function rejectOrder(orderId) {
        var reason = window.prompt("سبب الرفض:", "");
        if (reason === null) return;
        apiGet("cmd=order_reject&sid=" + encodeURIComponent(session.sid) + "&id=" + encodeURIComponent(orderId) + "&reason=" + encodeURIComponent(reason), function (resp) {
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                alert(resp.msg || "تعذر رفض الطلب");
                return;
            }
            handleSessionMeta(resp);
            loadDashboard();
        });
    }

    $(function () {
        readStoredSession();
        $(document).on("click keydown", prepareNotificationAudio);
        if (document.addEventListener) {
            document.addEventListener("visibilitychange", function () {
                if (!document.hidden) {
                    stopTitleFlash();
                }
            });
        }
        $("#agentLoginBtn").on("click", login);
        $("#agentRefreshBtn").on("click", loadDashboard);
        $("#agentLogoutBtn").on("click", logout);
        $("#agentSaveMethodBtn").on("click", savePaymentMethod);
        $("#agentResetMethodBtn").on("click", function () {
            resetMethodForm();
        });
        $("#agentLoginPassword, #agentLoginUsername").on("keydown", function (e) {
            if (e.keyCode === 13) {
                login();
            }
        });
        if (session.sid && session.expiresAt > Date.now()) {
            loadDashboard();
        } else {
            stopDashboardPolling();
            resetDashboardRuntime();
            clearSession();
            showLoginView();
        }
    });
})();
