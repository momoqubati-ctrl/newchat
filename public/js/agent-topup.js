(function () {
    var sessionKey = "agent_topup_session_v1";
    var session = {
        sid: "",
        expiresAt: 0
    };
    var dashboardState = {
        agent: null,
        wallet: null,
        paymentMethods: [],
        pendingOrders: [],
        recentOrders: [],
        recentLedger: []
    };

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

    function showLoginView() {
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
            item.append('<div class="agent-item-meta">' + escapeHtml(order.package_title || "-") + " | " + formatCoins(order.package_coins || 0) + "</div>");
            item.append('<div class="agent-item-meta">' + formatDateTime(order.requested_at) + (order.payment_reference ? (" | المرجع: " + escapeHtml(order.payment_reference)) : "") + "</div>");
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
            item.append('<div class="agent-item-meta">' + escapeHtml(order.user_topic || "-") + " | " + escapeHtml(order.package_title || "-") + "</div>");
            item.append('<div class="agent-item-meta">' + formatDateTime(order.requested_at) + (order.processed_at ? (" | المعالجة: " + formatDateTime(order.processed_at)) : "") + "</div>");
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

    function renderDashboard() {
        var agent = dashboardState.agent || {};
        var wallet = dashboardState.wallet || {};
        $("#agentDashName").text(agent.name || agent.username || "الوكيل");
        $("#agentDashMeta").text(
            (agent.code || "-") +
            " | " +
            (agent.username || "-") +
            (agent.phone ? (" | " + agent.phone) : "") +
            (agent.city ? (" | " + agent.city) : "")
        );
        $("#agentWalletBalance").text(formatCoins(wallet.balance_coins || 0));
        $("#agentPendingCount").text(String((dashboardState.pendingOrders || []).length || 0));
        $("#agentWalletStatus").text(wallet.status === "active" ? "نشطة" : (wallet.status || "-"));
        renderMethods();
        renderPendingOrders();
        renderRecentOrders();
        renderLedger();
    }

    function loadDashboard() {
        if (!session.sid) {
            showLoginView();
            return;
        }
        apiGet("cmd=dashboard&sid=" + encodeURIComponent(session.sid), function (resp) {
            if (handleAuthFailure(resp)) {
                return;
            }
            if (resp.err) {
                alert(resp.msg || "تعذر تحميل لوحة الوكيل");
                return;
            }
            handleSessionMeta(resp);
            dashboardState.agent = resp.data && resp.data.agent ? resp.data.agent : null;
            dashboardState.wallet = resp.data && resp.data.wallet ? resp.data.wallet : null;
            dashboardState.paymentMethods = $.isArray(resp.data && resp.data.paymentMethods) ? resp.data.paymentMethods : [];
            dashboardState.pendingOrders = $.isArray(resp.data && resp.data.pendingOrders) ? resp.data.pendingOrders : [];
            dashboardState.recentOrders = $.isArray(resp.data && resp.data.recentOrders) ? resp.data.recentOrders : [];
            dashboardState.recentLedger = $.isArray(resp.data && resp.data.recentLedger) ? resp.data.recentLedger : [];
            showDashboardView();
            renderDashboard();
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
            $("#agentLoginPassword").val("");
            setLoginMessage("");
            loadDashboard();
        });
    }

    function logout() {
        if (!session.sid) {
            clearSession();
            showLoginView();
            return;
        }
        apiGet("cmd=logout&sid=" + encodeURIComponent(session.sid), function () {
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
            clearSession();
            showLoginView();
        }
    });
})();
