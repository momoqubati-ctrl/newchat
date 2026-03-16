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
    var wrap = $('<div class="room-welcome-help" style="margin-top:8px;direction:rtl;text-align:right;font-size:12px;line-height:1.8;"></div>');
    wrap.append('<div style="color:#1f4e79;font-weight:bold;margin-bottom:4px;">المتغيرات المدعومة: <span style="color:#444;font-weight:normal;">{user} {username} {room} {room_id} {rank} {type} {visits}</span></div>');
    wrap.append('<div style="color:#666;margin-bottom:6px;">اضغط على أي قالب لإدخاله داخل رسالة الترحيب، ويمكنك تعديله بعد ذلك كما تريد.</div>');
    var actions = $('<div style="display:flex;flex-wrap:wrap;gap:4px;"></div>');
    $.each(getRoomWelcomeTemplateExamples(), function (_, example) {
        var btn = $('<button type="button" class="btn btn-xs btn-primary"></button>');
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
    ensureRoomWelcomeHelp(ht);
    ht.find(".rmax").val("");
    ht.find(".rlike").val("");
    ht.find(".micnumber").val("");
    populateRoomOwnerSelect(ht, null, "system");
    populateRoomBadgeSelect(ht, "");
    ht.find(".rmessage-mode").val("real");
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
    });
    ht.find(".picroom").attr("onclick", "sendpicroom('" + r.id + "');");
    ht.find(".rmake").hide();
    ht.find(".rdel").parent().hide();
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
