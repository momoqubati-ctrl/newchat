const fs = require("fs");
let content = fs.readFileSync("public/js/app-send-room.js", "utf8");

content = content.replace(/function shouldUseOptimisticRoomEcho\(roomId\) \{\n    return true;\n\}/, `function shouldUseOptimisticRoomEcho(roomId) {\n    return getCurrentRoomMessageMode(roomId) === "local";\n}`);

fs.writeFileSync("public/js/app-send-room.js", content, "utf8");
console.log("Reverted optimistic echo.");
