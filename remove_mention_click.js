const fs = require("fs");
let content = fs.readFileSync("public/js/app-message-render.js", "utf8");

content = content.replace(/ctx\.msgTopicEl\.setAttribute\("onclick", "return insertRoomMentionFromMessage\(this\);"\);\s*/g, "");

fs.writeFileSync("public/js/app-message-render.js", content, "utf8");
console.log("Removed onclick from message topic.");

let contentApp = fs.readFileSync("public/js/app.js", "utf8");
contentApp = contentApp.replace(/function addRoomMentionToComposer[\s\S]*?function replaymsg/g, "function replaymsg");
fs.writeFileSync("public/js/app.js", contentApp, "utf8");
console.log("Removed addRoomMentionToComposer from app.js.");

