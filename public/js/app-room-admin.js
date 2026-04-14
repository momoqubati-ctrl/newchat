(function () {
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
function normalizeRoomAdminOwnerId(value) {
    return String(value || "").trim().replace(/^#+/, "").toLowerCase();
}
function getRoomAdminMemberLabel(roomId, rawOwnerId) {
    var norm = normalizeRoomAdminOwnerId(rawOwnerId);
    if (!norm) {
        return "غير محدد";
    }
    if (norm === "system" || norm === "1") {
        return "system";
    }
    var members = [];
    if (roomId) {
        members = members.concat(rusers(roomId) || []);
    }
    if (typeof users !== "undefined" && $.isArray(users)) {
        members = members.concat(users);
    }
    for (var i = 0; i < members.length; i++) {
        var member = members[i] || {};
        var idreg = normalizeRoomAdminOwnerId(member.idreg || "");
        var lid = normalizeRoomAdminOwnerId(member.lid || "");
        var uid = normalizeRoomAdminOwnerId(member.uid || member.id || "");
        if (norm !== idreg && norm !== lid && norm !== uid) {
            continue;
        }
        return String(member.topic || member.username || member.name || "عضو غير معروف").trim();
    }
    return "عضو غير معروف";
}
function getRoomAdminBadgeNameById(badgeId) {
    var target = String(badgeId || "").trim();
    if (!target) {
        return "";
    }
    var list = $.isArray(roomBadgesCatalog) ? roomBadgesCatalog : [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        if (String(item.id || "").trim() === target) {
            return String(item.name || target).trim();
        }
    }
    return target;
}
function getRoomAdminRoleLabel(row, fallbackLabel) {
    var entry = row || {};
    var label = "";
    if (entry.badge && entry.badge.name) {
        label = String(entry.badge.name || "").trim();
    }
    if (!label) {
        label = getRoomAdminBadgeNameById(entry.badge_id);
    }
    if (!label && entry.role) {
        label = String(entry.role || "").trim();
    }
    if (!label && entry.name) {
        label = String(entry.name || "").trim();
    }
    if (!label && entry.title) {
        label = String(entry.title || "").trim();
    }
    if (!label) {
        label = String(fallbackLabel || "").trim();
    }
    return label;
}
function renderRoomAdminAssignments(ht, room) {
    if (!ht || !ht.length) {
        return;
    }
    var host = ht.find("#ops");
    if (!host.length) {
        return;
    }
    host.empty();
    var roomObj = room || null;
    var roomId = roomObj && roomObj.id ? roomObj.id : "";
    var ownerMeta = parseRoomOwnerMetaForForm(roomObj && roomObj.room_owner_meta) || {};
    var grouped = Object.create(null);
    function pushRole(rawOwnerId, roleName, tone) {
        var memberKey = normalizeRoomAdminOwnerId(rawOwnerId);
        if (!memberKey) {
            return;
        }
        var memberLabel = getRoomAdminMemberLabel(roomId, rawOwnerId);
        if (!grouped[memberKey]) {
            grouped[memberKey] = {
                member: memberLabel,
                roles: [],
                roleIndex: Object.create(null),
                tone: tone || "from-indigo-50 to-sky-50 border-indigo-200 text-indigo-800"
            };
        }
        if (roleName) {
            var safeRole = String(roleName || "").trim();
            if (safeRole && !grouped[memberKey].roleIndex[safeRole]) {
                grouped[memberKey].roleIndex[safeRole] = true;
                grouped[memberKey].roles.push(safeRole);
            }
        }
        if (tone && grouped[memberKey].tone.indexOf("amber") === -1) {
            grouped[memberKey].tone = tone;
        }
    }
    var ownerId = ownerMeta.ownerId || roomObj && roomObj.owner || "";
    var ownerBadgeName = getRoomAdminRoleLabel(ownerMeta, "مالك الغرفة") || "مالك الغرفة";
    if (ownerId) {
        pushRole(ownerId, ownerBadgeName || "مالك الغرفة", "from-amber-50 to-orange-50 border-amber-200 text-amber-800");
    }
    var assignments = $.isArray(ownerMeta.assignments) ? ownerMeta.assignments : [];
    for (var i = 0; i < assignments.length; i++) {
        var row = assignments[i] || {};
        var roleName = getRoomAdminRoleLabel(row, "");
        pushRole(row.userId || row.ownerId || "", roleName, "from-indigo-50 to-sky-50 border-indigo-200 text-indigo-800");
    }
    var items = $.map(grouped, function (entry) {
        return entry;
    });
    if (!items.length) {
        host.append('<div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm font-bold text-slate-500">لا توجد أدوار محفوظة حاليًا لهذه الغرفة.</div>');
        return;
    }
    $.each(items, function (_, item) {
        var rolesText = item.roles.length ? item.roles.join("، ") : "بدون دور محدد";
        host.append(
            $('<div class="mb-2 last:mb-0 rounded-2xl border bg-gradient-to-l px-4 py-3"></div>')
                .addClass(item.tone)
                .append('<div class="text-sm font-black">' + escapeHtml(item.member) + '</div>')
                .append('<div class="mt-1 text-xs font-bold text-slate-600">الأدوار: <span class="font-extrabold text-slate-800">' + escapeHtml(rolesText) + '</span></div>')
        );
    });
}
function getOwnerBadgeIdFromForm(ht) {
    return (ht.find(".rbadgeid").val() || "").trim();
}
function setOwnerBadgeIdToForm(ht, badgeId) {
    ht.find(".rbadgeid").val((badgeId || "").toString());
}
function normalizeRoomMessageModeForForm(value) {
    return String(value || "").toLowerCase() === "local" ? "local" : "real";
}
function getRoomWelcomeTemplateExamples() {
    return [
        {
            label: "ترحيب عام",
            value: "أهلا {user} في غرفة {room}، نتمنى لك وقتا ممتعا."
        },
        {
            label: "للزوار",
            value: "أهلا بك {type} في {room}. يمكنك التسجيل لاحقا للاحتفاظ بعضويتك وملفك الشخصي."
        },
        {
            label: "للرتبة",
            value: "مرحباً {user}، رتبتك الحالية هي {rank}. نورت {room}."
        },
        {
            label: "للزيارات",
            value: "أهلا {user} في {room}، هذه زيارتك رقم {visits}."
        }
    ];
}
function ensureRoomWelcomeHelp(ht) {
    var field = ht.find(".rwelcome");
    if (!field.length) {
        return;
    }
    var existing = ht.find(".room-welcome-help");
    if (existing.length) {
        existing.remove();
    }
    var wrap = $('<div class="room-welcome-help mt-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3 text-right text-xs leading-7 text-slate-600"></div>');
    wrap.append('<div class="mb-1 font-black text-indigo-900">المتغيرات المدعومة: <span class="font-bold text-slate-600">{user} {username} {room} {room_id} {rank} {type} {visits}</span></div>');
    wrap.append('<div class="mb-2 font-medium text-slate-500">اضغط على أي قالب لإدخاله مباشرة داخل رسالة الترحيب، ثم عدله كما تريد.</div>');
    var actions = $('<div class="flex flex-wrap gap-2"></div>');
    $.each(getRoomWelcomeTemplateExamples(), function (_, example) {
        var btn = $('<button type="button" class="inline-flex items-center rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-[11px] font-extrabold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100"></button>');
        btn.text(example.label);
        btn.on("click", function () {
            field.val(example.value).trigger("input");
            field.focus();
        });
        actions.append(btn);
    });
    wrap.append(actions);
    field.after(wrap);
}
function ensureRoomAdminModalLayout() {
    var modal = $("#mkr");
    if (!modal.length) {
        return modal;
    }
    if (modal.attr("data-room-admin-redesign") === "1") {
        return modal;
    }
    modal.attr({
        dir: "rtl",
        "data-room-admin-redesign": "1"
    }).addClass("room-admin-modal");
    modal.html([
        '<div class="modal-dialog modal-lg" style="max-width:960px;width:calc(100vw - 24px);margin:18px auto;">',
        '  <div class="modal-content overflow-hidden rounded-2xl border-0 bg-slate-50 shadow-2xl" style="border-radius:24px;">',
        '    <div class="modal-header border-0 bg-gradient-to-l from-slate-900 via-indigo-900 to-violet-800 px-4 py-4 text-white sm:px-6">',
        '      <div class="flex w-full items-start justify-between gap-4">',
        '        <div class="flex min-w-0 items-center gap-3">',
        '          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/20 backdrop-blur"><i class="fa fa-sliders text-lg"></i></div>',
        '          <div class="min-w-0">',
        '            <h3 class="modal-title m-0 text-lg font-black tracking-tight text-white sm:text-xl">إدارة الغرفة</h3>',
        '            <p class="mt-1 mb-0 text-xs font-medium text-slate-200 sm:text-sm">واجهة حديثة ومنظمة لإعدادات الغرفة والصلاحيات والرسائل.</p>',
        '          </div>',
        '        </div>',
        '        <button type="button" class="room-admin-close inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40"><i class="fa fa-times"></i></button>',
        '      </div>',
        '    </div>',
        '    <div class="modal-body max-h-[78vh] overflow-y-auto bg-gradient-to-b from-slate-50 to-white px-3 py-3 sm:px-5 sm:py-5">',
        '      <div class="space-y-4 sm:space-y-5">',
        '        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">',
        '          <div class="mb-4 flex items-center justify-between gap-3">',
        '            <div><div class="text-sm font-black text-slate-900">بطاقة معلومات الغرفة</div><div class="mt-1 text-xs font-medium text-slate-500">تفاصيل مرتبة عن الهوية، المالك، والحالة العامة.</div></div>',
        '            <span class="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">معلومات أساسية</span>',
        '          </div>',
        '          <div class="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_.9fr]">',
        '            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">',
        '              <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">اسم الغرفة</span><input class="rtopic block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="text" placeholder="عنوان الغرفة" /></label>',
        '              <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><div class="mb-1 text-sm font-extrabold text-slate-700">نوع الغرفة</div><div class="room-admin-type text-sm font-black text-slate-800">غرفة عامة</div></div>',
        '              <label class="block sm:col-span-2"><span class="mb-2 block text-sm font-extrabold text-slate-700">وصف الغرفة</span><input class="rabout block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="text" placeholder="الوصف المختصر للغرفة" /></label>',
        '              <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">حجم الغرفة</span><input class="rmax block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="number" placeholder="من 2 إلى 40" min="2" max="40" /></label>',
        '              <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">عدد الإيكات المسموح بها للدخول</span><input class="rlike block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="number" placeholder="عدد ليكات الدخول" min="0" max="1000000000000" /></label>',
        '            </div>',
        '            <div class="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">',
        '              <div class="flex items-start justify-between gap-3"><div><div class="text-sm font-black text-slate-800">مظهر الغرفة</div><div class="mt-1 text-xs font-medium text-slate-500">الصورة واللون يعكسان هوية الغرفة داخل الواجهة.</div></div><span class="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700">مرئي</span></div>',
        '              <div class="mt-4 flex flex-col items-center gap-3 text-center">',
        '                <img class="picroom h-24 w-24 rounded-2xl border border-slate-200 bg-white object-cover p-1 shadow-sm" src="">',
        '                <div class="flex w-full flex-col gap-2">',
        '                  <button type="button" class="room-remove-image inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-extrabold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"><i class="fa fa-image"></i><span>إزالة الصورة</span></button>',
        '                  <label class="block text-right"><span class="mb-2 block text-sm font-extrabold text-slate-700">لون الغرفة</span><input type="color" class="color-input colorrooms block h-12 w-full rounded-2xl border border-slate-200 bg-white p-2 cursor-pointer" /></label>',
        '                </div>',
        '              </div>',
        '              <div class="mt-4 grid grid-cols-2 gap-2 text-xs font-bold text-slate-600">',
        '                <div class="rounded-xl border border-slate-200 bg-white px-3 py-2">الحالة: <span class="room-admin-state font-black text-slate-800">جاهزة</span></div>',
        '                <div class="rounded-xl border border-slate-200 bg-white px-3 py-2">النوع: <span class="room-admin-type font-black text-slate-800">غرفة عامة</span></div>',
        '                <div class="rounded-xl border border-slate-200 bg-white px-3 py-2">الزوار: <span class="room-admin-visitors font-black text-slate-800">0</span></div>',
        '                <div class="rounded-xl border border-slate-200 bg-white px-3 py-2">المالك: <span class="room-admin-owner font-black text-slate-800">system</span></div>',
        '              </div>',
        '            </div>',
        '          </div>',
        '        </div>',
        '        <div class="grid grid-cols-1 gap-4 xl:grid-cols-[1.05fr_.95fr]">',
        '          <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">',
        '            <div class="mb-4 flex items-center justify-between gap-3"><div><div class="text-sm font-black text-slate-900">إعدادات صلاحيات الرتب والمايك</div><div class="mt-1 text-xs font-medium text-slate-500">كل صف يعرض حالة استيج واحدة بشكل واضح ومتناسق.</div></div><span class="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700">صلاحيات مباشرة</span></div>',
        '            <div class="space-y-4">',
        '              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">عدد المايكات</span><input class="micnumber block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="number" placeholder="عدد المايكات" min="0" max="5" /></label>',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">كلمة المرور</span><input class="rpwd block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="password" placeholder="كلمة المرور" /></label>',
        '              </div>',
        '              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">',
        '                <label class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-extrabold text-slate-700"><input class="broadcast h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" type="checkbox" value="" /><span>تشغيل المايك</span></label>',
        '                <label class="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-extrabold text-slate-700"><input class="rdel h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" type="checkbox" value="" /><span>تثبيت الغرفة</span></label>',
        '              </div>',
        '              <div class="miclocks-wrap rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4">',
        '                <div class="mb-3 flex items-center justify-between gap-3"><div><div class="text-sm font-black text-slate-800">قسم صلاحيات الرتب</div><div class="mt-1 text-xs font-medium text-slate-500">إدارة حالة كل استيج داخل صف مستقل ومنظم.</div></div><span class="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold text-slate-600">مفتوح / مغلق</span></div>',
        '                <div class="space-y-2">',
        '                  <div class="miclock-row flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/40" data-slot="1"><div><div class="text-sm font-black text-slate-800">استيج 1</div><div class="text-xs font-medium text-slate-500">حالة المنصة الأولى</div></div><select class="miclock h-11 min-w-[120px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-extrabold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" data-slot="1"><option value="0">مفتوح</option><option value="1">مغلق</option></select></div>',
        '                  <div class="miclock-row flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/40" data-slot="2"><div><div class="text-sm font-black text-slate-800">استيج 2</div><div class="text-xs font-medium text-slate-500">حالة المنصة الثانية</div></div><select class="miclock h-11 min-w-[120px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-extrabold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" data-slot="2"><option value="0">مفتوح</option><option value="1">مغلق</option></select></div>',
        '                  <div class="miclock-row flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/40" data-slot="3"><div><div class="text-sm font-black text-slate-800">استيج 3</div><div class="text-xs font-medium text-slate-500">حالة المنصة الثالثة</div></div><select class="miclock h-11 min-w-[120px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-extrabold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" data-slot="3"><option value="0">مفتوح</option><option value="1">مغلق</option></select></div>',
        '                  <div class="miclock-row flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/40" data-slot="4"><div><div class="text-sm font-black text-slate-800">استيج 4</div><div class="text-xs font-medium text-slate-500">حالة المنصة الرابعة</div></div><select class="miclock h-11 min-w-[120px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-extrabold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" data-slot="4"><option value="0">مفتوح</option><option value="1">مغلق</option></select></div>',
        '                  <div class="miclock-row flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/40" data-slot="5"><div><div class="text-sm font-black text-slate-800">استيج 5</div><div class="text-xs font-medium text-slate-500">حالة المنصة الخامسة</div></div><select class="miclock h-11 min-w-[120px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-extrabold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" data-slot="5"><option value="0">مفتوح</option><option value="1">مغلق</option></select></div>',
        '                </div>',
        '              </div>',
        '              <div class="rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4">',
        '                <div class="mb-3 flex items-center justify-between gap-3"><div><div class="text-sm font-black text-slate-800">صلاحيات الرتب الحالية</div><div class="mt-1 text-xs font-medium text-slate-500">سيتم عرض القائمة الحالية هنا مع الحفاظ على نفس المنطق البرمجي.</div></div><span class="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold text-slate-600">قائمة ديناميكية</span></div>',
        '                <div id="ops" class="break min-h-[72px] rounded-2xl border border-dashed border-slate-300 bg-white p-3 text-right"></div>',
        '              </div>',
        '            </div>',
        '          </div>',
        '          <div class="space-y-4">',
        '            <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">',
        '              <div class="mb-4 flex items-center justify-between gap-3"><div><div class="text-sm font-black text-slate-900">قسم الرسائل والتنبيهات</div><div class="mt-1 text-xs font-medium text-slate-500">حقول موحدة للرسائل والشارة ونمط الإرسال.</div></div><span class="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">رسائل الغرفة</span></div>',
        '              <div class="space-y-4">',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">رسالة الترحيب والتشغيل</span><input class="rwelcome block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" type="text" placeholder="رسالة الترحيب" /></label>',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">اختيار العضو</span><select class="rowneruser block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"><option value="system">system</option></select></label>',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">الدور في الغرفة</span><select class="rbadgeid block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"><option value="">بدون شارة</option></select></label>',
        '                <label class="block"><span class="mb-2 block text-sm font-extrabold text-slate-700">الإرسال المحلي السريع</span><select class="rmessage-mode block h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"><option value="real">إرسال حقيقي من السيرفر</option><option value="local">إرسال محلي سريع ثم تأكيد</option></select></label>',
        '              </div>',
        '            </div>',
        '            <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">',
        '              <div class="mb-4 flex items-center justify-between gap-3"><div><div class="text-sm font-black text-slate-900">ملخص سريع</div><div class="mt-1 text-xs font-medium text-slate-500">مراجعة سريعة للمعلومات المهمة قبل الحفظ.</div></div><span class="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700">ملخص</span></div>',
        '              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">',
        '                <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-500">الحالة</div><div class="mt-1 room-admin-state text-sm font-black text-slate-800">جاهزة</div></div>',
        '                <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-500">صاحب الغرفة</div><div class="mt-1 room-admin-owner text-sm font-black text-slate-800">system</div></div>',
        '                <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-500">عدد الزوار</div><div class="mt-1 room-admin-visitors text-sm font-black text-slate-800">0</div></div>',
        '                <div class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-500">نوع الغرفة</div><div class="mt-1 room-admin-type text-sm font-black text-slate-800">غرفة عامة</div></div>',
        '              </div>',
        '            </div>',
        '          </div>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <div class="modal-footer flex flex-col-reverse gap-3 border-0 bg-white px-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">',
        '      <button type="button" class="rdelete inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 text-sm font-black text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-100"><i class="fa fa-trash"></i><span>حذف الغرفة</span></button>',
        '      <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">',
        '        <button type="button" class="room-admin-close inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-black text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-100"><i class="fa fa-times-circle-o"></i><span>إلغاء</span></button>',
        '        <button type="button" class="rmake inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-violet-600 to-indigo-600 px-5 text-sm font-black text-white shadow-lg shadow-indigo-200 transition hover:from-violet-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"><i class="fa fa-plus"></i><span>إنشاء الغرفة</span></button>',
        '        <button type="button" class="rsave inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-sky-600 to-indigo-600 px-5 text-sm font-black text-white shadow-lg shadow-sky-200 transition hover:from-sky-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"><i class="fa fa-save"></i><span>حفظ التعديلات</span></button>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join(""));
    modal.off("click.roomadmin").on("click.roomadmin", ".room-admin-close", function () {
        modal.modal("hide");
    }).on("click.roomadmin", ".room-remove-image", function () {
        removeimgroom();
    });
    return modal;
}
function getRoomAdminTypeLabel(room, ht) {
    if (room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1")) {
        return "غرفة مايكات";
    }
    if (ht && ht.find(".broadcast").prop("checked")) {
        return "غرفة مايكات";
    }
    return "غرفة عامة";
}
function syncRoomAdminSummary(ht, room, mode) {
    if (!ht || !ht.length) {
        return;
    }
    var roomObj = room || null;
    var roomId = roomObj && roomObj.id ? roomObj.id : (typeof myroom !== "undefined" ? myroom : "");
    var visitors = roomId ? (rusers(roomId) || []).length : 0;
    var ownerLabel = (ht.find(".rowneruser option:selected").text() || "system").trim() || "system";
    var stateLabel = mode === "create" ? "غرفة جديدة" : "جاهزة للتعديل";
    ht.find(".room-admin-owner").text(ownerLabel);
    ht.find(".room-admin-visitors").text(String(visitors));
    ht.find(".room-admin-type").text(getRoomAdminTypeLabel(roomObj, ht));
    ht.find(".room-admin-state").text(stateLabel);
}
function bindRoomAdminSummary(ht, room, mode) {
    if (!ht || !ht.length) {
        return;
    }
    ht.off(".roomadminsummary");
    ht.on("input.roomadminsummary change.roomadminsummary", ".rtopic,.rabout,.rmax,.rlike,.micnumber,.broadcast,.rowneruser,.rmessage-mode", function () {
        syncRoomAdminSummary(ht, room, mode);
    });
    syncRoomAdminSummary(ht, room, mode);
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
    var ht = ensureRoomAdminModalLayout();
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
    ensureRoomWelcomeHelp(ht);
    ht.find(".rmax").val("");
    ht.find(".rlike").val("");
    ht.find(".micnumber").val("");
    populateRoomOwnerSelect(ht, null, "system");
    populateRoomBadgeSelect(ht, "");
    ht.find(".rmessage-mode").val("real");
    loadRoomBadgesCatalog(function () {
        populateRoomBadgeSelect(ht, "");
        syncRoomAdminSummary(ht, null, "create");
        renderRoomAdminAssignments(ht, null);
    });
    ht.find(".rdel").prop("checked", false).parent().show();
    ht.find(".broadcast").prop("checked", false).parent().show();
    applyMicLocksToForm(ht, null);
    ht.find(".micnumber, .broadcast").off(".miclocks").on("input.miclocks change.miclocks", function () {
        refreshMicLocksFormVisibility(ht);
    });
    refreshMicLocksFormVisibility(ht);
    bindRoomAdminSummary(ht, null, "create");
    renderRoomAdminAssignments(ht, null);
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
            message_mode: normalizeRoomMessageModeForForm(ht.find(".rmessage-mode").val()),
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
    var ht = ensureRoomAdminModalLayout();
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
            message_mode: normalizeRoomMessageModeForForm(ht.find(".rmessage-mode").val()),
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
    ensureRoomWelcomeHelp(ht);
    ht.find(".broadcast").prop("checked", r.broadcast);
    ht.find(".rmessage-mode").val(normalizeRoomMessageModeForForm(r.message_mode));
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
        syncRoomAdminSummary(ht, r, "edit");
        renderRoomAdminAssignments(ht, r);
    });
    ht.find(".picroom").attr("onclick", "sendpicroom('" + r.id + "');");
    ht.find(".rmake").hide();
    ht.find(".rdel").parent().hide();
    bindRoomAdminSummary(ht, r, "edit");
    renderRoomAdminAssignments(ht, r);
    send("ops", {});
}
window.__appRealRoomUsers = rusers;
window.__appRealNormalizeMicLocksForForm = normalizeMicLocksForForm;
window.__appRealReadMicLocksFromForm = readMicLocksFromForm;
window.__appRealApplyMicLocksToForm = applyMicLocksToForm;
window.__appRealRefreshMicLocksFormVisibility = refreshMicLocksFormVisibility;
window.__appRealParseRoomOwnerMetaForForm = parseRoomOwnerMetaForForm;
window.__appRealGetOwnerBadgeIdFromForm = getOwnerBadgeIdFromForm;
window.__appRealSetOwnerBadgeIdToForm = setOwnerBadgeIdToForm;
window.__appRealLoadRoomBadgesCatalog = loadRoomBadgesCatalog;
window.__appRealPopulateRoomBadgeSelect = populateRoomBadgeSelect;
window.__appRealPopulateRoomOwnerSelect = populateRoomOwnerSelect;
window.__appRealChangePassword = ChangePassword;
window.__appRealOpenCreateRoom = mkr;
window.__appRealOpenStoriesViewers = mkr2;
window.__appRealRemoveRoomImage = removeimgroom;
window.__appRealEditRoom = redit;
window.mkr = mkr;
window.mkr2 = mkr2;
window.redit = redit;
window.removeimgroom = removeimgroom;
window.ChangePassword = ChangePassword;
window.__appRoomAdminReady = true;
})();
