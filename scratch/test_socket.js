const io = require("socket.io-client");

console.log("Attempting to connect to http://localhost:3002/carrom");
const socket = io("http://localhost:3002/carrom", {
    transports: ["websocket"],
    reconnection: false
});

socket.on("connect", () => {
    console.log("Successfully connected to /carrom namespace!");
    socket.disconnect();
    process.exit(0);
});

socket.on("connect_error", (err) => {
    console.error("Connection error:", err.message);
    process.exit(1);
});

socket.on("disconnect", (reason) => {
    console.log("Disconnected:", reason);
});
