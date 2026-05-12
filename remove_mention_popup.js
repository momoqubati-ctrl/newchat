const fs = require("fs");
let content = fs.readFileSync("public/js/app.js", "utf8");

// We'll replace the block from ensureRoomMentionSuggestionsBox up to replaymsg with just the insertRoomMentionFromMessage stuff.
// Or we can just use regex to remove the specific functions.

content = content.replace(/function ensureRoomMentionSuggestionsBox\(\) \{[\s\S]*?function addRoomMentionToComposer/g, "function addRoomMentionToComposer");

content = content.replace(/\/\/ Debounced mention suggestions[\s\S]*?function replaymsg/g, "function replaymsg");

fs.writeFileSync("public/js/app.js", content, "utf8");
console.log("Removed mention suggestions popup.");
