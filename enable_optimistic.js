const fs = require("fs");
let content = fs.readFileSync("public/js/app-send-room.js", "utf8");

content = content.replace(/function shouldUseOptimisticRoomEcho\(roomId\) \{[\s\S]*?return getCurrentRoomMessageMode\(roomId\) === "local";\s*\}/, "function shouldUseOptimisticRoomEcho(roomId) {\n    return true;\n}");

fs.writeFileSync("public/js/app-send-room.js", content, "utf8");
console.log("Enabled optimistic echo globally.");
