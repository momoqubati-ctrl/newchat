const fs = require('fs');
let content = fs.readFileSync('public/js/app.js', 'utf8');

// Replace comparePresenceUserNodes
content = content.replace(
    /function comparePresenceUserNodes\(a, b\) \{[\s\S]*?return String\(as\.id \|\| ""\)\.localeCompare\(String\(bs\.id \|\| ""\)\);\s*\}/,
    `var _arCollator = (typeof Intl !== "undefined" && Intl.Collator) ? new Intl.Collator("ar") : null;
function comparePresenceUserNodes(a, b) {
    var as = a.snapshot || getPresenceNodeSortSnapshot(a);
    var bs = b.snapshot || getPresenceNodeSortSnapshot(b);
    if (as.group !== bs.group) {
        return bs.group - as.group;
    }
    if (as.rank !== bs.rank) {
        return bs.rank - as.rank;
    }
    if (as.registered !== bs.registered) {
        return bs.registered - as.registered;
    }
    if (as.roomTopic !== bs.roomTopic) {
        return _arCollator ? _arCollator.compare(String(as.roomTopic || ""), String(bs.roomTopic || "")) : String(as.roomTopic || "").localeCompare(String(bs.roomTopic || ""), "ar");
    }
    if (as.topic !== bs.topic) {
        return _arCollator ? _arCollator.compare(String(as.topic || ""), String(bs.topic || "")) : String(as.topic || "").localeCompare(String(bs.topic || ""), "ar");
    }
    if (as.metaTs !== bs.metaTs) {
        return bs.metaTs - as.metaTs;
    }
    return String(as.id || "").localeCompare(String(bs.id || ""));
}`
);

// Replace buildUsersSortSignature
content = content.replace(
    /function buildUsersSortSignature\(\) \{[\s\S]*?return parts\.join\("\|"\);\s*\}/,
    `function buildUsersSortSignature(nodesMap) {
    var parts = [];
    $("#users").find(".uzr").each(function () {
        var snapshot = (nodesMap && nodesMap.has(this)) ? nodesMap.get(this) : getPresenceNodeSortSnapshot(this);
        parts.push(buildPresenceNodeSortSignature(snapshot));
    });
    return parts.join("|");
}`
);

// Replace sortUsersListIfNeeded
content = content.replace(
    /function sortUsersListIfNeeded\(forceSort\) \{[\s\S]*?lastUsersSortSignature = buildUsersSortSignature\(\);\s*\}/,
    `function sortUsersListIfNeeded(forceSort) {
    var usersRoot = $("#users");
    if (!usersRoot.length) {
        return;
    }
    var usersMap = Object.create(null);
    for (var i = 0, len = users.length; i < len; i++) {
        var u = users[i];
        if (u && u.id) {
            usersMap[u.id] = u;
        }
    }
    var originalGetUser = window.getuser;
    window.getuser = function(uid) {
        return usersMap[uid] || null;
    };
    var nodes = usersRoot.find(".uzr").get();
    var nodeSnapshots = new Map();
    for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        nodeSnapshots.set(node, getPresenceNodeSortSnapshot(node));
    }
    var nextSignature = "";
    if (forceSort !== true) {
        nextSignature = buildUsersSortSignature(nodeSnapshots);
        if (nextSignature === lastUsersSortSignature) {
            window.getuser = originalGetUser;
            return;
        }
    }
    var mapped = nodes.map(function(node) {
        return { node: node, snapshot: nodeSnapshots.get(node) };
    });
    mapped.sort(comparePresenceUserNodes);
    var fragment = document.createDocumentFragment();
    for (var k = 0; k < mapped.length; k++) {
        fragment.appendChild(mapped[k].node);
    }
    usersRoot[0].appendChild(fragment);
    if (forceSort === true) {
        lastUsersSortSignature = buildUsersSortSignature(nodeSnapshots);
    } else {
        lastUsersSortSignature = nextSignature;
    }
    window.getuser = originalGetUser;
}`
);

fs.writeFileSync('public/js/app.js', content, 'utf8');
console.log('Patched sorting functions.');
