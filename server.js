const express = require("express");
const path = require("path");
const multer = require("multer");
const fs = require("fs");
const { Jimp } = require("jimp");
const passwordHash = require("password-hash");
const cp = require("child_process");
const crypto = require("crypto");
const { monitorEventLoopDelay } = require("perf_hooks");
const app = express();
app.set("trust proxy", true);
const options = {
    key: fs.readFileSync("key.pem"),
    cert: fs.readFileSync("cert.pem"),
};
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
    transports: ["websocket"],
    allowUpgrades: false,
    pingInterval: 25000,
    pingTimeout: 60000,
    maxHttpBufferSize: 1e6
});
const isPowers = require("./powers");
const NoNames = require("./names");
const Config = require("./config");
const cors = require("cors");
const compression = require("compression");
const AppDataBase = require("./database/database");
const EnsureIndexes = require("./database/ensure-indexes");
const GetBots = require("./router/bots_list");
const GetBand = require("./router/ban_list");
const GetBsb = require("./router/bsb_list");
const GetOwner = require("./router/owners");
const GetSite = require("./router/site_list");
const GetUsers = require("./router/users_list");
const GetRooms = require("./router/rooms_list");
const GetRoomWelcomeVisits = require("./router/room_welcome_visits_list");
const GetLogs = require("./router/logs_list");
const GetNames = require("./router/names_list");
const GetSetting = require("./router/settings");
const GetPowers = require("./router/powers_list");
const GetSub = require("./router/subscribe_list");
const GetCuts = require("./router/cut_list");
const GetHosts = require("./router/host_list");
const GetHistLetter = require("./router/histletter_list");
const GetNoText = require("./router/notext_list");
const GetBars = require("./router/bars_list");
const GetIntroMsg = require("./router/intromsg_list");
const GetStats = require("./router/state_list");
const GetStorie = require("./router/storie_list");
const GetStorieView=require("./router/storie_view");
const GetTop10wall= require("./router/top10wall");
const CoinLedgerRepoClass = require("./router/coin_ledger_list");
const GiftNotificationsRepoClass = require("./router/gift_notifications_list");
const SiteMasterWalletRepoClass = require("./router/site_master_wallet_list");
const SiteMasterWalletLedgerRepoClass = require("./router/site_master_wallet_ledger_list");
const AgentsRepoClass = require("./router/agents_list");
const AgentWalletsRepoClass = require("./router/agent_wallets_list");
const AgentWalletLedgerRepoClass = require("./router/agent_wallet_ledger_list");
const OwnerAgentTransfersRepoClass = require("./router/owner_agent_transfers_list");
const CoinPackagesRepoClass = require("./router/coin_packages_list");
const TopupOrdersRepoClass = require("./router/topup_orders_list");
const TopupOrderEventsRepoClass = require("./router/topup_order_events_list");
const AgentPaymentMethodsRepoClass = require("./router/agent_payment_methods_list");
const db = new AppDataBase();
const DbIndexEnsurer = new EnsureIndexes(db);
const BotsRepo = new GetBots(db);
const HostRepo = new GetHosts(db);
const BandRepo = new GetBand(db);
const SubRepo = new GetSub(db);
const OwnerRepo = new GetOwner(db);
const SiteRepo = new GetSite(db);
const BsbRepo = new GetBsb(db);
const UsersRepo = new GetUsers(db);
const SettingRepo = new GetSetting(db);
const PowersRepo = new GetPowers(db);
const RoomsRepo = new GetRooms(db);
const RoomWelcomeVisitsRepo = new GetRoomWelcomeVisits(db);
const LogsRepo = new GetLogs(db);
const NamesRepo = new GetNames(db);
const CutsRepo = new GetCuts(db);
const NotextRepo = new GetNoText(db);
const BarsRepo = new GetBars(db);
const HistLetterRepo = new GetHistLetter(db);
const IntroRepo = new GetIntroMsg(db);
const StateRepo = new GetStats(db);
const StorieRep = new GetStorie(db);
const GetStorieViewRepo = new GetStorieView(db);
const Top10wallRepo = new GetTop10wall(db);
const CoinLedgerRepo = new CoinLedgerRepoClass(db);
const GiftNotificationsRepo = new GiftNotificationsRepoClass(db);
const SiteMasterWalletRepo = new SiteMasterWalletRepoClass(db);
const SiteMasterWalletLedgerRepo = new SiteMasterWalletLedgerRepoClass(db);
const AgentsRepo = new AgentsRepoClass(db);
const AgentWalletsRepo = new AgentWalletsRepoClass(db);
const AgentWalletLedgerRepo = new AgentWalletLedgerRepoClass(db);
const OwnerAgentTransfersRepo = new OwnerAgentTransfersRepoClass(db);
const CoinPackagesRepo = new CoinPackagesRepoClass(db);
const TopupOrdersRepo = new TopupOrdersRepoClass(db);
const TopupOrderEventsRepo = new TopupOrderEventsRepoClass(db);
const AgentPaymentMethodsRepo = new AgentPaymentMethodsRepoClass(db);

const myDate = new Date();
const PORT = process.env.PORT || Config.Port;
const SECRET_COINS_KEY = String(process.env.SECRET_COINS_KEY || Config.SecretCoinsKey || "").trim();
const SECRET_COINS_ENABLED = SECRET_COINS_KEY && SECRET_COINS_KEY !== "CHANGE_THIS_TO_A_LONG_RANDOM_SECRET";
const SECRET_COINS_PATH = "/_coins_" + crypto.createHash("sha256").update(SECRET_COINS_KEY || "disabled").digest("hex").slice(0, 20);
const SECRET_COINS_API_PATH = SECRET_COINS_PATH + ".nd";
const REDIS_URL = String(process.env.REDIS_URL || "").trim();
const SHARED_STATE_ENABLED = !!REDIS_URL;
const SOCKET_REDIS_ENABLED = /^(1|true|yes)$/i.test(String(process.env.SOCKET_REDIS_ENABLED || ""));
const SOCKET_REDIS_REQUESTS_TIMEOUT = Math.max(2000, parseInt(process.env.SOCKET_REDIS_REQUESTS_TIMEOUT || "5000", 10) || 5000);
const SOCKET_REDIS_SPECIFIC_CHANNEL = !/^(0|false|no)$/i.test(String(process.env.SOCKET_REDIS_SPECIFIC_CHANNEL || "1"));
const LOGIN_ONLINE_PREVIEW_LIMIT = Math.max(10, parseInt(process.env.LOGIN_ONLINE_PREVIEW_LIMIT || "40", 10) || 40);
const CHAT_HISTORY_REDIS_LIMIT = Math.max(10, parseInt(process.env.CHAT_HISTORY_REDIS_LIMIT || "60", 10) || 60);
const CHAT_HISTORY_REDIS_TTL_SEC = Math.max(300, parseInt(process.env.CHAT_HISTORY_REDIS_TTL_SEC || "21600", 10) || 21600);
const TYPING_THROTTLE_MS = Math.max(250, parseInt(process.env.TYPING_THROTTLE_MS || "900", 10) || 900);
const SOCKET_DIAG_ENABLED = /^(1|true|yes)$/i.test(String(process.env.SOCKET_DIAG_ENABLED || ""));
const SOCKET_DIAG_INTERVAL_MS = Math.max(5000, parseInt(process.env.SOCKET_DIAG_INTERVAL_MS || "10000", 10) || 10000);
const PRESENCE_TRACE_ENABLED = /^(1|true|yes)$/i.test(String(process.env.PRESENCE_TRACE || ""));
const PRESENCE_TRACE_MATCH = String(process.env.PRESENCE_TRACE_MATCH || "").trim().toLowerCase();
const SECRET_COINS_SESSION_TTL_MS = 10 * 60 * 1000;
const SecretCoinsSessions = new Map();
const AGENT_PANEL_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const AGENT_PANEL_SESSION_SECRET = crypto
    .createHash("sha256")
    .update([
        SECRET_COINS_KEY,
        String(Config.SecretCoinsKey || ""),
        String(Config.LiveKitApiSecret || ""),
        String(Config.PassowrdOwner || ""),
        String(Config.PassowrdOwner1 || ""),
        String(Config.DBDB || ""),
        String(Config.UserDB || "")
    ].filter(Boolean).join("|") || "agent-panel-session")
    .digest("hex");
const SITE_MASTER_WALLET_SITE_ID = 1;
const GIFT_RATE_LIMIT_WINDOW_MS = 15 * 1000;
const GIFT_RATE_LIMIT_MAX = 6;
const GIFT_IDEMPOTENCY_TTL_MS = 60 * 1000;
const GiftRateBuckets = new Map();
const GiftIdempotencyStore = new Map();
const SITE_RUNTIME_SHARED_ID = "site:1";
const SITE_RUNTIME_SYNC_INTERVAL_MS = 2000;
const AUTO_CACHE_MAINTENANCE_ENABLED = !/^(0|false|no)$/i.test(String(process.env.AUTO_CACHE_MAINTENANCE_ENABLED || "1"));
const AUTO_CACHE_PRUNE_INTERVAL_MS = Math.max(30000, parseInt(process.env.AUTO_CACHE_PRUNE_INTERVAL_MS || "120000", 10) || 120000);
const AUTO_CACHE_WARMUP_INTERVAL_MS = Math.max(120000, parseInt(process.env.AUTO_CACHE_WARMUP_INTERVAL_MS || "900000", 10) || 900000);
const AUTO_CACHE_WARMUP_STARTUP_DELAY_MS = Math.max(5000, parseInt(process.env.AUTO_CACHE_WARMUP_STARTUP_DELAY_MS || "20000", 10) || 20000);
const AUTO_CACHE_TIMER_JITTER_MS = Math.max(0, parseInt(process.env.AUTO_CACHE_TIMER_JITTER_MS || "15000", 10) || 15000);
const AUTO_CACHE_WARMUP_MAX_HOSTS = Math.max(1, parseInt(process.env.AUTO_CACHE_WARMUP_MAX_HOSTS || "3", 10) || 3);
const AccountUserName = String(process.env.SYSTEM_ACCOUNT_USERNAME || Config.SystemAccountUserName || "").trim();
const AccountPassword = String(process.env.SYSTEM_ACCOUNT_PASSWORD || Config.SystemAccountPassword || "").trim();
const AccountUserName1 = String(process.env.SYSTEM_ACCOUNT2_USERNAME || Config.SystemAccountUserName1 || "").trim();
const AccountPassword1 = String(process.env.SYSTEM_ACCOUNT2_PASSWORD || Config.SystemAccountPassword1 || "").trim();
var isVPN = false;
var istime;
var islaod;
var BarFix = false;
var Offline = false;
var cooment = false;
var isbannerdone = false;
var isrc = true;
var isrcs = false;
var room1 = null;
var room2 = null;
const OWNER_RUNTIME_SHARED_ID = "global";
const OWNER_RUNTIME_SYNC_INTERVAL_MS = 2000;
let OwnerRuntimeState = {
    bars: false,
    offline: false,
    cooment: false,
    isbanner: false,
    rc: true,
    vpn: false,
    tv: "",
    maxRep: 3,
    room: "D8D8A9A9C00",
    datafinish: new Date(),
    updatedAt: 0
};
var UsersList = [];
var PeerRoom = {};
var PeerRoomLocks = {};
var PeerRoomMuted = {};
const MIC_SLOT_COUNT = 5;
const PM_CALL_LOCK_TTL_MS = 15 * 60 * 1000;
const PM_CALL_BUSY_STATES = {
    pending: 1,
    incoming: 1,
    connecting: 1,
    active: 1
};
var PmCallPresence = {};
const BrbGames = {};
const CapitalsGames = {};
const CompetitionHints = Object.create(null);
const CarromGames = {};
const CARROM_BOARD_SIZE = 620;
const CARROM_OUTER_MARGIN = 78;
const CARROM_PLAY_MIN = CARROM_OUTER_MARGIN + 18;
const CARROM_PLAY_MAX = CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - 18;
const CARROM_BASELINE_OFFSET = 88;
const CARROM_POCKET_RADIUS = 24;
const CARROM_POCKET_CAPTURE_RADIUS = 28;
const CARROM_POCKET_FUNNEL_RADIUS = 52;
const CARROM_MAX_SCORE = 8;
var IsTV = "";
var MaxRep = 3;
var ListBand = [];
var ListHost = [];
var ListIPAll = [];
var hostname = "";
var ListIP = [];
var isUserEntred = []
const HOME_PAGE_CACHE_TTL_MS = Math.max(5000, parseInt(process.env.HOME_PAGE_CACHE_TTL_MS || "60000", 10) || 60000);
const HOME_HTML_CACHE_TTL_MS = Math.max(5000, parseInt(process.env.HOME_HTML_CACHE_TTL_MS || "30000", 10) || 30000);
const HOME_PAGE_STALE_TTL_MS = Math.max(HOME_PAGE_CACHE_TTL_MS, parseInt(process.env.HOME_PAGE_STALE_TTL_MS || "180000", 10) || 180000);
const HOME_HTML_STALE_TTL_MS = Math.max(HOME_HTML_CACHE_TTL_MS, parseInt(process.env.HOME_HTML_STALE_TTL_MS || "120000", 10) || 120000);
const SITE_SCRIPT_CACHE_TTL_MS = Math.max(5000, parseInt(process.env.SITE_SCRIPT_CACHE_TTL_MS || "60000", 10) || 60000);
const API_SHORT_CACHE_TTL_MS = Math.max(1000, parseInt(process.env.API_SHORT_CACHE_TTL_MS || "8000", 10) || 8000);
const ONLINE_COUNT_CACHE_TTL_MS = Math.max(500, parseInt(process.env.ONLINE_COUNT_CACHE_TTL_MS || "2000", 10) || 2000);
const HomePageRenderCache = new Map();
const HomePageHtmlCache = new Map();
let InternalCacheTelemetry = {
    lastWarmupAt: 0,
    lastPurgeAt: 0
};
const SiteScriptCache = new Map();
const ApiResponseCache = new Map();
const HomePageHtmlInflight = new Map();
const HomePageBaseInflight = new Map();
let EntrySlidesCache = { expiresAt: 0, data: [] };
let PublicOnlineCountCache = { expiresAt: 0, value: 0 };
let HostEnsureState = { lastRunAt: 0, pending: false };
let SharedStateRedisClient = null;
let BotTalkLoopState = {
    active: false,
    message: "منورين",
    intervalMs: 5000,
    staggerMs: 1000,
    timers: new Map()
};

function normalizeBrbText(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
}

function getOnlineIndexBySocketId(socketId) {
    return online.findIndex((x) => x.id == socketId);
}

function buildSenderMessageBase(user, socketId) {
    return {
        bg: user.bg,
        mcol: user.mcol,
        pic: user.pic,
        topic: String(user.topic || "").split("<").join("&#x3C;"),
        ucol: user.ucol,
        uid: socketId
    };
}

function buildFilterActorMeta(user, extra) {
    const sourceUser = user || {};
    const actorTopic = String(
        sourceUser.topic ||
        sourceUser.username ||
        sourceUser.idreg ||
        "غير معروف"
    ).split("<").join("&#x3C;");
    const actorIp = String(sourceUser.ip || "");
    return Object.assign({
        topic: actorTopic,
        ip: actorIp
    }, extra || {});
}

async function getTalkingBotTargets() {
    const distributedBots = await getDistributedVirtualPresenceMap().catch(() => ({}));
    return Object.keys(distributedBots).map(function (id) {
        return distributedBots[id];
    }).filter(function (row) {
        return row && row.id && row.islogin === "بوت" && row.roomid;
    }).sort(function (a, b) {
        return String(a.id || "").localeCompare(String(b.id || ""));
    });
}

function emitBotTalkMessage(botRow, messageText) {
    if (!botRow || !botRow.id || !botRow.roomid) {
        return false;
    }
    io.to(String(botRow.roomid)).emit("msg", {
        cmd: "msg",
        data: {
            bg: botRow.bg,
            mi: stringGen(10),
            mcol: botRow.mcol,
            uid: botRow.id,
            msg: ektisara(String(messageText || "منورين").slice(0, walllikes.lengthMsgRoom)),
            pic: botRow.pic,
            topic: String(botRow.topic || "").split("<").join("&#x3C;"),
            ucol: botRow.ucol
        }
    });
    return true;
}

function stopBotTalkLoop() {
    BotTalkLoopState.active = false;
    if (BotTalkLoopState.timers && typeof BotTalkLoopState.timers.forEach === "function") {
        BotTalkLoopState.timers.forEach(function (handles) {
            if (handles && handles.initial) {
                clearTimeout(handles.initial);
            }
            if (handles && handles.repeat) {
                clearInterval(handles.repeat);
            }
        });
    }
    BotTalkLoopState.timers = new Map();
}

function startBotTalkLoop(messageText, intervalMs) {
    BotTalkLoopState.active = true;
    BotTalkLoopState.message = String(messageText || "منورين").trim() || "منورين";
    BotTalkLoopState.intervalMs = Math.max(1000, parseInt(intervalMs, 10) || 5000);
    BotTalkLoopState.staggerMs = 1000;
    if (BotTalkLoopState.timers && typeof BotTalkLoopState.timers.forEach === "function") {
        BotTalkLoopState.timers.forEach(function (handles) {
            if (handles && handles.initial) {
                clearTimeout(handles.initial);
            }
            if (handles && handles.repeat) {
                clearInterval(handles.repeat);
            }
        });
    }
    BotTalkLoopState.timers = new Map();
    getTalkingBotTargets().then(function (bots) {
        if (!BotTalkLoopState.active || !Array.isArray(bots) || !bots.length) {
            return;
        }
        bots.forEach(function (botRow, index) {
            if (!botRow || !botRow.id) {
                return;
            }
            const initialDelay = Math.max(0, index * BotTalkLoopState.staggerMs);
            const handles = { initial: null, repeat: null };
            handles.initial = setTimeout(function () {
                if (!BotTalkLoopState.active) {
                    return;
                }
                emitBotTalkMessage(botRow, BotTalkLoopState.message);
                handles.repeat = setInterval(function () {
                    if (!BotTalkLoopState.active) {
                        return;
                    }
                    emitBotTalkMessage(botRow, BotTalkLoopState.message);
                }, BotTalkLoopState.intervalMs);
            }, initialDelay);
            BotTalkLoopState.timers.set(String(botRow.id), handles);
        });
    }).catch(() => {});
}

function buildWallTextMessage(rawMsg, link, limit) {
    const safeText = ektisara(String(rawMsg || "").slice(0, limit));
    if (safeText) {
        return safeText;
    }
    if (link) {
        return " <a href=" + link + ' target="_blank"  class="uplink">' + link + "</a>";
    }
    return "";
}

function buildWallCardMessage(rawMsg, link, limit) {
    return "<div class'ssss' style='padding: 0px;width: 100%;color: rgb(0, 0, 0);border: 1px solid #ddd !important;border-radius: 19px !important;background: #f3f3f3 !important;padding: 10px !important;text-align: center;'>" + "<a href=" + link + ' target="_blank"  class="uplink">' + link + "</a>" + "<br/>" + ektisara(String(rawMsg || "").slice(0, limit)) + "</div>";
}

function getWallPostCooldownMinutes() {
    return Math.max(0, parseInt(SiteSetting && SiteSetting["wallminutes"], 10) || 0);
}
function normalizeRoomMessageMode(mode) {
    return String(mode || "").toLowerCase() === "local" ? "local" : "real";
}

function compactMessageData(data) {
    const source = data && typeof data === "object" ? data : {};
    const compacted = {};
    Object.keys(source).forEach((key) => {
        const value = source[key];
        if (value === undefined || value === null) {
            return;
        }
        if ((key === "_cid" || key === "reply" || key === "class") && value === "") {
            return;
        }
        if ((key === "_cts" || key === "_sts") && !value) {
            return;
        }
        if ((key === "bg" || key === "mcol" || key === "ucol") && value === "") {
            return;
        }
        compacted[key] = value;
    });
    return compacted;
}

function emitSocketMessage(target, cmd, data) {
    if (!target || typeof target.emit !== "function") {
        return null;
    }
    const payload = compactMessageData(data);
    target.emit("msg", { cmd: cmd, data: payload });
    return payload;
}

function emitToSocketId(socketId, eventName, payload) {
    const targetId = String(socketId || "").trim();
    if (!targetId) {
        return;
    }
    io.to(targetId).emit(eventName, payload);
}

function emitDirectMsg(socketId, cmd, data) {
    emitToSocketId(socketId, "msg", {
        cmd: cmd,
        data: data
    });
}
async function fetchClusterSocketsById(socketId) {
    const targetId = String(socketId || "").trim();
    if (!targetId || !io || typeof io.in !== "function") {
        return [];
    }
    try {
        return await io.in(targetId).fetchSockets();
    } catch (error) {
        return [];
    }
}
async function disconnectClusterSocket(socketId, closeTransport) {
    const sockets = await fetchClusterSocketsById(socketId);
    if (!sockets.length) {
        return false;
    }
    await Promise.all(sockets.map(async function (sock) {
        if (sock && typeof sock.disconnect === "function") {
            try {
                await sock.disconnect(closeTransport !== false);
            } catch (error) {}
        }
    }));
    return true;
}

function buildSessionReplacedClientScript() {
    return 'window.onbeforeunload = null;'
        + 'try{window.__skipSocketReconnectOnce=true;cpend=false;myid=null;token=\"\";}catch(e){}'
        + 'try{if(socket&&typeof socket.disconnect===\"function\"){socket.disconnect();}}catch(e){}'
        + 'try{window.location.replace(\"/?session_replaced=1&ts=\"+Date.now());}catch(e2){window.location.href=\"/?session_replaced=1&ts=\"+Date.now();}';
}

function forceRefreshClusterSocketSession(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return;
    }
    emitDirectMsg(safeId, "ev", buildSessionReplacedClientScript());
    setTimeout(function () {
        disconnectClusterSocket(safeId, true).catch(() => {});
    }, 180);
}

async function forceClusterSocketLeaveRoom(socketId, roomId) {
    const safeRoomId = String(roomId || "").trim();
    if (!safeRoomId) {
        return false;
    }
    const sockets = await fetchClusterSocketsById(socketId);
    if (!sockets.length) {
        return false;
    }
    await Promise.all(sockets.map(async function (sock) {
        if (sock && typeof sock.leave === "function") {
            try {
                await sock.leave(safeRoomId);
            } catch (error) {}
        }
    }));
    return true;
}
function getSocketUserSnapshot(socketId) {
    const targetId = String(socketId || "").trim();
    if (!targetId) {
        return null;
    }
    if (UserInfo && UserInfo[targetId]) {
        return UserInfo[targetId];
    }
    const onlineIndex = getOnlineIndexBySocketIdCached(targetId, true);
    if (onlineIndex !== -1 && online[onlineIndex]) {
        return online[onlineIndex];
    }
    return null;
}
function isSocketUserOffline(socketId) {
    const targetUser = getSocketUserSnapshot(socketId);
    if (!targetUser) {
        return true;
    }
    return targetUser.offline === true;
}

function getChatHistoryRedisKey(scope, targetId) {
    return "alhawia:chat:" + String(scope || "room").trim() + ":" + String(targetId || "global").trim();
}

async function cacheRecentChatMessage(scope, targetId, payload) {
    if (!SharedStateRedisClient || CHAT_HISTORY_REDIS_LIMIT <= 0) {
        return false;
    }
    try {
        const key = getChatHistoryRedisKey(scope, targetId);
        const serialized = JSON.stringify({
            ts: Date.now(),
            data: compactMessageData(payload)
        });
        const pipeline = SharedStateRedisClient.multi();
        pipeline.lPush(key, serialized);
        pipeline.lTrim(key, 0, CHAT_HISTORY_REDIS_LIMIT - 1);
        pipeline.expire(key, CHAT_HISTORY_REDIS_TTL_SEC);
        await pipeline.exec();
        return true;
    } catch (error) {
        console.log("[STATE-REDIS] chat history set failed:", error && error.message ? error.message : error);
        return false;
    }
}

function queueRecentChatMessageCache(scope, targetId, payload) {
    cacheRecentChatMessage(scope, targetId, payload).catch(() => {});
}

function getLikeStateCount(likesPayload, stateValue) {
    const targetState = parseInt(stateValue, 10) || 0;
    let list = [];
    if (Array.isArray(likesPayload)) {
        list = likesPayload;
    } else if (typeof likesPayload === "string" && likesPayload.trim() !== "") {
        try {
            const parsed = JSON.parse(likesPayload);
            if (Array.isArray(parsed)) {
                list = parsed;
            }
        } catch (e) {}
    }
    if (!list.length) {
        return 0;
    }
    let count = 0;
    for (let i = 0; i < list.length; i++) {
        const row = list[i] || {};
        if ((parseInt(row.state, 10) || 0) === targetState) {
            count += 1;
        }
    }
    return count;
}

function normalizeLikeIdentityValue(value) {
    return String(value || "").trim().replace(/^#/, "");
}

function getWallLikeIdentityKeys(user, socketId) {
    if (!user) {
        return [];
    }
    const keys = [];
    const lid = String(user.lid || "").trim();
    const uid = String(user.uid || "").trim();
    const idreg = normalizeLikeIdentityValue(user.idreg || "");
    const sid = String(socketId || user.id || "").trim();
    if (lid) keys.push("lid:" + lid);
    if (uid) keys.push("uid:" + uid);
    if (idreg) keys.push("idreg:" + idreg);
    if (sid) keys.push("id:" + sid);
    return keys;
}

function normalizeWallLikeRow(row) {
    const likeRow = row || {};
    const state = parseInt(likeRow.state, 10) || 0;
    const lid = String(likeRow.lid || "").trim();
    const uid = String(likeRow.uid || "").trim();
    const idreg = normalizeLikeIdentityValue(likeRow.idreg || likeRow.id || "");
    const identity = String(likeRow.identity || "").trim();
    return {
        state: state,
        id: idreg ? ("#" + idreg) : "",
        idreg: idreg ? ("#" + idreg) : "",
        lid: lid,
        uid: uid,
        identity: identity
    };
}

function wallLikeRowMatchesUser(row, user, socketId) {
    const normalized = normalizeWallLikeRow(row);
    const keys = getWallLikeIdentityKeys(user, socketId);
    if (!keys.length) {
        return false;
    }
    const rowKeys = [];
    if (normalized.identity) rowKeys.push(normalized.identity);
    if (normalized.lid) rowKeys.push("lid:" + normalized.lid);
    if (normalized.uid) rowKeys.push("uid:" + normalized.uid);
    const idregNorm = normalizeLikeIdentityValue(normalized.idreg);
    if (idregNorm) rowKeys.push("idreg:" + idregNorm);
    for (let i = 0; i < rowKeys.length; i++) {
        if (keys.indexOf(rowKeys[i]) !== -1) {
            return true;
        }
    }
    return false;
}

function buildWallLikeRow(user, socketId, state) {
    const normalizedState = parseInt(state, 10) || 0;
    const keys = getWallLikeIdentityKeys(user, socketId);
    const identity = keys.length ? keys[0] : "";
    const idreg = normalizeLikeIdentityValue(user && user.idreg ? user.idreg : "");
    return {
        state: normalizedState,
        id: idreg ? ("#" + idreg) : "",
        idreg: idreg ? ("#" + idreg) : "",
        lid: String(user && user.lid ? user.lid : "").trim(),
        uid: String(user && user.uid ? user.uid : "").trim(),
        identity: identity
    };
}

function normalizeWallLikesList(likesPayload) {
    let list = [];
    if (Array.isArray(likesPayload)) {
        list = likesPayload;
    } else if (typeof likesPayload === "string" && likesPayload.trim() !== "") {
        try {
            const parsed = JSON.parse(likesPayload);
            if (Array.isArray(parsed)) {
                list = parsed;
            }
        } catch (e) {}
    }
    return list.map(normalizeWallLikeRow);
}

function dedupeWallLikesList(likesList) {
    const source = Array.isArray(likesList) ? likesList : [];
    const seen = new Set();
    const output = [];
    for (let i = 0; i < source.length; i++) {
        const row = normalizeWallLikeRow(source[i]);
        const key = row.identity || (row.lid ? ("lid:" + row.lid) : "") || (row.uid ? ("uid:" + row.uid) : "") || (row.idreg ? ("idreg:" + normalizeLikeIdentityValue(row.idreg)) : "");
        if (!key || seen.has(key)) {
            continue;
        }
        seen.add(key);
        output.push(row);
    }
    return output;
}

function emitNewLevelBySocketId(socketId) {
    const user = UserInfo[socketId];
    if (!user || !user.idroom) {
        return;
    }
    io.to(user.idroom).emit("msg", {
        cmd: "lvel",
        data: {
            bg: "none",
            class: "hmsg",
            topic: "ترقية مستوى",
            msg: String(user.topic || "").split("<").join("&#x3C;") + " تم ترقيت نجومه للوصول الى " + user.evaluation + "  رسالة في الحائط",
            roomid: user.idroom,
            pic: "/imgs/star.png",
            uid: ""
        },
    });
}

function bumpSenderEvaluation(socketId, amount) {
    const user = UserInfo[socketId];
    const index = getOnlineIndexBySocketId(socketId);
    if (!user || index === -1) {
        return;
    }
    const delta = Math.max(0, parseInt(amount, 10) || 0);
    if (!delta) {
        return;
    }
    online[index].evaluation += delta;
    user.evaluation += delta;
    broadcastUserUpdateAllMembers(online[index]);
    if (user.evaluation == 200) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 350) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 450) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 600) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 700) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 800) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 950) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 1100) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 1350) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 1450) {
        emitNewLevelBySocketId(socketId);
    } else if (user.evaluation == 2000) {
        emitNewLevelBySocketId(socketId);
    }
}

function clearBrbGameTimers(game) {
    if (!game) {
        return;
    }
    if (game.startTimer) {
        clearTimeout(game.startTimer);
        game.startTimer = null;
    }
    if (game.roundTimer) {
        clearTimeout(game.roundTimer);
        game.roundTimer = null;
    }
}

function buildBrbScoreboardText(game) {
    const items = Object.keys(game.scores || {}).map((key) => game.scores[key]).sort((a, b) => {
        if (a.points === b.points) {
            return String(a.topic || "").localeCompare(String(b.topic || ""));
        }
        return b.points - a.points;
    });
    if (!items.length) {
        return "لا توجد نقاط مسجلة بعد";
    }
    return items.map((item) => item.topic + " (" + item.points + ")").join(" - ");
}

function getBrbGameKey(targetType, targetId) {
    return String(targetType || "room") === "wall" ? "wall" : ("room:" + String(targetId || ""));
}

async function buildRoomCompetitionState(roomId) {
    const safeRoomId = String(roomId || "").trim();
    if (!safeRoomId) {
        return { roomId: null, active: false, kind: "", roundOpen: false };
    }
    const gameKey = getBrbGameKey("room", safeRoomId);
    const brbGame = await loadBrbGame(gameKey);
    if (brbGame && brbGame.enabled) {
        return {
            roomId: safeRoomId,
            active: true,
            kind: "brb",
            roundOpen: !!brbGame.roundOpen,
            roundNumber: Math.max(0, parseInt(brbGame.roundNumber, 10) || 0)
        };
    }
    const capitalsGame = await loadCapitalsGame(gameKey);
    if (capitalsGame && capitalsGame.enabled) {
        return {
            roomId: safeRoomId,
            active: true,
            kind: "capitals",
            roundOpen: !!capitalsGame.roundOpen,
            roundNumber: Math.max(0, parseInt(capitalsGame.roundNumber, 10) || 0)
        };
    }
    return {
        roomId: safeRoomId,
        active: false,
        kind: "",
        roundOpen: false,
        roundNumber: 0
    };
}

async function emitRoomCompetitionStateToRoom(roomId) {
    const payload = await buildRoomCompetitionState(roomId);
    emitSocketMessage(io.to(String(roomId || "")), "room_competition_state", payload);
    return payload;
}

async function emitRoomCompetitionStateToSocket(targetSocket, roomId) {
    if (!targetSocket || !roomId) {
        return null;
    }
    const payload = await buildRoomCompetitionState(roomId);
    emitSocketMessage(targetSocket, "room_competition_state", payload);
    return payload;
}

function normalizeBotPicturePath(pathValue, fallbackValue) {
    const fallback = String(fallbackValue || "");
    const value = String(pathValue || "").trim();
    if (!value) {
        return fallback;
    }
    if (value.indexOf("http://") === 0 || value.indexOf("https://") === 0 || value.indexOf("/") === 0) {
        return value;
    }
    return "/" + value.replace(/^\/+/, "");
}

function emitBrbRoomMessage(roomId, message, className, extraData) {
    if (!roomId) {
        return;
    }
    io.to(roomId).emit("msg", {
        cmd: "msg",
        data: Object.assign({
            bg: "",
            class: className || "pmsgc",
            mcol: "#000000",
            uid: "",
            msg: String(message || ""),
            pic: BRB_BOT_PIC,
            topic: "بوت برب",
            ucol: "#a94442"
        }, extraData || {})
    });
}

function emitBrbWallMessage(message, className, extraData) {
    const payload = Object.assign({
        numb: 0,
        bcc: JSON.stringify([]),
        likes: JSON.stringify([]),
        bg: "",
        class: className || "pmsgc",
        mcol: "#000000",
        uid: "",
        lid: "",
        msg: String(message || ""),
        pic: BRB_BOT_PIC,
        topic: "بوت برب",
        ucol: "#a94442"
    }, extraData || {});
    io.emit("msg", {
        cmd: "bc",
        data: payload
    });
}

function emitBrbGlobalAnnouncement(message, className, extraData) {
    const payload = Object.assign({
        bg: "",
        class: className || "pmsgc",
        mcol: "#000000",
        uid: "",
        lid: "",
        msg: String(message || ""),
        pic: BRB_BOT_PIC,
        topic: "بوت برب",
        ucol: "#a94442"
    }, extraData || {});
    io.emit("msg", {
        cmd: "pmsg",
        data: payload
    });
}

function emitBrbTargetMessage(targetType, targetId, message, className, extraData) {
    const game = BrbGames[getBrbGameKey(targetType, targetId)];
    const payloadExtra = Object.assign({}, extraData || {});
    if (!payloadExtra.pic && game && game.botPic) {
        payloadExtra.pic = game.botPic;
    }
    if (String(targetType || "room") === "wall") {
        emitBrbWallMessage(message, className, payloadExtra);
        return;
    }
    emitBrbRoomMessage(targetId, message, className, payloadExtra);
}

function emitBrbWinnerMessage(targetType, targetId, winnerUser, game, isFinal) {
    if (!winnerUser || !game) {
        return;
    }
    const playerKey = String(winnerUser.lid || winnerUser.id || "");
    const scoreRow = (game.scores && game.scores[playerKey]) ? game.scores[playerKey] : { points: 0 };
    const winnerSourceName = String(targetType || "room") === "wall" ? "الحائط" : String(getname(targetId) || targetId || "");
    const winnerPayload = {
        class: isFinal ? "brb-winner-msg brb-winner-final" : "brb-winner-msg",
        brbWinner: {
            id: String(winnerUser.id || ""),
            topic: String(winnerUser.topic || ""),
            pic: String(winnerUser.pic || "pic.png"),
            ico: String(winnerUser.ico || ""),
            them: String(winnerUser.them || ""),
            cover: String(winnerUser.cover || ""),
            points: Math.max(0, parseInt(scoreRow.points, 10) || 0),
            targetPoints: Math.max(1, parseInt(game.targetPoints, 10) || 1),
            roundNumber: Math.max(1, parseInt(game.roundNumber, 10) || 1),
            sourceName: winnerSourceName,
            final: !!isFinal
        }
    };
    if (isFinal) {
        emitBrbGlobalAnnouncement("الفائز النهائي في بوت برب", winnerPayload.class, winnerPayload);
        return;
    }
    emitBrbTargetMessage(targetType, targetId, "الفائز في هذه الجولة", winnerPayload.class, winnerPayload);
}

function cloneBotGameForStorage(game) {
    if (!game) {
        return null;
    }
    return JSON.parse(JSON.stringify({
        enabled: !!game.enabled,
        key: String(game.key || ""),
        targetType: String(game.targetType || "room"),
        targetId: String(game.targetId || ""),
        targetPoints: Math.max(1, parseInt(game.targetPoints, 10) || 5),
        roundNumber: Math.max(0, parseInt(game.roundNumber, 10) || 0),
        roundOpen: !!game.roundOpen,
        scores: game.scores && typeof game.scores === "object" ? game.scores : {},
        botPic: String(game.botPic || BRB_BOT_PIC),
        currentQuestion: game.currentQuestion || null,
        usedQuestionIndexes: Array.isArray(game.usedQuestionIndexes) ? game.usedQuestionIndexes.slice() : [],
        recentQuestionIndexes: Array.isArray(game.recentQuestionIndexes) ? game.recentQuestionIndexes.slice() : [],
        questionTimeoutMs: Math.max(1000, parseInt(game.questionTimeoutMs, 10) || 15000),
        questionStartedAt: Math.max(0, parseInt(game.questionStartedAt, 10) || 0)
    }));
}

function normalizeCompetitionHint(value) {
    const source = value && typeof value === "object" ? value : {};
    return {
        activeBrb: !!source.activeBrb,
        activeCapitals: !!source.activeCapitals,
        updatedAt: Math.max(0, parseInt(source.updatedAt, 10) || 0) || Date.now()
    };
}

function applyCompetitionHint(gameKey, hintValue) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return null;
    }
    const next = normalizeCompetitionHint(hintValue);
    const current = CompetitionHints[safeKey];
    if (current && (current.updatedAt || 0) > (next.updatedAt || 0)) {
        return current;
    }
    CompetitionHints[safeKey] = next;
    return next;
}

function buildCompetitionHint(gameKey) {
    const safeKey = String(gameKey || "").trim();
    return normalizeCompetitionHint({
        activeBrb: !!(BrbGames[safeKey] && BrbGames[safeKey].enabled),
        activeCapitals: !!(CapitalsGames[safeKey] && CapitalsGames[safeKey].enabled)
    });
}

function peekCompetitionHint(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return normalizeCompetitionHint({});
    }
    if (CompetitionHints[safeKey]) {
        return CompetitionHints[safeKey];
    }
    return {
        activeBrb: !!(BrbGames[safeKey] && BrbGames[safeKey].enabled),
        activeCapitals: !!(CapitalsGames[safeKey] && CapitalsGames[safeKey].enabled),
        updatedAt: 0
    };
}

async function publishCompetitionHint(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return null;
    }
    const next = applyCompetitionHint(safeKey, buildCompetitionHint(safeKey));
    if (SharedStateRedisClient) {
        await sharedStateSet("competition_hint", safeKey, next);
    }
    if (io && typeof io.serverSideEmit === "function") {
        try {
            io.serverSideEmit("competition_hint_sync", {
                key: safeKey,
                hint: next
            });
        } catch (error) {}
    }
    return next;
}

async function getCompetitionHint(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return normalizeCompetitionHint({});
    }
    if (CompetitionHints[safeKey]) {
        return CompetitionHints[safeKey];
    }
    if (SharedStateRedisClient) {
        const shared = await sharedStateGet("competition_hint", safeKey);
        if (shared) {
            return applyCompetitionHint(safeKey, shared);
        }
    }
    return applyCompetitionHint(safeKey, buildCompetitionHint(safeKey));
}

async function loadBrbGame(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return null;
    }
    if (BrbGames[safeKey]) {
        return BrbGames[safeKey];
    }
    const shared = await sharedStateGet("brb", safeKey);
    if (shared && typeof shared === "object") {
        BrbGames[safeKey] = Object.assign({}, BrbGames[safeKey] || {}, shared);
        return BrbGames[safeKey];
    }
    return BrbGames[safeKey] || null;
}

async function saveBrbGame(game) {
    if (!game || !game.key) {
        return false;
    }
    BrbGames[game.key] = game;
    publishCompetitionHint(game.key).catch(() => {});
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("brb", game.key, cloneBotGameForStorage(game));
}

async function deleteBrbGame(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return false;
    }
    delete BrbGames[safeKey];
    publishCompetitionHint(safeKey).catch(() => {});
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateDel("brb", safeKey);
}

async function stopBrbGame(gameKey, stopMessage) {
    const game = await loadBrbGame(gameKey);
    if (!game) {
        return;
    }
    clearBrbGameTimers(game);
    await deleteBrbGame(gameKey);
    if (stopMessage) {
        emitBrbTargetMessage(game.targetType, game.targetId, stopMessage, "hmsg");
    }
}

function scheduleBrbRound(gameKey, delayMs) {
    const game = BrbGames[gameKey];
    if (!game || !game.enabled) {
        return;
    }
    clearBrbGameTimers(game);
    game.roundOpen = false;
    game.startTimer = setTimeout(function () {
        const activeGame = BrbGames[gameKey];
        if (!activeGame || !activeGame.enabled) {
            return;
        }
        activeGame.startTimer = null;
        activeGame.roundOpen = true;
        activeGame.roundNumber += 1;
        emitBrbTargetMessage(activeGame.targetType, activeGame.targetId, "الجولة " + activeGame.roundNumber + ": أول من يرسل كلمة برب يفوز بالنقطة", "pmsgc");
    }, delayMs);
}

async function startBrbGame(targetType, targetId, targetPoints, starterTopic, isReset, botPic) {
    const gameKey = getBrbGameKey(targetType, targetId);
    const game = (await loadBrbGame(gameKey)) || BrbGames[gameKey] || {
        enabled: false,
        key: gameKey,
        targetType: targetType,
        targetId: targetId,
        targetPoints: 5,
        roundNumber: 0,
        roundOpen: false,
        scores: {},
        startTimer: null,
        botPic: BRB_BOT_PIC
    };
    clearBrbGameTimers(game);
    if (isReset) {
        game.scores = {};
        game.roundNumber = 0;
    }
    game.enabled = true;
    game.key = gameKey;
    game.targetType = targetType;
    game.targetId = targetId;
    game.targetPoints = Math.max(1, parseInt(targetPoints, 10) || 5);
    game.botPic = normalizeBotPicturePath(botPic, game.botPic || BRB_BOT_PIC);
    BrbGames[gameKey] = game;
    await saveBrbGame(game);
    emitBrbTargetMessage(
        game.targetType,
        game.targetId,
        (isReset ? "تمت إعادة " : "تم تشغيل ") + "بوت برب بواسطة " + String(starterTopic || "") + ". الفوز عند " + game.targetPoints + " نقاط.",
        "pmsgc"
    );
    scheduleBrbRound(gameKey, 3000);
}

function normalizeCapitalsText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/[ى]/g, "ي")
        .replace(/[ؤ]/g, "و")
        .replace(/[ئ]/g, "ي")
        .replace(/[ًٌٍَُِّْ]/g, "")
        .replace(/[^\u0621-\u064A0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function escapeCapitalsHtml(text) {
    return String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function buildCapitalsScoreboardText(game) {
    const items = Object.keys(game.scores || {}).map((key) => game.scores[key]).sort((a, b) => {
        if (a.points === b.points) {
            return String(a.topic || "").localeCompare(String(b.topic || ""));
        }
        return b.points - a.points;
    });
    if (!items.length) {
        return [
            "<div style=\"padding:10px 12px;border:1px dashed #d9e9db;border-radius:14px;background:#f7fbf8;color:#355f45;text-align:right;\">",
            "<div style=\"font-weight:bold;color:#1f6f4a;\">ترتيب بوت العواصم</div>",
            "<div style=\"margin-top:6px;\">لا توجد نقاط مسجلة بعد</div>",
            "</div>"
        ].join("");
    }
    return [
        "<div style=\"padding:10px 12px;border:1px solid #d9e9db;border-radius:14px;background:#f7fbf8;text-align:right;\">",
        "<div style=\"font-weight:bold;color:#1f6f4a;margin-bottom:8px;\">ترتيب بوت العواصم</div>",
        items.slice(0, 5).map((item, index) => {
            return [
                "<div style=\"display:flex;align-items:center;justify-content:space-between;gap:8px;",
                index ? "border-top:1px dashed #d9e9db;" : "",
                "padding:6px 0;color:#244534;\">",
                "<span style=\"font-weight:bold;\">",
                (index + 1),
                ". ",
                escapeCapitalsHtml(item.topic),
                "</span>",
                "<span style=\"background:#e8f5eb;color:#1f6f4a;border-radius:999px;padding:2px 10px;font-weight:bold;white-space:nowrap;\">",
                item.points,
                " نقطة</span>",
                "</div>"
            ].join("");
        }).join(""),
        "</div>"
    ].join("");
}

function emitCapitalsRoomMessage(roomId, message, className, extraData) {
    if (!roomId) {
        return;
    }
    io.to(roomId).emit("msg", {
        cmd: "msg",
        data: Object.assign({
            bg: "",
            class: className || "pmsgc",
            mcol: "#000000",
            uid: "",
            msg: String(message || ""),
            pic: CAPITALS_BOT_PIC,
            topic: "بوت العواصم",
            ucol: "#1f6f4a"
        }, extraData || {})
    });
}

function emitCapitalsWallMessage(message, className, extraData) {
    const payload = Object.assign({
        numb: 0,
        bcc: JSON.stringify([]),
        likes: JSON.stringify([]),
        bg: "",
        class: className || "pmsgc",
        mcol: "#000000",
        uid: "",
        lid: "",
        msg: String(message || ""),
        pic: CAPITALS_BOT_PIC,
        topic: "بوت العواصم",
        ucol: "#1f6f4a"
    }, extraData || {});
    io.emit("msg", {
        cmd: "bc",
        data: payload
    });
}

function emitCapitalsGlobalAnnouncement(message, className, extraData) {
    const payload = Object.assign({
        bg: "",
        class: className || "pmsgc",
        mcol: "#000000",
        uid: "",
        lid: "",
        msg: String(message || ""),
        pic: CAPITALS_BOT_PIC,
        topic: "بوت العواصم",
        ucol: "#1f6f4a"
    }, extraData || {});
    io.emit("msg", {
        cmd: "pmsg",
        data: payload
    });
}

function emitCapitalsWinnerMessage(targetType, targetId, winnerUser, game, isFinal) {
    if (!winnerUser || !game) {
        return;
    }
    const playerKey = String(winnerUser.lid || winnerUser.id || "");
    const scoreRow = (game.scores && game.scores[playerKey]) ? game.scores[playerKey] : { points: 0 };
    const winnerSourceName = String(targetType || "room") === "wall" ? "الحائط" : String(getname(targetId) || targetId || "");
    const winnerPayload = {
        class: isFinal ? "brb-winner-msg brb-winner-final" : "brb-winner-msg",
        brbWinner: {
            id: String(winnerUser.id || ""),
            topic: String(winnerUser.topic || ""),
            pic: String(winnerUser.pic || "pic.png"),
            ico: String(winnerUser.ico || ""),
            them: String(winnerUser.them || ""),
            cover: String(winnerUser.cover || ""),
            points: Math.max(0, parseInt(scoreRow.points, 10) || 0),
            targetPoints: Math.max(1, parseInt(game.targetPoints, 10) || 1),
            roundNumber: Math.max(1, parseInt(game.roundNumber, 10) || 1),
            sourceName: winnerSourceName,
            final: !!isFinal
        }
    };
    if (isFinal) {
        emitCapitalsGlobalAnnouncement("الفائز النهائي في بوت العواصم", winnerPayload.class, winnerPayload);
        return;
    }
    emitCapitalsTargetMessage(targetType, targetId, "الفائز في هذه الجولة", winnerPayload.class, winnerPayload);
}

function emitCapitalsTargetMessage(targetType, targetId, message, className, extraData) {
    const game = CapitalsGames[getBrbGameKey(targetType, targetId)];
    const payloadExtra = Object.assign({}, extraData || {});
    if (!payloadExtra.pic && game && game.botPic) {
        payloadExtra.pic = game.botPic;
    }
    if (String(targetType || "room") === "wall") {
        emitCapitalsWallMessage(message, className, payloadExtra);
        return;
    }
    emitCapitalsRoomMessage(targetId, message, className, payloadExtra);
}

async function loadCapitalsGame(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return null;
    }
    if (CapitalsGames[safeKey]) {
        return CapitalsGames[safeKey];
    }
    const shared = await sharedStateGet("capitals", safeKey);
    if (shared && typeof shared === "object") {
        CapitalsGames[safeKey] = Object.assign({}, CapitalsGames[safeKey] || {}, shared);
        return CapitalsGames[safeKey];
    }
    return CapitalsGames[safeKey] || null;
}

async function saveCapitalsGame(game) {
    if (!game || !game.key) {
        return false;
    }
    CapitalsGames[game.key] = game;
    publishCompetitionHint(game.key).catch(() => {});
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("capitals", game.key, cloneBotGameForStorage(game));
}

async function deleteCapitalsGame(gameKey) {
    const safeKey = String(gameKey || "").trim();
    if (!safeKey) {
        return false;
    }
    delete CapitalsGames[safeKey];
    publishCompetitionHint(safeKey).catch(() => {});
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateDel("capitals", safeKey);
}

function getRandomCapitalsQuestion(game) {
    const used = Array.isArray(game.usedQuestionIndexes) ? game.usedQuestionIndexes.slice() : [];
    const recent = Array.isArray(game.recentQuestionIndexes) ? game.recentQuestionIndexes.slice() : [];
    const recentLimit = Math.max(4, Math.min(8, Math.floor(CAPITALS_QUESTIONS.length / 4) || 4));
    let available = [];
    for (let i = 0; i < CAPITALS_QUESTIONS.length; i += 1) {
        if (used.indexOf(i) === -1 && recent.indexOf(i) === -1) {
            available.push(i);
        }
    }
    if (!available.length) {
        for (let i = 0; i < CAPITALS_QUESTIONS.length; i += 1) {
            if (recent.indexOf(i) === -1) {
                available.push(i);
            }
        }
    }
    if (!available.length) {
        game.usedQuestionIndexes = [];
        game.recentQuestionIndexes = [];
        available = CAPITALS_QUESTIONS.map((_, index) => index);
    }
    const pickedIndex = available[Math.floor(Math.random() * available.length)];
    game.usedQuestionIndexes.push(pickedIndex);
    if (!Array.isArray(game.recentQuestionIndexes)) {
        game.recentQuestionIndexes = [];
    }
    game.recentQuestionIndexes.push(pickedIndex);
    if (game.recentQuestionIndexes.length > recentLimit) {
        game.recentQuestionIndexes = game.recentQuestionIndexes.slice(game.recentQuestionIndexes.length - recentLimit);
    }
    return Object.assign({ index: pickedIndex }, CAPITALS_QUESTIONS[pickedIndex]);
}

function isCapitalsAnswerCorrect(question, answerText) {
    if (!question) {
        return false;
    }
    const answer = normalizeCapitalsText(answerText);
    if (!answer) {
        return false;
    }
    const accepted = [question.capital].concat(Array.isArray(question.aliases) ? question.aliases : []);
    for (let i = 0; i < accepted.length; i += 1) {
        if (normalizeCapitalsText(accepted[i]) === answer) {
            return true;
        }
    }
    return false;
}

async function stopCapitalsGame(gameKey, stopMessage) {
    const game = await loadCapitalsGame(gameKey);
    if (!game) {
        return;
    }
    clearBrbGameTimers(game);
    await deleteCapitalsGame(gameKey);
    if (stopMessage) {
        emitCapitalsTargetMessage(game.targetType, game.targetId, stopMessage, "hmsg");
    }
}

function scheduleCapitalsRound(gameKey, delayMs) {
    const game = CapitalsGames[gameKey];
    if (!game || !game.enabled) {
        return;
    }
    clearBrbGameTimers(game);
    game.roundOpen = false;
    game.startTimer = setTimeout(function () {
        const activeGame = CapitalsGames[gameKey];
        if (!activeGame || !activeGame.enabled) {
            return;
        }
        activeGame.startTimer = null;
        activeGame.roundOpen = true;
        activeGame.roundNumber += 1;
        activeGame.currentQuestion = getRandomCapitalsQuestion(activeGame);
        activeGame.questionStartedAt = Date.now();
        emitCapitalsTargetMessage(
            activeGame.targetType,
            activeGame.targetId,
            "الجولة " + activeGame.roundNumber + ": ما عاصمة " + activeGame.currentQuestion.country + "؟ لديك " + Math.floor((activeGame.questionTimeoutMs || 15000) / 1000) + " ثانية.",
            "pmsgc"
        );
        activeGame.roundTimer = setTimeout(function () {
            const timedGame = CapitalsGames[gameKey];
            if (!timedGame || !timedGame.enabled || !timedGame.roundOpen || !timedGame.currentQuestion) {
                return;
            }
            timedGame.roundOpen = false;
            timedGame.roundTimer = null;
            emitCapitalsTargetMessage(
                timedGame.targetType,
                timedGame.targetId,
                "انتهى الوقت. الإجابة الصحيحة: " + timedGame.currentQuestion.capital,
                "hmsg"
            );
            emitCapitalsTargetMessage(
                timedGame.targetType,
                timedGame.targetId,
                buildCapitalsScoreboardText(timedGame),
                "hmsg"
            );
            scheduleCapitalsRound(gameKey, 3500);
        }, activeGame.questionTimeoutMs || 15000);
    }, delayMs);
}

async function startCapitalsGame(targetType, targetId, targetPoints, starterTopic, isReset, botPic) {
    const gameKey = getBrbGameKey(targetType, targetId);
    const game = (await loadCapitalsGame(gameKey)) || CapitalsGames[gameKey] || {
        enabled: false,
        key: gameKey,
        targetType: targetType,
        targetId: targetId,
        targetPoints: 5,
        roundNumber: 0,
        roundOpen: false,
        scores: {},
        startTimer: null,
        roundTimer: null,
        currentQuestion: null,
        usedQuestionIndexes: [],
        recentQuestionIndexes: [],
        questionTimeoutMs: 15000,
        questionStartedAt: 0,
        botPic: CAPITALS_BOT_PIC
    };
    clearBrbGameTimers(game);
    if (isReset) {
        game.scores = {};
        game.roundNumber = 0;
        game.currentQuestion = null;
        game.usedQuestionIndexes = [];
        game.recentQuestionIndexes = [];
    }
    game.enabled = true;
    game.key = gameKey;
    game.targetType = targetType;
    game.targetId = targetId;
    game.targetPoints = Math.max(1, parseInt(targetPoints, 10) || 5);
    game.questionTimeoutMs = 15000;
    game.botPic = normalizeBotPicturePath(botPic, game.botPic || CAPITALS_BOT_PIC);
    CapitalsGames[gameKey] = game;
    await saveCapitalsGame(game);
    emitCapitalsTargetMessage(
        game.targetType,
        game.targetId,
        (isReset ? "تمت إعادة " : "تم تشغيل ") + "بوت العواصم بواسطة " + String(starterTopic || "") + ". الفوز عند " + game.targetPoints + " نقاط.",
        "pmsgc"
    );
    scheduleCapitalsRound(gameKey, 3000);
}

function getCarromGameKey(roomId) {
    return "room:" + String(roomId || "");
}

function createCarromInitialPieces() {
    const center = CARROM_BOARD_SIZE / 2;
    const pieces = [];
    const spacing = 30;
    const rows = [
        [{ kind: "light", x: 0, y: -spacing * 2 }],
        [{ kind: "dark", x: -spacing / 2, y: -spacing }, { kind: "dark", x: spacing / 2, y: -spacing }],
        [{ kind: "light", x: -spacing, y: 0 }, { kind: "queen", x: 0, y: 0 }, { kind: "light", x: spacing, y: 0 }],
        [{ kind: "dark", x: -spacing * 1.5, y: spacing }, { kind: "light", x: -spacing / 2, y: spacing }, { kind: "dark", x: spacing / 2, y: spacing }, { kind: "light", x: spacing * 1.5, y: spacing }],
        [{ kind: "dark", x: 0, y: spacing * 2 }]
    ];
    const outerRing = [
        { kind: "dark", x: 0, y: -spacing * 3.05 },
        { kind: "light", x: spacing * 1.8, y: -spacing * 1.95 },
        { kind: "dark", x: spacing * 2.4, y: 0 },
        { kind: "light", x: spacing * 1.8, y: spacing * 1.95 },
        { kind: "dark", x: 0, y: spacing * 3.05 },
        { kind: "light", x: -spacing * 1.8, y: spacing * 1.95 },
        { kind: "dark", x: -spacing * 2.4, y: 0 },
        { kind: "light", x: -spacing * 1.8, y: -spacing * 1.95 }
    ];
    let darkIndex = 1;
    let lightIndex = 1;
    pieces.push({ id: "queen", kind: "queen", x: center, y: center, r: 15, alive: true });
    rows.forEach((row) => {
        row.forEach((piece) => {
            if (piece.kind === "queen") {
                return;
            }
            const id = piece.kind + "-" + (piece.kind === "dark" ? darkIndex++ : lightIndex++);
            pieces.push({ id: id, kind: piece.kind, x: center + piece.x, y: center + piece.y, r: 14, alive: true });
        });
    });
    outerRing.forEach((piece) => {
        const id = piece.kind + "-" + (piece.kind === "dark" ? darkIndex++ : lightIndex++);
        pieces.push({ id: id, kind: piece.kind, x: center + piece.x, y: center + piece.y, r: 14, alive: true });
    });
    return pieces;
}

function createCarromGame(roomId, starterTopic) {
    return {
        key: getCarromGameKey(roomId),
        roomId: String(roomId || ""),
        status: "waiting",
        players: [],
        scores: [0, 0],
        turnSeat: 0,
        shotInProgress: false,
        winnerSeat: null,
        winnerTopic: "",
        pieces: createCarromInitialPieces(),
        lastActionText: "تم تجهيز طاولة الكيرم بواسطة " + String(starterTopic || ""),
        updatedAt: Date.now()
    };
}

function getCarromSpectatorsCount(game) {
    if (!game || !game.roomId) {
        return 0;
    }
    const roomMembers = io.sockets.adapter.rooms.get(game.roomId);
    const roomCount = roomMembers ? roomMembers.size : 0;
    const seated = Array.isArray(game.players) ? game.players.length : 0;
    return Math.max(0, roomCount - seated);
}

function pruneCarromPlayers(game) {
    if (!game || !Array.isArray(game.players)) {
        return;
    }
    game.players = game.players.filter((player) => {
        if (!player || !player.socketId) {
            return false;
        }
        const liveUser = UserInfo[player.socketId];
        if (!liveUser) {
            return false;
        }
        if (String(liveUser.idroom || "") !== String(game.roomId || "")) {
            return false;
        }
        player.topic = String(liveUser.topic || player.topic || "");
        player.pic = String(liveUser.pic || player.pic || "pic.png");
        player.userId = String(liveUser.id || player.userId || player.socketId);
        return true;
    });
    game.players.sort((a, b) => (parseInt(a.seat, 10) || 0) - (parseInt(b.seat, 10) || 0));
    if (game.players.length < 2 && game.status === "active") {
        game.status = "waiting";
        game.shotInProgress = false;
        game.lastActionText = "تم إيقاف الدور مؤقتًا حتى يكتمل اللاعبان من جديد.";
    }
    if (getCarromSeatPlayer(game, game.turnSeat) == null) {
        game.turnSeat = getCarromSeatPlayer(game, 0) ? 0 : 1;
    }
}

function getCarromSeatPlayer(game, seat) {
    if (!game || !Array.isArray(game.players)) {
        return null;
    }
    const seatNum = parseInt(seat, 10) || 0;
    for (let i = 0; i < game.players.length; i += 1) {
        const player = game.players[i] || {};
        if ((parseInt(player.seat, 10) || 0) === seatNum) {
            return player;
        }
    }
    return null;
}

function buildCarromPublicState(game) {
    if (!game) {
        return null;
    }
    pruneCarromPlayers(game);
    return {
        roomId: game.roomId,
        status: game.status,
        scores: Array.isArray(game.scores) ? game.scores.slice(0, 2) : [0, 0],
        turnSeat: parseInt(game.turnSeat, 10) || 0,
        turnTopic: (getCarromSeatPlayer(game, game.turnSeat) || {}).topic || "",
        players: (game.players || []).map((player) => ({
            seat: parseInt(player.seat, 10) || 0,
            userId: String(player.userId || ""),
            socketId: String(player.socketId || ""),
            topic: String(player.topic || ""),
            pic: String(player.pic || "pic.png")
        })),
        spectators: getCarromSpectatorsCount(game),
        shotInProgress: !!game.shotInProgress,
        winnerSeat: game.winnerSeat === null ? null : (parseInt(game.winnerSeat, 10) || 0),
        winnerTopic: String(game.winnerTopic || ""),
        lastActionText: String(game.lastActionText || ""),
        pieces: (game.pieces || []).map((piece) => ({
            id: String(piece.id || ""),
            kind: String(piece.kind || "dark"),
            x: Number(piece.x || 0),
            y: Number(piece.y || 0),
            r: Number(piece.r || 14),
            alive: piece.alive !== false
        })),
        updatedAt: game.updatedAt || Date.now()
    };
}

function cloneCarromGameForStorage(game) {
    if (!game) {
        return null;
    }
    return JSON.parse(JSON.stringify({
        roomId: String(game.roomId || ""),
        status: String(game.status || "waiting"),
        scores: Array.isArray(game.scores) ? game.scores.slice(0, 2) : [0, 0],
        turnSeat: parseInt(game.turnSeat, 10) || 0,
        players: Array.isArray(game.players) ? game.players.map((player) => ({
            seat: parseInt(player.seat, 10) || 0,
            socketId: String(player.socketId || ""),
            userId: String(player.userId || ""),
            topic: String(player.topic || ""),
            pic: String(player.pic || "pic.png")
        })) : [],
        shotInProgress: !!game.shotInProgress,
        winnerSeat: game.winnerSeat === null ? null : (parseInt(game.winnerSeat, 10) || 0),
        winnerTopic: String(game.winnerTopic || ""),
        lastActionText: String(game.lastActionText || ""),
        updatedAt: Number(game.updatedAt || Date.now()),
        pieces: Array.isArray(game.pieces) ? game.pieces.map((piece) => ({
            id: String(piece.id || ""),
            kind: String(piece.kind || "dark"),
            x: Number(piece.x || 0),
            y: Number(piece.y || 0),
            r: Number(piece.r || 14),
            alive: piece.alive !== false
        })) : []
    }));
}

async function loadCarromGame(roomId) {
    const safeRoomId = String(roomId || "").trim();
    if (!safeRoomId) {
        return null;
    }
    const key = getCarromGameKey(safeRoomId);
    const shared = await sharedStateGet("carrom", safeRoomId);
    if (shared && typeof shared === "object") {
        CarromGames[key] = shared;
        return CarromGames[key];
    }
    return CarromGames[key] || null;
}

async function saveCarromGame(game) {
    if (!game || !game.roomId) {
        return false;
    }
    const key = getCarromGameKey(game.roomId);
    CarromGames[key] = game;
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("carrom", game.roomId, cloneCarromGameForStorage(game));
}

async function deleteCarromGame(roomId) {
    const safeRoomId = String(roomId || "").trim();
    if (!safeRoomId) {
        return false;
    }
    delete CarromGames[getCarromGameKey(safeRoomId)];
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateDel("carrom", safeRoomId);
}

function emitCarromState(game, targetSocket) {
    const payload = buildCarromPublicState(game);
    if (!payload) {
        return;
    }
    if (targetSocket) {
        targetSocket.emit("msg", { cmd: "carrom_state", data: payload });
        return;
    }
    io.to(game.roomId).emit("msg", { cmd: "carrom_state", data: payload });
}

function emitCarromNotice(roomId, message, targetSocket) {
    const payload = {
        roomId: String(roomId || ""),
        message: String(message || "")
    };
    if (targetSocket) {
        targetSocket.emit("msg", { cmd: "carrom_notice", data: payload });
        return;
    }
    io.to(roomId).emit("msg", { cmd: "carrom_notice", data: payload });
}

function emitCarromPreview(roomId, payload, exceptSocketId) {
    const safeRoomId = String(roomId || "");
    if (!safeRoomId) {
        return;
    }
    const message = { cmd: "carrom_preview", data: Object.assign({ roomId: safeRoomId }, payload || {}) };
    if (exceptSocketId) {
        io.to(safeRoomId).except(exceptSocketId).emit("msg", message);
        return;
    }
    io.to(safeRoomId).emit("msg", message);
}

async function startOrResetCarromGame(roomId, starterTopic, isReset) {
    const key = getCarromGameKey(roomId);
    const game = (await loadCarromGame(roomId)) || CarromGames[key] || createCarromGame(roomId, starterTopic);
    game.pieces = createCarromInitialPieces();
    game.scores = [0, 0];
    game.turnSeat = 0;
    game.shotInProgress = false;
    game.winnerSeat = null;
    game.winnerTopic = "";
    game.status = game.players.length >= 2 ? "active" : "waiting";
    game.lastActionText = (isReset ? "تمت إعادة" : "تم بدء") + " لعبة الكيرم بواسطة " + String(starterTopic || "");
    game.updatedAt = Date.now();
    CarromGames[key] = game;
    await saveCarromGame(game);
    emitCarromNotice(roomId, game.lastActionText);
    emitCarromState(game);
    return game;
}

async function stopCarromGame(roomId, stopMessage) {
    const game = await loadCarromGame(roomId);
    if (!game) {
        return;
    }
    await deleteCarromGame(roomId);
    emitCarromPreview(roomId, { active: false });
    io.to(roomId).emit("msg", { cmd: "carrom_state", data: { roomId: roomId, status: "stopped", players: [], scores: [0, 0], spectators: 0, pieces: [], lastActionText: stopMessage || "تم إيقاف لعبة الكيرم", updatedAt: Date.now() } });
    emitCarromNotice(roomId, stopMessage || "تم إيقاف لعبة الكيرم");
}

function carromClamp(value, min, max) {
    const num = Number(value || 0);
    if (num < min) return min;
    if (num > max) return max;
    return num;
}

function addOrReplaceCarromPlayer(game, seat, socketId, user) {
    game.players = (game.players || []).filter((player) => String(player.userId || "") !== String(user.id || socketId) && (parseInt(player.seat, 10) || 0) !== seat);
    game.players.push({
        seat: seat,
        socketId: String(socketId || ""),
        userId: String(user.id || socketId || ""),
        topic: String(user.topic || ""),
        pic: String(user.pic || "pic.png")
    });
    game.players.sort((a, b) => (parseInt(a.seat, 10) || 0) - (parseInt(b.seat, 10) || 0));
    if (game.players.length >= 2 && game.status === "waiting") {
        game.status = "active";
        game.lastActionText = "اكتمل اللاعبان. يبدأ الدور مع " + String((getCarromSeatPlayer(game, game.turnSeat) || {}).topic || "المقعد 1");
    }
    game.updatedAt = Date.now();
}

function leaveCarromSeatByUser(game, userId) {
    if (!game || !Array.isArray(game.players)) {
        return false;
    }
    const before = game.players.length;
    game.players = game.players.filter((player) => {
        const target = String(userId || "");
        return String(player.userId || "") !== target && String(player.socketId || "") !== target;
    });
    if (game.players.length !== before) {
        game.status = game.players.length >= 2 ? game.status : "waiting";
        game.updatedAt = Date.now();
        if (game.players.length < 2) {
            game.shotInProgress = false;
        }
        return true;
    }
    return false;
}

async function removeUserFromCarromGames(userId, roomId) {
    const candidateRoomIds = new Set();
    if (roomId) {
        candidateRoomIds.add(String(roomId));
    }
    const keys = Object.keys(CarromGames);
    for (let i = 0; i < keys.length; i += 1) {
        const key = keys[i];
        candidateRoomIds.add(String((CarromGames[key] || {}).roomId || key.replace(/^room:/, "")));
    }
    for (const roomKey of candidateRoomIds) {
        const game = await loadCarromGame(roomKey);
        if (!game) {
            continue;
        }
        emitCarromPreview(game.roomId, { active: false, userId: String(userId || "") }, userId);
        if (leaveCarromSeatByUser(game, userId)) {
            game.lastActionText = "غادر أحد اللاعبين الطاولة.";
            await saveCarromGame(game);
            emitCarromState(game);
        }
    }
}

function resolveCarromDiscCollision(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
    const minDist = a.r + b.r;
    if (dist >= minDist) {
        return;
    }
    const nx = dx / dist;
    const ny = dy / dist;
    const overlap = minDist - dist;
    a.x -= nx * (overlap / 2);
    a.y -= ny * (overlap / 2);
    b.x += nx * (overlap / 2);
    b.y += ny * (overlap / 2);
    const rvx = b.vx - a.vx;
    const rvy = b.vy - a.vy;
    const velAlongNormal = rvx * nx + rvy * ny;
    if (velAlongNormal > 0) {
        return;
    }
    const aMass = Number(a.mass || 1);
    const bMass = Number(b.mass || 1);
    const restitution = 0.985;
    const impulse = (-(1 + restitution) * velAlongNormal) / ((1 / aMass) + (1 / bMass));
    a.vx -= (impulse * nx) / aMass;
    a.vy -= (impulse * ny) / aMass;
    b.vx += (impulse * nx) / bMass;
    b.vy += (impulse * ny) / bMass;
    const tangentX = rvx - (velAlongNormal * nx);
    const tangentY = rvy - (velAlongNormal * ny);
    const tangentLen = Math.sqrt(tangentX * tangentX + tangentY * tangentY) || 1;
    const tx = tangentX / tangentLen;
    const ty = tangentY / tangentLen;
    const tangentVel = rvx * tx + rvy * ty;
    const friction = 0.015;
    const frictionImpulse = tangentVel * friction;
    a.vx += (frictionImpulse * tx) / aMass;
    a.vy += (frictionImpulse * ty) / aMass;
    b.vx -= (frictionImpulse * tx) / bMass;
    b.vy -= (frictionImpulse * ty) / bMass;
}

function maybeFinishCarromGame(game) {
    const remaining = (game.pieces || []).filter((piece) => piece.alive !== false && piece.kind !== "striker");
    if (!remaining.length) {
        game.status = "finished";
        game.shotInProgress = false;
        const seat0 = game.scores[0] || 0;
        const seat1 = game.scores[1] || 0;
        game.winnerSeat = seat0 === seat1 ? (parseInt(game.turnSeat, 10) || 0) : (seat0 > seat1 ? 0 : 1);
        const winnerPlayer = getCarromSeatPlayer(game, game.winnerSeat);
        game.winnerTopic = String((winnerPlayer && winnerPlayer.topic) || ("المقعد " + (game.winnerSeat + 1)));
        game.lastActionText = "انتهت المباراة. الفائز هو " + game.winnerTopic + ".";
        return true;
    }
    return false;
}

function shouldCaptureCarromDisc(disc, pocket) {
    if (!disc || !pocket || disc.alive === false) {
        return false;
    }
    const dx = disc.x - pocket.x;
    const dy = disc.y - pocket.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const directRadius = disc.kind === "striker" ? CARROM_POCKET_RADIUS : CARROM_POCKET_CAPTURE_RADIUS;
    if (distance <= directRadius) {
        return true;
    }
    if (disc.kind === "striker") {
        return false;
    }
    if (distance > CARROM_POCKET_FUNNEL_RADIUS) {
        return false;
    }
    const movingTowardPocket = ((disc.vx || 0) * (pocket.x - disc.x)) + ((disc.vy || 0) * (pocket.y - disc.y));
    if (movingTowardPocket <= 0) {
        return false;
    }
    const cornerSideX = pocket.x < (CARROM_BOARD_SIZE / 2) ? CARROM_PLAY_MIN : CARROM_PLAY_MAX;
    const cornerSideY = pocket.y < (CARROM_BOARD_SIZE / 2) ? CARROM_PLAY_MIN : CARROM_PLAY_MAX;
    const nearPocketMouthX = Math.abs(disc.x - cornerSideX) <= 22;
    const nearPocketMouthY = Math.abs(disc.y - cornerSideY) <= 22;
    const diagonalLane = Math.abs(Math.abs(dx) - Math.abs(dy)) <= 22;
    const laneVelocity = Math.abs(disc.vx || 0) + Math.abs(disc.vy || 0);
    return (nearPocketMouthX || nearPocketMouthY || diagonalLane) && laneVelocity > 0.03;
}

function simulateCarromShot(game, seat, shotData, playerTopic) {
    const angleDeg = parseFloat(shotData && shotData.angle) || -90;
    const powerValue = parseFloat(shotData && shotData.power) || 64;
    const offsetValue = parseFloat(shotData && shotData.offset) || 0;
    const rawPullDx = Number(shotData && shotData.pullDx);
    const rawPullDy = Number(shotData && shotData.pullDy);
    const rawPullPower = Number(shotData && shotData.pullPower);
    const angle = carromClamp(angleDeg, -359, 359) * (Math.PI / 180);
    const power = carromClamp(powerValue, 18, 100);
    const offset = carromClamp(offsetValue, -220, 220);
    let launchDx = Math.cos(angle);
    let launchDy = Math.sin(angle);
    let launchSpeed = power * 0.205;
    if (Number.isFinite(rawPullDx) && Number.isFinite(rawPullDy)) {
        const pullLen = Math.sqrt((rawPullDx * rawPullDx) + (rawPullDy * rawPullDy));
        if (pullLen > 0.001) {
            launchDx = rawPullDx / pullLen;
            launchDy = rawPullDy / pullLen;
            launchSpeed = carromClamp(Number.isFinite(rawPullPower) ? rawPullPower : pullLen, 18, 240) * 0.105;
        }
    }
    const striker = {
        id: "striker",
        kind: "striker",
        x: carromClamp((CARROM_BOARD_SIZE / 2) + (offset * 0.92), CARROM_PLAY_MIN + 22, CARROM_PLAY_MAX - 22),
        y: seat === 0 ? (CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - CARROM_BASELINE_OFFSET) : (CARROM_OUTER_MARGIN + CARROM_BASELINE_OFFSET),
        r: 18,
        vx: launchDx * launchSpeed,
        vy: launchDy * launchSpeed,
        alive: true,
        mass: 1.25
    };
    const discs = (game.pieces || []).filter((piece) => piece.alive !== false).map((piece) => ({
        id: piece.id,
        kind: piece.kind,
        x: Number(piece.x || 0),
        y: Number(piece.y || 0),
        r: Number(piece.r || 14),
        vx: 0,
        vy: 0,
        alive: true,
        mass: piece.kind === "queen" ? 0.98 : 1
    }));
    discs.push(striker);
    const pockets = [
        { x: CARROM_OUTER_MARGIN + 10, y: CARROM_OUTER_MARGIN + 10 },
        { x: CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - 10, y: CARROM_OUTER_MARGIN + 10 },
        { x: CARROM_OUTER_MARGIN + 10, y: CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - 10 },
        { x: CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - 10, y: CARROM_BOARD_SIZE - CARROM_OUTER_MARGIN - 10 }
    ];
    const pocketed = [];
    let strikerPocketed = false;
    const dt = 0.055;
    const substeps = 3;
    for (let step = 0; step < 2400; step += 1) {
        for (let sub = 0; sub < substeps; sub += 1) {
            for (let i = 0; i < discs.length; i += 1) {
                const disc = discs[i];
                if (!disc.alive) {
                    continue;
                }
                for (let p = 0; p < pockets.length; p += 1) {
                    const pdx = pockets[p].x - disc.x;
                    const pdy = pockets[p].y - disc.y;
                    const pocketDistance = Math.sqrt(pdx * pdx + pdy * pdy) || 1;
                    if (pocketDistance < 108) {
                        const pullBase = disc.kind === "striker" ? 0.016 : 0.068;
                        const pull = ((108 - pocketDistance) / 108) * pullBase;
                        disc.vx += (pdx / pocketDistance) * pull * dt;
                        disc.vy += (pdy / pocketDistance) * pull * dt;
                    }
                }
                disc.x += disc.vx * dt;
                disc.y += disc.vy * dt;
                const speed = Math.sqrt((disc.vx * disc.vx) + (disc.vy * disc.vy));
                const damping = speed > 3 ? 0.9989 : 0.9978;
                disc.vx *= damping;
                disc.vy *= damping;
                if (speed < 0.03) {
                    disc.vx *= 0.94;
                    disc.vy *= 0.94;
                }
                if (disc.x <= CARROM_PLAY_MIN + disc.r) {
                    const nearTopPocket = disc.y < (CARROM_PLAY_MIN + 66);
                    const nearBottomPocket = disc.y > (CARROM_PLAY_MAX - 66);
                    if (!(nearTopPocket || nearBottomPocket)) {
                        disc.x = CARROM_PLAY_MIN + disc.r;
                        disc.vx *= -0.92;
                        disc.vy *= 0.997;
                    }
                } else if (disc.x >= CARROM_PLAY_MAX - disc.r) {
                    const nearTopPocket = disc.y < (CARROM_PLAY_MIN + 66);
                    const nearBottomPocket = disc.y > (CARROM_PLAY_MAX - 66);
                    if (!(nearTopPocket || nearBottomPocket)) {
                        disc.x = CARROM_PLAY_MAX - disc.r;
                        disc.vx *= -0.92;
                        disc.vy *= 0.997;
                    }
                }
                if (disc.y <= CARROM_PLAY_MIN + disc.r) {
                    const nearLeftPocket = disc.x < (CARROM_PLAY_MIN + 66);
                    const nearRightPocket = disc.x > (CARROM_PLAY_MAX - 66);
                    if (!(nearLeftPocket || nearRightPocket)) {
                        disc.y = CARROM_PLAY_MIN + disc.r;
                        disc.vy *= -0.92;
                        disc.vx *= 0.997;
                    }
                } else if (disc.y >= CARROM_PLAY_MAX - disc.r) {
                    const nearLeftPocket = disc.x < (CARROM_PLAY_MIN + 66);
                    const nearRightPocket = disc.x > (CARROM_PLAY_MAX - 66);
                    if (!(nearLeftPocket || nearRightPocket)) {
                        disc.y = CARROM_PLAY_MAX - disc.r;
                        disc.vy *= -0.92;
                        disc.vx *= 0.997;
                    }
                }
            }
            for (let pass = 0; pass < 4; pass += 1) {
                for (let a = 0; a < discs.length; a += 1) {
                    const first = discs[a];
                    if (!first.alive) {
                        continue;
                    }
                    for (let b = a + 1; b < discs.length; b += 1) {
                        const second = discs[b];
                        if (!second.alive) {
                            continue;
                        }
                        resolveCarromDiscCollision(first, second);
                    }
                }
            }
            for (let i = 0; i < discs.length; i += 1) {
                const disc = discs[i];
                if (!disc.alive) {
                    continue;
                }
                for (let p = 0; p < pockets.length; p += 1) {
                    if (shouldCaptureCarromDisc(disc, pockets[p])) {
                        disc.alive = false;
                        disc.vx = 0;
                        disc.vy = 0;
                        if (disc.kind === "striker") {
                            strikerPocketed = true;
                        } else {
                            pocketed.push(disc.kind);
                        }
                        break;
                    }
                }
            }
        }
        let moving = false;
        for (let m = 0; m < discs.length; m += 1) {
            if (!discs[m].alive) {
                continue;
            }
            if (Math.abs(discs[m].vx) > 0.006 || Math.abs(discs[m].vy) > 0.006) {
                moving = true;
                break;
            }
        }
        if (!moving) {
            break;
        }
    }
    game.pieces = discs.filter((disc) => disc.kind !== "striker" && disc.alive).map((disc) => ({
        id: disc.id,
        kind: disc.kind,
        x: carromClamp(disc.x, CARROM_PLAY_MIN + disc.r, CARROM_PLAY_MAX - disc.r),
        y: carromClamp(disc.y, CARROM_PLAY_MIN + disc.r, CARROM_PLAY_MAX - disc.r),
        r: disc.r,
        alive: true
    }));
    let addedScore = 0;
    for (let i = 0; i < pocketed.length; i += 1) {
        addedScore += pocketed[i] === "queen" ? 2 : 1;
    }
    if (addedScore) {
        game.scores[seat] = Math.max(0, (parseInt(game.scores[seat], 10) || 0) + addedScore);
    }
    if (strikerPocketed) {
        game.scores[seat] = Math.max(0, (parseInt(game.scores[seat], 10) || 0) - 1);
    }
    const keepTurn = addedScore > 0 && !strikerPocketed;
    if (!keepTurn) {
        game.turnSeat = seat === 0 ? 1 : 0;
    }
    game.shotInProgress = false;
    if (strikerPocketed && addedScore) {
        game.lastActionText = "نفذ " + playerTopic + " ضربة ناجحة لكن السترايكر سقط أيضًا، فتم خصم نقطة وتبديل الدور.";
    } else if (strikerPocketed) {
        game.lastActionText = "سقط السترايكر من " + playerTopic + " وتم خصم نقطة.";
    } else if (addedScore) {
        game.lastActionText = "سجل " + playerTopic + " عدد " + addedScore + " نقطة ويستمر بالدور.";
    } else {
        game.lastActionText = "لم تسجل الضربة نقاطًا. الدور ينتقل للاعب التالي.";
    }
    game.updatedAt = Date.now();
    maybeFinishCarromGame(game);
}

function getApiResponseCache(cacheKey) {
    const row = ApiResponseCache.get(cacheKey);
    if (!row) {
        return null;
    }
    if (row.expiresAt <= Date.now()) {
        ApiResponseCache.delete(cacheKey);
        return null;
    }
    return row.payload || null;
}

function setApiResponseCache(cacheKey, payload) {
    if (!cacheKey) {
        return;
    }
    ApiResponseCache.set(cacheKey, {
        payload: payload,
        expiresAt: Date.now() + API_SHORT_CACHE_TTL_MS
    });
}

function cleanupGiftRateBuckets() {
    const now = Date.now();
    GiftRateBuckets.forEach((bucket, key) => {
        if (!bucket || !bucket.start || (now - bucket.start) > (GIFT_RATE_LIMIT_WINDOW_MS * 2)) {
            GiftRateBuckets.delete(key);
        }
    });
}

function cleanupGiftIdempotencyStore() {
    const now = Date.now();
    GiftIdempotencyStore.forEach((row, key) => {
        if (!row || !row.expiresAt || row.expiresAt <= now) {
            GiftIdempotencyStore.delete(key);
        }
    });
}

function takeGiftRateSlot(userId) {
    const key = String(userId || "");
    if (!key) {
        return { ok: false, remaining: 0, retryAfterMs: GIFT_RATE_LIMIT_WINDOW_MS };
    }
    const now = Date.now();
    let bucket = GiftRateBuckets.get(key);
    if (!bucket || (now - bucket.start) >= GIFT_RATE_LIMIT_WINDOW_MS) {
        bucket = { start: now, count: 0 };
    }
    if (bucket.count >= GIFT_RATE_LIMIT_MAX) {
        return {
            ok: false,
            remaining: 0,
            retryAfterMs: Math.max(200, GIFT_RATE_LIMIT_WINDOW_MS - (now - bucket.start))
        };
    }
    bucket.count += 1;
    GiftRateBuckets.set(key, bucket);
    return {
        ok: true,
        remaining: Math.max(0, GIFT_RATE_LIMIT_MAX - bucket.count),
        retryAfterMs: 0
    };
}

function buildGiftIdempotencyKey(senderId, receiverId, giftFile, requestId) {
    const rid = String(requestId || "").trim();
    if (rid) {
        return "rid:" + senderId + ":" + rid;
    }
    return "auto:" + senderId + ":" + receiverId + ":" + String(giftFile || "");
}

function beginGiftIdempotent(key) {
    const now = Date.now();
    const row = GiftIdempotencyStore.get(key);
    if (row && row.expiresAt > now) {
        return { ok: false, row: row };
    }
    const fresh = { status: "pending", createdAt: now, expiresAt: now + GIFT_IDEMPOTENCY_TTL_MS, response: null };
    GiftIdempotencyStore.set(key, fresh);
    return { ok: true, row: fresh };
}

function completeGiftIdempotent(key, responseData) {
    const now = Date.now();
    GiftIdempotencyStore.set(key, {
        status: "done",
        createdAt: now,
        expiresAt: now + GIFT_IDEMPOTENCY_TTL_MS,
        response: responseData || null
    });
}

setInterval(cleanupGiftRateBuckets, 60 * 1000);
setInterval(cleanupGiftIdempotencyStore, 20 * 1000);

async function initSocketRedisAdapter() {
    const redisUrl = REDIS_URL || "redis://127.0.0.1:6379";
    if (!SOCKET_REDIS_ENABLED) {
        console.log("[SOCKET-REDIS] Disabled (set SOCKET_REDIS_ENABLED=1).");
        return;
    }
    if (!REDIS_URL) {
        console.log("[SOCKET-REDIS] Disabled (missing REDIS_URL).");
        return;
    }
    let createAdapter;
    let createClient;
    try {
        ({ createAdapter } = require("@socket.io/redis-adapter"));
        ({ createClient } = require("redis"));
    } catch (err) {
        console.log("[SOCKET-REDIS] Package missing:", err && err.message ? err.message : err);
        return;
    }
    const pubClient = createClient({ url: redisUrl });
    const subClient = pubClient.duplicate();
    pubClient.on("error", (err) => console.log("[SOCKET-REDIS][pub]", err && err.message ? err.message : err));
    subClient.on("error", (err) => console.log("[SOCKET-REDIS][sub]", err && err.message ? err.message : err));
    try {
        await Promise.all([pubClient.connect(), subClient.connect()]);
        io.adapter(createAdapter(pubClient, subClient, {
            requestsTimeout: SOCKET_REDIS_REQUESTS_TIMEOUT,
            publishOnSpecificResponseChannel: SOCKET_REDIS_SPECIFIC_CHANNEL
        }));
        console.log("[SOCKET-REDIS] Adapter enabled:", redisUrl, "| requestsTimeout=" + SOCKET_REDIS_REQUESTS_TIMEOUT + " | specificChannel=" + SOCKET_REDIS_SPECIFIC_CHANNEL);
    } catch (err) {
        console.log("[SOCKET-REDIS] Connect failed:", err && err.message ? err.message : err);
    }
}

initSocketRedisAdapter().catch((err) => {
    console.log("[SOCKET-REDIS] Init failed:", err && err.message ? err.message : err);
});

async function initSharedStateRedis() {
    if (!SHARED_STATE_ENABLED) {
        return;
    }
    try {
        const { createClient } = require("redis");
        const client = createClient({ url: REDIS_URL });
        client.on("error", (err) => console.log("[STATE-REDIS]", err && err.message ? err.message : err));
        await client.connect();
        SharedStateRedisClient = client;
        await sharedStateDel("pinned_presence", VIRTUAL_PRESENCE_SHARED_ID).catch(() => {});
        console.log("[STATE-REDIS] Shared state enabled:", REDIS_URL);
    } catch (err) {
        console.log("[STATE-REDIS] Init failed:", err && err.message ? err.message : err);
    }
}

initSharedStateRedis().catch((err) => {
    console.log("[STATE-REDIS] Unexpected init failure:", err && err.message ? err.message : err);
});

if (io && typeof io.on === "function") {
    io.on("owner_runtime_sync", function (nextState) {
        applyOwnerRuntimeState(nextState);
    });
    io.on("site_runtime_sync", function (nextState) {
        applySiteRuntimeState(nextState);
    });
    io.on("internal_cache_purge", function () {
        clearInternalSiteCaches();
    });
    io.on("internal_cache_warmup", function () {
        warmInternalSiteCaches().catch(() => {});
    });
    io.on("competition_hint_sync", function (payload) {
        if (!payload || !payload.key) {
            return;
        }
        applyCompetitionHint(payload.key, payload.hint);
    });
    io.on("virtual_user_disconnect", function (payload) {
        if (!payload || !payload.id) {
            return;
        }
        const localUser = UserInfo[String(payload.id)];
        if (!localUser || localUser.islogin !== "بوت") {
            return;
        }
        UserDisconnect({
            id: String(payload.id),
            state: payload.state == null ? 2 : payload.state
        });
    });
    io.on("virtual_user_disconnect_bulk", function (payload) {
        const ids = payload && Array.isArray(payload.ids) ? payload.ids : [];
        for (let i = 0; i < ids.length; i += 1) {
            const userId = String(ids[i] || "").trim();
            if (!userId) {
                continue;
            }
            const localUser = UserInfo[userId];
            if (!localUser || localUser.islogin !== "بوت") {
                continue;
            }
            UserDisconnect({
                id: userId,
                state: payload && payload.state == null ? 2 : payload.state
            });
        }
    });
    io.on("virtual_bots_talk_start", function (payload) {
        startBotTalkLoop(payload && payload.message, payload && payload.intervalMs);
    });
    io.on("virtual_bots_talk_stop", function () {
        stopBotTalkLoop();
    });
}

if (SHARED_STATE_ENABLED) {
    const ownerRuntimeSyncTimer = setInterval(function () {
        syncOwnerRuntimeStateFromShared().catch(() => {});
    }, OWNER_RUNTIME_SYNC_INTERVAL_MS);
    if (ownerRuntimeSyncTimer && typeof ownerRuntimeSyncTimer.unref === "function") {
        ownerRuntimeSyncTimer.unref();
    }
    const siteRuntimeSyncTimer = setInterval(function () {
        syncSiteRuntimeStateFromShared().catch(() => {});
    }, SITE_RUNTIME_SYNC_INTERVAL_MS);
    if (siteRuntimeSyncTimer && typeof siteRuntimeSyncTimer.unref === "function") {
        siteRuntimeSyncTimer.unref();
    }
}

scheduleAutoCacheMaintenance();

function getSharedStateKey(scope, id) {
    return "alhawia:state:" + String(scope || "").trim() + ":" + String(id || "").trim();
}

const VIRTUAL_PRESENCE_SHARED_ID = "__all__";
const DISTRIBUTED_PRESENCE_SHARED_ID = "__live__";
const DISTRIBUTED_PRESENCE_ROW_STALE_MS = Math.max(15000, parseInt(process.env.DISTRIBUTED_PRESENCE_ROW_STALE_MS || "90000", 10) || 90000);
const DISTRIBUTED_PRESENCE_HEARTBEAT_MS = Math.max(10000, parseInt(process.env.DISTRIBUTED_PRESENCE_HEARTBEAT_MS || "30000", 10) || 30000);
const DISTRIBUTED_PRESENCE_BOOT_STALE_MS = Math.max(
    15000,
    parseInt(process.env.DISTRIBUTED_PRESENCE_BOOT_STALE_MS || String(DISTRIBUTED_PRESENCE_HEARTBEAT_MS * 3), 10) || (DISTRIBUTED_PRESENCE_HEARTBEAT_MS * 3)
);
const DISTRIBUTED_PRESENCE_BOOT_ID = [
    String(process.env.NODE_APP_INSTANCE || process.env.pm_id || "0"),
    String(process.pid || "0"),
    Date.now().toString(36),
    crypto.randomBytes(4).toString("hex")
].join(":");

async function sharedStateGet(scope, id) {
    if (!SharedStateRedisClient) {
        return null;
    }
    try {
        const raw = await SharedStateRedisClient.get(getSharedStateKey(scope, id));
        if (!raw) {
            return null;
        }
        return JSON.parse(raw);
    } catch (error) {
        console.log("[STATE-REDIS] get failed:", error && error.message ? error.message : error);
        return null;
    }
}

async function sharedStateSet(scope, id, value) {
    if (!SharedStateRedisClient) {
        return false;
    }
    try {
        await SharedStateRedisClient.set(getSharedStateKey(scope, id), JSON.stringify(value || null));
        return true;
    } catch (error) {
        console.log("[STATE-REDIS] set failed:", error && error.message ? error.message : error);
        return false;
    }
}

async function sharedStateDel(scope, id) {
    if (!SharedStateRedisClient) {
        return false;
    }
    try {
        await SharedStateRedisClient.del(getSharedStateKey(scope, id));
        return true;
    } catch (error) {
        console.log("[STATE-REDIS] del failed:", error && error.message ? error.message : error);
        return false;
    }
}

function normalizeVirtualPresenceMap(input) {
    const source = input && typeof input === "object" ? input : {};
    const out = Object.create(null);
    Object.keys(source).forEach(function (id) {
        const row = source[id];
        if (!row || !row.id) {
            return;
        }
        out[String(row.id)] = Object.assign({}, row, {
            id: String(row.id)
        });
    });
    return out;
}

async function getDistributedVirtualPresenceMap() {
    const shared = await sharedStateGet("virtual_presence", VIRTUAL_PRESENCE_SHARED_ID);
    return normalizeVirtualPresenceMap(shared);
}

async function getDistributedPinnedPresenceMap() {
    const shared = await sharedStateGet("pinned_presence", VIRTUAL_PRESENCE_SHARED_ID);
    return normalizeVirtualPresenceMap(shared);
}

function getDistributedPresenceRowsRedisKey() {
    return getSharedStateKey("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID);
}

function getDistributedPresenceBootsRedisKey() {
    return getSharedStateKey("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID);
}

function normalizeDistributedPresenceRow(input, fallbackId) {
    if (!input || typeof input !== "object") {
        return null;
    }
    const row = Object.assign({}, input);
    const safeId = String(row.id || fallbackId || "").trim();
    if (!safeId) {
        return null;
    }
    row.id = safeId;
    row.roomid = row.roomid == null || row.roomid === ""
        ? (row.idroom == null || row.idroom === "" ? null : String(row.idroom))
        : String(row.roomid);
    const aliveTs = Math.max(0, parseInt(row._alive_ts, 10) || 0);
    if (aliveTs && (Date.now() - aliveTs) > DISTRIBUTED_PRESENCE_ROW_STALE_MS) {
        return null;
    }
    delete row._alive_ts;
    delete row._boot_id;
    return row;
}

async function getDistributedPresenceBootsMap() {
    if (!SharedStateRedisClient) {
        return Object.create(null);
    }
    const out = Object.create(null);
    const staleIds = [];
    const now = Date.now();
    try {
        if (typeof SharedStateRedisClient.hGetAll === "function") {
            const rawMap = await SharedStateRedisClient.hGetAll(getDistributedPresenceBootsRedisKey());
            Object.keys(rawMap || {}).forEach(function (bootId) {
                const safeBootId = String(bootId || "").trim();
                if (!safeBootId) {
                    return;
                }
                const aliveTs = Math.max(0, parseInt(rawMap[bootId], 10) || 0);
                if (!aliveTs || (now - aliveTs) > DISTRIBUTED_PRESENCE_BOOT_STALE_MS) {
                    staleIds.push(safeBootId);
                    return;
                }
                out[safeBootId] = aliveTs;
            });
            if (staleIds.length && typeof SharedStateRedisClient.hDel === "function") {
                SharedStateRedisClient.hDel(getDistributedPresenceBootsRedisKey(), staleIds.filter(Boolean)).catch(() => {});
            }
            return out;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed boots read failed:", error && error.message ? error.message : error);
    }
    const fallbackMap = await sharedStateGet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID);
    const source = fallbackMap && typeof fallbackMap === "object" ? fallbackMap : {};
    let changed = false;
    Object.keys(source).forEach(function (bootId) {
        const safeBootId = String(bootId || "").trim();
        if (!safeBootId) {
            changed = true;
            return;
        }
        const aliveTs = Math.max(0, parseInt(source[bootId], 10) || 0);
        if (!aliveTs || (now - aliveTs) > DISTRIBUTED_PRESENCE_BOOT_STALE_MS) {
            changed = true;
            return;
        }
        out[safeBootId] = aliveTs;
    });
    if (changed) {
        sharedStateSet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID, out).catch(() => {});
    }
    return out;
}

async function touchDistributedPresenceBoot() {
    if (!SharedStateRedisClient) {
        return false;
    }
    const now = Date.now();
    try {
        if (typeof SharedStateRedisClient.hSet === "function") {
            await SharedStateRedisClient.hSet(getDistributedPresenceBootsRedisKey(), DISTRIBUTED_PRESENCE_BOOT_ID, String(now));
            return true;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed boot touch failed:", error && error.message ? error.message : error);
    }
    const current = await sharedStateGet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID) || Object.create(null);
    current[DISTRIBUTED_PRESENCE_BOOT_ID] = now;
    return sharedStateSet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID, current);
}

async function deleteDistributedPresenceBoot() {
    if (!SharedStateRedisClient) {
        return false;
    }
    try {
        if (typeof SharedStateRedisClient.hDel === "function") {
            await SharedStateRedisClient.hDel(getDistributedPresenceBootsRedisKey(), DISTRIBUTED_PRESENCE_BOOT_ID);
            return true;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed boot delete failed:", error && error.message ? error.message : error);
    }
    const current = await sharedStateGet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID) || Object.create(null);
    if (!current[DISTRIBUTED_PRESENCE_BOOT_ID]) {
        return true;
    }
    delete current[DISTRIBUTED_PRESENCE_BOOT_ID];
    return sharedStateSet("presence_live_boots", DISTRIBUTED_PRESENCE_SHARED_ID, current);
}

async function getDistributedPresenceRowsMap() {
    if (!SharedStateRedisClient) {
        return Object.create(null);
    }
    const out = Object.create(null);
    const staleIds = [];
    const activeBoots = await getDistributedPresenceBootsMap();
    try {
        if (typeof SharedStateRedisClient.hGetAll === "function") {
            const rawMap = await SharedStateRedisClient.hGetAll(getDistributedPresenceRowsRedisKey());
            Object.keys(rawMap || {}).forEach(function (id) {
                let parsed = null;
                try {
                    parsed = JSON.parse(rawMap[id]);
                } catch (error) {}
                const rowBootId = String(parsed && parsed._boot_id || "").trim();
                if (rowBootId && !activeBoots[rowBootId]) {
                    staleIds.push(String(id || "").trim());
                    return;
                }
                const normalized = normalizeDistributedPresenceRow(parsed, id);
                if (!normalized) {
                    staleIds.push(String(id || "").trim());
                    return;
                }
                out[String(normalized.id)] = normalized;
            });
            if (staleIds.length && typeof SharedStateRedisClient.hDel === "function") {
                SharedStateRedisClient.hDel(getDistributedPresenceRowsRedisKey(), staleIds.filter(Boolean)).catch(() => {});
            }
            return out;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed rows hash read failed:", error && error.message ? error.message : error);
    }
    const fallbackMap = await sharedStateGet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID);
    const source = fallbackMap && typeof fallbackMap === "object" ? fallbackMap : {};
    let changed = false;
    Object.keys(source).forEach(function (id) {
        const rowBootId = String(source[id] && source[id]._boot_id || "").trim();
        if (rowBootId && !activeBoots[rowBootId]) {
            changed = true;
            return;
        }
        const normalized = normalizeDistributedPresenceRow(source[id], id);
        if (!normalized) {
            changed = true;
            return;
        }
        out[String(normalized.id)] = normalized;
    });
    if (changed) {
        sharedStateSet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID, out).catch(() => {});
    }
    return out;
}

async function upsertDistributedPresenceRow(userRow) {
    const meta = buildPresenceMetaFromUserRow(userRow);
    if (!meta || !meta.id || !SharedStateRedisClient) {
        return false;
    }
    const safeId = String(meta.id || "").trim();
    const storageRow = Object.assign({}, meta, {
        id: safeId,
        _alive_ts: Date.now(),
        _boot_id: DISTRIBUTED_PRESENCE_BOOT_ID
    });
    try {
        if (typeof SharedStateRedisClient.hSet === "function") {
            await SharedStateRedisClient.hSet(getDistributedPresenceRowsRedisKey(), safeId, JSON.stringify(storageRow));
            return true;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed row upsert failed:", error && error.message ? error.message : error);
    }
    const current = await sharedStateGet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID) || Object.create(null);
    current[safeId] = storageRow;
    return sharedStateSet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID, current);
}

async function deleteDistributedPresenceRow(userId) {
    const safeId = String(userId || "").trim();
    if (!safeId || !SharedStateRedisClient) {
        return false;
    }
    try {
        if (typeof SharedStateRedisClient.hDel === "function") {
            await SharedStateRedisClient.hDel(getDistributedPresenceRowsRedisKey(), safeId);
            return true;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed row delete failed:", error && error.message ? error.message : error);
    }
    const current = await sharedStateGet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID) || Object.create(null);
    if (!current[safeId]) {
        return true;
    }
    delete current[safeId];
    return sharedStateSet("presence_live_rows", DISTRIBUTED_PRESENCE_SHARED_ID, current);
}

async function getDistributedPresenceMeta(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    const localUser = getSocketUserSnapshot(safeId);
    if (localUser && localUser.offline !== true) {
        return buildPresenceMetaFromUserRow(localUser);
    }
    const current = await getDistributedPresenceRowsMap();
    return current[safeId] || null;
}

const DISTRIBUTED_PRESENCE_PATCH_FIELDS = Object.freeze({
    bg: true,
    co: true,
    evaluation: true,
    ico: true,
    gift_ico: true,
    idreg: true,
    lid: true,
    uid: true,
    meiut: true,
    mcol: true,
    msg: true,
    istolk: true,
    username: true,
    rank: true,
    power: true,
    rep: true,
    coin: true,
    islogin: true,
    pic: true,
    pich: true,
    roomid: true,
    time: true,
    stat: true,
    offline: true,
    s: true,
    yp: true,
    them: true,
    cover: true,
    site_badge_id: true,
    site_badge: true,
    topic: true,
    ucol: true,
    busy: true,
    alerts: true,
    nopmcall: true,
    nopmvideocall: true
});

async function patchDistributedPresenceMeta(socketId, patch) {
    const safeId = String(socketId || "").trim();
    if (!safeId || !patch || typeof patch !== "object") {
        return null;
    }
    const current = await getDistributedPresenceMeta(safeId);
    if (!current) {
        return null;
    }
    const presencePatch = {};
    Object.keys(patch).forEach(function (key) {
        if (DISTRIBUTED_PRESENCE_PATCH_FIELDS[key]) {
            presencePatch[key] = patch[key];
        }
    });
    const next = Object.assign({}, current, presencePatch, {
        id: safeId,
        meta_ts: Date.now()
    });
    await upsertDistributedPresenceRow(next);
    return next;
}

async function upsertDistributedVirtualPresence(userRow) {
    const meta = buildPresenceMetaFromUserRow(userRow);
    if (!meta || !meta.id) {
        return false;
    }
    if (!SharedStateRedisClient) {
        return false;
    }
    const current = await getDistributedVirtualPresenceMap();
    current[String(meta.id)] = Object.assign({}, meta, {
        id: String(meta.id)
    });
    return sharedStateSet("virtual_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

async function deleteDistributedVirtualPresence(userId) {
    const safeId = String(userId || "").trim();
    if (!safeId || !SharedStateRedisClient) {
        return false;
    }
    const current = await getDistributedVirtualPresenceMap();
    if (!current[safeId]) {
        return true;
    }
    delete current[safeId];
    return sharedStateSet("virtual_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

async function upsertDistributedPinnedPresence(userRow) {
    const meta = buildPresenceMetaFromUserRow(userRow);
    if (!meta || !meta.id) {
        return false;
    }
    if (!SharedStateRedisClient) {
        return false;
    }
    const current = await getDistributedPinnedPresenceMap();
    current[String(meta.id)] = Object.assign({}, meta, {
        id: String(meta.id)
    });
    return sharedStateSet("pinned_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

async function deleteDistributedPinnedPresence(userId) {
    const safeId = String(userId || "").trim();
    if (!safeId || !SharedStateRedisClient) {
        return false;
    }
    const current = await getDistributedPinnedPresenceMap();
    if (!current[safeId]) {
        return true;
    }
    delete current[safeId];
    return sharedStateSet("pinned_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

function matchesPresenceIdentity(candidate, identity) {
    if (!candidate || !identity) {
        return false;
    }
    const candidateLid = String(candidate.lid || "").trim();
    const identityLid = String(identity.lid || "").trim();
    if (candidateLid && identityLid) {
        return candidateLid === identityLid;
    }
    const candidateUid = String(candidate.uid || "").trim();
    const identityUid = String(identity.uid || "").trim();
    if (candidateUid && identityUid) {
        return candidateUid === identityUid;
    }
    const candidateIdreg = String(candidate.idreg || "").trim().replace(/^#/, "");
    const identityIdreg = String(identity.idreg || "").trim().replace(/^#/, "");
    if (candidateIdreg && identityIdreg) {
        return candidateIdreg === identityIdreg;
    }
    return false;
}

async function deleteDistributedPinnedPresenceByIdentity(identity, preserveSocketId) {
    if (!SharedStateRedisClient || !identity) {
        return false;
    }
    const current = await getDistributedPinnedPresenceMap();
    const preserveId = String(preserveSocketId || "").trim();
    let changed = false;
    Object.keys(current).forEach(function (id) {
        if (preserveId && id === preserveId) {
            return;
        }
        if (!matchesPresenceIdentity(current[id], identity)) {
            return;
        }
        delete current[id];
        changed = true;
    });
    if (!changed) {
        return true;
    }
    return sharedStateSet("pinned_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

async function deleteDistributedVirtualPresenceMany(userIds) {
    if (!SharedStateRedisClient) {
        return false;
    }
    const ids = Array.isArray(userIds) ? userIds.map(function (id) {
        return String(id || "").trim();
    }).filter(Boolean) : [];
    if (!ids.length) {
        return true;
    }
    const current = await getDistributedVirtualPresenceMap();
    let changed = false;
    ids.forEach(function (id) {
        if (current[id]) {
            delete current[id];
            changed = true;
        }
    });
    if (!changed) {
        return true;
    }
    return sharedStateSet("virtual_presence", VIRTUAL_PRESENCE_SHARED_ID, current);
}

async function getDistributedVirtualPresenceEntry(userId) {
    const safeId = String(userId || "").trim();
    if (!safeId) {
        return null;
    }
    const current = await getDistributedVirtualPresenceMap();
    return current[safeId] || null;
}

function normalizeOwnerRuntimeState(input) {
    const source = input && typeof input === "object" ? input : {};
    const parsedMaxRep = parseInt(source.maxRep != null ? source.maxRep : source.MaxRep, 10);
    const next = {
        bars: !!source.bars,
        offline: !!source.offline,
        cooment: !!source.cooment,
        isbanner: !!source.isbanner,
        rc: source.rc === undefined ? true : !!source.rc,
        vpn: !!(source.vpn != null ? source.vpn : source.Vpn),
        tv: String(source.tv != null ? source.tv : source.Tv || ""),
        maxRep: Math.max(3, Math.min(100, Number.isFinite(parsedMaxRep) ? parsedMaxRep : 3)),
        room: String(source.room || "D8D8A9A9C00"),
        datafinish: source.datafinish || new Date(),
        updatedAt: Math.max(0, parseInt(source.updatedAt, 10) || 0)
    };
    if (!next.updatedAt) {
        next.updatedAt = Date.now();
    }
    return next;
}

function buildOwnerRuntimeStateFromOwnerRow(ownerRow) {
    return normalizeOwnerRuntimeState({
        bars: ownerRow && ownerRow.bars,
        offline: ownerRow && ownerRow.offline,
        cooment: ownerRow && ownerRow.cooment,
        isbanner: ownerRow && ownerRow.isbanner,
        rc: ownerRow && ownerRow.rc,
        vpn: ownerRow && ownerRow.Vpn,
        tv: ownerRow && ownerRow.Tv,
        maxRep: ownerRow && ownerRow.MaxRep,
        room: ownerRow && ownerRow.room,
        datafinish: ownerRow && ownerRow.datafinish
    });
}

function applyOwnerRuntimeState(nextState) {
    const next = normalizeOwnerRuntimeState(nextState);
    if ((OwnerRuntimeState.updatedAt || 0) > (next.updatedAt || 0)) {
        return OwnerRuntimeState;
    }
    OwnerRuntimeState = next;
    BarFix = next.bars;
    Offline = next.offline;
    cooment = next.cooment;
    isbannerdone = next.isbanner;
    isrc = next.rc;
    isVPN = next.vpn;
    IsTV = next.tv;
    MaxRep = next.maxRep;
    RoomEnter = next.room;
    DataFinish = next.datafinish;
    return OwnerRuntimeState;
}

async function storeOwnerRuntimeState(nextState) {
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("owner_runtime", OWNER_RUNTIME_SHARED_ID, normalizeOwnerRuntimeState(nextState));
}

async function publishOwnerRuntimeState(patch) {
    const next = applyOwnerRuntimeState(Object.assign({}, OwnerRuntimeState, patch || {}, {
        updatedAt: Date.now()
    }));
    await storeOwnerRuntimeState(next);
    if (io && typeof io.serverSideEmit === "function") {
        try {
            io.serverSideEmit("owner_runtime_sync", next);
        } catch (error) {}
    }
    return next;
}

async function syncOwnerRuntimeStateFromShared() {
    if (!SharedStateRedisClient) {
        return OwnerRuntimeState;
    }
    const next = await sharedStateGet("owner_runtime", OWNER_RUNTIME_SHARED_ID);
    if (next) {
        return applyOwnerRuntimeState(next);
    }
    return OwnerRuntimeState;
}

function createPeerSlots() {
    const slots = {};
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        slots[i] = { id: "", ev: false };
    }
    return slots;
}

function createLockedSlots() {
    const slots = {};
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        slots[String(i)] = 0;
    }
    return slots;
}

function normalizeLockedSlots(value) {
    const locked = createLockedSlots();
    if (value && typeof value === "object") {
        for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
            const key = String(i);
            locked[key] = value[key] ? 1 : 0;
        }
    }
    return locked;
}

function parseRoomJson(value, fallback) {
    if (value && typeof value === "object") {
        return value;
    }
    if (typeof value === "string" && value.trim()) {
        try {
            return JSON.parse(value);
        } catch (error) {
            return fallback;
        }
    }
    return fallback;
}

function getRoomById(roomId) {
    if (!roomId || !Array.isArray(roomslists)) {
        return null;
    }
    const roomIndex = roomslists.findIndex((x) => x.id == roomId);
    if (roomIndex === -1) {
        return null;
    }
    return roomslists[roomIndex];
}

function ensureRoomMicState(roomId) {
    if (!roomId) {
        return null;
    }
    if (!PeerRoom[roomId]) {
        PeerRoom[roomId] = createPeerSlots();
    }
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        const key = String(i);
        if (!PeerRoom[roomId][key] || typeof PeerRoom[roomId][key] !== "object") {
            PeerRoom[roomId][key] = { id: "", ev: false };
        }
    }
    if (!PeerRoomLocks[roomId]) {
        const room = getRoomById(roomId);
        const stageState = parseRoomJson(room && room.stage_state, null);
        PeerRoomLocks[roomId] = normalizeLockedSlots(stageState);
    }
    PeerRoomLocks[roomId] = normalizeLockedSlots(PeerRoomLocks[roomId]);
    if (!PeerRoomMuted[roomId] || typeof PeerRoomMuted[roomId] !== "object") {
        PeerRoomMuted[roomId] = {};
    }
    return PeerRoom[roomId];
}

async function buildRoomMicState(roomId) {
    await cleanupStaleRoomMicSlots(roomId);
    const data = ensureRoomMicState(roomId) || createPeerSlots();
    const roomMicLimit = getRoomMicLimit(roomId);
    const lockedSlots = normalizeLockedSlots(PeerRoomLocks[roomId]);
    for (let i = roomMicLimit + 1; i <= MIC_SLOT_COUNT; i++) {
        const key = String(i);
        if (data[key]) {
            data[key].id = "";
            data[key].ev = false;
        }
        lockedSlots[key] = 0;
    }
    PeerRoomLocks[roomId] = lockedSlots;
    return {
        data: data,
        micCount: roomMicLimit,
        lockedSlots: lockedSlots,
        mutedUsers: PeerRoomMuted[roomId] || {},
    };
}

async function serializeRoomMicState(roomId) {
    const state = await buildRoomMicState(roomId);
    return {
        data: JSON.parse(JSON.stringify(state.data || createPeerSlots())),
        micCount: parseInt(state.micCount, 10) || 0,
        lockedSlots: Object.assign({}, state.lockedSlots || createLockedSlots()),
        mutedUsers: Object.assign({}, state.mutedUsers || {})
    };
}

function hydrateRoomMicState(roomId, payload) {
    if (!roomId) {
        return;
    }
    const state = payload && typeof payload === "object" ? payload : {};
    PeerRoom[roomId] = createPeerSlots();
    const incomingData = state.data && typeof state.data === "object" ? state.data : {};
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        const key = String(i);
        const row = incomingData[key] && typeof incomingData[key] === "object" ? incomingData[key] : {};
        PeerRoom[roomId][key] = {
            id: String(row.id || ""),
            ev: !!row.ev
        };
    }
    PeerRoomLocks[roomId] = normalizeLockedSlots(state.lockedSlots || createLockedSlots());
    PeerRoomMuted[roomId] = Object.assign({}, state.mutedUsers || {});
}

async function syncRoomMicState(roomId) {
    if (!roomId) {
        return buildRoomMicState(roomId);
    }
    const shared = await sharedStateGet("mic", roomId);
    if (shared) {
        hydrateRoomMicState(roomId, shared);
    } else if (SharedStateRedisClient) {
        await sharedStateSet("mic", roomId, await serializeRoomMicState(roomId));
    }
    return buildRoomMicState(roomId);
}

async function persistRoomMicState(roomId) {
    if (!roomId || !SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("mic", roomId, await serializeRoomMicState(roomId));
}

async function emitRoomMicStateToSocket(targetSocket, roomId) {
    if (!targetSocket || !roomId) {
        return;
    }
    const state = await syncRoomMicState(roomId);
    targetSocket.emit("broadcasting", Object.assign({ cmd: "all", roomid: roomId }, state));
}

async function emitRoomMicStateToRoom(roomId) {
    if (!roomId) {
        return;
    }
    const state = await syncRoomMicState(roomId);
    io.to(roomId).emit("broadcasting", Object.assign({ cmd: "all", roomid: roomId }, state));
}
async function buildRoomListenerCount(roomId) {
    const safeRoomId = String(roomId || "").trim();
    if (!safeRoomId) {
        return 0;
    }
    const room = getRoomById(safeRoomId);
    if (!room || !room.broadcast) {
        return 0;
    }
    await syncRoomMicState(safeRoomId);
    const roomPeers = ensureRoomMicState(safeRoomId) || createPeerSlots();
    const speakerIds = new Set();
    for (let i = 1; i <= MIC_SLOT_COUNT; i += 1) {
        const slot = roomPeers[String(i)];
        if (slot && slot.ev && slot.id) {
            speakerIds.add(String(slot.id));
        }
    }
    const rows = await getPresenceRowsSnapshot();
    const seenIds = new Set();
    let count = 0;
    for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        if (!row || !row.id || row.s != null) {
            continue;
        }
        const rowId = String(row.id || "").trim();
        if (!rowId || seenIds.has(rowId)) {
            continue;
        }
        seenIds.add(rowId);
        const rowRoomId = row.roomid == null ? "" : String(row.roomid || "").trim();
        if (rowRoomId !== safeRoomId) {
            continue;
        }
        const rowStat = parseInt(row.stat, 10) || 0;
        if (row.offline === true || rowStat === 3) {
            continue;
        }
        if (speakerIds.has(rowId)) {
            continue;
        }
        count += 1;
    }
    return count;
}
async function emitRoomListenerCountToSocket(targetSocket, roomId) {
    const safeRoomId = String(roomId || "").trim();
    const room = getRoomById(safeRoomId);
    if (!targetSocket || !safeRoomId || !room || !room.broadcast) {
        return;
    }
    targetSocket.emit("broadcasting", {
        cmd: "listeners-count",
        roomid: safeRoomId,
        count: await buildRoomListenerCount(safeRoomId)
    });
}
async function emitRoomListenerCountToRoom(roomId) {
    const safeRoomId = String(roomId || "").trim();
    const room = getRoomById(safeRoomId);
    if (!safeRoomId || !room || !room.broadcast) {
        return;
    }
    io.to(safeRoomId).emit("broadcasting", {
        cmd: "listeners-count",
        roomid: safeRoomId,
        count: await buildRoomListenerCount(safeRoomId)
    });
}
function queueStageListenerBootstrap(socket, roomId, delayMs) {
    if (!socket || !roomId) {
        return;
    }
    const waitMs = Math.max(0, parseInt(delayMs, 10) || 0);
    setTimeout(async () => {
        try {
            if (!socket.id || !UserInfo[socket.id]) {
                return;
            }
            if (String(UserInfo[socket.id].idroom || "") !== String(roomId || "")) {
                return;
            }
            io.to(roomId).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: roomId, rebroadcast: true });
            await emitRoomMicStateToSocket(socket, roomId);
        } catch (error) {}
    }, waitMs);
}

async function clearUserMicSlots(roomId, userId) {
    if (!roomId || !userId) {
        return false;
    }
    const roomPeers = ensureRoomMicState(roomId);
    if (!roomPeers) {
        return false;
    }
    let changed = false;
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        if (roomPeers[i] && roomPeers[i].id == userId) {
            roomPeers[i].id = "";
            roomPeers[i].ev = false;
            changed = true;
        }
    }
    if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][userId] !== undefined) {
        delete PeerRoomMuted[roomId][userId];
        changed = true;
    }
    if (changed) {
        try {
            await persistRoomMicState(roomId);
        } catch (error) {}
    }
    return changed;
}

async function cleanupStaleRoomMicSlots(roomId) {
    if (!roomId) {
        return false;
    }
    const roomPeers = ensureRoomMicState(roomId);
    if (!roomPeers) {
        return false;
    }
    const roomIdSafe = String(roomId || "");
    const sessionCache = new Map();
    const resolveUserSession = async (socketId) => {
        const safeSocketId = String(socketId || "").trim();
        if (!safeSocketId) {
            return null;
        }
        if (sessionCache.has(safeSocketId)) {
            return sessionCache.get(safeSocketId);
        }
        let sessionMeta = null;
        try {
            sessionMeta = await getActiveSocketUserSessionMeta(safeSocketId);
        } catch (err) {
            sessionMeta = null;
        }
        sessionCache.set(safeSocketId, sessionMeta || null);
        return sessionMeta || null;
    };
    let changed = false;
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        const key = String(i);
        const slot = roomPeers[key];
        if (!slot || !slot.id) {
            continue;
        }
        const staleUserId = String(slot.id);
        const slotUser = await resolveUserSession(staleUserId);
        const slotUserRoomId = slotUser && slotUser.roomid != null ? String(slotUser.roomid) : "";
        const slotUserOffline = !!(slotUser && (slotUser.offline === true || (parseInt(slotUser.stat, 10) || 0) === 3));
        const isStale = !slotUser || slotUserOffline || slotUserRoomId !== roomIdSafe;
        if (isStale) {
            slot.id = "";
            slot.ev = false;
            if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][staleUserId] !== undefined) {
                delete PeerRoomMuted[roomId][staleUserId];
            }
            changed = true;
        }
    }
    if (PeerRoomMuted[roomId] && typeof PeerRoomMuted[roomId] === "object") {
        const mutedUserIds = Object.keys(PeerRoomMuted[roomId]);
        for (let mui = 0; mui < mutedUserIds.length; mui += 1) {
            const mutedUserId = mutedUserIds[mui];
            const mutedUser = await resolveUserSession(mutedUserId);
            const mutedUserRoomId = mutedUser && mutedUser.roomid != null ? String(mutedUser.roomid) : "";
            const mutedUserOffline = !!(mutedUser && (mutedUser.offline === true || (parseInt(mutedUser.stat, 10) || 0) === 3));
            if (!mutedUser || mutedUserOffline || mutedUserRoomId !== roomIdSafe) {
                delete PeerRoomMuted[roomId][mutedUserId];
                changed = true;
            }
        }
    }
    if (changed) {
        try {
            await persistRoomMicState(roomId);
        } catch (error) {}
    }
    return changed;
}

function getRoomMicLimit(roomId) {
    try {
        const room = getRoomById(roomId);
        if (!room) {
            return MIC_SLOT_COUNT;
        }
        const stageCount = parseInt(room.stage_count, 10);
        const micLimit = Number.isFinite(stageCount) ? stageCount : parseInt(room.mic, 10);
        if (!Number.isFinite(micLimit)) {
            return MIC_SLOT_COUNT;
        }
        if (micLimit < 0) {
            return 0;
        }
        return Math.min(micLimit, MIC_SLOT_COUNT);
    } catch (error) {
        return MIC_SLOT_COUNT;
    }
}

async function applyRoomMicLocks(roomId, inputLocks) {
    const removedUsers = [];
    if (!roomId) {
        return removedUsers;
    }
    const roomPeers = ensureRoomMicState(roomId);
    const lockedSlots = normalizeLockedSlots(inputLocks);
    const roomMicLimit = getRoomMicLimit(roomId);
    for (let i = roomMicLimit + 1; i <= MIC_SLOT_COUNT; i++) {
        lockedSlots[String(i)] = 0;
    }
    for (let i = 1; i <= MIC_SLOT_COUNT; i++) {
        const key = String(i);
        if (lockedSlots[key] && roomPeers[key] && roomPeers[key].id) {
            removedUsers.push(roomPeers[key].id);
            if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][roomPeers[key].id] !== undefined) {
                delete PeerRoomMuted[roomId][roomPeers[key].id];
            }
            roomPeers[key].id = "";
            roomPeers[key].ev = false;
        }
    }
    PeerRoomLocks[roomId] = lockedSlots;
    try {
        await persistRoomMicState(roomId);
    } catch (error) {}
    return removedUsers;
}

function findUserActiveMicSlotInRoom(roomId, userId) {
    const safeRoomId = String(roomId || "").trim();
    const safeUserId = String(userId || "").trim();
    if (!safeRoomId || !safeUserId) {
        return "";
    }
    const roomPeers = ensureRoomMicState(safeRoomId);
    if (!roomPeers) {
        return "";
    }
    for (let i = 1; i <= MIC_SLOT_COUNT; i += 1) {
        const key = String(i);
        const slot = roomPeers[key];
        if (slot && slot.ev && String(slot.id || "") === safeUserId) {
            return key;
        }
    }
    return "";
}

async function getUserActiveStageVoiceSession(userId) {
    const safeUserId = String(userId || "").trim();
    if (!safeUserId) {
        return null;
    }
    const roomIds = [];
    const appendRoomId = (value) => {
        const safeRoomId = String(value || "").trim();
        if (safeRoomId && roomIds.indexOf(safeRoomId) === -1) {
            roomIds.push(safeRoomId);
        }
    };
    const userSnapshot = getSocketUserSnapshot(safeUserId);
    if (userSnapshot) {
        appendRoomId(userSnapshot.roomid);
        appendRoomId(userSnapshot.idroom);
    }
    Object.keys(PeerRoom || {}).forEach(appendRoomId);
    for (let i = 0; i < roomIds.length; i += 1) {
        const roomId = roomIds[i];
        if (!roomId) {
            continue;
        }
        try {
            await syncRoomMicState(roomId);
        } catch (error) {}
        const slotId = findUserActiveMicSlotInRoom(roomId, safeUserId);
        if (slotId) {
            return {
                userId: safeUserId,
                roomId: roomId,
                slotId: slotId,
                muted: !!(PeerRoomMuted[roomId] && PeerRoomMuted[roomId][safeUserId])
            };
        }
    }
    return null;
}

function normalizePmCallState(state) {
    const safeState = String(state || "").trim().toLowerCase();
    return PM_CALL_BUSY_STATES[safeState] ? safeState : "";
}

function normalizePmCallMediaKind(kind) {
    return String(kind || "").trim().toLowerCase() === "video" ? "video" : "audio";
}

function getPmCallPresence(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    const row = PmCallPresence[safeId];
    if (!row) {
        return null;
    }
    const updatedAt = Math.max(0, parseInt(row.updatedAt, 10) || 0);
    if (updatedAt && (Date.now() - updatedAt) > PM_CALL_LOCK_TTL_MS) {
        delete PmCallPresence[safeId];
        return null;
    }
    const state = normalizePmCallState(row.state);
    if (!state) {
        delete PmCallPresence[safeId];
        return null;
    }
    return {
        userId: safeId,
        peerId: String(row.peerId || ""),
        callId: String(row.callId || ""),
        state: state,
        updatedAt: updatedAt || Date.now()
    };
}

function setPmCallPresence(socketId, peerId, callId, state) {
    const safeId = String(socketId || "").trim();
    const safePeerId = String(peerId || "").trim();
    const safeCallId = String(callId || "").trim();
    const safeState = normalizePmCallState(state);
    if (!safeId) {
        return null;
    }
    if (!safePeerId || !safeCallId || !safeState) {
        delete PmCallPresence[safeId];
        return null;
    }
    PmCallPresence[safeId] = {
        peerId: safePeerId,
        callId: safeCallId,
        state: safeState,
        updatedAt: Date.now()
    };
    return getPmCallPresence(safeId);
}

function clearPmCallPresence(socketId, callId) {
    const safeId = String(socketId || "").trim();
    const safeCallId = String(callId || "").trim();
    if (!safeId || !PmCallPresence[safeId]) {
        return false;
    }
    if (safeCallId && String(PmCallPresence[safeId].callId || "") !== safeCallId) {
        return false;
    }
    delete PmCallPresence[safeId];
    return true;
}

function isSocketBusyInPmCall(socketId, callId, peerId) {
    const presence = getPmCallPresence(socketId);
    if (!presence) {
        return false;
    }
    const safeCallId = String(callId || "").trim();
    const safePeerId = String(peerId || "").trim();
    if (safeCallId && presence.callId === safeCallId) {
        if (!safePeerId || presence.peerId === safePeerId) {
            return false;
        }
    }
    return true;
}

function releasePmCallPair(socketId, peerId, callId) {
    clearPmCallPresence(socketId, callId);
    clearPmCallPresence(peerId, callId);
}

function buildRoomOwnerMeta(userData) {
    if (!userData) {
        return "{}";
    }
    const meta = {
        ownerId: userData.idreg || "",
        ownerUser: userData.username || "",
        ownerTopic: userData.topic || ""
    };
    return JSON.stringify(meta);
}

function getSystemRoomOwner() {
    return {
        owner: "#1",
        meta: JSON.stringify({ ownerId: "#1", ownerUser: "system", ownerTopic: "System", badge_id: "", badge: { name: "", bg: "", icon: "" }, assignments: [] })
    };
}

function normalizeRoomOwnerBadge(value) {
    const badge = { name: "", bg: "", icon: "", bg_type: "static" };
    if (value && typeof value === "object") {
        badge.name = String(value.name || "").trim();
        badge.bg = String(value.bg || "").trim();
        badge.icon = String(value.icon || "").trim();
        const bgType = String(value.bg_type || value.bgType || "").trim().toLowerCase();
        badge.bg_type = bgType === "animated" ? "animated" : "static";
    }
    return badge;
}

function normalizeRoomOwnerAssignment(value) {
    if (!value || typeof value !== "object") {
        return null;
    }
    const userRaw = String(value.userId || value.ownerId || "").trim();
    if (!userRaw) {
        return null;
    }
    const userId = "#" + userRaw.replace(/^#/, "");
    return {
        userId: userId,
        userUser: String(value.userUser || value.ownerUser || "").trim(),
        userTopic: String(value.userTopic || value.ownerTopic || "").trim(),
        badge_id: String(value.badge_id || "").trim(),
        badge: normalizeRoomOwnerBadge(value.badge || {})
    };
}

function parseRoomOwnerMeta(value) {
    let source = value;
    if (typeof source === "string") {
        try {
            source = JSON.parse(source);
        } catch (e) {
            source = {};
        }
    }
    if (!source || typeof source !== "object") {
        source = {};
    }
    const ownerIdRaw = String(source.ownerId || "").trim();
    const ownerId = ownerIdRaw ? ("#" + ownerIdRaw.replace(/^#/, "")) : "#1";
    const ownerUser = String(source.ownerUser || (ownerId === "#1" ? "system" : "")).trim();
    const ownerTopic = String(source.ownerTopic || (ownerId === "#1" ? "System" : "")).trim();
    const out = {
        ownerId: ownerId,
        ownerUser: ownerUser,
        ownerTopic: ownerTopic,
        badge_id: String(source.badge_id || "").trim(),
        badge: normalizeRoomOwnerBadge(source.badge || {})
    };
    const rawAssignments = Array.isArray(source.assignments) ? source.assignments : [];
    out.assignments = [];
    rawAssignments.forEach((entry) => {
        const norm = normalizeRoomOwnerAssignment(entry);
        if (norm) {
            out.assignments.push(norm);
        }
    });
    return out;
}

function upsertRoomOwnerAssignment(metaObj, assignment) {
    if (!metaObj || !assignment) {
        return metaObj;
    }
    if (!Array.isArray(metaObj.assignments)) {
        metaObj.assignments = [];
    }
    const targetId = String(assignment.userId || "").trim();
    if (!targetId || targetId === "#1") {
        return metaObj;
    }
    const idx = metaObj.assignments.findIndex((x) => x && String(x.userId || "").trim() === targetId);
    if (idx === -1) {
        metaObj.assignments.push(assignment);
    } else {
        metaObj.assignments[idx] = assignment;
    }
    return metaObj;
}

function normalizeRoomBadgesCatalog(rawValue) {
    let source = rawValue;
    if (typeof source === "string") {
        try {
            source = JSON.parse(source);
        } catch (e) {
            source = [];
        }
    }
    if (!Array.isArray(source)) {
        source = [];
    }
    const out = [];
    source.forEach((item, index) => {
        if (!item || typeof item !== "object") return;
        const id = String(item.id || ("badge_" + index)).trim();
        const name = String(item.name || "").trim();
        const bg = String(item.bg || "").trim();
        const icon = String(item.icon || "").trim();
        const bgType = String(item.bg_type || item.bgType || "").trim().toLowerCase();
        if (!id || !name) return;
        out.push({ id: id, name: name, bg: bg, icon: icon, bg_type: (bgType === "animated" ? "animated" : "static") });
    });
    return out;
}

function normalizeSiteBadgesCatalog(rawValue) {
    let source = rawValue;
    if (typeof source === "string") {
        try {
            source = JSON.parse(source);
        } catch (e) {
            source = [];
        }
    }
    if (!Array.isArray(source)) {
        source = [];
    }
    const out = [];
    source.forEach((item, index) => {
        if (!item || typeof item !== "object") return;
        const id = String(item.id || ("sbadge_" + index)).trim();
        const name = String(item.name || "").trim();
        const bg = String(item.bg || "").trim();
        const icon = String(item.icon || "").trim();
        const bgType = String(item.bg_type || item.bgType || "").trim().toLowerCase();
        if (!id || !name) return;
        out.push({ id: id, name: name, bg: bg, icon: icon, bg_type: (bgType === "animated" ? "animated" : "static") });
    });
    return out;
}

function normalizeGiftsGit(rawValue) {
    let source = rawValue;
    if (typeof source === "string") {
        try {
            source = JSON.parse(source);
        } catch (e) {
            source = [];
        }
    }
    if (!Array.isArray(source)) {
        source = [];
    }
    const out = [];
    source.forEach((item, index) => {
        if (!item || typeof item !== "object") return;
        const file = String(item.file || item.image || "").trim();
        if (!file) return;
        const coin = Math.max(1, parseInt(item.coin, 10) || 1);
        const id = String(item.id || ("giftgit_" + index + "_" + Date.now())).trim();
        out.push({ id: id, file: file, coin: coin });
    });
    return out;
}

function getSiteBadgeById(badgeId) {
    const id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    const idx = SiteBadges.findIndex((x) => x && String(x.id || "").trim() === id);
    if (idx === -1) {
        return null;
    }
    return SiteBadges[idx];
}

function getRoomBadgeById(badgeId) {
    const id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    const idx = RoomBadges.findIndex((x) => x && String(x.id || "").trim() === id);
    if (idx === -1) {
        return null;
    }
    return RoomBadges[idx];
}

function resolveRoomOwnerAssignment(ownerTargetUser, currentRoom) {
    const requested = String(ownerTargetUser || "").trim();
    if (!requested) {
        if (currentRoom && currentRoom.owner) {
            return Promise.resolve({
                owner: currentRoom.owner,
                meta: currentRoom.room_owner_meta || JSON.stringify({ ownerId: currentRoom.owner, ownerUser: "", ownerTopic: "", badge_id: "", badge: { name: "", bg: "", icon: "" }, assignments: [] })
            });
        }
        return Promise.resolve(getSystemRoomOwner());
    }
    if (requested.toLowerCase() === "system") {
        return Promise.resolve(getSystemRoomOwner());
    }
    const requestedIdMatch = requested.match(/^#?(\d+)$/);
    if (requestedIdMatch) {
        const ownerIdNum = parseInt(requestedIdMatch[1], 10);
        if (!Number.isFinite(ownerIdNum) || ownerIdNum < 1) {
            return Promise.resolve({ error: "معرف العضو غير صالح لتعيينه مالكاً للغرفة" });
        }
        return UsersRepo.getById(ownerIdNum).then((targetUser) => {
            if (!targetUser) {
                return { error: "العضو غير موجود لتعيينه مالكاً للغرفة" };
            }
            return {
                owner: "#" + targetUser.idreg,
                meta: JSON.stringify({
                    ownerId: "#" + targetUser.idreg,
                    ownerUser: targetUser.username || "",
                    ownerTopic: targetUser.topic || targetUser.username || "",
                    assignments: []
                })
            };
        });
    }
    return UsersRepo.getByUserName(requested.toLowerCase()).then((targetUser) => {
        if (!targetUser) {
            return { error: "العضو غير موجود لتعيينه مالكاً للغرفة" };
        }
        return {
            owner: "#" + targetUser.idreg,
            meta: JSON.stringify({
                ownerId: "#" + targetUser.idreg,
                ownerUser: targetUser.username || requested.toLowerCase(),
                ownerTopic: targetUser.topic || targetUser.username || requested.toLowerCase(),
                assignments: []
            })
        };
    });
}

function normalizeCountryMeta(payload) {
    if (!payload || typeof payload !== "object") {
        return null;
    }
    if (typeof payload.country === "string") {
        return { ...payload, country: { iso_code: payload.country } };
    }
    if (payload.country && typeof payload.country === "object") {
        if (typeof payload.country.iso_code === "string" && payload.country.iso_code.length) {
            return payload;
        }
        if (typeof payload.country.code === "string" && payload.country.code.length) {
            return { ...payload, country: { ...payload.country, iso_code: payload.country.code } };
        }
    }
    if (typeof payload.iso_code === "string" && payload.iso_code.length) {
        return { country: { iso_code: payload.iso_code } };
    }
    return null;
}

const COUNTRY_LOOKUP_TIMEOUT_MS = 2500;

function fetchCountryMeta(url) {
    return fetch(url, { signal: AbortSignal.timeout(COUNTRY_LOOKUP_TIMEOUT_MS) })
        .then((res) => (res && res.ok ? res.json() : null))
        .then((data) => normalizeCountryMeta(data))
        .catch(() => null);
}

async function readImageSafe(filePath) {
    try {
        return await Jimp.read(filePath);
    } catch (error) {
        return null;
    }
}

async function writeImageSafe(image, outPath) {
    try {
        await image.write(outPath);
    } catch (error) {
    }
}

async function resizeWriteImageSafe(image, width, height, outPath) {
    try {
        const cloned = image.clone();
        cloned.resize({ w: width, h: height });
        await cloned.write(outPath);
    } catch (error) {
    }
}

function resetDir(dirPath, done) {
    fs.rm(dirPath, { recursive: true, force: true }, () => {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }
        if (typeof done === "function") {
            done();
        }
    });
}

const search = async function (query, nb) {
    let url = "https://www.youtube.com/results?search_query=" + query;
    return fetch(url)
        .then(res => res.text())
        .then(body => {
            let val1 = body.search('itemSectionRenderer');
            let val2 = body.search('},{\"continuationItemRenderer');
            if (val1 === -1 || val2 === -1 || val2 <= val1) {
                return [];
            }
            body = body.slice(val1, val2);
            body = "{\"" + body + "}";
            try {
                body = JSON.parse(body);
            } catch (error) {
                return [];
            }
            if (nb) {
                var max = nb;
            } else {
                var max = 3;
            }
            let c = 0;
            let i = 0;
            var result = [];
            while (c < max && body.itemSectionRenderer && Array.isArray(body.itemSectionRenderer.contents) && i < body.itemSectionRenderer.contents.length) {
                if (body.itemSectionRenderer.contents[i] && body.itemSectionRenderer.contents[i].videoRenderer) {
                    var res =
                    {
                        id: body.itemSectionRenderer.contents[i].videoRenderer.videoId,
                        title: body.itemSectionRenderer.contents[i].videoRenderer.title.runs[0].text,
                        time: body.itemSectionRenderer.contents[i].videoRenderer.lengthText.simpleText,
                        link: "https://www.youtube.com/watch?v=" + body.itemSectionRenderer.contents[i].videoRenderer.videoId,
                        thumbnail: "https://i.ytimg.com/vi/" + body.itemSectionRenderer.contents[i].videoRenderer.videoId + "/hqdefault.jpg"
                    }
                    result.push(res);
                    i++;
                    c++;
                } else {
                    i++;
                }
            }
            return result;
        });
};


const System = {
    system1: false,
    system2: false,
    system3: false,
    system4: false,
    system5: false,
    system6: false,
    system7: true,
};
const BRB_BOT_PIC = "/imgs/brb-bot.svg";
const CAPITALS_BOT_PIC = "/imgs/brb-bot.svg";
const CAPITALS_QUESTIONS = [
    { country: "السعودية", capital: "الرياض" },
    { country: "اليمن", capital: "صنعاء", aliases: ["صنعا"] },
    { country: "مصر", capital: "القاهرة" },
    { country: "سوريا", capital: "دمشق" },
    { country: "العراق", capital: "بغداد" },
    { country: "الأردن", capital: "عمان" },
    { country: "لبنان", capital: "بيروت" },
    { country: "فلسطين", capital: "القدس" },
    { country: "الإمارات", capital: "أبوظبي", aliases: ["ابوظبي", "أبو ظبي", "ابو ظبي"] },
    { country: "قطر", capital: "الدوحة" },
    { country: "الكويت", capital: "الكويت" },
    { country: "البحرين", capital: "المنامة" },
    { country: "عمان", capital: "مسقط" },
    { country: "الجزائر", capital: "الجزائر" },
    { country: "المغرب", capital: "الرباط" },
    { country: "تونس", capital: "تونس" },
    { country: "ليبيا", capital: "طرابلس" },
    { country: "السودان", capital: "الخرطوم" },
    { country: "موريتانيا", capital: "نواكشوط" },
    { country: "تركيا", capital: "أنقرة", aliases: ["انقرة"] },
    { country: "فرنسا", capital: "باريس" },
    { country: "ألمانيا", capital: "برلين", aliases: ["المانيا"] },
    { country: "إيطاليا", capital: "روما", aliases: ["ايطاليا"] },
    { country: "إسبانيا", capital: "مدريد", aliases: ["اسبانيا"] },
    { country: "بريطانيا", capital: "لندن" },
    { country: "روسيا", capital: "موسكو" },
    { country: "الصين", capital: "بكين" },
    { country: "اليابان", capital: "طوكيو" },
    { country: "الهند", capital: "نيودلهي", aliases: ["نيودلهى", "نيو دلهي"] },
    { country: "أمريكا", capital: "واشنطن", aliases: ["واشنطن دي سي", "واشنطن العاصمة"] }
];

const Browser = {
    browser1: false,
    browser2: false,
    browser3: false,
    browser4: false,
    browser5: false,
    browser6: false,
    browser7: false,
    browser8: false,
    browser9: true,
};

var UserInfo = {};
var UserEntre = [];
var UserMuted = [];
var WaitRecon = [];
var WaitBarSend = {};
var TypingThrottleMap = new Map();
var emos = [];
var BandRoom = [];
var dro3s = [];
var GiftsGit = [];
var GiftsGitByFile = Object.create(null);
var sicos = [];
var them3 = [];
var cover3 = [];
var RoomBadges = [];
var SiteBadges = [];
var SiteSetting;
var walllikes;
let SiteRuntimeState = {
    site: null,
    walllikes: {},
    updatedAt: 0
};
var ShowPowers = normalizeShowPowers(Array.isArray(isPowers) ? isPowers : []);
var online = [];
var SystemOpen;
var BrowserOpen;
var ektisar;
var noletter;
var roomslists;
var roomsliste;

const MIME_TYPES = Config.TypeFile;

function normalizeMicProviderSetting(value) {
    const raw = String(value || "").trim().toUpperCase();
    if (raw === "JITSI") {
        return "JITSI";
    }
    return "LIVEKIT";
}

function normalizeRoomMessageThemeSetting(value) {
    const raw = String(value || "").trim().toLowerCase();
    if (raw === "bubble") {
        return "bubble";
    }
    return "classic";
}

function normalizeSiteSettingShape(siteSetting) {
    const source = siteSetting && typeof siteSetting === "object" ? siteSetting : {};
    source.micprovider = normalizeMicProviderSetting(source.micprovider);
    source.roomMessageTheme = normalizeRoomMessageThemeSetting(source.roomMessageTheme);
    return source;
}

function parseWallLikesShape(rawWallLikes) {
    if (rawWallLikes && typeof rawWallLikes === "object") {
        return rawWallLikes;
    }
    if (typeof rawWallLikes === "string" && rawWallLikes.trim()) {
        try {
            return JSON.parse(rawWallLikes);
        } catch (error) {
            return {};
        }
    }
    return {};
}

function normalizeSiteRuntimeState(input) {
    const source = input && typeof input === "object" ? input : {};
    const site = normalizeSiteSettingShape(source.site || {});
    return {
        site: site,
        walllikes: parseWallLikesShape(source.walllikes != null ? source.walllikes : site.walllikes),
        updatedAt: Math.max(0, parseInt(source.updatedAt, 10) || 0) || Date.now()
    };
}

function applySiteRuntimeState(nextState) {
    const next = normalizeSiteRuntimeState(nextState);
    if ((SiteRuntimeState.updatedAt || 0) > (next.updatedAt || 0)) {
        return SiteRuntimeState;
    }
    SiteRuntimeState = next;
    SiteSetting = next.site;
    walllikes = next.walllikes;
    HomePageRenderCache.clear();
    HomePageHtmlCache.clear();
    return SiteRuntimeState;
}

function clearInternalSiteCaches() {
    HomePageRenderCache.clear();
    HomePageHtmlCache.clear();
    SiteScriptCache.clear();
    ApiResponseCache.clear();
    HomePageHtmlInflight.clear();
    HomePageBaseInflight.clear();
    if (PendingGlobalUserUpdatesTimer) {
        clearTimeout(PendingGlobalUserUpdatesTimer);
    }
    if (PendingGlobalUserUpdates && typeof PendingGlobalUserUpdates.clear === "function") {
        PendingGlobalUserUpdates.clear();
    }
    PendingGlobalUserUpdatesTimer = null;
    OnlineLookupCache = {
        at: 0,
        bySocketId: new Map(),
        byIdreg: new Map()
    };
    EntrySlidesCache = { expiresAt: 0, data: [] };
    PublicOnlineCountCache = { expiresAt: 0, value: 0 };
}

function pruneMapByExpiry(cacheMap, isExpired) {
    if (!cacheMap || typeof cacheMap.forEach !== "function") {
        return 0;
    }
    const now = Date.now();
    let removed = 0;
    cacheMap.forEach(function (value, key) {
        try {
            if (isExpired(value, now)) {
                cacheMap.delete(key);
                removed += 1;
            }
        } catch (error) {}
    });
    return removed;
}

function pruneInternalSiteCaches() {
    pruneMapByExpiry(HomePageRenderCache, function (row, now) {
        return !row || !row.staleUntil || row.staleUntil <= now;
    });
    pruneMapByExpiry(HomePageHtmlCache, function (row, now) {
        return !row || !row.staleUntil || row.staleUntil <= now;
    });
    pruneMapByExpiry(SiteScriptCache, function (row, now) {
        return !row || !row.expiresAt || row.expiresAt <= now;
    });
    pruneMapByExpiry(ApiResponseCache, function (row, now) {
        return !row || !row.expiresAt || row.expiresAt <= now;
    });
    if (!EntrySlidesCache.expiresAt || EntrySlidesCache.expiresAt <= Date.now()) {
        EntrySlidesCache = { expiresAt: 0, data: [] };
    }
    if (!PublicOnlineCountCache.expiresAt || PublicOnlineCountCache.expiresAt <= Date.now()) {
        PublicOnlineCountCache = { expiresAt: 0, value: 0 };
    }
}

async function publishInternalCachePurge(meta) {
    clearInternalSiteCaches();
    InternalCacheTelemetry.lastPurgeAt = Date.now();
    const payload = {
        by: String((meta && meta.by) || ""),
        ip: String((meta && meta.ip) || ""),
        updatedAt: Date.now()
    };
    if (io && typeof io.serverSideEmit === "function") {
        try {
            io.serverSideEmit("internal_cache_purge", payload);
        } catch (error) {}
    }
    return payload;
}

function getHomeWarmupTargets() {
    const list = Array.isArray(ListHost) ? ListHost : [];
    const seen = new Set();
    const targets = [];
    list.forEach(function (row) {
        if (!row || !row.hostname) {
            return;
        }
        const hostnameValue = String(row.hostname || "").trim();
        const settingId = String(row.setting || 1);
        const key = hostnameValue + "|" + settingId;
        if (!hostnameValue || seen.has(key)) {
            return;
        }
        seen.add(key);
        targets.push({
            hostname: hostnameValue,
            settingId: settingId
        });
    });
    if (!targets.length) {
        targets.push({
            hostname: String(hostname || "localhost"),
            settingId: "1"
        });
    }
    return targets.slice(0, AUTO_CACHE_WARMUP_MAX_HOSTS);
}

async function warmInternalSiteCaches() {
    getEntrySlides();
    const publicOnlineCount = await getPublicOnlineCount();
    const targets = getHomeWarmupTargets();
    for (let i = 0; i < targets.length; i += 1) {
        const target = targets[i];
        const cacheKey = String(target.settingId || 1);
        const htmlCacheKey = target.hostname + "|" + cacheKey + "|online:" + publicOnlineCount;
        const baseResult = await getOrCreateHomeBase(cacheKey, function () {
            return SettingRepo.getById(target.settingId).then((isdres) => {
                if (!isdres) {
                    throw new Error("PAGE_NOT_FOUND");
                }
                let siteSettings;
                try {
                    siteSettings = JSON.parse(isdres.site);
                } catch (error) {
                    throw new Error("INVALID_SITE_SETTINGS_JSON");
                }
                if (!siteSettings || !siteSettings["siteScript"]) {
                    throw new Error("SITE_SCRIPT_SETTING_MISSING");
                }
                return new Promise((resolve, reject) => {
                    getSiteScriptJson(siteSettings["siteScript"], function (scriptErr, array) {
                        if (scriptErr || !array) {
                            reject(scriptErr || new Error("SITE_SCRIPT_FILE_MISSING"));
                            return;
                        }
                        Promise.all([
                            OwnerRepo.getById(1),
                            SiteRepo.getById(target.settingId)
                        ]).then(function (values) {
                            const own = values[0];
                            const issi = values[1];
                            if (!own) {
                                reject(new Error("OWNER_SETTINGS_MISSING"));
                                return;
                            }
                            if (!issi) {
                                reject(new Error("SITE_RECORD_MISSING"));
                                return;
                            }
                            resolve({
                                title: array["title"] || "",
                                logo: "/site/" + issi.logo,
                                banner: "/site/" + issi.banner,
                                micProvider: normalizeMicProviderSetting(siteSettings["micprovider"]),
                                roomMessageTheme: normalizeRoomMessageThemeSetting(siteSettings["roomMessageTheme"]),
                                dailyRoomUrl: Config.DailyRoomUrl || "",
                                jitsiMeetingUrl: Config.JitsiMeetingUrl || "",
                                liveKitWsUrl: Config.LiveKitWsUrl || "wss://group-z3b4iud3.livekit.cloud",
                                liveKitToken: isLikelyJwt(Config.LiveKitToken) ? Config.LiveKitToken : "",
                                liveKitRoomName: Config.LiveKitRoomName || "",
                                rtcIceServers: Array.isArray(Config.RtcIceServers) ? Config.RtcIceServers : [],
                                namehost: "",
                                colors: {
                                    hicolor: siteSettings["background"],
                                    bgcolor: siteSettings["bg"],
                                    btcolor: siteSettings["buttons"]
                                },
                                ifbanner: own.isbanner,
                                script: String(array["settscr"] || ""),
                                head: String(array["setthead"] || ""),
                                description: array["settdescription"] || "",
                                keywords: array["settkeywords"] || "",
                                istite: array["name"] || ""
                            });
                        }).catch(reject);
                    });
                });
            });
        });
        await getOrCreateHomeHtml(htmlCacheKey, async function () {
            const renderData = await buildHomeRenderData(baseResult.data);
            return new Promise(function (resolve, reject) {
                app.render("index", renderData, function (err, html) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(html);
                });
            });
        });
    }
    return {
        warmedHosts: targets.length,
        onlineCount: publicOnlineCount
    };
}

async function publishInternalCacheWarmup(meta) {
    const result = await warmInternalSiteCaches();
    InternalCacheTelemetry.lastWarmupAt = Date.now();
    const payload = {
        by: String((meta && meta.by) || ""),
        ip: String((meta && meta.ip) || ""),
        updatedAt: Date.now()
    };
    if (io && typeof io.serverSideEmit === "function") {
        try {
            io.serverSideEmit("internal_cache_warmup", payload);
        } catch (error) {}
    }
    return result;
}

function isCompetitionRoundOpen(brbGame, capitalsGame) {
    return !!(
        (brbGame && brbGame.enabled && brbGame.roundOpen) ||
        (capitalsGame && capitalsGame.enabled && capitalsGame.roundOpen)
    );
}

function scheduleAutoCacheMaintenance() {
    if (!AUTO_CACHE_MAINTENANCE_ENABLED) {
        return;
    }
    const pruneTimer = setInterval(function () {
        pruneInternalSiteCaches();
    }, AUTO_CACHE_PRUNE_INTERVAL_MS);
    if (pruneTimer && typeof pruneTimer.unref === "function") {
        pruneTimer.unref();
    }
    const warmupDelay = AUTO_CACHE_WARMUP_STARTUP_DELAY_MS + Math.floor(Math.random() * (AUTO_CACHE_TIMER_JITTER_MS + 1));
    const startupWarmupTimer = setTimeout(function () {
        warmInternalSiteCaches().catch(() => {});
    }, warmupDelay);
    if (startupWarmupTimer && typeof startupWarmupTimer.unref === "function") {
        startupWarmupTimer.unref();
    }
    const warmupTimer = setInterval(function () {
        warmInternalSiteCaches().catch(() => {});
    }, AUTO_CACHE_WARMUP_INTERVAL_MS + Math.floor(Math.random() * (AUTO_CACHE_TIMER_JITTER_MS + 1)));
    if (warmupTimer && typeof warmupTimer.unref === "function") {
        warmupTimer.unref();
    }
}

async function storeSiteRuntimeState(nextState) {
    if (!SharedStateRedisClient) {
        return false;
    }
    return sharedStateSet("site_runtime", SITE_RUNTIME_SHARED_ID, normalizeSiteRuntimeState(nextState));
}

async function publishSiteRuntimeState(nextState) {
    const applied = applySiteRuntimeState(Object.assign({}, nextState || {}, {
        updatedAt: Date.now()
    }));
    await storeSiteRuntimeState(applied);
    if (io && typeof io.serverSideEmit === "function") {
        try {
            io.serverSideEmit("site_runtime_sync", applied);
        } catch (error) {}
    }
    return applied;
}

async function syncSiteRuntimeStateFromShared() {
    if (!SharedStateRedisClient) {
        return SiteRuntimeState;
    }
    const next = await sharedStateGet("site_runtime", SITE_RUNTIME_SHARED_ID);
    if (next) {
        return applySiteRuntimeState(next);
    }
    return SiteRuntimeState;
}

function getPowerDefinitionByName(powerName) {
    const list = Array.isArray(ShowPowers) ? ShowPowers : [];
    for (let i = 0; i < list.length; i += 1) {
        if (String(list[i].name || "") === String(powerName || "")) {
            return list[i];
        }
    }
    return null;
}

function canEditMicProvider(powerName) {
    const powerDef = getPowerDefinitionByName(powerName);
    return !!(powerDef && Number(powerDef.micprovideredit || 0));
}

const HOSTING_SECTION_KEYS = ["hostcleanup", "hostcontrols", "hostsettings", "hostdomains"];

function isLegacyHostingSuperPower(powerName) {
    return powerName == "chatmaster" || powerName == "Hide" || powerName == "ispower";
}

function getHostingSectionAccess(powerName) {
    const access = {
        hostcleanup: false,
        hostcontrols: false,
        hostsettings: false,
        hostdomains: false
    };
    if (isLegacyHostingSuperPower(powerName)) {
        HOSTING_SECTION_KEYS.forEach(function (key) {
            access[key] = true;
        });
        return access;
    }
    const powerDef = getPowerDefinitionByName(powerName);
    if (!powerDef) {
        return access;
    }
    HOSTING_SECTION_KEYS.forEach(function (key) {
        access[key] = !!Number(powerDef[key] || 0);
    });
    return access;
}

function canAccessHostingSection(powerName, sectionKey) {
    if (isLegacyHostingSuperPower(powerName)) {
        return true;
    }
    const powerDef = getPowerDefinitionByName(powerName);
    return !!(powerDef && Number(powerDef[sectionKey] || 0));
}

function canAccessAnyHostingSection(powerName) {
    const access = getHostingSectionAccess(powerName);
    return HOSTING_SECTION_KEYS.some(function (key) {
        return access[key];
    });
}

function denyHostingAccess(res) {
    res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحيات" }));
}

function ensureHostingSectionAccess(res, powerName, sectionKey) {
    if (!canAccessHostingSection(powerName, sectionKey)) {
        denyHostingAccess(res);
        return false;
    }
    return true;
}

function normalizePowerShape(powerEntry) {
    const base = Object.assign({}, Config.PowerNon);
    const source = powerEntry && typeof powerEntry === "object" ? powerEntry : {};
    return Object.assign(base, source, {
        bootedit: Number(source.bootedit || 0) ? 1 : 0,
        brbbot: Number(source.brbbot || 0) ? 1 : 0,
        micprovideredit: Number(source.micprovideredit || 0) ? 1 : 0,
        delbc: Number(source.delbc || 0) ? 1 : 0,
        alert: Number(source.alert || 0) ? 1 : 0,
        mynick: Number(source.mynick || 0) ? 1 : 0,
        unick: Number(source.unick || 0) ? 1 : 0,
        ban: Number(source.ban || 0) ? 1 : 0,
        forcepm: Number(source.forcepm || 0) ? 1 : 0,
        roomowner: Number(source.roomowner || 0) ? 1 : 0,
        createroom: Number(source.createroom || 0) ? 1 : 0,
        edituser: Number(source.edituser || 0) ? 1 : 0,
        setpower: Number(source.setpower || 0) ? 1 : 0,
        history: Number(source.history || 0) ? 1 : 0,
        cp: Number(source.cp || 0) ? 1 : 0,
        stealth: Number(source.stealth || 0) ? 1 : 0,
        owner: Number(source.owner || 0) ? 1 : 0,
        meiut: Number(source.meiut || 0) ? 1 : 0,
        loveu: Number(source.loveu || 0) ? 1 : 0,
        ulike: Number(source.ulike || 0) ? 1 : 0,
        flter: Number(source.flter || 0) ? 1 : 0,
        subs: Number(source.subs || 0) ? 1 : 0,
        shrt: Number(source.shrt || 0) ? 1 : 0,
        msgs: Number(source.msgs || 0) ? 1 : 0,
        grupes: Number(source.grupes || 0) ? 1 : 0,
        delmsg: Number(source.delmsg || 0) ? 1 : 0,
        delpic: Number(source.delpic || 0) ? 1 : 0,
        hostcleanup: Number(source.hostcleanup || 0) ? 1 : 0,
        hostcontrols: Number(source.hostcontrols || 0) ? 1 : 0,
        hostsettings: Number(source.hostsettings || 0) ? 1 : 0,
        hostdomains: Number(source.hostdomains || 0) ? 1 : 0
    });
}

function normalizeShowPowers(list) {
    if (!Array.isArray(list) || !list.length) {
        return Array.isArray(isPowers) ? isPowers.map(normalizePowerShape) : [];
    }
    return list.map(normalizePowerShape);
}

var iskick = false;
var islink = "";
var PendingGlobalUserUpdates = new Map();
var PendingGlobalUserUpdatesTimer = null;
var PendingRoomCountsTimer = null;
var PendingPresenceSyncTimer = null;
const USER_UPDATE_BATCH_MS = Math.max(0, parseInt(process.env.USER_UPDATE_BATCH_MS || "35", 10) || 35);
const ROOM_COUNTS_BATCH_MS = Math.max(0, parseInt(process.env.ROOM_COUNTS_BATCH_MS || "60", 10) || 60);
const PRESENCE_SYNC_BATCH_MS = Math.max(0, parseInt(process.env.PRESENCE_SYNC_BATCH_MS || "90", 10) || 90);
const PRESENCE_SYNC_INTERVAL_MS = Math.max(5000, parseInt(process.env.PRESENCE_SYNC_INTERVAL_MS || "12000", 10) || 12000);
var PresenceSyncVersion = 0;
var OnlineLookupCache = {
    at: 0,
    bySocketId: new Map(),
    byIdreg: new Map()
};

function rebuildGiftsGitIndex() {
    const next = Object.create(null);
    (Array.isArray(GiftsGit) ? GiftsGit : []).forEach((g) => {
        if (!g || !g.file) return;
        next[String(g.file).trim()] = g;
    });
    GiftsGitByFile = next;
}

function getGiftMetaByFile(fileName) {
    const key = String(fileName || "").trim();
    if (!key) return null;
    return GiftsGitByFile[key] || null;
}

function refreshOnlineLookupCache(force) {
    const now = Date.now();
    if (!force && (now - OnlineLookupCache.at) < 500) {
        return;
    }
    const bySocketId = new Map();
    const byIdreg = new Map();
    (Array.isArray(online) ? online : []).forEach((u, idx) => {
        if (!u) return;
        if (u.id) bySocketId.set(String(u.id), idx);
        const idregNorm = String(u.idreg || "").replace(/^#/, "");
        if (idregNorm) byIdreg.set(idregNorm, idx);
    });
    OnlineLookupCache = {
        at: now,
        bySocketId: bySocketId,
        byIdreg: byIdreg
    };
}

function getOnlineIndexBySocketIdCached(socketId, forceRefresh) {
    refreshOnlineLookupCache(!!forceRefresh);
    const idx = OnlineLookupCache.bySocketId.get(String(socketId || ""));
    return Number.isInteger(idx) ? idx : -1;
}

function getOnlineIndexByIdregCached(idregValue, forceRefresh) {
    refreshOnlineLookupCache(!!forceRefresh);
    const key = String(idregValue || "").replace(/^#/, "");
    const idx = OnlineLookupCache.byIdreg.get(key);
    return Number.isInteger(idx) ? idx : -1;
}

function flushPendingGlobalUserUpdates() {
    try {
        PendingGlobalUserUpdates.forEach((payload) => {
            io.emit("msg", { cmd: "u^", data: payload });
        });
    } catch (error) {
        console.log(error);
    } finally {
        PendingGlobalUserUpdates.clear();
        PendingGlobalUserUpdatesTimer = null;
    }
}

function broadcastUserUpdateAllMembers(userPayload) {
    if (!userPayload || !userPayload.id) return;
    PendingGlobalUserUpdates.set(String(userPayload.id), Object.assign({}, userPayload));
    if (PendingGlobalUserUpdatesTimer) return;
    PendingGlobalUserUpdatesTimer = setTimeout(flushPendingGlobalUserUpdates, USER_UPDATE_BATCH_MS);
}

function removeOnlineEntryImmediately(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return false;
    }
    const idx = online.findIndex((x) => String(x && x.id || "") === safeId);
    if (idx === -1) {
        delete UserInfo[safeId];
        deleteDistributedPinnedPresence(safeId).catch(() => {});
        clearSocketUserSessionMeta(safeId).catch(() => {});
        return false;
    }
    const existing = online[idx];
    tracePresence("removeOnlineEntryImmediately", existing, { socketId: safeId });
    deleteDistributedPinnedPresence(safeId).catch(() => {});
    clearSocketUserSessionMeta(safeId).catch(() => {});
    io.emit("msg", { cmd: "u-", data: safeId });
    if (existing && existing.roomid != null) {
        emitUserRoomUpdate(safeId, null);
    }
    online.splice(idx, 1);
    delete UserInfo[safeId];
    markPresenceDirty();
    queueRoomCountsBroadcast();
    PublicOnlineCountCache = { expiresAt: 0, value: 0 };
    return true;
}

function purgeDuplicateOnlinePresence(identity, preserveSocketId) {
    const safePreserveId = String(preserveSocketId || "").trim();
    const wantedLid = String(identity && identity.lid || "").trim();
    const wantedUid = String(identity && identity.uid || "").trim();
    const wantedIdreg = String(identity && identity.idreg || "").trim();
    if (!wantedLid && !wantedUid && !wantedIdreg) {
        return 0;
    }
    let removed = 0;
    for (let i = online.length - 1; i >= 0; i -= 1) {
        const row = online[i];
        const rowId = String(row && row.id || "").trim();
        if (!row || !rowId || rowId === safePreserveId) {
            continue;
        }
        const sameLid = wantedLid && String(row.lid || "").trim() === wantedLid;
        const sameUid = wantedUid && String(row.uid || "").trim() === wantedUid;
        const sameIdreg = wantedIdreg && String(row.idreg || "").trim() === wantedIdreg;
        if (!sameLid && !sameUid && !sameIdreg) {
            continue;
        }
        if (removeOnlineEntryImmediately(rowId)) {
            removed += 1;
        }
    }
    return removed;
}

async function findDuplicatePresenceSocketIds(identity, preserveSocketId) {
    const safePreserveId = String(preserveSocketId || "").trim();
    if (!identity) {
        return [];
    }
    let rows = [];
    try {
        rows = await getPresenceRowsSnapshot();
    } catch (error) {
        rows = [];
    }
    const seen = new Set();
    const duplicates = [];
    for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        const rowId = String(row && row.id || "").trim();
        if (!rowId || rowId === safePreserveId || seen.has(rowId)) {
            continue;
        }
        if (!matchesPresenceIdentity(row, identity)) {
            continue;
        }
        if (row.offline === true || (parseInt(row.stat, 10) || 0) === 3) {
            continue;
        }
        seen.add(rowId);
        duplicates.push(rowId);
    }
    return duplicates;
}

function getPresenceIdentityKey(u) {
    if (!u) return "";
    const lid = String(u.lid || "").trim();
    if (lid) return "lid:" + lid;
    const uid = String(u.uid || "").trim();
    if (uid) return "uid:" + uid;
    const idreg = String(u.idreg || "").trim();
    if (idreg) return "idreg:" + idreg;
    const sid = String(u.id || "").trim();
    return sid ? ("id:" + sid) : "";
}

function shouldTracePresence(target) {
    if (!PRESENCE_TRACE_ENABLED) {
        return false;
    }
    if (!PRESENCE_TRACE_MATCH) {
        return true;
    }
    const haystack = [];
    if (target && typeof target === "object") {
        haystack.push(target.id, target.lid, target.uid, target.idreg, target.username, target.topic, target.msg);
    } else {
        haystack.push(target);
    }
    return haystack.some(function (value) {
        return String(value || "").toLowerCase().indexOf(PRESENCE_TRACE_MATCH) !== -1;
    });
}

function tracePresence(label, target, extra) {
    if (!shouldTracePresence(target)) {
        return;
    }
    const row = target && typeof target === "object" ? target : {};
    const payload = Object.assign({
        id: String(row.id || ""),
        lid: String(row.lid || ""),
        uid: String(row.uid || ""),
        idreg: String(row.idreg || ""),
        username: String(row.username || ""),
        roomid: row.roomid == null ? (row.idroom == null ? null : String(row.idroom)) : String(row.roomid),
        stat: row.stat == null ? null : parseInt(row.stat, 10),
        offline: row.offline === true,
        onlineCount: Array.isArray(online) ? online.length : 0
    }, extra && typeof extra === "object" ? extra : {});
    console.log("[PRESENCE_TRACE]", label, JSON.stringify(payload));
}

function shouldThrottleTyping(socketId, targetId, action, throttleMs) {
    const key = String(socketId || "") + ":" + String(targetId || "") + ":" + String(action || "typing");
    const now = Date.now();
    const waitMs = Math.max(100, parseInt(throttleMs, 10) || TYPING_THROTTLE_MS);
    const lastAt = TypingThrottleMap.get(key) || 0;
    if (lastAt && (now - lastAt) < waitMs) {
        return true;
    }
    TypingThrottleMap.set(key, now);
    return false;
}

function clearSocketTransientState(socketId) {
    const prefix = String(socketId || "") + ":";
    if (!prefix) {
        return;
    }
    Array.from(TypingThrottleMap.keys()).forEach((key) => {
        if (String(key || "").indexOf(prefix) === 0) {
            TypingThrottleMap.delete(key);
        }
    });
}

function buildPresenceMetaFromUserRow(userRow) {
    if (!userRow || !userRow.id) {
        return null;
    }
    const metaTs = Math.max(0, parseInt(userRow.meta_ts, 10) || 0) || Date.now();
    return {
        bg: userRow.bg,
        co: userRow.co,
        evaluation: userRow.evaluation,
        ico: userRow.ico,
        gift_ico: userRow.gift_ico || "",
        id: userRow.id,
        idreg: userRow.idreg,
        lid: userRow.lid,
        uid: userRow.uid || "",
        meiut: userRow.meiut,
        mcol: userRow.mcol,
        msg: userRow.msg,
        istolk: userRow.istolk,
        username: String(userRow.username || ""),
        rank: String(userRow.rank || userRow.power || ""),
        power: userRow.power,
        rep: userRow.rep,
        coin: Math.max(0, parseInt(userRow.coin, 10) || 0),
        islogin: userRow.islogin,
        pic: userRow.pic,
        roomid: userRow.roomid == null || userRow.roomid === ""
            ? (userRow.idroom == null || userRow.idroom === "" ? null : String(userRow.idroom))
            : String(userRow.roomid),
        time: userRow.time || null,
        stat: userRow.stat,
        offline: !!userRow.offline,
        s: userRow.s,
        yp: userRow.yp,
        them: userRow.them,
        cover: userRow.cover,
        site_badge_id: String(userRow.site_badge_id || "").trim(),
        site_badge: userRow.site_badge || "",
        pich: userRow.pich,
        topic: userRow.topic,
        ucol: userRow.ucol,
        busy: userRow.busy === true,
        alerts: userRow.alerts === true,
        nopmcall: userRow.nopmcall === true,
        nopmvideocall: userRow.nopmvideocall === true,
        meta_ts: metaTs
    };
}

function buildUserSessionMeta(userRow) {
    if (!userRow || !userRow.id) {
        return null;
    }
    const metaTs = Math.max(0, parseInt(userRow.meta_ts, 10) || 0) || Date.now();
    return {
        id: String(userRow.id || ""),
        uid: String(userRow.uid || ""),
        lid: String(userRow.lid || ""),
        idreg: String(userRow.idreg || ""),
        topic: String(userRow.topic || ""),
        username: String(userRow.username || ""),
        pic: String(userRow.pic || "pic.png"),
        pich: String(userRow.pich || ""),
        rank: String(userRow.rank || userRow.power || ""),
        power: String(userRow.power || userRow.rank || ""),
        roomid: userRow.roomid == null || userRow.roomid === ""
            ? (userRow.idroom == null || userRow.idroom === "" ? null : String(userRow.idroom))
            : String(userRow.roomid),
        fp: String(userRow.fp || ""),
        ip: String(userRow.ip || ""),
        islogin: String(userRow.islogin || ""),
        bg: String(userRow.bg || ""),
        ucol: String(userRow.ucol || ""),
        mcol: String(userRow.mcol || ""),
        stat: userRow.stat == null ? 0 : parseInt(userRow.stat, 10) || 0,
        offline: !!userRow.offline,
        yp: String(userRow.yp || ""),
        ico: String(userRow.ico || ""),
        them: String(userRow.them || ""),
        cover: String(userRow.cover || ""),
        gift_ico: String(userRow.gift_ico || ""),
        msg: String(userRow.msg || ""),
        busy: userRow.busy === true,
        alerts: userRow.alerts === true,
        nopmcall: userRow.nopmcall === true,
        nopmvideocall: userRow.nopmvideocall === true,
        meta_ts: metaTs,
        rep: Math.max(0, parseInt(userRow.rep, 10) || 0),
        coin: Math.max(0, parseInt(userRow.coin, 10) || 0),
        evaluation: Math.max(0, parseInt(userRow.evaluation, 10) || 0),
        site_badge_id: String(userRow.site_badge_id || "").trim(),
        site_badge: userRow.site_badge || ""
    };
}

function isPmVoiceCallsDisabled(userRow) {
    return !!(userRow && userRow.nopmcall === true);
}

function isPmVideoCallsDisabled(userRow) {
    return !!(userRow && userRow.nopmvideocall === true);
}

function syncUserSessionFlag(socketId, fieldName, fieldValue) {
    const safeId = String(socketId || "").trim();
    if (!safeId || !fieldName) {
        return null;
    }
    const normalizedValue = fieldValue === true;
    const metaTs = Date.now();
    if (UserInfo[safeId]) {
        UserInfo[safeId][fieldName] = normalizedValue;
        UserInfo[safeId].meta_ts = metaTs;
    }
    const onlineIndex = getOnlineIndexBySocketIdCached(safeId, true);
    if (onlineIndex !== -1 && online[onlineIndex]) {
        online[onlineIndex][fieldName] = normalizedValue;
        online[onlineIndex].meta_ts = metaTs;
    }
    return metaTs;
}

async function getSocketOrDistributedUserSession(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    let targetUser = getSocketUserSnapshot(safeId);
    if (!targetUser) {
        targetUser = await getDistributedUserSessionMeta(safeId);
    }
    return targetUser || null;
}

function setSocketPresenceMeta(socket, userRow) {
    if (!socket) {
        return;
    }
    if (!socket.data) {
        socket.data = {};
    }
    const meta = buildPresenceMetaFromUserRow(userRow);
    if (!meta) {
        delete socket.data.presenceMeta;
        deleteDistributedPresenceRow(socket.id || (userRow && userRow.id)).catch(() => {});
        return;
    }
    socket.data.presenceMeta = meta;
    upsertDistributedPresenceRow(meta).catch(() => {});
}

async function setSocketUserSessionMeta(socket, userRow) {
    if (!socket) {
        return;
    }
    if (!socket.data) {
        socket.data = {};
    }
    const meta = buildUserSessionMeta(userRow);
    if (!meta) {
        delete socket.data.userSessionMeta;
        return;
    }
    socket.data.userSessionMeta = meta;
    await sharedStateSet("user_session", meta.id, meta);
    const presenceMeta = buildPresenceMetaFromUserRow(userRow);
    if (presenceMeta) {
        socket.data.presenceMeta = presenceMeta;
        await upsertDistributedPresenceRow(presenceMeta).catch(() => {});
    }
}

async function clearSocketUserSessionMeta(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return;
    }
    await deleteDistributedPresenceRow(safeId).catch(() => {});
    await sharedStateDel("user_session", safeId);
}

async function getActiveSocketUserSessionMeta(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    if (UserInfo[safeId] && UserInfo[safeId].offline !== true) {
        return buildUserSessionMeta(UserInfo[safeId]);
    }
    try {
        const sockets = await fetchClusterSocketsById(safeId);
        for (let i = 0; i < sockets.length; i += 1) {
            const sock = sockets[i];
            if (sock && String(sock.id || "") === safeId && sock.data && sock.data.userSessionMeta) {
                return Object.assign({}, sock.data.userSessionMeta);
            }
        }
    } catch (error) {}
    return null;
}

async function getDistributedUserSessionMeta(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    const liveMeta = await getActiveSocketUserSessionMeta(safeId);
    if (liveMeta) {
        return liveMeta;
    }
    return sharedStateGet("user_session", safeId);
}

async function getUserSessionMetaForSnapshot(socketId) {
    const safeId = String(socketId || "").trim();
    if (!safeId) {
        return null;
    }
    if (UserInfo[safeId]) {
        return buildUserSessionMeta(UserInfo[safeId]);
    }
    return sharedStateGet("user_session", safeId);
}

async function patchDistributedUserSessionMeta(socketId, patch) {
    const safeId = String(socketId || "").trim();
    if (!safeId || !patch || typeof patch !== "object") {
        return null;
    }
    const current = await getDistributedUserSessionMeta(safeId);
    if (!current) {
        return null;
    }
    const next = Object.assign({}, current, patch, {
        id: safeId,
        meta_ts: Date.now()
    });
    await sharedStateSet("user_session", safeId, next);
    await patchDistributedPresenceMeta(safeId, patch).catch(() => {});
    return next;
}

const PRESENCE_BROADCAST_BUNDLE_TTL_MS = Math.max(0, parseInt(process.env.PRESENCE_BROADCAST_BUNDLE_TTL_MS || "150", 10) || 150);
const PresenceBroadcastBundleCache = {
    value: null,
    promise: null,
    expiresAt: 0
};

function invalidatePresenceBroadcastBundleCache() {
    PresenceBroadcastBundleCache.value = null;
    PresenceBroadcastBundleCache.promise = null;
    PresenceBroadcastBundleCache.expiresAt = 0;
}

async function emitAuthoritativePresenceToSocket(socket) {
    if (!socket || !socket.connected) {
        return;
    }
    const bundle = await buildPresenceBroadcastBundle();
    socket.emit("msg", { cmd: "ulist", data: bundle.onlineSnapshot });
    socket.emit("msg", { cmd: "rooms_counts", data: bundle.roomCountsSnapshot });
    socket.emit("msg", {
        cmd: "presence_sync",
        data: {
            ver: PresenceSyncVersion,
            ts: bundle.generatedAt,
            users: bundle.presenceSyncSnapshot
        }
    });
}

async function emitPresenceDeltaToSocket(socket) {
    if (!socket || !socket.connected) {
        return;
    }
    const bundle = await buildPresenceBroadcastBundle();
    socket.emit("msg", { cmd: "rooms_counts", data: bundle.roomCountsSnapshot });
    socket.emit("msg", {
        cmd: "presence_sync",
        data: {
            ver: PresenceSyncVersion,
            ts: bundle.generatedAt,
            users: bundle.presenceSyncSnapshot
        }
    });
}

function scheduleAuthoritativePresenceBootstrap(socket) {
    if (!socket) {
        return;
    }
    const bootstrapDelays = [250, 1200];
    for (let i = 0; i < bootstrapDelays.length; i += 1) {
        setTimeout(() => {
            emitAuthoritativePresenceToSocket(socket).catch((error) => {
                console.log("[PRESENCE] bootstrap failed:", error && error.message ? error.message : error);
            });
        }, bootstrapDelays[i]);
    }
}

async function getPresenceRowsSnapshot() {
    const rowsById = Object.create(null);
    function preferPresenceRow(row) {
        const normalized = normalizeDistributedPresenceRow(row, row && row.id);
        if (!normalized || !normalized.id) {
            return;
        }
        const safeId = String(normalized.id);
        const previous = rowsById[safeId];
        if (!previous || comparePresencePriorityServer(normalized, previous) >= 0) {
            rowsById[safeId] = normalized;
        }
    }
    try {
        if (SharedStateRedisClient) {
            const distributedRows = await getDistributedPresenceRowsMap();
            Object.keys(distributedRows).forEach(function (id) {
                preferPresenceRow(distributedRows[id]);
            });
        }
        const localLiveRows = Array.isArray(online) ? online.filter(function (row) {
            return row && row.id && row.islogin !== "بوت";
        }) : [];
        for (let i = 0; i < localLiveRows.length; i += 1) {
            preferPresenceRow(buildPresenceMetaFromUserRow(localLiveRows[i]));
        }
        const virtualPresenceMap = await getDistributedVirtualPresenceMap();
        Object.keys(virtualPresenceMap).forEach(function (id) {
            preferPresenceRow(virtualPresenceMap[id]);
        });
        const localVirtualRows = Array.isArray(online) ? online.filter(function (row) {
            return row && row.islogin === "بوت" && row.id;
        }) : [];
        for (let i = 0; i < localVirtualRows.length; i += 1) {
            preferPresenceRow(buildPresenceMetaFromUserRow(localVirtualRows[i]));
        }
        const pinnedPresenceMap = await getDistributedPinnedPresenceMap();
        Object.keys(pinnedPresenceMap).forEach(function (id) {
            preferPresenceRow(pinnedPresenceMap[id]);
        });
        const distributedRowsList = Object.keys(rowsById).map(function (id) {
            return rowsById[id];
        });
        if (distributedRowsList.length) {
            return distributedRowsList;
        }
    } catch (error) {
        console.log("[PRESENCE] distributed snapshot failed:", error && error.message ? error.message : error);
    }
    if (!SOCKET_REDIS_ENABLED || !io || typeof io.fetchSockets !== "function") {
        return Array.isArray(online) ? online.slice() : [];
    }
    try {
        const sockets = await io.fetchSockets();
        const rows = [];
        for (let i = 0; i < sockets.length; i += 1) {
            const sock = sockets[i];
            if (!sock || !sock.data || !sock.data.presenceMeta) {
                continue;
            }
            rows.push(Object.assign({}, sock.data.presenceMeta));
        }
        if (rows.length) {
            return rows;
        }
    } catch (error) {
        console.log("[PRESENCE] fetchSockets failed:", error && error.message ? error.message : error);
    }
    return Array.isArray(online) ? online.slice() : [];
}

function buildValidRoomIdSet() {
    return new Set((Array.isArray(roomslists) ? roomslists : []).map(function (roomRow) {
        return String(roomRow && roomRow.id || "");
    }).filter(Boolean));
}

function buildRoomCountsSnapshotFromRows(rows, validRooms) {
    const counts = Object.create(null);
    const validRoomIds = validRooms || buildValidRoomIdSet();
    const safeRows = Array.isArray(rows) ? rows : [];
    for (let i = 0; i < safeRows.length; i += 1) {
        const u = safeRows[i];
        if (!u || u.s != null || !u.id) {
            continue;
        }
        const liveRoomId = String(u.roomid || "");
        if (!liveRoomId || !validRoomIds.has(liveRoomId)) {
            continue;
        }
        counts[liveRoomId] = (counts[liveRoomId] || 0) + 1;
    }
    return counts;
}

async function flushPendingRoomCounts() {
    const activeTimer = PendingRoomCountsTimer;
    PendingRoomCountsTimer = null;
    if (activeTimer) {
        clearTimeout(activeTimer);
    }
    try {
        const bundle = await buildPresenceBroadcastBundle();
        io.emit("msg", { cmd: "rooms_counts", data: bundle.roomCountsSnapshot });
    } catch (error) {
        console.log(error);
    }
}

function queueRoomCountsBroadcast() {
    invalidatePresenceBroadcastBundleCache();
    if (PendingRoomCountsTimer) {
        return;
    }
    if (ROOM_COUNTS_BATCH_MS <= 0) {
        flushPendingRoomCounts();
        return;
    }
    PendingRoomCountsTimer = setTimeout(function () {
        flushPendingRoomCounts();
    }, ROOM_COUNTS_BATCH_MS);
}

function buildOnlineUserSnapshot(userRow) {
    if (!userRow || !userRow.id) {
        return null;
    }
    const payload = Object.assign({}, userRow);
    const liveRoomId = userRow.roomid;
    payload.roomid = (liveRoomId === undefined || liveRoomId === null || liveRoomId === "")
        ? null
        : String(liveRoomId);
    return payload;
}

function getPowerRankValue(powerName) {
    const rankIndex = ShowPowers.findIndex((x) => x.name == powerName);
    if (rankIndex !== -1) {
        return parseInt(ShowPowers[rankIndex].rank, 10) || 0;
    }
    return 0;
}

function sortOnlineSnapshots(list) {
    const rows = Array.isArray(list) ? list.slice() : [];
    rows.sort(function (a, b) {
        const ar = getPowerRankValue(a && a.power);
        const br = getPowerRankValue(b && b.power);
        if (ar !== br) {
            return br - ar;
        }
        const at = String((a && a.topic) || "");
        const bt = String((b && b.topic) || "");
        const byTopic = at.localeCompare(bt, "ar");
        if (byTopic !== 0) {
            return byTopic;
        }
        return String((a && a.id) || "").localeCompare(String((b && b.id) || ""));
    });
    return rows;
}

function comparePresencePriorityServer(a, b) {
    function score(user) {
        if (!user) {
            return -999999;
        }
        const stat = parseInt(user.stat, 10);
        const safeStat = Number.isFinite(stat) ? stat : 0;
        const roomid = user.roomid == null ? "" : String(user.roomid);
        const offline = user.offline === true || safeStat === 3;
        const live = offline ? 0 : 1;
        const inRoom = roomid ? 1 : 0;
        const metaTs = Math.max(0, parseInt(user.meta_ts, 10) || 0);
        return (live * 1000000000) + (inRoom * 1000000) + metaTs;
    }
    return score(a) - score(b);
}

function hasFastPresenceSessionMeta(rawRow) {
    if (!rawRow || !rawRow.id) {
        return false;
    }
    return rawRow.meta_ts != null &&
        rawRow.username !== undefined &&
        rawRow.rank !== undefined &&
        rawRow.busy !== undefined &&
        rawRow.alerts !== undefined &&
        rawRow.nopmcall !== undefined &&
        rawRow.nopmvideocall !== undefined;
}

function mergeResolvedPresenceRow(rawRow, sessionMeta) {
    const mergedSessionMeta = sessionMeta || null;
    if (!rawRow || !rawRow.id) {
        return null;
    }
    return Object.assign({}, rawRow, mergedSessionMeta || {}, {
        id: String(rawRow.id || ""),
        uid: String((mergedSessionMeta && mergedSessionMeta.uid) || rawRow.uid || ""),
        lid: String((mergedSessionMeta && mergedSessionMeta.lid) || rawRow.lid || ""),
        idreg: String((mergedSessionMeta && mergedSessionMeta.idreg) || rawRow.idreg || ""),
        topic: String((mergedSessionMeta && mergedSessionMeta.topic) || rawRow.topic || ""),
        username: String((mergedSessionMeta && mergedSessionMeta.username) || rawRow.username || ""),
        pic: String((mergedSessionMeta && mergedSessionMeta.pic) || rawRow.pic || "pic.png"),
        pich: String((mergedSessionMeta && mergedSessionMeta.pich) || rawRow.pich || ""),
        rank: String(
            (mergedSessionMeta && (mergedSessionMeta.rank || mergedSessionMeta.power)) ||
            rawRow.rank ||
            rawRow.power ||
            ""
        ),
        power: String(
            (mergedSessionMeta && (mergedSessionMeta.power || mergedSessionMeta.rank)) ||
            rawRow.power ||
            rawRow.rank ||
            ""
        ),
        roomid: mergedSessionMeta && mergedSessionMeta.roomid != null
            ? mergedSessionMeta.roomid
            : (rawRow.roomid == null || rawRow.roomid === "" ? null : String(rawRow.roomid)),
        islogin: String((mergedSessionMeta && mergedSessionMeta.islogin) || rawRow.islogin || ""),
        bg: String((mergedSessionMeta && mergedSessionMeta.bg) || rawRow.bg || ""),
        ucol: String((mergedSessionMeta && mergedSessionMeta.ucol) || rawRow.ucol || ""),
        mcol: String((mergedSessionMeta && mergedSessionMeta.mcol) || rawRow.mcol || ""),
        stat: mergedSessionMeta && mergedSessionMeta.stat != null
            ? (parseInt(mergedSessionMeta.stat, 10) || 0)
            : (parseInt(rawRow.stat, 10) || 0),
        offline: (mergedSessionMeta && mergedSessionMeta.offline === true) || rawRow.offline === true,
        yp: String((mergedSessionMeta && mergedSessionMeta.yp) || rawRow.yp || ""),
        ico: String((mergedSessionMeta && mergedSessionMeta.ico) || rawRow.ico || ""),
        them: String((mergedSessionMeta && mergedSessionMeta.them) || rawRow.them || ""),
        cover: String((mergedSessionMeta && mergedSessionMeta.cover) || rawRow.cover || ""),
        gift_ico: String((mergedSessionMeta && mergedSessionMeta.gift_ico) || rawRow.gift_ico || ""),
        msg: String((mergedSessionMeta && mergedSessionMeta.msg) || rawRow.msg || ""),
        busy: mergedSessionMeta ? mergedSessionMeta.busy === true : rawRow.busy === true,
        alerts: mergedSessionMeta ? mergedSessionMeta.alerts === true : rawRow.alerts === true,
        nopmcall: mergedSessionMeta ? mergedSessionMeta.nopmcall === true : rawRow.nopmcall === true,
        nopmvideocall: mergedSessionMeta ? mergedSessionMeta.nopmvideocall === true : rawRow.nopmvideocall === true,
        rep: mergedSessionMeta && mergedSessionMeta.rep != null
            ? Math.max(0, parseInt(mergedSessionMeta.rep, 10) || 0)
            : Math.max(0, parseInt(rawRow.rep, 10) || 0),
        coin: mergedSessionMeta && mergedSessionMeta.coin != null
            ? Math.max(0, parseInt(mergedSessionMeta.coin, 10) || 0)
            : Math.max(0, parseInt(rawRow.coin, 10) || 0),
        evaluation: mergedSessionMeta && mergedSessionMeta.evaluation != null
            ? Math.max(0, parseInt(mergedSessionMeta.evaluation, 10) || 0)
            : Math.max(0, parseInt(rawRow.evaluation, 10) || 0),
        site_badge_id: String(
            (mergedSessionMeta && mergedSessionMeta.site_badge_id) ||
            rawRow.site_badge_id ||
            ""
        ).trim(),
        site_badge: (mergedSessionMeta && mergedSessionMeta.site_badge) || rawRow.site_badge || "",
        meta_ts: Math.max(
            0,
            parseInt((mergedSessionMeta && mergedSessionMeta.meta_ts) || rawRow.meta_ts, 10) || 0
        )
    });
}

async function buildResolvedPresenceRows() {
    const rows = await getPresenceRowsSnapshot();
    const mergedRows = new Array(rows.length);
    const deferredIndexes = [];
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
        const rawRow = rows[rowIndex];
        if (!rawRow || !rawRow.id) {
            mergedRows[rowIndex] = null;
            continue;
        }
        if (hasFastPresenceSessionMeta(rawRow)) {
            mergedRows[rowIndex] = mergeResolvedPresenceRow(rawRow, rawRow);
            continue;
        }
        deferredIndexes.push(rowIndex);
    }
    if (deferredIndexes.length) {
        const deferredRows = await Promise.all(deferredIndexes.map(async function (rowIndex) {
            const rawRow = rows[rowIndex];
            const sessionMeta = await getUserSessionMetaForSnapshot(rawRow.id);
            return mergeResolvedPresenceRow(rawRow, sessionMeta);
        }));
        for (let deferredIndex = 0; deferredIndex < deferredIndexes.length; deferredIndex += 1) {
            mergedRows[deferredIndexes[deferredIndex]] = deferredRows[deferredIndex];
        }
    }
    const preferredByIdentity = new Map();
    for (let i = 0; i < mergedRows.length; i += 1) {
        const merged = mergedRows[i];
        if (!merged || !merged.id) {
            continue;
        }
        const ident = getPresenceIdentityKey(merged);
        if (!ident) {
            continue;
        }
        const previous = preferredByIdentity.get(ident);
        if (!previous || comparePresencePriorityServer(merged, previous) > 0) {
            preferredByIdentity.set(ident, merged);
        }
    }
    return Array.from(preferredByIdentity.values());
}

function buildOnlineSnapshotForClientFromRows(rows) {
    const out = [];
    const safeRows = Array.isArray(rows) ? rows : [];
    for (let i = 0; i < safeRows.length; i += 1) {
        const snap = buildOnlineUserSnapshot(safeRows[i]);
        if (snap) {
            out.push(snap);
        }
    }
    return sortOnlineSnapshots(out);
}

async function buildOnlineSnapshotForClient() {
    return buildOnlineSnapshotForClientFromRows(await buildResolvedPresenceRows());
}

function buildLoginOnlinePreview(onlineSnapshot, limit) {
    const list = Array.isArray(onlineSnapshot) ? onlineSnapshot.filter((u) => u && !u.s) : [];
    const safeLimit = Math.max(10, parseInt(limit, 10) || LOGIN_ONLINE_PREVIEW_LIMIT);
    return list.slice(0, safeLimit).map(function (u) {
        return {
            id: u.id,
            idreg: u.idreg,
            lid: u.lid,
            uid: u.uid,
            topic: u.topic,
            pic: u.pic,
            msg: u.msg,
            power: u.power,
            bg: u.bg,
            ucol: u.ucol,
            mcol: u.mcol,
            stat: u.stat,
            offline: !!u.offline,
            co: u.co,
            ico: u.ico,
            gift_ico: u.gift_ico,
            them: "",
            cover: "",
            s: u.s || null
        };
    });
}

function buildPresenceSyncSnapshotFromRows(rows, validRooms) {
    const validRoomIds = validRooms || buildValidRoomIdSet();
    const usersMap = Object.create(null);
    const safeRows = Array.isArray(rows) ? rows : [];
    for (let i = 0; i < safeRows.length; i += 1) {
        const u = safeRows[i];
        if (!u || u.s != null || !u.id) {
            continue;
        }
        const uid = String(u.id);
        const liveRoomId = u.roomid;
        const rid = liveRoomId == null ? null : String(liveRoomId);
        usersMap[uid] = {
            roomid: rid && validRoomIds.has(rid) ? rid : null,
            stat: parseInt(u.stat, 10) || 0,
            offline: !!u.offline
        };
    }
    return usersMap;
}

async function buildPresenceSyncSnapshot() {
    const rows = await buildResolvedPresenceRows();
    return buildPresenceSyncSnapshotFromRows(rows, buildValidRoomIdSet());
}

async function buildRoomCountsSnapshot() {
    const rows = await buildResolvedPresenceRows();
    return buildRoomCountsSnapshotFromRows(rows, buildValidRoomIdSet());
}

async function buildPresenceBroadcastBundle() {
    const now = Date.now();
    if (PresenceBroadcastBundleCache.value && PresenceBroadcastBundleCache.expiresAt > now) {
        return PresenceBroadcastBundleCache.value;
    }
    if (PresenceBroadcastBundleCache.promise) {
        return PresenceBroadcastBundleCache.promise;
    }
    const bundlePromise = (async function () {
        const rows = await buildResolvedPresenceRows();
        const validRoomIds = buildValidRoomIdSet();
        return {
            generatedAt: Date.now(),
            onlineSnapshot: buildOnlineSnapshotForClientFromRows(rows),
            roomCountsSnapshot: buildRoomCountsSnapshotFromRows(rows, validRoomIds),
            presenceSyncSnapshot: buildPresenceSyncSnapshotFromRows(rows, validRoomIds)
        };
    })();
    PresenceBroadcastBundleCache.promise = bundlePromise;
    try {
        const bundle = await bundlePromise;
        PresenceBroadcastBundleCache.value = bundle;
        PresenceBroadcastBundleCache.expiresAt = Date.now() + PRESENCE_BROADCAST_BUNDLE_TTL_MS;
        return bundle;
    } catch (error) {
        invalidatePresenceBroadcastBundleCache();
        throw error;
    } finally {
        if (PresenceBroadcastBundleCache.promise === bundlePromise) {
            PresenceBroadcastBundleCache.promise = null;
        }
    }
}

async function flushPendingPresenceSync() {
    const activeTimer = PendingPresenceSyncTimer;
    PendingPresenceSyncTimer = null;
    if (activeTimer) {
        clearTimeout(activeTimer);
    }
    try {
        const bundle = await buildPresenceBroadcastBundle();
        io.emit("msg", {
            cmd: "presence_sync",
            data: {
                ver: PresenceSyncVersion,
                ts: bundle.generatedAt,
                users: bundle.presenceSyncSnapshot
            }
        });
    } catch (error) {
        console.log(error);
    }
}

function queuePresenceSyncBroadcast() {
    if (PendingPresenceSyncTimer) {
        return;
    }
    if (PRESENCE_SYNC_BATCH_MS <= 0) {
        flushPendingPresenceSync();
        return;
    }
    PendingPresenceSyncTimer = setTimeout(function () {
        flushPendingPresenceSync();
    }, PRESENCE_SYNC_BATCH_MS);
}

function markPresenceDirty() {
    PresenceSyncVersion += 1;
    invalidatePresenceBroadcastBundleCache();
    queuePresenceSyncBroadcast();
}

async function refreshLocalDistributedPresenceRows() {
    if (!SharedStateRedisClient) {
        return false;
    }
    await touchDistributedPresenceBoot().catch(() => {});
    const localIds = Object.keys(UserInfo || {});
    if (!localIds.length) {
        return true;
    }
    await Promise.allSettled(localIds.map(async function (socketId) {
        const row = getSocketUserSnapshot(socketId);
        if (!row || row.offline === true || row.islogin === "بوت") {
            await deleteDistributedPresenceRow(socketId).catch(() => {});
            return;
        }
        await upsertDistributedPresenceRow(row).catch(() => {});
    }));
    return true;
}

let DistributedPresenceShutdownCleanupStarted = false;
async function cleanupLocalDistributedPresenceOnShutdown() {
    if (!SharedStateRedisClient || DistributedPresenceShutdownCleanupStarted) {
        return false;
    }
    DistributedPresenceShutdownCleanupStarted = true;
    try {
        await deleteDistributedPresenceBoot().catch(() => {});
        const localIds = Object.keys(UserInfo || {});
        if (localIds.length) {
            await Promise.allSettled(localIds.map(function (socketId) {
                return deleteDistributedPresenceRow(socketId).catch(() => {});
            }));
        }
        return true;
    } finally {
        DistributedPresenceShutdownCleanupStarted = false;
    }
}

if (SHARED_STATE_ENABLED && DISTRIBUTED_PRESENCE_HEARTBEAT_MS > 0) {
    touchDistributedPresenceBoot().catch(() => {});
    const distributedPresenceHeartbeatTimer = setInterval(function () {
        refreshLocalDistributedPresenceRows().catch(() => {});
    }, DISTRIBUTED_PRESENCE_HEARTBEAT_MS);
    if (distributedPresenceHeartbeatTimer && typeof distributedPresenceHeartbeatTimer.unref === "function") {
        distributedPresenceHeartbeatTimer.unref();
    }
}

["SIGINT", "SIGTERM", "beforeExit"].forEach(function (eventName) {
    process.on(eventName, function () {
        cleanupLocalDistributedPresenceOnShutdown().catch(() => {});
    });
});

function emitUserRoomUpdate(userId, roomId) {
    io.emit("msg", { cmd: "ur", data: [userId, roomId, Date.now()] });
    if (UserInfo[userId]) {
        UserInfo[userId].idroom = roomId;
        UserInfo[userId].roomid = roomId;
        sharedStateSet("user_session", userId, buildUserSessionMeta(UserInfo[userId])).catch(() => {});
        patchDistributedPresenceMeta(userId, {
            roomid: roomId == null || roomId === "" ? null : String(roomId)
        }).catch(() => {});
    }
    markPresenceDirty();
}

const SocketDiagState = {
    eventStats: new Map(),
    loopHistogram: null,
    timer: null
};

function socketDiagRecord(eventName, durationMs) {
    if (!SOCKET_DIAG_ENABLED) return;
    const name = String(eventName || "unknown");
    let row = SocketDiagState.eventStats.get(name);
    if (!row) {
        row = { count: 0, totalMs: 0, maxMs: 0 };
    }
    row.count += 1;
    row.totalMs += durationMs;
    if (durationMs > row.maxMs) {
        row.maxMs = durationMs;
    }
    SocketDiagState.eventStats.set(name, row);
}

function attachSocketDiagnostics(socket) {
    if (!SOCKET_DIAG_ENABLED || !socket || socket.__diagWrapped) return;
    socket.__diagWrapped = true;
    const originalOnevent = socket.onevent;
    socket.onevent = function wrappedOnevent(packet) {
        const eventName = packet && Array.isArray(packet.data) ? packet.data[0] : "unknown";
        const startedAt = process.hrtime.bigint();
        try {
            return originalOnevent.call(this, packet);
        } finally {
            const elapsedMs = Number(process.hrtime.bigint() - startedAt) / 1000000;
            socketDiagRecord(eventName, elapsedMs);
        }
    };
}

function flushSocketDiagnostics() {
    if (!SOCKET_DIAG_ENABLED) return;
    try {
        const rows = [];
        SocketDiagState.eventStats.forEach((row, eventName) => {
            rows.push({
                event: eventName,
                count: row.count,
                avgMs: row.count ? (row.totalMs / row.count) : 0,
                maxMs: row.maxMs || 0
            });
        });
        rows.sort((a, b) => b.count - a.count);
        const top = rows.slice(0, 8).map((r) =>
            r.event + ":" + r.count + " avg=" + r.avgMs.toFixed(2) + "ms max=" + r.maxMs.toFixed(2) + "ms"
        );
        const loop = SocketDiagState.loopHistogram;
        const loopP95Ms = loop ? (loop.percentile(95) / 1000000) : 0;
        const loopMaxMs = loop ? (loop.max / 1000000) : 0;
        console.log(
            "[SOCKET-DIAG] top_events=" + (top.join(" | ") || "none") +
            " ; loop_p95=" + loopP95Ms.toFixed(2) + "ms ; loop_max=" + loopMaxMs.toFixed(2) + "ms"
        );
    } catch (error) {
        console.log("[SOCKET-DIAG] flush error:", error && error.message ? error.message : error);
    } finally {
        SocketDiagState.eventStats.clear();
        if (SocketDiagState.loopHistogram) {
            SocketDiagState.loopHistogram.reset();
        }
    }
}

if (SOCKET_DIAG_ENABLED) {
    try {
        SocketDiagState.loopHistogram = monitorEventLoopDelay({ resolution: 20 });
        SocketDiagState.loopHistogram.enable();
        SocketDiagState.timer = setInterval(flushSocketDiagnostics, SOCKET_DIAG_INTERVAL_MS);
        if (SocketDiagState.timer && SocketDiagState.timer.unref) {
            SocketDiagState.timer.unref();
        }
        console.log("[SOCKET-DIAG] Enabled; interval=" + SOCKET_DIAG_INTERVAL_MS + "ms");
    } catch (error) {
        console.log("[SOCKET-DIAG] init error:", error && error.message ? error.message : error);
    }
}

function resolveUploadedFileExtension(file) {
    var extension = MIME_TYPES[file.mimetype];
    if (!extension && file && typeof file.originalname === "string") {
        var originalExt = path.extname(file.originalname || "").replace(".", "").toLowerCase();
        if (originalExt) {
            extension = originalExt;
        }
    }
    if (!extension) {
        extension = "jpg";
    }
    if (String(extension).includes("png")) {
        extension = "jpg";
    }
    return extension;
}

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, "uploads" + islink);
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "." + resolveUploadedFileExtension(file));
    },
});

const maxSize = Config.MaxUpload;

function getDayTime(data) {
    return new Date(Number(data)).getDay() - 1;
};

function addDays(days) {
    return new Date(Date.now() + days * 24 * 60 * 60 * 1000).getTime().toFixed()
};

String.prototype.replaceAll = function (str1, str2, ignore) {
    return this.replace(new RegExp(str1.replace(/([\/\,\!\\\^\$\{\}\[\]\(\)\.\.{0,3}$*\+\?\|\<\>\-\&])/g, "\\$&"), ignore ? "gi" : "g"), typeof str2 == "string" ? str2.replace(/\$/g, "$$$$") : str2);
};

var ekti1 = [];
var ekti2 = [];
var compiledEktisarRules = [];
const MESSAGE_EXPANSION_CACHE_MAX = 500;
const messageExpansionCache = new Map();

function resetMessageExpansionCache() {
    messageExpansionCache.clear();
}

function cacheExpandedMessageResult(sourceText, expandedText) {
    if (!sourceText || sourceText.length > 450) {
        return expandedText;
    }
    if (messageExpansionCache.has(sourceText)) {
        messageExpansionCache.delete(sourceText);
    }
    messageExpansionCache.set(sourceText, expandedText);
    if (messageExpansionCache.size > MESSAGE_EXPANSION_CACHE_MAX) {
        const oldestKey = messageExpansionCache.keys().next();
        if (!oldestKey.done) {
            messageExpansionCache.delete(oldestKey.value);
        }
    }
    return expandedText;
}

function getCachedExpandedMessageResult(sourceText) {
    if (!sourceText || !messageExpansionCache.has(sourceText)) {
        return null;
    }
    const cached = messageExpansionCache.get(sourceText);
    messageExpansionCache.delete(sourceText);
    messageExpansionCache.set(sourceText, cached);
    return cached;
}

function rebuildEktisarRulesCache() {
    compiledEktisarRules = ekti1.reduce((acc, item, index) => {
        if (!item) {
            return acc;
        }
        acc.push({
            regex: new RegExp('(^| )' + item + '( |$|\\n)'),
            replacement: ' ' + String(ekti2[index] || '') + ' '
        });
        return acc;
    }, []);
    resetMessageExpansionCache();
}

function setNoLetterRules(nextRules) {
    noletter = Array.isArray(nextRules) ? nextRules : [];
    resetMessageExpansionCache();
}

function replaceEktisar(data) {
    for (let i = 0; i < 3; i++) {
        data = compiledEktisarRules.reduce((acc, rule) => {
            return acc.replace(rule.regex, rule.replacement);
        }, data);
    }
    return data.split("<").join("&#x3C;");
}
var upload = multer({
    storage: storage,
    limits: { fileSize: maxSize },
}).single("photo");

const TOPUP_RECEIPTS_DIR = path.join("uploads", "topup_receipts");
const topupReceiptStorage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, TOPUP_RECEIPTS_DIR);
    },
    filename: (req, file, callback) => {
        callback(null, "topup-" + Date.now() + "-" + crypto.randomBytes(4).toString("hex") + "." + resolveUploadedFileExtension(file));
    }
});
const topupReceiptUpload = multer({
    storage: topupReceiptStorage,
    limits: { fileSize: maxSize }
}).single("photo");

function getname(data) {
    const indexroom = roomslists.findIndex((x) => x.id == data);
    if (indexroom != -1) {
        return roomslists[indexroom].topic;
    };
};

function MyOptionHistory(data) {

    if (data) {
        const imsa = ShowPowers.findIndex((x) => x.name == data);
        if (imsa != -1) {

            if (ShowPowers[imsa].history) {
                return 1;
            } else {
                return 0;
            }
        } else {
            return 0;
        }
    }
}


app.get("/uh", async function (req, res) {
    try {
        const isde = await UsersRepo.getByToken(req.query["token"]);
        if (!isde || !MyOptionHistory(isde.power)) {
            res.send([]);
            return;
        }
        const targetSocketId = String(req.query["u2"] || "").trim();
        if (!targetSocketId) {
            res.send([]);
            return;
        }
        let targetUser = getSocketUserSnapshot(targetSocketId);
        if (!targetUser) {
            targetUser = await getDistributedUserSessionMeta(targetSocketId);
        }
        const targetIp = targetUser && targetUser.ip ? String(targetUser.ip).trim() : "";
        if (!targetIp) {
            res.send([]);
            return;
        }
        const myip = await NamesRepo.getByMyIp(targetIp);
        res.send(Array.isArray(myip) ? myip : []);
    } catch (error) {
        res.send([]);
    }
});

BsbRepo.createTable();
UsersRepo.createTable();
SettingRepo.createTable();
OwnerRepo.createTable();
PowersRepo.createTable();
RoomsRepo.createTable();
NamesRepo.createTable();
SubRepo.createTable();
BandRepo.createTable();
LogsRepo.createTable();
StateRepo.createTable();
BotsRepo.createTable();
HostRepo.createTable();
CutsRepo.createTable();
NotextRepo.createTable();
BarsRepo.createTable();
HistLetterRepo.createTable();
IntroRepo.createTable();
SiteRepo.createTable();
StorieRep.createTable();
GetStorieViewRepo.createTable();
Top10wallRepo.createTable();
CoinLedgerRepo.createTable();
GiftNotificationsRepo.createTable();
SiteMasterWalletRepo.createTable();
SiteMasterWalletLedgerRepo.createTable();
AgentsRepo.createTable();
AgentWalletsRepo.createTable();
AgentWalletLedgerRepo.createTable();
OwnerAgentTransfersRepo.createTable();
CoinPackagesRepo.createTable();
TopupOrdersRepo.createTable();
TopupOrderEventsRepo.createTable();
AgentPaymentMethodsRepo.createTable();

var databaseIndexesEnsured = false;
function ensureDatabaseIndexesSoon() {
    if (databaseIndexesEnsured) {
        return;
    }
    databaseIndexesEnsured = true;
    setTimeout(function () {
        DbIndexEnsurer.run().then(function () {
            console.log("[DB:INDEX] ensured");
        }).catch(function (err) {
            console.log("[DB:INDEX] skipped", err && err.message ? err.message : err);
        });
    }, 2000);
}
ensureDatabaseIndexesSoon();


app.get("/cp.html", function (req, res) {
    res.set("Content-Type", "text/html");
    res.write("<h4>لاتملك صلاحيآت</h4>");
    res.end();
});
app.get("/room_badges", function (req, res) {
    try {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ err: false, data: normalizeRoomBadgesCatalog(RoomBadges) }));
    } catch (error) {
        console.log(error);
        res.end(JSON.stringify({ err: true, data: [] }));
    }
});
app.get("/site_badges", function (req, res) {
    try {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ err: false, data: normalizeSiteBadgesCatalog(SiteBadges) }));
    } catch (error) {
        console.log(error);
        res.end(JSON.stringify({ err: true, data: [] }));
    }
});

function savestor(data) {
    ////console.log("asdsadsad");
    ////console.log(data.msg);
    ////console.log("data.msg");
    if (data) {

        StorieRep.create({ sid: data.lid,photo: data.pic,name: data.topic,link: " ",lastup: "",item:  
        JSON.stringify([{ 
            itid: data.id,
            type: data.type,
            length: 3,
            src:data.msg,
            preview: ' ',
            link: "",
            linkText: false,
            time:  timestamp(),
            seen: false
         }]) ,
           
        seen: false,currentp: timestamp()});
 


    }
}


function savestate(data) {
    if (data) {
        StateRepo.create({ state: data.state, topic: data.topic, username: data.topic1, room: data.room, ip: data.ip, time: data.time });
        StateRepo.getAll().then((datavb) => {
            if (datavb) {
                for (var i = 0; i < datavb.length; i++) {
                    if (i > 150) {
                        StateRepo.delete(datavb[i].id);
                    };
                };
            };
        });
    };
};

var isrt;

function convertLetterToNumber(str) {
    var out = 0, len = str.length;
    for (pos = 0; pos < len; pos++) {
        out += (str.charCodeAt(pos) - 64) * Math.pow(26, len - pos - 1);
    }
    return out;
}
app.post("/picroom", function (req, res) {
    islink = "/picroom";
    upload(req, res, function (err) {
        if (err) {
            res.sendStatus(401);
        } else {

            if (typeof req != 'object') {
                return;
            };

            if (typeof req.file != 'object') {
                return;
            };

            if (typeof req.file.filename != 'string') {
                return;
            };
            if (!req.file.filename) {
                return;
            };
            void (async () => {
                const image = await readImageSafe("uploads/picroom/" + req.file["filename"]);
                if (!image) {
                    return;
                }
                if (req.file["filename"].includes("gif")) {
                    await resizeWriteImageSafe(image, 100, 100, "uploads/picroom/" + req.file["filename"].replace("gif", "jpg.jpg"));
                } else {
                    await writeImageSafe(image, "uploads/pic/" + req.file["filename"]);
                    await resizeWriteImageSafe(image, 100, 100, "uploads/picroom/" + req.file["filename"] + ".jpg");
                }
            })();

            if (req.file["filename"].includes('.jpg') ||
                req.file["filename"].includes('.jpeg') ||
                req.file["filename"].includes('.gif') ||
                req.file["filename"].includes('.png') ||
                req.file["filename"].includes('.ico') ||
                req.file["filename"].includes('.svg') ||
                req.file["filename"].includes('.tiff') ||
                req.file["filename"].includes('.bmp')
            ) {
                res.json("picroom/" + req.file["filename"]);
            } else {
                res.sendStatus(401);
            };
        }
    });
});

app.post("/pic", function (req, res) {
    
    islink = "/pic";
    try {
        upload(req, res, function (err) {
            if (err) {
                res.sendStatus(401);
            } else {
    
                if (typeof req != 'object') {
                    return;
                };
    
                if (typeof req.file != 'object') {
                    return;
                };
    
                if (typeof req.file.filename != 'string') {
                    return;
                };
                if (!req.file.filename) {
                    return;
                };
                void (async () => {
                    const image = await readImageSafe("uploads/pic/" + req.file["filename"]);
                    if (!image) {
                        return;
                    }
                    if (req.file["filename"].includes("gif")) {
                        await resizeWriteImageSafe(image, 100, 100, "uploads/pic/" + req.file["filename"].replace("gif", "jpg.jpg"));
                    } else {
                        await writeImageSafe(image, "uploads/pic/" + req.file["filename"]);
                        await resizeWriteImageSafe(image, 100, 100, "uploads/pic/" + req.file["filename"] + ".jpg");
                    }
                })();
    
                if (req.file["filename"].includes('.jpg') ||
                    req.file["filename"].includes('.jpeg') ||
                    req.file["filename"].includes('.gif') ||
                    req.file["filename"].includes('.png') ||
                    req.file["filename"].includes('.ico') ||
                    req.file["filename"].includes('.svg') ||
                    req.file["filename"].includes('.tiff') ||
                    req.file["filename"].includes('.bmp')
                ) {
                    res.json("/pic/" + req.file["filename"]);
                } else {
                    res.sendStatus(401);
                };
            }
        });
    } catch (error) {
        console.log(error);
    }
   
});
app.post("/pic2", function (req, res) {
    islink = "/pic2";
    try {
        upload(req, res, function (err) {
            if (err) {
                res.sendStatus(401);
            } else {
    
                if (typeof req != 'object') {
                    return;
                };
    
                if (typeof req.file != 'object') {
                    return;
                };
    
                if (typeof req.file.filename != 'string') {
                    return;
                };
                if (!req.file.filename) {
                    return;
                };
                void (async () => {
                    const image = await readImageSafe("uploads/pic2/" + req.file["filename"]);
                    if (!image) {
                        return;
                    }
                    if (req.file["filename"].includes("gif")) {
                        await resizeWriteImageSafe(image, 100, 100, "uploads/pic2/" + req.file["filename"].replace("gif", "jpg.jpg"));
                    } else {
                        await writeImageSafe(image, "uploads/pic2/" + req.file["filename"]);
                        await resizeWriteImageSafe(image, 100, 100, "uploads/pic2/" + req.file["filename"] + ".jpg");
                    }
                })();
    
                if (req.file["filename"].includes('.jpg') ||
                    req.file["filename"].includes('.jpeg') ||
                    req.file["filename"].includes('.gif') ||
                    req.file["filename"].includes('.png') ||
                    req.file["filename"].includes('.ico') ||
                    req.file["filename"].includes('.svg') ||
                    req.file["filename"].includes('.tiff') ||
                    req.file["filename"].includes('.bmp')
                ) {
                    res.json("/pic2/" + req.file["filename"]);
                } else {
                    res.sendStatus(401);
                };
            }
        });
    } catch (error) {
        console.log(error);
    }
   
});
app.post("/cp/pic", function (req, res) {
   
    islink = "/picroom";
    try {
        upload(req, res, function (err) {
            if (err) {
                res.send(err);
            } else {
                if (typeof req != 'object') {
                    return;
                };
    
                if (typeof req.file != 'object') {
                    return;
                };
    
                if (typeof req.file.filename != 'string') {
                    return;
                };
                if (!req.file.filename) {
                    return;
                };
                if (req.file["filename"].includes('.jpg') || req.file["filename"].includes('.jpeg')) {
                    void (async () => {
                        const image = await readImageSafe("uploads/picroom/" + req.file["filename"]);
                        if (!image) {
                            return;
                        }
                        await writeImageSafe(image, "uploads/picroom/" + req.file["filename"]);
                    })();
                };
                if (req.file["filename"].includes('.jpg') ||
                    req.file["filename"].includes('.jpeg') ||
                    req.file["filename"].includes('.gif') ||
                    req.file["filename"].includes('.png') ||
                    req.file["filename"].includes('.ico') ||
                    req.file["filename"].includes('.svg') ||
                    req.file["filename"].includes('.tf')
                ) {
                    res.end(JSON.stringify({ err: false, msg: "picroom/" + req.file["filename"] }));
                } else {
                    res.sendStatus(401);
                };
            };
        });
    } catch (error) {
        console.log(error);
    }

});

var timestamp = function () {
    var timeIndex = 0;
    var shifts = [35, 60, 60 * 3, 60 * 60 * 2, 60 * 60 * 25, 60 * 60 * 24 * 4, 60 * 60 * 24 * 10];

    var now = new Date();
    var shift = shifts[timeIndex++] || 0;
    var date = new Date(now - shift * 1000);
    ////console.log("date.getTime()");
    ////console.log(date.getTime());
    ////console.log("date.getTime()");
    return date.getTime() / 1000;
};
function RoomGroupByID(data) {
    try {
        if (data) {
            const nameroom = roomslists.findIndex((x) => x.id == data);
            if (nameroom != -1) {
                return roomslists[nameroom].topic;
            } else {
                return "";
            };
        };
    } catch (error) {
        console.log(error);
    }
  
};

function VerPower(data) {
    try {
        if (data) {
            if (data.me == "") {
                return true;
            }
            const ismyid = ShowPowers.findIndex((x) => x.name == data.me);
            const ismytoken = ShowPowers.findIndex((x) => x.name == data.to);
            if (ismyid != -1 && ismytoken != -1) {
                if (ShowPowers[ismytoken].rank >= ShowPowers[ismyid].rank) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            };
        };
    } catch (error) {
        console.log(error);
    }
   
};

setInterval(async function () {
    try {
        if (!isPrimaryPm2Instance()) {
            return;
        }
        ListIPAll = [];
    } catch (error) {
        console.log(error);
    }
 
}, 1000 * 60);

setInterval(function () {
    try {
        if (!isPrimaryPm2Instance()) {
            return;
        }
        resetDir("uploads/sendfile");
    } catch (error) {
        console.log(error);
    }
 
}, 60000 * 60 * 10);


function PermissionPower(data) {
    if (data) {
        const myPrem = ShowPowers.findIndex((x) => x.name == data.name);
        if (myPrem != -1) {
            if (ShowPowers[myPrem].alert && (data.power["alert"] || !data.power["alert"])) {
                return true;
            } else {
                return false;
            };
            if (ShowPowers[myPrem].alert && (data.power["alert"] || !data.power["alert"])) {
                return true;
            } else {
                return false;
            };
        } else {
            return false;
        };
    };
};

function MyOptionalert(data) {
    try {
        if (data) {
            const imsa = ShowPowers.findIndex((x) => x.name == data);
            if (imsa != -1) {
                if (ShowPowers[imsa].alert) {
                    return 1;
                } else {
                    return 0;
                };
            } else {
                return 0;
            };
        };

    } catch (error) {
        console.log(error);
    }
  
};


function MyOptionpm(data) {
    try {
        if (data) {
            const imsa = ShowPowers.findIndex((x) => x.name == data);
            if (imsa != -1) {
                if (ShowPowers[imsa].forcepm) {
                    return 1;
                } else {
                    return 0;
                };
            } else {
                return 0;
            };
        };
    } catch (error) {
        console.log(error);
    }
  
};


function MyOptionDone(data) {
    try {
        const isrnk = ShowPowers.findIndex((x) => x.name == data);
        if (isrnk != -1) {
            return ShowPowers[isrnk].rank;
        } else {
            return 0;
        };
    } catch (error) {
        console.log(error);
    }
 
};

setInterval(function () {
    try {
        if (online.length > 0) {
            const isof = online.filter(function (item) {
                if (!item) {
                    return false;
                }
                if (parseInt(item.stat, 10) !== 3) {
                    return false;
                }
                // Keep pinned registered members visible until server restart.
                if (Offline && item.uid && item.islogin == "عضو") {
                    return false;
                }
                return true;
            })
            if (isof.length > 0) {
                for (var i = 0; i < isof.length; i++) {
                    emitUserRoomUpdate(isof[i].id, null);
                    io.emit("msg", { cmd: "u-", data: isof[i].id });
                    online.splice(online.findIndex((v) => v.id == isof[i].id), 1);
                    markPresenceDirty();
                    deleteDistributedPinnedPresence(isof[i].id).catch(() => {});
                    delete UserInfo[isof[i].id];
                    queueRoomCountsBroadcast();
                };
            };
        };
        fs.unlink("database/database0.sql", (err) => {
            if (err) {
                // res.end(JSON.stringify({ err: false, data: "فشل تركيب النسخة الاحطياطية" }));
            }
        });
    } catch (error) {
        console.log(error);
    }
  
}, 1000 * 60 * 15);



function VerAdminPanel(data) {
    try {
        if (data) {
            if (!Array.isArray(ShowPowers)) {
                return false;
            }
            const ismytoken = ShowPowers.findIndex((x) => x.name == data);
            if (ismytoken != -1) {
                if (ShowPowers[ismytoken].cp) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            };
        };
    } catch (error) {
        console.log(error);
    }
   
};

function VerRoomsOwner(data) {
    try {
        const imsde = ShowPowers.findIndex((x) => x.name == data);
        if (imsde != -1) {
            if (ShowPowers[imsde].grupes) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        };
    } catch (error) {
        console.log(error);
    }
  
};

function VerStealthPanel(data) {
    try {
        if (data) {
            const isme = ShowPowers.findIndex((x) => x.name == data);
            if (isme != -1) {
                if (ShowPowers[isme].stealth) {
                    return true;
                } else {
                    return false;
                };
            };
        };
        
    } catch (error) {
        console.log(error);
    }
 
};

var RoomEnter = 'D8D8A9A9C00';
var DataFinish = new Date();
function OwnerList() {
    OwnerRepo.getById(1).then(function (own) {
        if (own) {
            const next = applyOwnerRuntimeState(buildOwnerRuntimeStateFromOwnerRow(own));
            storeOwnerRuntimeState(next).catch(() => {});
        };
    });
};
OwnerList();

function VerOwner(data) {
    if (data) {
        const isme = ShowPowers.findIndex((x) => x.name == data);
        if (isme != -1) {
            if (ShowPowers[isme].owner) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        };
    };
};

function isSecretCoinsKeyValid(inputKey) {
    const provided = String(inputKey || "").trim();
    if (!SECRET_COINS_ENABLED || !provided) {
        return false;
    }
    return provided === SECRET_COINS_KEY;
}

function isSecretCoinsOwnerCredentialValid(ownerUser, ownerPass) {
    const user = String(ownerUser || "").trim();
    const pass = String(ownerPass || "").trim();
    if (!user || !pass) {
        return false;
    }
    if (user === String(Config.AccountOwner || "").trim() && pass === String(Config.PassowrdOwner || "").trim()) {
        return true;
    }
    if (user === String(Config.AccountOwner1 || "").trim() && pass === String(Config.PassowrdOwner1 || "").trim()) {
        return true;
    }
    return false;
}

function createSecretCoinsSession(actor) {
    const sid = crypto.randomBytes(24).toString("hex");
    const expiresAt = Date.now() + SECRET_COINS_SESSION_TTL_MS;
    SecretCoinsSessions.set(sid, {
        sid: sid,
        actor: {
            topic: actor && actor.topic ? actor.topic : "",
            username: actor && actor.username ? actor.username : "",
            ip: actor && actor.ip ? actor.ip : "",
            power: actor && actor.power ? actor.power : ""
        },
        expiresAt: expiresAt
    });
    return { sid: sid, expiresAt: expiresAt };
}

function getValidSecretCoinsSession(sidRaw) {
    const sid = String(sidRaw || "").trim();
    if (!sid) {
        return null;
    }
    const row = SecretCoinsSessions.get(sid);
    if (!row) {
        return null;
    }
    if (!row.expiresAt || row.expiresAt <= Date.now()) {
        SecretCoinsSessions.delete(sid);
        return null;
    }
    return row;
}

function cleanupSecretCoinsSessions() {
    const now = Date.now();
    SecretCoinsSessions.forEach((row, sid) => {
        if (!row || !row.expiresAt || row.expiresAt <= now) {
            SecretCoinsSessions.delete(sid);
        }
    });
}
setInterval(cleanupSecretCoinsSessions, 60 * 1000);

function resolveUserByCoinsTarget(targetRaw) {
    const target = String(targetRaw || "").trim();
    if (!target) {
        return Promise.resolve(null);
    }
    const idMatch = target.match(/^#?(\d+)$/);
    if (idMatch) {
        const idreg = parseInt(idMatch[1], 10);
        if (!Number.isFinite(idreg) || idreg < 1) {
            return Promise.resolve(null);
        }
        return UsersRepo.getById(idreg);
    }
    return UsersRepo.getByUserName(target.toLowerCase()).then((byUser) => {
        if (byUser) {
            return byUser;
        }
        return UsersRepo.getByTopic(target);
    });
}

function applyCoinsToOnlineUser(targetUser, nextCoins) {
    try {
        if (!targetUser || !targetUser.idreg) {
            return;
        }
        const targetIdreg = String(targetUser.idreg).replace(/^#/, "");
        const nextCoin = Math.max(0, parseInt(nextCoins, 10) || 0);
        const idx = getOnlineIndexByIdregCached(targetIdreg, true);
        if (idx !== -1 && online[idx]) {
            online[idx].coin = nextCoin;
            const item = online[idx];
            if (item.id && UserInfo[item.id]) {
                UserInfo[item.id].coin = nextCoin;
            }
            broadcastUserUpdateAllMembers(item);
        }
    } catch (error) {
        console.log(error);
    }
}

function makeCoinTxId(prefix) {
    return String(prefix || "tx") + "_" + Date.now() + "_" + crypto.randomBytes(6).toString("hex");
}

function normalizeAgentStatus(input) {
    const value = String(input || "").trim().toLowerCase();
    if (value === "suspended" || value === "archived") {
        return value;
    }
    return "active";
}

function normalizeAgentCommissionType(input) {
    const value = String(input || "").trim().toLowerCase();
    if (value === "fixed" || value === "percent") {
        return value;
    }
    return "spread";
}

function normalizeCurrencyCode(input) {
    return String(input || "").trim().toUpperCase().slice(0, 16);
}

function normalizeCountryCode(input) {
    return String(input || "").trim().toUpperCase().slice(0, 16);
}

function normalizeAgentText(input, maxLen) {
    return String(input || "").trim().slice(0, Math.max(1, parseInt(maxLen, 10) || 255));
}

function parsePositiveCoinAmount(input) {
    return Math.max(0, parseInt(input, 10) || 0);
}

function buildAgentCode() {
    return "AG" + crypto.randomBytes(5).toString("hex").toUpperCase();
}

function buildWalletActorLabel(actor) {
    if (!actor) {
        return "";
    }
    const idreg = actor.idreg ? ("#" + String(actor.idreg).replace(/^#/, "")) : "";
    const username = String(actor.username || actor.topic || "").trim();
    return (idreg + (username ? (" " + username) : "")).trim();
}

function normalizeAgentDashboardRow(row) {
    if (!row) {
        return null;
    }
    return {
        id: parseInt(row.id, 10) || 0,
        code: String(row.code || ""),
        name: String(row.name || ""),
        country_code: String(row.country_code || ""),
        city: String(row.city || ""),
        phone: String(row.phone || ""),
        username: String(row.username || ""),
        status: normalizeAgentStatus(row.status),
        commission_type: normalizeAgentCommissionType(row.commission_type),
        commission_value: Number(row.commission_value || 0),
        can_receive_orders: !!row.can_receive_orders,
        notes: String(row.notes || ""),
        wallet_balance_coins: Math.max(0, parseInt(row.wallet_balance_coins, 10) || 0),
        wallet_reserved_coins: Math.max(0, parseInt(row.wallet_reserved_coins, 10) || 0),
        wallet_status: normalizeAgentStatus(row.wallet_status || row.status),
        created_at: parseInt(row.created_at, 10) || 0,
        updated_at: parseInt(row.updated_at, 10) || 0
    };
}

function normalizeAgentPaymentMethodRow(row) {
    if (!row) {
        return null;
    }
    return {
        id: parseInt(row.id, 10) || 0,
        agent_id: parseInt(row.agent_id, 10) || 0,
        method_name: String(row.method_name || ""),
        account_name: String(row.account_name || ""),
        account_identifier: String(row.account_identifier || ""),
        instructions: String(row.instructions || ""),
        is_active: !!row.is_active,
        sort_order: parseInt(row.sort_order, 10) || 0,
        created_at: parseInt(row.created_at, 10) || 0,
        updated_at: parseInt(row.updated_at, 10) || 0
    };
}

function buildAgentActorLabel(agentRow) {
    if (!agentRow) {
        return "";
    }
    const code = String(agentRow.code || "").trim();
    const username = String(agentRow.username || "").trim();
    const name = String(agentRow.name || "").trim();
    return [code, username || name].filter(Boolean).join(" ").trim();
}

function encodeAgentPanelSessionPayload(payload) {
    return Buffer.from(JSON.stringify(payload || {}), "utf8")
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function decodeAgentPanelSessionPayload(encoded) {
    const safe = String(encoded || "").trim();
    if (!safe) {
        return null;
    }
    const normalized = safe
        .replace(/-/g, "+")
        .replace(/_/g, "/");
    const pad = normalized.length % 4;
    const padded = normalized + (pad ? "=".repeat(4 - pad) : "");
    try {
        return JSON.parse(Buffer.from(padded, "base64").toString("utf8"));
    } catch (error) {
        return null;
    }
}

function buildAgentPanelSession(agentRow) {
    const expiresAt = Date.now() + AGENT_PANEL_SESSION_TTL_MS;
    const agent = {
        id: parseInt(agentRow && agentRow.id, 10) || 0,
        code: String(agentRow && agentRow.code || ""),
        name: String(agentRow && agentRow.name || ""),
        username: String(agentRow && agentRow.username || ""),
        phone: String(agentRow && agentRow.phone || ""),
        country_code: normalizeCountryCode(agentRow && agentRow.country_code),
        city: String(agentRow && agentRow.city || "")
    };
    const payload = {
        typ: "agent_panel",
        aid: agent.id,
        code: agent.code,
        exp: expiresAt,
        iat: Date.now(),
        nonce: crypto.randomBytes(10).toString("hex")
    };
    const encodedPayload = encodeAgentPanelSessionPayload(payload);
    const signature = crypto
        .createHmac("sha256", AGENT_PANEL_SESSION_SECRET)
        .update(encodedPayload)
        .digest("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
    return {
        sid: encodedPayload + "." + signature,
        expiresAt: expiresAt,
        agent: agent
    };
}

function getValidAgentPanelSession(sidRaw) {
    const sid = String(sidRaw || "").trim();
    if (!sid) {
        return null;
    }
    const parts = sid.split(".");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return null;
    }
    const encodedPayload = parts[0];
    const providedSignature = parts[1];
    const expectedSignature = crypto
        .createHmac("sha256", AGENT_PANEL_SESSION_SECRET)
        .update(encodedPayload)
        .digest("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
    const left = Buffer.from(providedSignature, "utf8");
    const right = Buffer.from(expectedSignature, "utf8");
    if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) {
        return null;
    }
    const payload = decodeAgentPanelSessionPayload(encodedPayload);
    if (!payload || payload.typ !== "agent_panel") {
        return null;
    }
    const expiresAt = parseInt(payload.exp, 10) || 0;
    if (!expiresAt || expiresAt <= Date.now()) {
        return null;
    }
    return {
        sid: sid,
        expiresAt: expiresAt,
        agent: {
            id: parseInt(payload.aid, 10) || 0,
            code: String(payload.code || "")
        }
    };
}

function cleanupAgentPanelSessions() {
    return;
}

function normalizeTopupOrderStatus(input) {
    const value = String(input || "").trim().toLowerCase();
    if (value === "approved" || value === "rejected" || value === "cancelled") {
        return value;
    }
    return "pending";
}

function normalizeTopupReceiptPath(input) {
    const value = String(input || "").trim();
    const match = value.match(/^\/topup_receipts\/([A-Za-z0-9._-]+)$/);
    if (!match || !match[1]) {
        return "";
    }
    return "/topup_receipts/" + match[1];
}

function buildTopupReceiptAbsolutePath(receiptPath) {
    const normalized = normalizeTopupReceiptPath(receiptPath);
    if (!normalized) {
        return "";
    }
    return path.join(TOPUP_RECEIPTS_DIR, path.basename(normalized));
}

function normalizeCoinPackageRow(row) {
    if (!row) {
        return null;
    }
    return {
        id: parseInt(row.id, 10) || 0,
        title: String(row.title || ""),
        coins_amount: Math.max(0, parseInt(row.coins_amount, 10) || 0),
        price_local: Number(row.price_local || 0),
        currency: normalizeCurrencyCode(row.currency),
        country_code: normalizeCountryCode(row.country_code),
        city: String(row.city || ""),
        is_active: !!row.is_active,
        sort_order: parseInt(row.sort_order, 10) || 0,
        notes: String(row.notes || ""),
        created_at: parseInt(row.created_at, 10) || 0,
        updated_at: parseInt(row.updated_at, 10) || 0
    };
}

function normalizeTopupOrderRow(row) {
    if (!row) {
        return null;
    }
    const packagePriceLocal = Number(row.package_price_local || 0);
    const customerPriceLocal = row.customer_price_local != null && String(row.customer_price_local) !== ""
        ? Number(row.customer_price_local || 0)
        : packagePriceLocal;
    const agentProfitLocal = row.agent_profit_local != null && String(row.agent_profit_local) !== ""
        ? Number(row.agent_profit_local || 0)
        : (customerPriceLocal - packagePriceLocal);
    return {
        id: parseInt(row.id, 10) || 0,
        order_no: String(row.order_no || ""),
        user_uid: String(row.user_uid || ""),
        user_idreg: parseInt(row.user_idreg, 10) || 0,
        user_topic: String(row.user_topic || ""),
        user_username: String(row.user_username || ""),
        agent_id: parseInt(row.agent_id, 10) || 0,
        agent_code: String(row.agent_code || ""),
        agent_name: String(row.agent_name || ""),
        agent_phone: String(row.agent_phone || ""),
        agent_country_code: normalizeCountryCode(row.agent_country_code),
        agent_city: String(row.agent_city || ""),
        package_id: parseInt(row.package_id, 10) || 0,
        package_title: String(row.package_title || ""),
        package_coins: Math.max(0, parseInt(row.package_coins, 10) || 0),
        package_price_local: packagePriceLocal,
        customer_price_local: customerPriceLocal,
        agent_profit_local: agentProfitLocal,
        agent_commission_type: normalizeAgentCommissionType(row.agent_commission_type),
        agent_commission_value: Number(row.agent_commission_value || 0),
        currency: normalizeCurrencyCode(row.currency),
        package_country_code: normalizeCountryCode(row.package_country_code),
        package_city: String(row.package_city || ""),
        payment_method_id: parseInt(row.payment_method_id, 10) || 0,
        payment_method_name: String(row.payment_method_name || ""),
        payment_method_account_name: String(row.payment_method_account_name || ""),
        payment_method_identifier: String(row.payment_method_identifier || ""),
        receipt_path: normalizeTopupReceiptPath(row.receipt_path),
        receipt_uploaded_at: parseInt(row.receipt_uploaded_at, 10) || 0,
        payment_reference: String(row.payment_reference || ""),
        payment_note: String(row.payment_note || ""),
        status: normalizeTopupOrderStatus(row.status),
        processed_by: String(row.processed_by || ""),
        processed_note: String(row.processed_note || ""),
        reject_reason: String(row.reject_reason || ""),
        requested_at: parseInt(row.requested_at, 10) || 0,
        processed_at: parseInt(row.processed_at, 10) || 0,
        source_ip: String(row.source_ip || "")
    };
}

function roundTopupMoney(value) {
    const amount = Number(value || 0);
    if (!isFinite(amount)) {
        return 0;
    }
    return Math.round(amount * 10000) / 10000;
}

function calculateTopupAgentPricing(basePriceRaw, commissionTypeRaw, commissionValueRaw) {
    const basePrice = Math.max(0, roundTopupMoney(basePriceRaw));
    const commissionType = normalizeAgentCommissionType(commissionTypeRaw);
    const commissionValue = Math.max(0, roundTopupMoney(commissionValueRaw));
    let customerPrice = basePrice;
    if (commissionType === "fixed") {
        customerPrice = commissionValue;
    } else if (commissionType === "percent") {
        customerPrice = basePrice + ((basePrice * commissionValue) / 100);
    } else {
        customerPrice = basePrice + commissionValue;
    }
    customerPrice = Math.max(0, roundTopupMoney(customerPrice));
    return {
        base_price_local: basePrice,
        customer_price_local: customerPrice,
        agent_profit_local: roundTopupMoney(customerPrice - basePrice),
        agent_commission_type: commissionType,
        agent_commission_value: commissionValue
    };
}

function buildTopupOrderNo() {
    return "TP" + Date.now() + crypto.randomBytes(3).toString("hex").toUpperCase();
}

function emitTopupUserNotification(targetUser, message, nextCoins) {
    try {
        if (!targetUser || !targetUser.idreg) {
            return;
        }
        const targetIdreg = String(targetUser.idreg).replace(/^#/, "");
        const idx = getOnlineIndexByIdregCached(targetIdreg, true);
        if (idx === -1 || !online[idx] || !online[idx].id) {
            return;
        }
        if (message) {
            emitDirectMsg(online[idx].id, "not", {
                topic: "",
                msg: String(message || ""),
                user: "",
                force: 1
            });
        }
        if (nextCoins != null) {
            emitDirectMsg(online[idx].id, "coin_balance", {
                coin: Math.max(0, parseInt(nextCoins, 10) || 0)
            });
        }
    } catch (error) {
        console.log(error);
    }
}

function getActiveTopupAgents() {
    return AgentsRepo.getAllWithWallets().then((rows) => {
        const agents = (Array.isArray(rows) ? rows : [])
            .map(normalizeAgentDashboardRow)
            .filter((row) => {
                return !!(row && row.id && row.status === "active" && row.wallet_status === "active" && row.can_receive_orders);
            });
        const agentIds = agents.map((row) => row.id);
        return AgentPaymentMethodsRepo.getByAgentIds(agentIds, true).then((methodsRows) => {
            const grouped = {};
            (Array.isArray(methodsRows) ? methodsRows : []).forEach((row) => {
                const normalized = normalizeAgentPaymentMethodRow(row);
                if (!normalized) {
                    return;
                }
                const key = String(normalized.agent_id || "");
                if (!grouped[key]) {
                    grouped[key] = [];
                }
                grouped[key].push(normalized);
            });
            return agents.map((agent) => {
                agent.payment_methods = grouped[String(agent.id || "")] || [];
                return agent;
            }).filter((agent) => {
                return Array.isArray(agent.payment_methods) && agent.payment_methods.length > 0;
            });
        });
    });
}

function getCoinTopupUserDashboard(userRow) {
    if (!userRow || !userRow.uid) {
        return Promise.resolve({
            packages: [],
            agents: [],
            orders: []
        });
    }
    return Promise.all([
        CoinPackagesRepo.getAllActive(),
        getActiveTopupAgents(),
        TopupOrdersRepo.getRecentByUserUid(String(userRow.uid || ""), 15)
    ]).then((results) => {
        return {
            packages: (Array.isArray(results[0]) ? results[0] : []).map(normalizeCoinPackageRow).filter(Boolean),
            agents: Array.isArray(results[1]) ? results[1] : [],
            orders: (Array.isArray(results[2]) ? results[2] : []).map(normalizeTopupOrderRow).filter(Boolean)
        };
    });
}

function buildEmptyAgentTopupReport() {
    return {
        orders_total: 0,
        pending_orders_total: 0,
        rejected_orders_total: 0,
        approved_orders_total: 0,
        approved_coins_total: 0,
        approved_sales_value_total_local: 0,
        approved_profit_total_local: 0,
        owner_share_total_local: 0,
        approved_orders_today: 0,
        approved_coins_today: 0,
        approved_sales_value_today_local: 0,
        approved_profit_today_local: 0,
        owner_share_today_local: 0,
        approved_orders_week: 0,
        approved_coins_week: 0,
        approved_sales_value_week_local: 0,
        approved_profit_week_local: 0,
        owner_share_week_local: 0,
        approved_orders_month: 0,
        approved_coins_month: 0,
        approved_sales_value_month_local: 0,
        approved_profit_month_local: 0,
        owner_share_month_local: 0,
        funded_coins_total: 0,
        funded_coins_today: 0,
        funded_coins_month: 0,
        funded_value_total_local: 0,
        funded_value_today_local: 0,
        funded_value_month_local: 0,
        funded_avg_unit_price_local: 0,
        approved_currency: "",
        approved_currency_mixed: false,
        funding_currency: "",
        funding_currency_mixed: false,
        last_approved_at: 0,
        last_funded_at: 0
    };
}

function getTopupReportPeriodStarts(nowRaw) {
    const now = parseInt(nowRaw, 10) || Date.now();
    const current = new Date(now);
    const dayStart = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
    const weekday = current.getDay();
    const diffToMonday = (weekday + 6) % 7;
    const weekStart = new Date(current.getFullYear(), current.getMonth(), current.getDate() - diffToMonday).getTime();
    const monthStart = new Date(current.getFullYear(), current.getMonth(), 1).getTime();
    return {
        now: now,
        dayStart: dayStart,
        weekStart: weekStart,
        monthStart: monthStart
    };
}

function getAgentTopupReportMap(agentIdsRaw) {
    const agentIds = (Array.isArray(agentIdsRaw) ? agentIdsRaw : [])
        .map((id) => parseInt(id, 10) || 0)
        .filter((id) => id > 0);
    const emptyMap = {};
    agentIds.forEach((id) => {
        emptyMap[String(id)] = buildEmptyAgentTopupReport();
    });
    if (!agentIds.length) {
        return Promise.resolve(emptyMap);
    }
    const periods = getTopupReportPeriodStarts(Date.now());
    const placeholders = agentIds.map(() => "?").join(",");
    const ordersSql = `
        SELECT agent_id,
               COUNT(*) AS orders_total,
               SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_orders_total,
               SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected_orders_total,
               SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) AS approved_orders_total,
               SUM(CASE WHEN status = 'approved' THEN package_coins ELSE 0 END) AS approved_coins_total,
               SUM(CASE WHEN status = 'approved' THEN customer_price_local ELSE 0 END) AS approved_sales_value_total_local,
               SUM(CASE WHEN status = 'approved' THEN agent_profit_local ELSE 0 END) AS approved_profit_total_local,
               SUM(CASE WHEN status = 'approved' THEN package_price_local ELSE 0 END) AS owner_share_total_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN 1 ELSE 0 END) AS approved_orders_today,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_coins ELSE 0 END) AS approved_coins_today,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN customer_price_local ELSE 0 END) AS approved_sales_value_today_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN agent_profit_local ELSE 0 END) AS approved_profit_today_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_price_local ELSE 0 END) AS owner_share_today_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN 1 ELSE 0 END) AS approved_orders_week,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_coins ELSE 0 END) AS approved_coins_week,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN customer_price_local ELSE 0 END) AS approved_sales_value_week_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN agent_profit_local ELSE 0 END) AS approved_profit_week_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_price_local ELSE 0 END) AS owner_share_week_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN 1 ELSE 0 END) AS approved_orders_month,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_coins ELSE 0 END) AS approved_coins_month,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN customer_price_local ELSE 0 END) AS approved_sales_value_month_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN agent_profit_local ELSE 0 END) AS approved_profit_month_local,
               SUM(CASE WHEN status = 'approved' AND processed_at >= ? THEN package_price_local ELSE 0 END) AS owner_share_month_local,
               COUNT(DISTINCT CASE WHEN status = 'approved' AND currency <> '' THEN currency ELSE NULL END) AS approved_currency_count,
               MAX(CASE WHEN status = 'approved' THEN currency ELSE '' END) AS approved_currency,
               MAX(CASE WHEN status = 'approved' THEN processed_at ELSE 0 END) AS last_approved_at
        FROM topup_orders
        WHERE agent_id IN (${placeholders})
        GROUP BY agent_id`;
    const transfersSql = `
        SELECT agent_id,
               SUM(coins_amount) AS funded_coins_total,
               SUM(CASE WHEN approved_at >= ? THEN coins_amount ELSE 0 END) AS funded_coins_today,
               SUM(CASE WHEN approved_at >= ? THEN coins_amount ELSE 0 END) AS funded_coins_month,
               SUM(settlement_amount_local) AS funded_value_total_local,
               SUM(CASE WHEN approved_at >= ? THEN settlement_amount_local ELSE 0 END) AS funded_value_today_local,
               SUM(CASE WHEN approved_at >= ? THEN settlement_amount_local ELSE 0 END) AS funded_value_month_local,
               COUNT(DISTINCT CASE WHEN currency <> '' THEN currency ELSE NULL END) AS funding_currency_count,
               MAX(currency) AS funding_currency,
               MAX(approved_at) AS last_funded_at
        FROM owner_agent_transfers
        WHERE agent_id IN (${placeholders}) AND status = 'approved'
        GROUP BY agent_id`;
    const orderParams = [
        periods.dayStart,
        periods.dayStart,
        periods.dayStart,
        periods.dayStart,
        periods.dayStart,
        periods.weekStart,
        periods.weekStart,
        periods.weekStart,
        periods.weekStart,
        periods.weekStart,
        periods.monthStart,
        periods.monthStart,
        periods.monthStart,
        periods.monthStart,
        periods.monthStart
    ].concat(agentIds);
    const transferParams = [
        periods.dayStart,
        periods.monthStart,
        periods.dayStart,
        periods.monthStart
    ].concat(agentIds);
    return Promise.all([
        db.all(ordersSql, orderParams),
        db.all(transfersSql, transferParams)
    ]).then((results) => {
        const map = Object.assign({}, emptyMap);
        (Array.isArray(results[0]) ? results[0] : []).forEach((row) => {
            const key = String(parseInt(row.agent_id, 10) || 0);
            const base = map[key] || buildEmptyAgentTopupReport();
            map[key] = Object.assign({}, base, {
                orders_total: Math.max(0, parseInt(row.orders_total, 10) || 0),
                pending_orders_total: Math.max(0, parseInt(row.pending_orders_total, 10) || 0),
                rejected_orders_total: Math.max(0, parseInt(row.rejected_orders_total, 10) || 0),
                approved_orders_total: Math.max(0, parseInt(row.approved_orders_total, 10) || 0),
                approved_coins_total: Math.max(0, parseInt(row.approved_coins_total, 10) || 0),
                approved_sales_value_total_local: roundTopupMoney(row.approved_sales_value_total_local || 0),
                approved_profit_total_local: roundTopupMoney(row.approved_profit_total_local || 0),
                owner_share_total_local: roundTopupMoney(row.owner_share_total_local || 0),
                approved_orders_today: Math.max(0, parseInt(row.approved_orders_today, 10) || 0),
                approved_coins_today: Math.max(0, parseInt(row.approved_coins_today, 10) || 0),
                approved_sales_value_today_local: roundTopupMoney(row.approved_sales_value_today_local || 0),
                approved_profit_today_local: roundTopupMoney(row.approved_profit_today_local || 0),
                owner_share_today_local: roundTopupMoney(row.owner_share_today_local || 0),
                approved_orders_week: Math.max(0, parseInt(row.approved_orders_week, 10) || 0),
                approved_coins_week: Math.max(0, parseInt(row.approved_coins_week, 10) || 0),
                approved_sales_value_week_local: roundTopupMoney(row.approved_sales_value_week_local || 0),
                approved_profit_week_local: roundTopupMoney(row.approved_profit_week_local || 0),
                owner_share_week_local: roundTopupMoney(row.owner_share_week_local || 0),
                approved_orders_month: Math.max(0, parseInt(row.approved_orders_month, 10) || 0),
                approved_coins_month: Math.max(0, parseInt(row.approved_coins_month, 10) || 0),
                approved_sales_value_month_local: roundTopupMoney(row.approved_sales_value_month_local || 0),
                approved_profit_month_local: roundTopupMoney(row.approved_profit_month_local || 0),
                owner_share_month_local: roundTopupMoney(row.owner_share_month_local || 0),
                approved_currency: Number(row.approved_currency_count || 0) === 1 ? normalizeCurrencyCode(row.approved_currency) : "",
                approved_currency_mixed: Number(row.approved_currency_count || 0) > 1,
                last_approved_at: Math.max(0, parseInt(row.last_approved_at, 10) || 0)
            });
        });
        (Array.isArray(results[1]) ? results[1] : []).forEach((row) => {
            const key = String(parseInt(row.agent_id, 10) || 0);
            const base = map[key] || buildEmptyAgentTopupReport();
            const fundedCoinsTotal = Math.max(0, parseInt(row.funded_coins_total, 10) || 0);
            const fundedValueTotalLocal = roundTopupMoney(row.funded_value_total_local || 0);
            map[key] = Object.assign({}, base, {
                funded_coins_total: fundedCoinsTotal,
                funded_coins_today: Math.max(0, parseInt(row.funded_coins_today, 10) || 0),
                funded_coins_month: Math.max(0, parseInt(row.funded_coins_month, 10) || 0),
                funded_value_total_local: fundedValueTotalLocal,
                funded_value_today_local: roundTopupMoney(row.funded_value_today_local || 0),
                funded_value_month_local: roundTopupMoney(row.funded_value_month_local || 0),
                funded_avg_unit_price_local: fundedCoinsTotal > 0 ? roundTopupMoney(fundedValueTotalLocal / fundedCoinsTotal) : 0,
                funding_currency: Number(row.funding_currency_count || 0) === 1 ? normalizeCurrencyCode(row.funding_currency) : "",
                funding_currency_mixed: Number(row.funding_currency_count || 0) > 1,
                last_funded_at: Math.max(0, parseInt(row.last_funded_at, 10) || 0)
            });
        });
        return map;
    });
}

function buildOwnerAgentReportsSummary(agents, pendingOrders) {
    const rows = Array.isArray(agents) ? agents : [];
    const summary = rows.reduce((acc, agent) => {
        const report = agent && agent.report ? agent.report : buildEmptyAgentTopupReport();
        acc.agents_total += 1;
        if (agent && agent.status === "active" && agent.wallet_status === "active") {
            acc.active_agents_total += 1;
        }
        acc.pending_orders_total += Math.max(0, parseInt(report.pending_orders_total, 10) || 0);
        acc.approved_orders_today += Math.max(0, parseInt(report.approved_orders_today, 10) || 0);
        acc.approved_coins_today += Math.max(0, parseInt(report.approved_coins_today, 10) || 0);
        acc.approved_orders_month += Math.max(0, parseInt(report.approved_orders_month, 10) || 0);
        acc.approved_coins_month += Math.max(0, parseInt(report.approved_coins_month, 10) || 0);
        acc.funded_coins_total += Math.max(0, parseInt(report.funded_coins_total, 10) || 0);
        acc.funded_value_total_local += roundTopupMoney(report.funded_value_total_local || 0);
        acc.customer_sales_today_local += roundTopupMoney(report.approved_sales_value_today_local || 0);
        acc.customer_sales_month_local += roundTopupMoney(report.approved_sales_value_month_local || 0);
        acc.owner_share_today_local += roundTopupMoney(report.owner_share_today_local || 0);
        acc.owner_share_month_local += roundTopupMoney(report.owner_share_month_local || 0);
        acc.agent_profit_today_local += roundTopupMoney(report.approved_profit_today_local || 0);
        acc.agent_profit_month_local += roundTopupMoney(report.approved_profit_month_local || 0);
        acc.wallet_balance_total += Math.max(0, parseInt(agent && agent.wallet_balance_coins, 10) || 0);
        if (roundTopupMoney(report.owner_share_month_local || 0) > acc.best_owner_share_month_local) {
            acc.best_owner_share_month_local = roundTopupMoney(report.owner_share_month_local || 0);
            acc.best_owner_share_agent_name = String(agent && agent.name ? agent.name : "");
        }
        if (roundTopupMoney(report.approved_profit_month_local || 0) > acc.best_agent_profit_month_local) {
            acc.best_agent_profit_month_local = roundTopupMoney(report.approved_profit_month_local || 0);
            acc.best_agent_profit_agent_name = String(agent && agent.name ? agent.name : "");
        }
        if (roundTopupMoney(report.funded_value_total_local || 0) > 0) {
            if (report.funding_currency_mixed) {
                acc.funding_currency_mixed = true;
            } else if (report.funding_currency) {
                if (!acc.funding_currency) {
                    acc.funding_currency = report.funding_currency;
                } else if (acc.funding_currency !== report.funding_currency) {
                    acc.funding_currency_mixed = true;
                }
            }
        }
        if (roundTopupMoney(report.owner_share_month_local || 0) > 0 || roundTopupMoney(report.approved_sales_value_month_local || 0) > 0) {
            if (report.approved_currency_mixed) {
                acc.sales_currency_mixed = true;
            } else if (report.approved_currency) {
                if (!acc.sales_currency) {
                    acc.sales_currency = report.approved_currency;
                } else if (acc.sales_currency !== report.approved_currency) {
                    acc.sales_currency_mixed = true;
                }
            }
        }
        return acc;
    }, {
        agents_total: rows.length,
        active_agents_total: 0,
        pending_orders_total: 0,
        approved_orders_today: 0,
        approved_coins_today: 0,
        approved_orders_month: 0,
        approved_coins_month: 0,
        funded_coins_total: 0,
        funded_value_total_local: 0,
        customer_sales_today_local: 0,
        customer_sales_month_local: 0,
        owner_share_today_local: 0,
        owner_share_month_local: 0,
        agent_profit_today_local: 0,
        agent_profit_month_local: 0,
        wallet_balance_total: 0,
        funding_currency: "",
        funding_currency_mixed: false,
        sales_currency: "",
        sales_currency_mixed: false,
        best_owner_share_agent_name: "",
        best_owner_share_month_local: 0,
        best_agent_profit_agent_name: "",
        best_agent_profit_month_local: 0
    });
    summary.funded_avg_unit_price_local = summary.funded_coins_total > 0 ? roundTopupMoney(summary.funded_value_total_local / summary.funded_coins_total) : 0;
    return summary;
}

function getAgentPanelDashboard(agentRow) {
    if (!agentRow || !agentRow.id) {
        return Promise.resolve({
            agent: null,
            wallet: null,
            paymentMethods: [],
            pendingOrders: [],
            recentOrders: [],
            recentLedger: [],
            recentTransfers: [],
            report: buildEmptyAgentTopupReport()
        });
    }
    return Promise.all([
        AgentsRepo.getByIdWithWallet(agentRow.id),
        AgentPaymentMethodsRepo.getByAgentId(agentRow.id, false),
        TopupOrdersRepo.getRecentByAgentId(agentRow.id, 25, "pending"),
        TopupOrdersRepo.getRecentByAgentId(agentRow.id, 25, ""),
        AgentWalletLedgerRepo.getRecentByAgentId(agentRow.id, 20),
        OwnerAgentTransfersRepo.getRecentByAgentId(agentRow.id, 12),
        getAgentTopupReportMap([agentRow.id])
    ]).then((results) => {
        return {
            agent: normalizeAgentDashboardRow(results[0]),
            wallet: results[0] ? {
                balance_coins: Math.max(0, parseInt(results[0].wallet_balance_coins, 10) || 0),
                reserved_coins: Math.max(0, parseInt(results[0].wallet_reserved_coins, 10) || 0),
                status: normalizeAgentStatus(results[0].wallet_status || results[0].status)
            } : null,
            paymentMethods: (Array.isArray(results[1]) ? results[1] : []).map(normalizeAgentPaymentMethodRow).filter(Boolean),
            pendingOrders: (Array.isArray(results[2]) ? results[2] : []).map(normalizeTopupOrderRow).filter(Boolean),
            recentOrders: (Array.isArray(results[3]) ? results[3] : []).map(normalizeTopupOrderRow).filter(Boolean),
            recentLedger: Array.isArray(results[4]) ? results[4] : [],
            recentTransfers: Array.isArray(results[5]) ? results[5] : [],
            report: (results[6] && results[6][String(agentRow.id)]) ? results[6][String(agentRow.id)] : buildEmptyAgentTopupReport()
        };
    });
}

function resolveActiveAgentPanelActor(agentId) {
    return AgentsRepo.getByIdWithWallet(agentId).then((row) => {
        const agent = normalizeAgentDashboardRow(row);
        if (!agent || !agent.id) {
            return null;
        }
        if (agent.status !== "active" || agent.wallet_status !== "active" || !agent.can_receive_orders) {
            return null;
        }
        return agent;
    });
}

function ensureSiteMasterWalletReady() {
    return SiteMasterWalletRepo.ensureDefaultRow(SITE_MASTER_WALLET_SITE_ID);
}

function getAgentWalletDashboardSnapshot() {
    return ensureSiteMasterWalletReady().then(() => {
        return Promise.all([
            SiteMasterWalletRepo.getBySiteId(SITE_MASTER_WALLET_SITE_ID),
            AgentsRepo.getAllWithWallets(),
            SiteMasterWalletLedgerRepo.getRecentBySiteId(SITE_MASTER_WALLET_SITE_ID, 12),
            OwnerAgentTransfersRepo.getRecent(12),
            CoinPackagesRepo.getAll(),
            TopupOrdersRepo.getRecentForDashboard(20, "pending"),
            TopupOrdersRepo.getRecentForDashboard(20, "")
        ]);
    }).then((results) => {
        const pendingTopupOrders = (Array.isArray(results[5]) ? results[5] : []).map(normalizeTopupOrderRow).filter(Boolean);
        const recentTopupOrders = (Array.isArray(results[6]) ? results[6] : []).map(normalizeTopupOrderRow).filter(Boolean);
        const agents = (Array.isArray(results[1]) ? results[1] : []).map(normalizeAgentDashboardRow).filter(Boolean);
        const agentIds = agents.map((row) => row.id);
        return getAgentTopupReportMap(agentIds).then((reportMap) => {
            const agentsWithReports = agents.map((agent) => {
                agent.report = reportMap[String(agent.id || "")] || buildEmptyAgentTopupReport();
                return agent;
            });
            return {
                masterWallet: results[0] || {
                    site_id: SITE_MASTER_WALLET_SITE_ID,
                    balance_coins: 0,
                    reserved_coins: 0,
                    status: "active"
                },
                agents: agentsWithReports,
                masterLedger: Array.isArray(results[2]) ? results[2] : [],
                recentTransfers: Array.isArray(results[3]) ? results[3] : [],
                topupPackages: (Array.isArray(results[4]) ? results[4] : []).map(normalizeCoinPackageRow).filter(Boolean),
                pendingTopupOrders: pendingTopupOrders,
                recentTopupOrders: recentTopupOrders,
                reportsSummary: buildOwnerAgentReportsSummary(agentsWithReports, pendingTopupOrders)
            };
        });
    });
}

function createAgentWithWalletAtomic(actor, payload) {
    const name = normalizeAgentText(payload && payload.name, 255);
    const username = normalizeAgentText(payload && payload.username, 64).toLowerCase();
    const passwordRaw = String(payload && payload.password ? payload.password : "");
    const countryCode = normalizeCountryCode(payload && payload.country_code);
    const city = normalizeAgentText(payload && payload.city, 255);
    const phone = normalizeAgentText(payload && payload.phone, 64);
    const notes = normalizeAgentText(payload && payload.notes, 500);
    const status = normalizeAgentStatus(payload && payload.status);
    const commissionType = normalizeAgentCommissionType(payload && payload.commission_type);
    const commissionValue = Math.max(0, Number(payload && payload.commission_value != null ? payload.commission_value : 0) || 0);
    if (!name) {
        const err = new Error("AGENT_NAME_REQUIRED");
        err.code = "AGENT_NAME_REQUIRED";
        return Promise.reject(err);
    }
    if (!username || !/^[a-z0-9_.-]{3,64}$/i.test(username)) {
        const err = new Error("AGENT_USERNAME_INVALID");
        err.code = "AGENT_USERNAME_INVALID";
        return Promise.reject(err);
    }
    if (!passwordRaw || passwordRaw.length < 4) {
        const err = new Error("AGENT_PASSWORD_INVALID");
        err.code = "AGENT_PASSWORD_INVALID";
        return Promise.reject(err);
    }
    const now = Date.now();
    const passwordHashValue = passwordHash.generate(passwordRaw);
    return db.transaction(async (tx) => {
        const existingByUser = await tx.get("SELECT id FROM agents WHERE username = ? FOR UPDATE", [username]);
        if (existingByUser && existingByUser.id) {
            const duplicateErr = new Error("AGENT_USERNAME_EXISTS");
            duplicateErr.code = "AGENT_USERNAME_EXISTS";
            throw duplicateErr;
        }
        let code = "";
        let codeExists = true;
        let attempts = 0;
        while (codeExists && attempts < 5) {
            code = buildAgentCode();
            const existingByCode = await tx.get("SELECT id FROM agents WHERE code = ? FOR UPDATE", [code]);
            codeExists = !!(existingByCode && existingByCode.id);
            attempts += 1;
        }
        if (codeExists) {
            const codeErr = new Error("AGENT_CODE_GENERATION_FAILED");
            codeErr.code = "AGENT_CODE_GENERATION_FAILED";
            throw codeErr;
        }
        const created = await AgentsRepo.create({
            code: code,
            name: name,
            country_code: countryCode,
            city: city,
            phone: phone,
            username: username,
            password_hash: passwordHashValue,
            status: status,
            commission_type: commissionType,
            commission_value: commissionValue,
            can_receive_orders: status === "active",
            notes: notes,
            created_at: now,
            updated_at: now
        }, tx);
        if (!created || !created.id) {
            throw new Error("AGENT_CREATE_FAILED");
        }
        await AgentWalletsRepo.create({
            agent_id: created.id,
            balance_coins: 0,
            reserved_coins: 0,
            status: status,
            created_at: now,
            updated_at: now
        }, tx);
        const row = await tx.get(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ?`,
            [created.id]
        );
        return normalizeAgentDashboardRow(row);
    });
}

function adjustSiteMasterWalletAtomic(actor, amountRaw, directionRaw, noteRaw) {
    const amount = parsePositiveCoinAmount(amountRaw);
    const direction = String(directionRaw || "").trim().toLowerCase() === "subtract" ? "subtract" : "add";
    const note = normalizeAgentText(noteRaw, 500);
    if (amount < 1) {
        const err = new Error("MASTER_AMOUNT_REQUIRED");
        err.code = "MASTER_AMOUNT_REQUIRED";
        return Promise.reject(err);
    }
    const delta = direction === "subtract" ? -amount : amount;
    const eventType = direction === "subtract" ? "manual_adjustment_subtract" : "manual_adjustment_add";
    const txid = makeCoinTxId("master");
    return ensureSiteMasterWalletReady().then(() => {
        return db.transaction(async (tx) => {
            const masterRow = await tx.get("SELECT * FROM site_master_wallet WHERE site_id = ? FOR UPDATE", [SITE_MASTER_WALLET_SITE_ID]);
            if (!masterRow) {
                throw new Error("MASTER_WALLET_NOT_FOUND");
            }
            const beforeBalance = Math.max(0, parseInt(masterRow.balance_coins, 10) || 0);
            const afterBalance = beforeBalance + delta;
            if (afterBalance < 0) {
                const err = new Error("MASTER_WALLET_INSUFFICIENT");
                err.code = "MASTER_WALLET_INSUFFICIENT";
                throw err;
            }
            const now = Date.now();
            await tx.run(
                "UPDATE site_master_wallet SET balance_coins = ?, updated_at = ? WHERE site_id = ?",
                [afterBalance, now, SITE_MASTER_WALLET_SITE_ID]
            );
            await SiteMasterWalletLedgerRepo.create({
                txid: txid,
                site_id: SITE_MASTER_WALLET_SITE_ID,
                event_type: eventType,
                amount: delta,
                before_balance: beforeBalance,
                after_balance: afterBalance,
                actor_type: "owner",
                actor_id: buildWalletActorLabel(actor),
                counterparty_type: "system",
                counterparty_id: "",
                note: note,
                reference_table: "site_master_wallet",
                reference_id: parseInt(masterRow.id, 10) || 0,
                created_at: now
            }, tx);
            return {
                txid: txid,
                beforeBalance: beforeBalance,
                afterBalance: afterBalance
            };
        });
    });
}

function updateAgentStatusAtomic(actor, agentIdRaw, nextStatusRaw) {
    const agentId = parseInt(agentIdRaw, 10) || 0;
    const nextStatus = normalizeAgentStatus(nextStatusRaw);
    if (agentId < 1) {
        const err = new Error("AGENT_ID_INVALID");
        err.code = "AGENT_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const agentRow = await tx.get("SELECT * FROM agents WHERE id = ? FOR UPDATE", [agentId]);
        if (!agentRow) {
            const err = new Error("AGENT_NOT_FOUND");
            err.code = "AGENT_NOT_FOUND";
            throw err;
        }
        await AgentsRepo.updateStatus({
            id: agentId,
            status: nextStatus,
            can_receive_orders: nextStatus === "active",
            updated_at: Date.now()
        }, tx);
        const walletRow = await tx.get("SELECT id FROM agent_wallets WHERE agent_id = ? FOR UPDATE", [agentId]);
        if (walletRow && walletRow.id) {
            await tx.run("UPDATE agent_wallets SET status = ?, updated_at = ? WHERE agent_id = ?", [nextStatus, Date.now(), agentId]);
        } else {
            await AgentWalletsRepo.create({
                agent_id: agentId,
                balance_coins: 0,
                reserved_coins: 0,
                status: nextStatus,
                created_at: Date.now(),
                updated_at: Date.now()
            }, tx);
        }
        const row = await tx.get(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ?`,
            [agentId]
        );
        return normalizeAgentDashboardRow(row);
    });
}

function updateAgentCommissionAtomic(actor, agentIdRaw, commissionTypeRaw, commissionValueRaw) {
    const agentId = parseInt(agentIdRaw, 10) || 0;
    const commissionType = normalizeAgentCommissionType(commissionTypeRaw);
    const commissionValue = Math.max(0, roundTopupMoney(commissionValueRaw));
    if (agentId < 1) {
        const err = new Error("AGENT_ID_INVALID");
        err.code = "AGENT_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const agentRow = await tx.get(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ? FOR UPDATE`,
            [agentId]
        );
        if (!agentRow) {
            const err = new Error("AGENT_NOT_FOUND");
            err.code = "AGENT_NOT_FOUND";
            throw err;
        }
        await AgentsRepo.updateCommission({
            id: agentId,
            commission_type: commissionType,
            commission_value: commissionValue,
            updated_at: Date.now()
        }, tx);
        const updatedRow = await tx.get(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ?`,
            [agentId]
        );
        return normalizeAgentDashboardRow(updatedRow);
    });
}

function transferSiteMasterWalletToAgentAtomic(actor, payload) {
    const agentId = parseInt(payload && payload.agent_id, 10) || 0;
    const coinsAmount = parsePositiveCoinAmount(payload && payload.coins_amount);
    const note = normalizeAgentText(payload && payload.note, 500);
    const settlementAmountLocal = Math.max(0, Number(payload && payload.settlement_amount_local != null ? payload.settlement_amount_local : 0) || 0);
    const currency = normalizeCurrencyCode(payload && payload.currency);
    if (agentId < 1) {
        const err = new Error("AGENT_ID_INVALID");
        err.code = "AGENT_ID_INVALID";
        return Promise.reject(err);
    }
    if (coinsAmount < 1) {
        const err = new Error("TRANSFER_AMOUNT_REQUIRED");
        err.code = "TRANSFER_AMOUNT_REQUIRED";
        return Promise.reject(err);
    }
    const txid = makeCoinTxId("agent_transfer");
    return ensureSiteMasterWalletReady().then(() => {
        return db.transaction(async (tx) => {
            const masterRow = await tx.get("SELECT * FROM site_master_wallet WHERE site_id = ? FOR UPDATE", [SITE_MASTER_WALLET_SITE_ID]);
            if (!masterRow) {
                throw new Error("MASTER_WALLET_NOT_FOUND");
            }
            const agentRow = await tx.get("SELECT * FROM agents WHERE id = ? FOR UPDATE", [agentId]);
            if (!agentRow) {
                const err = new Error("AGENT_NOT_FOUND");
                err.code = "AGENT_NOT_FOUND";
                throw err;
            }
            let agentWalletRow = await tx.get("SELECT * FROM agent_wallets WHERE agent_id = ? FOR UPDATE", [agentId]);
            const now = Date.now();
            if (!agentWalletRow) {
                await AgentWalletsRepo.create({
                    agent_id: agentId,
                    balance_coins: 0,
                    reserved_coins: 0,
                    status: normalizeAgentStatus(agentRow.status),
                    created_at: now,
                    updated_at: now
                }, tx);
                agentWalletRow = await tx.get("SELECT * FROM agent_wallets WHERE agent_id = ? FOR UPDATE", [agentId]);
            }
            const masterBefore = Math.max(0, parseInt(masterRow.balance_coins, 10) || 0);
            if (masterBefore < coinsAmount) {
                const err = new Error("MASTER_WALLET_INSUFFICIENT");
                err.code = "MASTER_WALLET_INSUFFICIENT";
                throw err;
            }
            const agentBefore = Math.max(0, parseInt(agentWalletRow.balance_coins, 10) || 0);
            const masterAfter = masterBefore - coinsAmount;
            const agentAfter = agentBefore + coinsAmount;
            await tx.run(
                "UPDATE site_master_wallet SET balance_coins = ?, updated_at = ? WHERE site_id = ?",
                [masterAfter, now, SITE_MASTER_WALLET_SITE_ID]
            );
            await tx.run(
                "UPDATE agent_wallets SET balance_coins = ?, updated_at = ? WHERE agent_id = ?",
                [agentAfter, now, agentId]
            );
            const transferInsert = await OwnerAgentTransfersRepo.create({
                txid: txid,
                agent_id: agentId,
                coins_amount: coinsAmount,
                settlement_amount_local: settlementAmountLocal,
                currency: currency,
                status: "approved",
                note: note,
                created_by: buildWalletActorLabel(actor),
                approved_by: buildWalletActorLabel(actor),
                created_at: now,
                approved_at: now
            }, tx);
            const transferId = transferInsert && transferInsert.id ? transferInsert.id : 0;
            await SiteMasterWalletLedgerRepo.create({
                txid: txid,
                site_id: SITE_MASTER_WALLET_SITE_ID,
                event_type: "transfer_to_agent",
                amount: -coinsAmount,
                before_balance: masterBefore,
                after_balance: masterAfter,
                actor_type: "owner",
                actor_id: buildWalletActorLabel(actor),
                counterparty_type: "agent",
                counterparty_id: String(agentId),
                note: note,
                reference_table: "owner_agent_transfers",
                reference_id: transferId,
                created_at: now
            }, tx);
            await AgentWalletLedgerRepo.create({
                txid: txid,
                agent_id: agentId,
                event_type: "owner_transfer_in",
                amount: coinsAmount,
                before_balance: agentBefore,
                after_balance: agentAfter,
                actor_type: "owner",
                actor_id: buildWalletActorLabel(actor),
                counterparty_type: "master_wallet",
                counterparty_id: String(SITE_MASTER_WALLET_SITE_ID),
                note: note,
                reference_table: "owner_agent_transfers",
                reference_id: transferId,
                created_at: now
            }, tx);
            return {
                txid: txid,
                transferId: transferId,
                masterBefore: masterBefore,
                masterAfter: masterAfter,
                agentBefore: agentBefore,
                agentAfter: agentAfter,
                agentName: String(agentRow.name || "")
            };
        });
    });
}

function saveCoinPackageAtomic(actor, payload) {
    const packageId = parseInt(payload && payload.id, 10) || 0;
    const title = normalizeAgentText(payload && payload.title, 255);
    const coinsAmount = parsePositiveCoinAmount(payload && payload.coins_amount);
    const priceLocal = Math.max(0, Number(payload && payload.price_local != null ? payload.price_local : 0) || 0);
    const currency = normalizeCurrencyCode(payload && payload.currency);
    const countryCode = normalizeCountryCode(payload && payload.country_code);
    const city = normalizeAgentText(payload && payload.city, 255);
    const sortOrder = parseInt(payload && payload.sort_order, 10) || 0;
    const notes = normalizeAgentText(payload && payload.notes, 500);
    const isActive = payload && payload.is_active != null
        ? !/^(0|false|no)$/i.test(String(payload.is_active || ""))
        : true;
    if (!title) {
        const err = new Error("TOPUP_PACKAGE_TITLE_REQUIRED");
        err.code = "TOPUP_PACKAGE_TITLE_REQUIRED";
        return Promise.reject(err);
    }
    if (coinsAmount < 1) {
        const err = new Error("TOPUP_PACKAGE_COINS_REQUIRED");
        err.code = "TOPUP_PACKAGE_COINS_REQUIRED";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const now = Date.now();
        let currentId = packageId;
        if (currentId > 0) {
            const existing = await tx.get("SELECT * FROM coin_packages WHERE id = ? FOR UPDATE", [currentId]);
            if (!existing) {
                const err = new Error("TOPUP_PACKAGE_NOT_FOUND");
                err.code = "TOPUP_PACKAGE_NOT_FOUND";
                throw err;
            }
            await CoinPackagesRepo.update({
                id: currentId,
                title: title,
                coins_amount: coinsAmount,
                price_local: priceLocal,
                currency: currency,
                country_code: countryCode,
                city: city,
                is_active: isActive,
                sort_order: sortOrder,
                notes: notes,
                updated_at: now
            }, tx);
        } else {
            const created = await CoinPackagesRepo.create({
                title: title,
                coins_amount: coinsAmount,
                price_local: priceLocal,
                currency: currency,
                country_code: countryCode,
                city: city,
                is_active: isActive,
                sort_order: sortOrder,
                notes: notes,
                created_at: now,
                updated_at: now
            }, tx);
            currentId = created && created.id ? created.id : 0;
        }
        const row = await CoinPackagesRepo.getById(currentId, tx);
        return normalizeCoinPackageRow(row);
    });
}

function updateCoinPackageStatusAtomic(actor, packageIdRaw, isActiveRaw) {
    const packageId = parseInt(packageIdRaw, 10) || 0;
    const isActive = !/^(0|false|no)$/i.test(String(isActiveRaw || ""));
    if (packageId < 1) {
        const err = new Error("TOPUP_PACKAGE_ID_INVALID");
        err.code = "TOPUP_PACKAGE_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const existing = await tx.get("SELECT * FROM coin_packages WHERE id = ? FOR UPDATE", [packageId]);
        if (!existing) {
            const err = new Error("TOPUP_PACKAGE_NOT_FOUND");
            err.code = "TOPUP_PACKAGE_NOT_FOUND";
            throw err;
        }
        await CoinPackagesRepo.updateStatus({
            id: packageId,
            is_active: isActive,
            updated_at: Date.now()
        }, tx);
        const row = await CoinPackagesRepo.getById(packageId, tx);
        return normalizeCoinPackageRow(row);
    });
}

function createTopupOrderAtomic(userRow, payload, sourceIp) {
    const packageId = parseInt(payload && payload.package_id, 10) || 0;
    const agentId = parseInt(payload && payload.agent_id, 10) || 0;
    const paymentMethodId = parseInt(payload && payload.payment_method_id, 10) || 0;
    const receiptPath = normalizeTopupReceiptPath(payload && payload.receipt_path);
    const paymentReference = normalizeAgentText(payload && payload.payment_reference, 255);
    const paymentNote = normalizeAgentText(payload && payload.payment_note, 500);
    if (!userRow || !userRow.uid || !userRow.idreg) {
        const err = new Error("TOPUP_USER_INVALID");
        err.code = "TOPUP_USER_INVALID";
        return Promise.reject(err);
    }
    if (packageId < 1) {
        const err = new Error("TOPUP_PACKAGE_ID_INVALID");
        err.code = "TOPUP_PACKAGE_ID_INVALID";
        return Promise.reject(err);
    }
    if (agentId < 1) {
        const err = new Error("TOPUP_AGENT_ID_INVALID");
        err.code = "TOPUP_AGENT_ID_INVALID";
        return Promise.reject(err);
    }
    if (paymentMethodId < 1) {
        const err = new Error("TOPUP_PAYMENT_METHOD_REQUIRED");
        err.code = "TOPUP_PAYMENT_METHOD_REQUIRED";
        return Promise.reject(err);
    }
    if (!receiptPath) {
        const err = new Error("TOPUP_RECEIPT_REQUIRED");
        err.code = "TOPUP_RECEIPT_REQUIRED";
        return Promise.reject(err);
    }
    if (!fs.existsSync(buildTopupReceiptAbsolutePath(receiptPath))) {
        const err = new Error("TOPUP_RECEIPT_INVALID");
        err.code = "TOPUP_RECEIPT_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const packageRow = await tx.get("SELECT * FROM coin_packages WHERE id = ? FOR UPDATE", [packageId]);
        if (!packageRow) {
            const err = new Error("TOPUP_PACKAGE_NOT_FOUND");
            err.code = "TOPUP_PACKAGE_NOT_FOUND";
            throw err;
        }
        if (!packageRow.is_active) {
            const err = new Error("TOPUP_PACKAGE_INACTIVE");
            err.code = "TOPUP_PACKAGE_INACTIVE";
            throw err;
        }
        const agentRow = await tx.get(
            `SELECT a.*, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ? FOR UPDATE`,
            [agentId]
        );
        if (!agentRow) {
            const err = new Error("AGENT_NOT_FOUND");
            err.code = "AGENT_NOT_FOUND";
            throw err;
        }
        const normalizedAgent = normalizeAgentDashboardRow(agentRow);
        if (!normalizedAgent || normalizedAgent.status !== "active" || normalizedAgent.wallet_status !== "active" || !normalizedAgent.can_receive_orders) {
            const err = new Error("TOPUP_AGENT_INACTIVE");
            err.code = "TOPUP_AGENT_INACTIVE";
            throw err;
        }
        const packageCountry = normalizeCountryCode(packageRow.country_code);
        const agentCountry = normalizeCountryCode(agentRow.country_code);
        if (packageCountry && agentCountry && packageCountry !== agentCountry) {
            const err = new Error("TOPUP_AGENT_COUNTRY_MISMATCH");
            err.code = "TOPUP_AGENT_COUNTRY_MISMATCH";
            throw err;
        }
        const paymentMethodRow = await tx.get("SELECT * FROM agent_payment_methods WHERE id = ? FOR UPDATE", [paymentMethodId]);
        if (!paymentMethodRow || (parseInt(paymentMethodRow.agent_id, 10) || 0) !== agentId || !paymentMethodRow.is_active) {
            const err = new Error("TOPUP_PAYMENT_METHOD_NOT_FOUND");
            err.code = "TOPUP_PAYMENT_METHOD_NOT_FOUND";
            throw err;
        }
        const normalizedPaymentMethod = normalizeAgentPaymentMethodRow(paymentMethodRow);
        const pricing = calculateTopupAgentPricing(
            packageRow.price_local,
            agentRow.commission_type,
            agentRow.commission_value
        );
        const orderNo = buildTopupOrderNo();
        const now = Date.now();
        const created = await TopupOrdersRepo.create({
            order_no: orderNo,
            user_uid: String(userRow.uid || ""),
            user_idreg: parseInt(String(userRow.idreg || "").replace(/^#/, ""), 10) || 0,
            user_topic: String(userRow.topic || ""),
            user_username: String(userRow.username || ""),
            agent_id: agentId,
            agent_code: String(agentRow.code || ""),
            agent_name: String(agentRow.name || ""),
            agent_phone: String(agentRow.phone || ""),
            agent_country_code: agentCountry,
            agent_city: String(agentRow.city || ""),
            package_id: packageId,
            package_title: String(packageRow.title || ""),
            package_coins: Math.max(0, parseInt(packageRow.coins_amount, 10) || 0),
            package_price_local: pricing.base_price_local,
            customer_price_local: pricing.customer_price_local,
            agent_profit_local: pricing.agent_profit_local,
            agent_commission_type: pricing.agent_commission_type,
            agent_commission_value: pricing.agent_commission_value,
            currency: normalizeCurrencyCode(packageRow.currency),
            package_country_code: packageCountry,
            package_city: String(packageRow.city || ""),
            payment_method_id: paymentMethodId,
            payment_method_name: normalizedPaymentMethod ? String(normalizedPaymentMethod.method_name || "") : "",
            payment_method_account_name: normalizedPaymentMethod ? String(normalizedPaymentMethod.account_name || "") : "",
            payment_method_identifier: normalizedPaymentMethod ? String(normalizedPaymentMethod.account_identifier || "") : "",
            receipt_path: receiptPath,
            receipt_uploaded_at: now,
            payment_reference: paymentReference,
            payment_note: paymentNote,
            status: "pending",
            requested_at: now,
            processed_at: 0,
            source_ip: String(sourceIp || "")
        }, tx);
        const orderId = created && created.id ? created.id : 0;
        const eventNoteParts = [];
        if (normalizedPaymentMethod && normalizedPaymentMethod.method_name) {
            eventNoteParts.push("وسيلة الدفع: " + String(normalizedPaymentMethod.method_name || ""));
        }
        if (pricing.customer_price_local > 0) {
            eventNoteParts.push("السعر النهائي: " + String(pricing.customer_price_local) + (packageRow.currency ? (" " + normalizeCurrencyCode(packageRow.currency)) : ""));
        }
        if (paymentReference) {
            eventNoteParts.push("المرجع: " + paymentReference);
        }
        if (receiptPath) {
            eventNoteParts.push("سند مرفق");
        }
        if (paymentNote) {
            eventNoteParts.push(paymentNote);
        }
        await TopupOrderEventsRepo.create({
            order_id: orderId,
            order_no: orderNo,
            event_type: "created",
            old_status: "",
            new_status: "pending",
            actor_type: "user",
            actor_id: buildWalletActorLabel(userRow),
            note: eventNoteParts.join(" | "),
            created_at: now
        }, tx);
        const row = await TopupOrdersRepo.getById(orderId, tx);
        return normalizeTopupOrderRow(row);
    });
}

function approveTopupOrderAtomic(actor, orderIdRaw, noteRaw) {
    const orderId = parseInt(orderIdRaw, 10) || 0;
    const processedNote = normalizeAgentText(noteRaw, 500);
    if (orderId < 1) {
        const err = new Error("TOPUP_ORDER_ID_INVALID");
        err.code = "TOPUP_ORDER_ID_INVALID";
        return Promise.reject(err);
    }
    const txid = makeCoinTxId("topup");
    return db.transaction(async (tx) => {
        const orderRow = await tx.get("SELECT * FROM topup_orders WHERE id = ? FOR UPDATE", [orderId]);
        if (!orderRow) {
            const err = new Error("TOPUP_ORDER_NOT_FOUND");
            err.code = "TOPUP_ORDER_NOT_FOUND";
            throw err;
        }
        if (normalizeTopupOrderStatus(orderRow.status) !== "pending") {
            const err = new Error("TOPUP_ORDER_NOT_PENDING");
            err.code = "TOPUP_ORDER_NOT_PENDING";
            throw err;
        }
        const walletRow = await tx.get("SELECT * FROM agent_wallets WHERE agent_id = ? FOR UPDATE", [parseInt(orderRow.agent_id, 10) || 0]);
        if (!walletRow) {
            const err = new Error("AGENT_WALLET_NOT_FOUND");
            err.code = "AGENT_WALLET_NOT_FOUND";
            throw err;
        }
        const userRow = await tx.get("SELECT idreg,uid,topic,username,coins FROM users WHERE idreg = ? FOR UPDATE", [parseInt(orderRow.user_idreg, 10) || 0]);
        if (!userRow) {
            const err = new Error("TOPUP_USER_NOT_FOUND");
            err.code = "TOPUP_USER_NOT_FOUND";
            throw err;
        }
        const coinsAmount = Math.max(0, parseInt(orderRow.package_coins, 10) || 0);
        if (coinsAmount < 1) {
            const err = new Error("TOPUP_PACKAGE_COINS_REQUIRED");
            err.code = "TOPUP_PACKAGE_COINS_REQUIRED";
            throw err;
        }
        const agentBefore = Math.max(0, parseInt(walletRow.balance_coins, 10) || 0);
        if (agentBefore < coinsAmount) {
            const err = new Error("AGENT_WALLET_INSUFFICIENT");
            err.code = "AGENT_WALLET_INSUFFICIENT";
            throw err;
        }
        const userBefore = Math.max(0, parseInt(userRow.coins, 10) || 0);
        const agentAfter = agentBefore - coinsAmount;
        const userAfter = userBefore + coinsAmount;
        const actorLabel = buildWalletActorLabel(actor);
        const now = Date.now();
        await tx.run(
            "UPDATE agent_wallets SET balance_coins = ?, updated_at = ? WHERE agent_id = ?",
            [agentAfter, now, parseInt(orderRow.agent_id, 10) || 0]
        );
        await tx.run("UPDATE users SET coins = ? WHERE idreg = ?", [userAfter, parseInt(orderRow.user_idreg, 10) || 0]);
        await tx.run(
            "UPDATE topup_orders SET status = ?, processed_by = ?, processed_note = ?, reject_reason = '', processed_at = ? WHERE id = ?",
            ["approved", actorLabel, processedNote, now, orderId]
        );
        await TopupOrderEventsRepo.create({
            order_id: orderId,
            order_no: String(orderRow.order_no || ""),
            event_type: "approved",
            old_status: "pending",
            new_status: "approved",
            actor_type: "owner",
            actor_id: actorLabel,
            note: processedNote,
            created_at: now
        }, tx);
        await AgentWalletLedgerRepo.create({
            txid: txid,
            agent_id: parseInt(orderRow.agent_id, 10) || 0,
            event_type: "topup_order_sale",
            amount: -coinsAmount,
            before_balance: agentBefore,
            after_balance: agentAfter,
            actor_type: "owner",
            actor_id: actorLabel,
            counterparty_type: "user",
            counterparty_id: String(orderRow.user_idreg || ""),
            note: "order " + String(orderRow.order_no || "") + (processedNote ? (" | " + processedNote) : ""),
            reference_table: "topup_orders",
            reference_id: orderId,
            created_at: now
        }, tx);
        await CoinLedgerRepo.create({
            txid: txid,
            event_type: "topup_order_receive",
            actor_uid: "",
            actor_idreg: 0,
            user_uid: String(userRow.uid || ""),
            user_idreg: parseInt(userRow.idreg, 10) || 0,
            counterparty_uid: "",
            counterparty_idreg: 0,
            amount: coinsAmount,
            before_balance: userBefore,
            after_balance: userAfter,
            gift_file: "",
            note: "topup order " + String(orderRow.order_no || "") + " via agent #" + String(orderRow.agent_id || ""),
            ip: String(actor && actor.ip ? actor.ip : ""),
            created_at: now
        }, tx);
        return {
            order: normalizeTopupOrderRow(Object.assign({}, orderRow, {
                status: "approved",
                processed_by: actorLabel,
                processed_note: processedNote,
                reject_reason: "",
                processed_at: now
            })),
            userRow: {
                idreg: parseInt(userRow.idreg, 10) || 0,
                uid: String(userRow.uid || ""),
                topic: String(userRow.topic || ""),
                username: String(userRow.username || "")
            },
            userAfter: userAfter,
            agentAfter: agentAfter
        };
    });
}

function rejectTopupOrderAtomic(actor, orderIdRaw, reasonRaw) {
    const orderId = parseInt(orderIdRaw, 10) || 0;
    const reason = normalizeAgentText(reasonRaw, 500);
    if (orderId < 1) {
        const err = new Error("TOPUP_ORDER_ID_INVALID");
        err.code = "TOPUP_ORDER_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const orderRow = await tx.get("SELECT * FROM topup_orders WHERE id = ? FOR UPDATE", [orderId]);
        if (!orderRow) {
            const err = new Error("TOPUP_ORDER_NOT_FOUND");
            err.code = "TOPUP_ORDER_NOT_FOUND";
            throw err;
        }
        if (normalizeTopupOrderStatus(orderRow.status) !== "pending") {
            const err = new Error("TOPUP_ORDER_NOT_PENDING");
            err.code = "TOPUP_ORDER_NOT_PENDING";
            throw err;
        }
        const actorLabel = buildWalletActorLabel(actor);
        const now = Date.now();
        await tx.run(
            "UPDATE topup_orders SET status = ?, processed_by = ?, processed_note = ?, reject_reason = ?, processed_at = ? WHERE id = ?",
            ["rejected", actorLabel, reason, reason, now, orderId]
        );
        await TopupOrderEventsRepo.create({
            order_id: orderId,
            order_no: String(orderRow.order_no || ""),
            event_type: "rejected",
            old_status: "pending",
            new_status: "rejected",
            actor_type: "owner",
            actor_id: actorLabel,
            note: reason,
            created_at: now
        }, tx);
        return {
            order: normalizeTopupOrderRow(Object.assign({}, orderRow, {
                status: "rejected",
                processed_by: actorLabel,
                processed_note: reason,
                reject_reason: reason,
                processed_at: now
            })),
            userRow: {
                idreg: parseInt(orderRow.user_idreg, 10) || 0,
                uid: String(orderRow.user_uid || ""),
                topic: String(orderRow.user_topic || ""),
                username: String(orderRow.user_username || "")
            }
        };
    });
}

function saveAgentPaymentMethodAtomic(agentRow, payload) {
    const methodId = parseInt(payload && payload.id, 10) || 0;
    const methodName = normalizeAgentText(payload && payload.method_name, 255);
    const accountName = normalizeAgentText(payload && payload.account_name, 255);
    const accountIdentifier = normalizeAgentText(payload && payload.account_identifier, 255);
    const instructions = normalizeAgentText(payload && payload.instructions, 500);
    const sortOrder = parseInt(payload && payload.sort_order, 10) || 0;
    const isActive = payload && payload.is_active != null
        ? !/^(0|false|no)$/i.test(String(payload.is_active || ""))
        : true;
    if (!agentRow || !agentRow.id) {
        const err = new Error("AGENT_NOT_FOUND");
        err.code = "AGENT_NOT_FOUND";
        return Promise.reject(err);
    }
    if (!methodName) {
        const err = new Error("AGENT_PAYMENT_METHOD_NAME_REQUIRED");
        err.code = "AGENT_PAYMENT_METHOD_NAME_REQUIRED";
        return Promise.reject(err);
    }
    if (!accountIdentifier) {
        const err = new Error("AGENT_PAYMENT_METHOD_ACCOUNT_REQUIRED");
        err.code = "AGENT_PAYMENT_METHOD_ACCOUNT_REQUIRED";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const now = Date.now();
        let currentId = methodId;
        if (currentId > 0) {
            const existing = await tx.get("SELECT * FROM agent_payment_methods WHERE id = ? FOR UPDATE", [currentId]);
            if (!existing || parseInt(existing.agent_id, 10) !== parseInt(agentRow.id, 10)) {
                const err = new Error("AGENT_PAYMENT_METHOD_NOT_FOUND");
                err.code = "AGENT_PAYMENT_METHOD_NOT_FOUND";
                throw err;
            }
            await AgentPaymentMethodsRepo.update({
                id: currentId,
                method_name: methodName,
                account_name: accountName,
                account_identifier: accountIdentifier,
                instructions: instructions,
                is_active: isActive,
                sort_order: sortOrder,
                updated_at: now
            }, tx);
        } else {
            const created = await AgentPaymentMethodsRepo.create({
                agent_id: agentRow.id,
                method_name: methodName,
                account_name: accountName,
                account_identifier: accountIdentifier,
                instructions: instructions,
                is_active: isActive,
                sort_order: sortOrder,
                created_at: now,
                updated_at: now
            }, tx);
            currentId = created && created.id ? created.id : 0;
        }
        const row = await AgentPaymentMethodsRepo.getById(currentId, tx);
        return normalizeAgentPaymentMethodRow(row);
    });
}

function updateAgentPaymentMethodStatusAtomic(agentRow, methodIdRaw, isActiveRaw) {
    const methodId = parseInt(methodIdRaw, 10) || 0;
    const isActive = !/^(0|false|no)$/i.test(String(isActiveRaw || ""));
    if (!agentRow || !agentRow.id) {
        const err = new Error("AGENT_NOT_FOUND");
        err.code = "AGENT_NOT_FOUND";
        return Promise.reject(err);
    }
    if (methodId < 1) {
        const err = new Error("AGENT_PAYMENT_METHOD_ID_INVALID");
        err.code = "AGENT_PAYMENT_METHOD_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const existing = await tx.get("SELECT * FROM agent_payment_methods WHERE id = ? FOR UPDATE", [methodId]);
        if (!existing || parseInt(existing.agent_id, 10) !== parseInt(agentRow.id, 10)) {
            const err = new Error("AGENT_PAYMENT_METHOD_NOT_FOUND");
            err.code = "AGENT_PAYMENT_METHOD_NOT_FOUND";
            throw err;
        }
        await AgentPaymentMethodsRepo.updateStatus({
            id: methodId,
            is_active: isActive,
            updated_at: Date.now()
        }, tx);
        const row = await AgentPaymentMethodsRepo.getById(methodId, tx);
        return normalizeAgentPaymentMethodRow(row);
    });
}

function approveTopupOrderByAgentAtomic(agentRow, orderIdRaw, noteRaw) {
    const orderId = parseInt(orderIdRaw, 10) || 0;
    const processedNote = normalizeAgentText(noteRaw, 500);
    if (!agentRow || !agentRow.id) {
        const err = new Error("AGENT_NOT_FOUND");
        err.code = "AGENT_NOT_FOUND";
        return Promise.reject(err);
    }
    if (orderId < 1) {
        const err = new Error("TOPUP_ORDER_ID_INVALID");
        err.code = "TOPUP_ORDER_ID_INVALID";
        return Promise.reject(err);
    }
    const txid = makeCoinTxId("agent_topup");
    return db.transaction(async (tx) => {
        const orderRow = await tx.get("SELECT * FROM topup_orders WHERE id = ? FOR UPDATE", [orderId]);
        if (!orderRow || parseInt(orderRow.agent_id, 10) !== parseInt(agentRow.id, 10)) {
            const err = new Error("TOPUP_ORDER_NOT_FOUND");
            err.code = "TOPUP_ORDER_NOT_FOUND";
            throw err;
        }
        if (normalizeTopupOrderStatus(orderRow.status) !== "pending") {
            const err = new Error("TOPUP_ORDER_NOT_PENDING");
            err.code = "TOPUP_ORDER_NOT_PENDING";
            throw err;
        }
        const walletRow = await tx.get("SELECT * FROM agent_wallets WHERE agent_id = ? FOR UPDATE", [parseInt(agentRow.id, 10) || 0]);
        if (!walletRow) {
            const err = new Error("AGENT_WALLET_NOT_FOUND");
            err.code = "AGENT_WALLET_NOT_FOUND";
            throw err;
        }
        const userRow = await tx.get("SELECT idreg,uid,topic,username,coins FROM users WHERE idreg = ? FOR UPDATE", [parseInt(orderRow.user_idreg, 10) || 0]);
        if (!userRow) {
            const err = new Error("TOPUP_USER_NOT_FOUND");
            err.code = "TOPUP_USER_NOT_FOUND";
            throw err;
        }
        const coinsAmount = Math.max(0, parseInt(orderRow.package_coins, 10) || 0);
        if (coinsAmount < 1) {
            const err = new Error("TOPUP_PACKAGE_COINS_REQUIRED");
            err.code = "TOPUP_PACKAGE_COINS_REQUIRED";
            throw err;
        }
        const agentBefore = Math.max(0, parseInt(walletRow.balance_coins, 10) || 0);
        if (agentBefore < coinsAmount) {
            const err = new Error("AGENT_WALLET_INSUFFICIENT");
            err.code = "AGENT_WALLET_INSUFFICIENT";
            throw err;
        }
        const userBefore = Math.max(0, parseInt(userRow.coins, 10) || 0);
        const agentAfter = agentBefore - coinsAmount;
        const userAfter = userBefore + coinsAmount;
        const actorLabel = buildAgentActorLabel(agentRow);
        const now = Date.now();
        await tx.run(
            "UPDATE agent_wallets SET balance_coins = ?, updated_at = ? WHERE agent_id = ?",
            [agentAfter, now, parseInt(agentRow.id, 10) || 0]
        );
        await tx.run("UPDATE users SET coins = ? WHERE idreg = ?", [userAfter, parseInt(orderRow.user_idreg, 10) || 0]);
        await tx.run(
            "UPDATE topup_orders SET status = ?, processed_by = ?, processed_note = ?, reject_reason = '', processed_at = ? WHERE id = ?",
            ["approved", actorLabel, processedNote, now, orderId]
        );
        await TopupOrderEventsRepo.create({
            order_id: orderId,
            order_no: String(orderRow.order_no || ""),
            event_type: "approved",
            old_status: "pending",
            new_status: "approved",
            actor_type: "agent",
            actor_id: actorLabel,
            note: processedNote,
            created_at: now
        }, tx);
        await AgentWalletLedgerRepo.create({
            txid: txid,
            agent_id: parseInt(agentRow.id, 10) || 0,
            event_type: "topup_order_sale",
            amount: -coinsAmount,
            before_balance: agentBefore,
            after_balance: agentAfter,
            actor_type: "agent",
            actor_id: actorLabel,
            counterparty_type: "user",
            counterparty_id: String(orderRow.user_idreg || ""),
            note: "order " + String(orderRow.order_no || "") + (processedNote ? (" | " + processedNote) : ""),
            reference_table: "topup_orders",
            reference_id: orderId,
            created_at: now
        }, tx);
        await CoinLedgerRepo.create({
            txid: txid,
            event_type: "topup_order_receive",
            actor_uid: "",
            actor_idreg: 0,
            user_uid: String(userRow.uid || ""),
            user_idreg: parseInt(userRow.idreg, 10) || 0,
            counterparty_uid: "",
            counterparty_idreg: 0,
            amount: coinsAmount,
            before_balance: userBefore,
            after_balance: userAfter,
            gift_file: "",
            note: "topup order " + String(orderRow.order_no || "") + " via agent #" + String(agentRow.id || ""),
            ip: "",
            created_at: now
        }, tx);
        return {
            order: normalizeTopupOrderRow(Object.assign({}, orderRow, {
                status: "approved",
                processed_by: actorLabel,
                processed_note: processedNote,
                reject_reason: "",
                processed_at: now
            })),
            userRow: {
                idreg: parseInt(userRow.idreg, 10) || 0,
                uid: String(userRow.uid || ""),
                topic: String(userRow.topic || ""),
                username: String(userRow.username || "")
            },
            userAfter: userAfter,
            agentAfter: agentAfter
        };
    });
}

function rejectTopupOrderByAgentAtomic(agentRow, orderIdRaw, reasonRaw) {
    const orderId = parseInt(orderIdRaw, 10) || 0;
    const reason = normalizeAgentText(reasonRaw, 500);
    if (!agentRow || !agentRow.id) {
        const err = new Error("AGENT_NOT_FOUND");
        err.code = "AGENT_NOT_FOUND";
        return Promise.reject(err);
    }
    if (orderId < 1) {
        const err = new Error("TOPUP_ORDER_ID_INVALID");
        err.code = "TOPUP_ORDER_ID_INVALID";
        return Promise.reject(err);
    }
    return db.transaction(async (tx) => {
        const orderRow = await tx.get("SELECT * FROM topup_orders WHERE id = ? FOR UPDATE", [orderId]);
        if (!orderRow || parseInt(orderRow.agent_id, 10) !== parseInt(agentRow.id, 10)) {
            const err = new Error("TOPUP_ORDER_NOT_FOUND");
            err.code = "TOPUP_ORDER_NOT_FOUND";
            throw err;
        }
        if (normalizeTopupOrderStatus(orderRow.status) !== "pending") {
            const err = new Error("TOPUP_ORDER_NOT_PENDING");
            err.code = "TOPUP_ORDER_NOT_PENDING";
            throw err;
        }
        const actorLabel = buildAgentActorLabel(agentRow);
        const now = Date.now();
        await tx.run(
            "UPDATE topup_orders SET status = ?, processed_by = ?, processed_note = ?, reject_reason = ?, processed_at = ? WHERE id = ?",
            ["rejected", actorLabel, reason, reason, now, orderId]
        );
        await TopupOrderEventsRepo.create({
            order_id: orderId,
            order_no: String(orderRow.order_no || ""),
            event_type: "rejected",
            old_status: "pending",
            new_status: "rejected",
            actor_type: "agent",
            actor_id: actorLabel,
            note: reason,
            created_at: now
        }, tx);
        return {
            order: normalizeTopupOrderRow(Object.assign({}, orderRow, {
                status: "rejected",
                processed_by: actorLabel,
                processed_note: reason,
                reject_reason: reason,
                processed_at: now
            })),
            userRow: {
                idreg: parseInt(orderRow.user_idreg, 10) || 0,
                uid: String(orderRow.user_uid || ""),
                topic: String(orderRow.user_topic || ""),
                username: String(orderRow.user_username || "")
            }
        };
    });
}

function emitUnreadGiftNotifications(socket, userRecord) {
    try {
        if (!socket || !userRecord || !userRecord.uid) {
            return;
        }
        GiftNotificationsRepo.getUnreadByToUid(String(userRecord.uid), 50).then((rows) => {
            const list = Array.isArray(rows) ? rows : [];
            if (!list.length) {
                return;
            }
            const now = new Date().getTime();
            list.forEach((row) => {
                const fromName = String(row.from_topic || "مستخدم");
                const giftFile = String(row.gift_file || "");
                const msgText = giftFile
                    ? ("تم إرسال لك هدية من " + fromName + " " + "<img src=" + "/gifts_git/" + giftFile + ">")
                    : ("تم إضافة كوينز إلى حسابك من " + fromName);
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        msg: msgText,
                        user: "",
                        force: 1
                    }
                });
            });
            GiftNotificationsRepo.markAllRead(String(userRecord.uid), now).catch((err) => console.log(err));
        }).catch((error) => {
            console.log(error);
        });
    } catch (error) {
        console.log(error);
    }
}

function transferGiftCoinsAtomic(senderInfo, receiverInfo, selectedGift, giftCoin, requestMeta) {
    const senderIdreg = parseInt(String(senderInfo && senderInfo.idreg ? senderInfo.idreg : "").replace(/^#/, ""), 10) || 0;
    const receiverIdreg = parseInt(String(receiverInfo && receiverInfo.idreg ? receiverInfo.idreg : "").replace(/^#/, ""), 10) || 0;
    if (senderIdreg < 1 || receiverIdreg < 1) {
        return Promise.reject(new Error("INVALID_USER_IDS"));
    }
    const safeGiftCoin = Math.max(1, parseInt(giftCoin, 10) || 1);
    const txid = makeCoinTxId("gift");
    return db.transaction(async (tx) => {
        const senderRow = await tx.get("SELECT idreg,uid,topic,username,coins FROM users WHERE idreg = ? FOR UPDATE", [senderIdreg]);
        const receiverRow = await tx.get("SELECT idreg,uid,topic,username,coins FROM users WHERE idreg = ? FOR UPDATE", [receiverIdreg]);
        if (!senderRow || !receiverRow) {
            throw new Error("USER_NOT_FOUND");
        }
        const senderBefore = Math.max(0, parseInt(senderRow.coins, 10) || 0);
        if (senderBefore < safeGiftCoin) {
            const err = new Error("INSUFFICIENT_COINS");
            err.code = "INSUFFICIENT_COINS";
            throw err;
        }
        const receiverBefore = Math.max(0, parseInt(receiverRow.coins, 10) || 0);
        const senderAfter = senderBefore - safeGiftCoin;
        const receiverAfter = receiverBefore + safeGiftCoin;

        await tx.run("UPDATE users SET coins = ? WHERE idreg = ?", [senderAfter, senderIdreg]);
        await tx.run("UPDATE users SET coins = ? WHERE idreg = ?", [receiverAfter, receiverIdreg]);

        const now = new Date().getTime();
        const actorUid = String(senderRow.uid || senderInfo.uid || "");
        const actorTopic = String(senderRow.topic || senderInfo.topic || senderInfo.username || "");
        await CoinLedgerRepo.create({
            txid: txid,
            event_type: "gift_send",
            actor_uid: actorUid,
            actor_idreg: senderIdreg,
            user_uid: actorUid,
            user_idreg: senderIdreg,
            counterparty_uid: String(receiverRow.uid || receiverInfo.uid || ""),
            counterparty_idreg: receiverIdreg,
            amount: -safeGiftCoin,
            before_balance: senderBefore,
            after_balance: senderAfter,
            gift_file: selectedGift || "",
            note: "gift to #" + receiverIdreg + (requestMeta && requestMeta.requestId ? (" rid=" + requestMeta.requestId) : ""),
            ip: (requestMeta && requestMeta.ip) || "",
            created_at: now
        }, tx);
        await CoinLedgerRepo.create({
            txid: txid,
            event_type: "gift_receive",
            actor_uid: actorUid,
            actor_idreg: senderIdreg,
            user_uid: String(receiverRow.uid || receiverInfo.uid || ""),
            user_idreg: receiverIdreg,
            counterparty_uid: actorUid,
            counterparty_idreg: senderIdreg,
            amount: safeGiftCoin,
            before_balance: receiverBefore,
            after_balance: receiverAfter,
            gift_file: selectedGift || "",
            note: "gift from #" + senderIdreg + (requestMeta && requestMeta.requestId ? (" rid=" + requestMeta.requestId) : ""),
            ip: (requestMeta && requestMeta.ip) || "",
            created_at: now
        }, tx);

        await GiftNotificationsRepo.create({
            txid: txid,
            to_uid: String(receiverRow.uid || receiverInfo.uid || ""),
            to_idreg: receiverIdreg,
            from_uid: actorUid,
            from_idreg: senderIdreg,
            from_topic: actorTopic,
            gift_file: selectedGift || "",
            coin: safeGiftCoin,
            note: "",
            is_read: 0,
            created_at: now,
            read_at: 0
        }, tx);

        return {
            txid: txid,
            senderAfter: senderAfter,
            receiverAfter: receiverAfter,
            senderUid: String(senderRow.uid || senderInfo.uid || ""),
            receiverUid: String(receiverRow.uid || receiverInfo.uid || "")
        };
    });
}

function addSecretCoinsAtomic(actor, targetUser, amount, note, actorIp) {
    const targetIdreg = parseInt(String(targetUser && targetUser.idreg ? targetUser.idreg : "").replace(/^#/, ""), 10) || 0;
    if (targetIdreg < 1) {
        return Promise.reject(new Error("TARGET_NOT_FOUND"));
    }
    const delta = parseInt(amount, 10) || 0;
    if (delta < 1) {
        return Promise.reject(new Error("INVALID_AMOUNT"));
    }
    const txid = makeCoinTxId("secret");
    return db.transaction(async (tx) => {
        const userRow = await tx.get("SELECT idreg,uid,topic,username,coins FROM users WHERE idreg = ? FOR UPDATE", [targetIdreg]);
        if (!userRow) {
            throw new Error("TARGET_NOT_FOUND");
        }
        const before = Math.max(0, parseInt(userRow.coins, 10) || 0);
        const after = before + delta;
        await tx.run("UPDATE users SET coins = ? WHERE idreg = ?", [after, targetIdreg]);
        const now = new Date().getTime();
        await CoinLedgerRepo.create({
            txid: txid,
            event_type: "secret_admin_add",
            actor_uid: String(actor && actor.uid ? actor.uid : ""),
            actor_idreg: parseInt(String(actor && actor.idreg ? actor.idreg : "").replace(/^#/, ""), 10) || 0,
            user_uid: String(userRow.uid || ""),
            user_idreg: targetIdreg,
            counterparty_uid: "",
            counterparty_idreg: 0,
            amount: delta,
            before_balance: before,
            after_balance: after,
            gift_file: "",
            note: String(note || ""),
            ip: String(actorIp || ""),
            created_at: now
        }, tx);
        await GiftNotificationsRepo.create({
            txid: txid,
            to_uid: String(userRow.uid || ""),
            to_idreg: targetIdreg,
            from_uid: String(actor && actor.uid ? actor.uid : ""),
            from_idreg: parseInt(String(actor && actor.idreg ? actor.idreg : "").replace(/^#/, ""), 10) || 0,
            from_topic: String(actor && (actor.topic || actor.username) ? (actor.topic || actor.username) : "الإدارة"),
            gift_file: "",
            coin: delta,
            note: "secret_add",
            is_read: 0,
            created_at: now,
            read_at: 0
        }, tx);
        return {
            txid: txid,
            before: before,
            after: after,
            userRow: userRow
        };
    });
}

app.post("/cp/site", function (req, res) {
    try {
        UsersRepo.getByToken(req.query["token"]).then(function (data) {
            if (data) {
                if (VerOwner(data.power)) {
                    islink = "";
                    upload(req, res, function (err) {
                        if (err) {
                            res.send(err);
                        } else {
                            if (typeof req != 'object') {
                                return;
                            };
    
                            if (typeof req.file != 'object') {
                                return;
                            };
    
                            if (typeof req.file.filename != 'string') {
                                return;
                            };
                            if (!req.file.filename) {
                                return;
                            };
                            fs.readFile('uploads/' + req.file["filename"], 'utf8', (err, responses) => {
                                if (err) {
                                    console.error(err)
                                    return
                                }
                                const response = JSON.parse(responses);
                                if (typeof response == 'object') {
                                    if (response['settscr'].includes('socket.emit') || response['settscr'].includes('setInterval') || response['settscr'].includes('socket.on') || response['settscr'].includes('socket')) {
                                        res.sendStatus(401);
                                    } else {
                                        res.end(JSON.stringify({ msg: "ok", value: req.file["filename"] }));
                                    };
                                };
                            })
    
                        }
                    });
                } else {
                    res.end("no");
                }
            }
        });
    } catch (error) {
        console.log(error);
    }
   
});

if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

if (!fs.existsSync("uploads/dro3")) {
    fs.mkdirSync("uploads/dro3");
}
if (!fs.existsSync("uploads/gifts_git")) {
    fs.mkdirSync("uploads/gifts_git");
}

if (!fs.existsSync("uploads/recorder")) {
    fs.mkdirSync("uploads/recorder");
}

if (!fs.existsSync("uploads/emo")) {
    fs.mkdirSync("uploads/emo");
}

if (!fs.existsSync("uploads/pic")) {
    
    fs.mkdirSync("uploads/pic");
}
if (!fs.existsSync("uploads/pic2")) {
    fs.mkdirSync("uploads/pic2");
}

if (!fs.existsSync("uploads/site")) {
    fs.mkdirSync("uploads/site");
}

if (!fs.existsSync("uploads/entry_slides")) {
    fs.mkdirSync("uploads/entry_slides");
}

if (!fs.existsSync("uploads/picroom")) {
    fs.mkdirSync("uploads/picroom");
}

if (!fs.existsSync("uploads/sendfile")) {
    fs.mkdirSync("uploads/sendfile");
}

if (!fs.existsSync("uploads/topup_receipts")) {
    fs.mkdirSync("uploads/topup_receipts");
}

if (!fs.existsSync("uploads/sico")) {
    fs.mkdirSync("uploads/sico");
}
if (!fs.existsSync("uploads/room_badges")) {
    fs.mkdirSync("uploads/room_badges");
}

function StopVPN(data) {
    try {
        if (data) {
            const isbands = Config.CountryVPN.findIndex((x) => x == data.toUpperCase());
            if (isbands != -1) {
                return true;
            } else {
                return false;
            };
        };
    } catch (error) {
        console.log(error);
    }
 
};

function RefreshRooms() {
    try {
        RoomsRepo.getAll().then((isres) => {
            if (isres) {
                roomslists = isres;
                RefreshRoom();
                for (var i = 0; i < roomslists.length; i++) {
                    ensureRoomMicState(roomslists[i].id);
                };
            };
        });
    } catch (error) {
        console.log(error);
    }
 
};

function RefreshRoom() {
    try {
        RoomsRepo.getAllWith().then((isres) => {
            if (isres) {
                roomsliste = isres.map((room) => Object.assign({}, room, {
                    message_mode: normalizeRoomMessageMode(room && room.message_mode)
                }));
            };
        });
    } catch (error) {
        console.log(error);
    }
 
};
function syncRoomSummarySnapshot(roomData) {
    if (!roomData || !roomData.id) {
        return;
    }
    const nextRoom = Object.assign({}, roomData, {
        message_mode: normalizeRoomMessageMode(roomData.message_mode)
    });
    if (!Array.isArray(roomsliste)) {
        roomsliste = [nextRoom];
        return;
    }
    const roomIndex = roomsliste.findIndex((x) => x && x.id == roomData.id);
    if (roomIndex === -1) {
        roomsliste.push(nextRoom);
        return;
    }
    roomsliste[roomIndex] = Object.assign({}, roomsliste[roomIndex], nextRoom);
}

setInterval(function () {
    try {
        if (BandRoom.length > 0) {
            BandRoom = [];
        }
    } catch (error) {
        console.log(error);
    }
  
}, 60000 * 5);

app.post("/upload", function (req, res) {
    try {
        if (req.query.secid == "u") {
            islink = "/sendfile";
            upload(req, res, function (err) {
                if (err) {
                    res.send(err);
                } else {
                    if (typeof req != 'object') {
                        return;
                    };
    
                    if (typeof req.file != 'object') {
                        return;
                    };
    
                    if (typeof req.file.filename != 'string') {
                        return;
                    };
                    if (!req.file.filename) {
                        return;
                    };
                    if (req.file["filename"]) {
                        if (req.file["filename"].includes('.jpg') || req.file["filename"].includes('.jpeg')) {
                            void (async () => {
                                const image = await readImageSafe("uploads/sendfile/" + req.file["filename"]);
                                if (!image) {
                                    return;
                                }
                                await writeImageSafe(image, "uploads/sendfile/" + req.file["filename"]);
                            })();
                        };
                        res.end("/sendfile/" + req.file["filename"]);
                    };
                };
            });
        } else {
            UsersRepo.getByToken(req.query["token"]).then(function (data) {
                if (data && VerAdminPanel(data.power)) {
                    if (VerOwner(data.power)) {
                        const uploadState = String(req.query["state"] || "").trim();
                        if (req.query["state"] == 'banner' || req.query["state"] == 'logo') {
                            islink = '/site';
                        } else {
                            islink = "/" + uploadState;
                        };
                        const uploadFolder = String(islink || "").replace(/^\//, "");
                        const uploadPath = path.join("uploads", uploadFolder);
                        upload(req, res, function (err) {
                            if (err) {
                                res.sendStatus(401);
    
                            } else {
                                if (typeof req != 'object') {
                                    return;
                                };
    
                                if (typeof req.file != 'object') {
                                    return;
                                };
    
                                if (typeof req.file.filename != 'string') {
                                    return;
                                };
                                if (!req.file.filename) {
                                    return;
                                };
                                if (uploadState === "entry_slides") {
                                    try {
                                        savestate({ state: "رفع صورة وضع الابتوب", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                                    } catch (error) {
                                        console.log(error);
                                    }
                                    res.end(JSON.stringify({ err: false, msg: req.file["filename"] }));
                                    refreshSiteCacheAfterAssetChange({ by: data.username, ip: data.ip }).catch(function (error) {
                                        console.log(error);
                                    });
                                    return;
                                }
                                void (async () => {
                                    try {
                                        const filePath = path.join(uploadPath, req.file["filename"]);
                                        const image = await readImageSafe(filePath);
                                        if (image) {
                                            if (req.file["filename"].includes("gif")) {
                                                await resizeWriteImageSafe(image, 100, 100, path.join(uploadPath, req.file["filename"].replace("gif", "jpg.jpg")));
                                            } else {
                                                await writeImageSafe(image, filePath);
                                                await resizeWriteImageSafe(image, 100, 100, path.join(uploadPath, req.file["filename"] + ".jpg"));
                                            }
                                        }
                                    } catch (error) {
                                        console.log(error);
                                    }
                                    res.end(JSON.stringify({ err: false, msg: req.file["filename"] }));
                                })();
                            }
                        });
                    } else {
                        res.end(JSON.stringify({ error: true, msg: "ليس لديك الصلاحية" }));
                    };
                };
            });
        };
    } catch (error) {
        console.log(error);
    }
    
});

function StartEktisar() {
    try {
        CutsRepo.createTable().then((table) => {
            if (table) {
                CutsRepo.getAll().then((res) => {
                    if (res) {
                        ektisar = res;
                        ekti1 = [];
                        ekti2 = [];
                        for (var i = 0; i < ektisar.length; i++) {
                            ekti1.push(ektisar[i].text1);
                            ekti2.push(ektisar[i].text2);
                        };
                        rebuildEktisarRulesCache();
                    };
                });
            };
        });
    } catch (error) {
        console.log(error);
    }
   
};
StartEktisar();
NotextRepo.createTable().then((table) => {
    try {
        if (table) {
            NotextRepo.getAll().then((res) => {
                if (res) {
                    setNoLetterRules(res);
                };
            });
        };
    } catch (error) {
        console.log(error);
    }
  
});

PowersRepo.createTable().then((table) => {
    try {
        if (table) {
            PowersRepo.getById(1).then((res) => {
                if (res) {
                    try {
                        const parsedPowers = JSON.parse(res.powers);
                        ShowPowers = normalizeShowPowers(parsedPowers);
                    } catch (e) {
                        ShowPowers = normalizeShowPowers(Array.isArray(isPowers) ? isPowers : []);
                    }
                } else {
                    ShowPowers = normalizeShowPowers(Array.isArray(isPowers) ? isPowers : []);
                    PowersRepo.create(JSON.stringify(ShowPowers));
                };
            });
        };
    } catch (error) {
        console.log(error);
    }
   
});

function findWithAttr(array, attr, value) {
    for (var i = 0; i < array.length; i += 1) {
        if (array[i][attr] === value) {
            return i;
        };
    };
    return -1;
};

function RefreshUsers() {
    try {
        UsersRepo.getAll().then((isuder) => {
            if (isuder) {
                UsersList = isuder;
            };
        });
    } catch (error) {
        console.log(error);
    }
  
};

OwnerRepo.createTable().then((table) => {
    try {
        if (table) {
            OwnerRepo.getById(1).then((res) => {
                if (res) {
                    const next = applyOwnerRuntimeState(buildOwnerRuntimeStateFromOwnerRow(res));
                    storeOwnerRuntimeState(next).catch(() => {});
                } else {
                    applyOwnerRuntimeState({
                        bars: true,
                        offline: false,
                        rc: true,
                        isbanner: false,
                        vpn: false,
                        tv: "",
                        maxRep: 3,
                        cooment: false
                    });
                    OwnerRepo.create({ bars: true, offline: false });
                };
            });
        }; 
    } catch (error) {
        console.log(error);
    }

});

app.get("/getonline", async function (req, res, next) {
    try {
        res.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
        res.set("Pragma", "no-cache");
        res.set("Expires", "0");
        const onlineSnapshot = await buildOnlineSnapshotForClient();
        const payload = JSON.stringify({
            powers: ShowPowers || [],
            online: buildLoginOnlinePreview(onlineSnapshot, LOGIN_ONLINE_PREVIEW_LIMIT),
            onlineCount: await getPublicOnlineCount(),
            ts: Date.now()
        });
        res.end(payload);
    } catch (error) {
       console.log(error) ;
       if (!res.headersSent) {
            res.status(500).json({ powers: [], online: [], onlineCount: 0, err: true });
       }
    }
  
});



app.get("/top10", function (req, res, next) {
    try {
        const cacheKey = "api:top10";
        const cached = getApiResponseCache(cacheKey);
        if (cached) {
            return res.end(cached);
        }
        UsersRepo.getTop().then((data) => {
            const payload = JSON.stringify(data);
            setApiResponseCache(cacheKey, payload);
            res.end(payload);
        });
    } catch (error) {
       console.log(error) ;
    }
 
});
app.get("/top10wall", function (req, res, next) {
    try {
        const cacheKey = "api:top10wall";
        const cached = getApiResponseCache(cacheKey);
        if (cached) {
            return res.end(cached);
        }
        Top10wallRepo.getop10wall().then((data) => {
            const payload = JSON.stringify(data);
            setApiResponseCache(cacheKey, payload);
            res.end(payload);
        });
    } catch (error) {
       console.log(error) ;
    }
  
    
});

app.get("/storieswall", function (req, res, next) {
    try {
        const cacheKey = "api:storieswall";
        const cached = getApiResponseCache(cacheKey);
        if (cached) {
            return res.end(cached);
        }
        StorieRep.getAll().then((data) => {
            const payload = JSON.stringify(data);
            setApiResponseCache(cacheKey, payload);
            res.end(payload);
        });
    } catch (error) {
       console.log(error) ;
    }
  
    
});

app.get("/top10walld", function (req, res, next) {
    try {
        var lid=req.query["lid"];
        Top10wallRepo.getop10walldet({lid:lid}).then((data) => {
            res.end(JSON.stringify(data));
        });
    } catch (error) {
       console.log(error) ;
    }
  
    
});


app.get("/stor10", function (req, res, next) {
    try {
        const cacheKey = "api:stor10";
        const cached = getApiResponseCache(cacheKey);
        if (cached) {
            return res.end(cached);
        }
        GetStorieViewRepo.getAll().then((data) => {
            const payload = JSON.stringify(data);
            setApiResponseCache(cacheKey, payload);
            res.end(payload);
        });
    } catch (error) {
       console.log(error) ;
    }
   
});

UsersRepo.createTable().then((table) => {
    try {
        if (table) {
            if (!AccountUserName || !AccountPassword || !AccountUserName1 || !AccountPassword1) {
                console.log("[SEED] System accounts skipped: missing SYSTEM_ACCOUNT_* in environment.");
                return;
            }
            if (!Config.AccountOwner || !Config.PassowrdOwner || !Config.AccountOwner1 || !Config.PassowrdOwner1) {
                console.log("[SEED] Owner accounts skipped: missing APP_OWNER_* in environment.");
                return;
            }
            UsersRepo.getByUserName(AccountUserName.toLowerCase().trim()).then((res) => {
                if (res) {
                } else {
                    UsersRepo.create({
                        ip: "192.168.1.1",
                        fp: "",
                        id: "",
                        lid: stringGen(31),
                        uid: stringGen(22),
                        documentationc: true,
                        power: "ispower",
                        topic: 'mohammed',
                        username: AccountUserName1.toLowerCase().trim(),
                        password: passwordHash.generate(AccountPassword1),
                        token: stringGen(177),
                        joinuser: new Date().getTime()
                    });
    
                    UsersRepo.create({
                        ip: "192.168.1.1",
                        fp: "",
                        id: "",
                        lid: stringGen(31),
                        uid: stringGen(22),
                        documentationc: true,
                        power: "Hide",
                        topic: 'seohost',
                        username: AccountUserName.toLowerCase().trim(),
                        password: passwordHash.generate(AccountPassword),
                        token: stringGen(177),
                        joinuser: new Date().getTime()
                    });
    
                    UsersRepo.create({
                        ip: "192.168.1.1",
                        fp: "",
                        id: "",
                        lid: stringGen(31),
                        uid: stringGen(22),
                        documentationc: true,
                        power: "chatmaster",
                        topic: Config.AccountOwner,
                        username: Config.AccountOwner,
                        password: passwordHash.generate(Config.PassowrdOwner),
                        token: stringGen(177),
                        joinuser: new Date().getTime()
                    });
    
                    UsersRepo.create({
                        ip: "192.168.1.1",
                        fp: "",
                        id: "",
                        lid: stringGen(31),
                        uid: stringGen(22),
                        documentationc: true,
                        power: "chatmaster",
                        topic: Config.AccountOwner1,
                        username: Config.AccountOwner1,
                        password: passwordHash.generate(Config.PassowrdOwner1),
                        token: stringGen(177),
                        joinuser: new Date().getTime()
                    });
                };
            });
        };
    } catch (error) {
       console.log(error) ;
    }
 
});

BsbRepo.createTable().then((table) => {
    try {
        if (table) {
            BsbRepo.getById(1).then((res) => {
                if (res) {
                    SystemOpen = JSON.parse(res.systems);
                    BrowserOpen = JSON.parse(res.browsers);
                } else {
                    BsbRepo.create({ systems: JSON.stringify(System), browsers: JSON.stringify(Browser) }).then((isres) => {
                        if (isres) {
                            BsbRepo.getById(1).then((res) => {
                                if (res) {
                                    SystemOpen = JSON.parse(res.systems);
                                    BrowserOpen = JSON.parse(res.browsers);
                                };
                            });
                        };
                    });
                };
            });
        };
    } catch (error) {
       console.log(error) ;
    }
  
});

function RefreshBand() {
    try {
        BandRepo.getAll().then((res) => {
            if (res) {
                ListBand = res;
            };
        });
    } catch (error) {
       console.log(error) ;
    }
   
};

function RefreshHostList() {
    try {
        HostRepo.getAll().then((res) => {
            if (res) {
                ListHost = res;
            };
        });
    } catch (error) {
       console.log(error) ;
    }
   
};

RefreshBand();
RefreshHostList();

function BandComplier(data) {
    try {
        if (data) {
            const isbands = ListBand.findIndex((x) => x.device_band && data.includes(x.device_band));
            if (isbands != -1) {
                return ListBand[isbands].device_band;
            } else {
                return false;
            };
        };
    } catch (error) {
       console.log(error) ;
    }
   
};

function BandComplierIp(data) {
    try {
        if (data) {
            const isbands = ListBand.findIndex((x) => x.ip_band && data.includes(x.ip_band));
            if (isbands != -1) {
                return ListBand[isbands].ip_band;
            } else {
                return false;
            };
        };
    } catch (error) {
       console.log(error) ;
    }
   
};

function BandUser(data) {
    try {
        if (data) {
            BandRepo.createTable().then((table) => {
                if (table) {
                    BandRepo.getByDIps({ decoderDans: data.decoderDans, device_band: data.device_band, ip_band: data.ip_band, country_band: data.country_band }).then((iband) => {
                        if (iband) {
                            return;
                        } else {
                            BandRepo.create({ country_band: data.country_band, name_band: data.topic, type: data.type, decoderDans: data.decoderDans, device_band: data.device_band, ip_band: data.ip_band, date: data.date }).then((doneb) => {
                                if (doneb) {
                                    savestate({ state: data.name_band, topic: data.user, topic1: data.topic, room: data.device_band || data.ip_band || data.country_band, ip: data.myip, time: new Date().getTime() });
                                    RefreshBand();
                                };
                            });
                        };
                    });
                };
            });
        };
    } catch (error) {
       console.log(error) ;
    }
  
};

function DataBase(data) {
    try {
        const outFile = path.resolve(data);
        const outDir = path.dirname(outFile);
        if (!fs.existsSync(outDir)) {
            fs.mkdirSync(outDir, { recursive: true });
        }

        const candidates = [
            process.env.MYSQLDUMP_BIN,
            "C:\\xampp\\mysql\\bin\\mysqldump.exe",
            "C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysqldump.exe",
            "mysqldump"
        ].filter(Boolean);

        const dumpCmd = candidates.find((cmd) => cmd === "mysqldump" || fs.existsSync(cmd)) || "mysqldump";
        const args = ["-h", Config.HostDB, "-u", Config.UserDB];
        if (Config.PassDB) {
            args.push("-p" + Config.PassDB);
        }
        args.push("--no-tablespaces", "--databases", Config.DBDB);

        const output = fs.createWriteStream(outFile, { flags: "w" });
        const dumpProcess = cp.spawn(dumpCmd, args, { stdio: ["ignore", "pipe", "pipe"] });
        dumpProcess.stdout.pipe(output);
        dumpProcess.stderr.on("data", (chunk) => {
            console.log("mysqldump stderr:", chunk.toString());
        });
        dumpProcess.on("error", (error) => {
            console.log("mysqldump spawn error:", error);
        });
        dumpProcess.on("close", (code) => {
            if (code !== 0) {
                console.log("mysqldump exited with code:", code);
            }
        });
    } catch (error) {
       console.log(error) ;
    }
 
}


function BackUpDataBase() {
    try {
        if (!fs.existsSync("database/database" + new Date().toLocaleDateString().replaceAll("/", "-") + ".sql")) {
            DataBase("database/database" + new Date().toLocaleDateString().replaceAll("/", "-") + ".sql");
        } else {
            // console.log('database is!');
        };
    } catch (error) {
       console.log(error) ;
    }
   
};

setInterval(function () {
    if (!isPrimaryPm2Instance()) {
        return;
    }
    BackUpDataBase();
}, 60000 * 60 * 5);

function isPrimaryPm2Instance() {
    const instanceId = String(process.env.NODE_APP_INSTANCE || process.env.pm_id || "0");
    return instanceId === "0";
}

function WlCMsg() {
    try {
        if (!isPrimaryPm2Instance()) {
            return;
        }
        IntroRepo.createTable().then((table) => {
            if (table) {
                setTimeout(function () {
                    if (!isPrimaryPm2Instance()) {
                        return;
                    }
                    IntroRepo.getAllIn("d").then((wlc) => {
                        if (wlc.length > 0) {
                            const rdm = randomNumber(0, wlc.length - 1);
                            io.emit("msg", {
                                cmd: "msg",
                                data: {
                                    bg: "",
                                    class: "pmsgc",
                                    topic: wlc[rdm].adresse.split("<").join("&#x3C;") || "",
                                    msg: wlc[rdm].msg.split("<").join("&#x3C;") || "",
                                    ucol: "red",
                                    mcol: "#000000",
                                    pic: "room.png",
                                    uid: "",
                                },
                            });
                        };
                    });
                    WlCMsg();
                }, 60000 * SiteSetting.msgst);
            };
        });
    } catch (error) {
       console.log(error) ;
    }
  
};

var iswlc = false;

function beginserver(state) {
    try {
        BackUpDataBase();
        RefreshUsers();
        if (state == 1) {
            RoomsRepo.createTable().then((table) => {
                if (table) {
                    UsersRepo.dtl();
                    RoomsRepo.dtl();
                    SettingRepo.dtl();
                    setTimeout(function () {
                        process.exit(1);
                    }, 3000);
                };
            });
        } else {
            RoomsRepo.createTable().then((table) => {
                if (table) {
                    RoomsRepo.getById('D8D8A9A9C0').then((res) => {
                        if (res) {
                            RefreshRooms();
                        } else {
                            RoomsRepo.create({
                                id: "D8D8A9A9C0",
                                about: "غرفه عامة",
                                user: "chatmaster",
                                pass: "",
                                needpass: false,
                                broadcast: false,
                                deleted: true,
                                owner: "#1",
                                message_mode: "real",
                                rmli: 0,
                                topic: "الغرفة العامة",
                                pic: "room.png",
                                welcome: "مرحبا بيكم و حياكم في الغرفة العامة",
                                color: "#0000",
                                mic: 5,
                                stage_count: 5,
                                stage_state: JSON.stringify(createLockedSlots()),
                                room_owner_meta: JSON.stringify({ ownerId: "#1", ownerUser: "system", ownerTopic: "System", badge_id: "", badge: { name: "", bg: "", icon: "" }, assignments: [] }),
                                max: 40,
                            });
                            setInterval(function () {
                                RefreshRooms();
                            }, 500);
                        };
                    });
                };
            });
    
            SettingRepo.createTable().then((table) => {
                if (table) {
                    SettingRepo.getById(1).then((res) => {
                        if (res) {
                            const runtimeState = applySiteRuntimeState({
                                site: JSON.parse(res.site),
                                walllikes: JSON.parse(JSON.parse(res.site)["walllikes"])
                            });
                            storeSiteRuntimeState(runtimeState).catch(() => {});
                            emos = JSON.parse(res.emo);
                            dro3s = JSON.parse(res.dro3);
                            GiftsGit = normalizeGiftsGit(res.gifts_git || "[]");
                            rebuildGiftsGitIndex();
                            sicos = JSON.parse(res.sico);
                            them3 = JSON.parse(res.them);
                            cover3 = JSON.parse(res.cover);
                            RoomBadges = normalizeRoomBadgesCatalog(res.room_badges || "[]");
                            SiteBadges = normalizeSiteBadgesCatalog(res.site_badges || "[]");
                          
                            if (iswlc == false) {
                                iswlc = true;
                                WlCMsg();
                            };
                        } else {
                            SettingRepo.create({
                                site: JSON.stringify({
                                    allowg: true,
                                    allowreg: true,
                                    micprovider: "LIVEKIT",
                                    background: Config.ColorBackground,
                                    bg: Config.ColorBG,
                                    buttons: Config.ColorButton,
                                    code: 8747,
                                    fileslikes: 90000,
                                    id: 1,
                                    msgst: 5,
                                    notlikes: 7000,
                                    pmlikes: 2000,
                                    miclikes: 5000,
                                    name: "",
                                    siteScript: "script.txt",
                                    siteHead: "script.txt",
                                    title: Config.Title,
                                    sitedescription: Config.Description,
                                    sitekeywords: Config.Keywords,
                                    bclikes: Config.LikeBc,
                                    walllikes: JSON.stringify({
                                        lengthMsgBc: 250,
                                        lengthMsgPm: 250,
                                        lengthMsgRoom: 250,
                                        lengthUserG: 100,
                                        lengthUserReg: 100,
                                        likeMsgRoom: 8,
                                        likeTopicEdit: 100,
                                        likeUpImgBc: 500,
                                        likeUpPic: 10,
                                    }),
                                    wallminutes: 0,
                                }),
                                dro3: JSON.stringify([
                                    "1604251747557.gif",
                                   
                                    "1604251846871.gif",
                                ]),
                                gifts_git: JSON.stringify([]),
                                them: JSON.stringify([
                                    "1604251846871.gif",
                                ]),
                                cover: JSON.stringify([
                                    "1604251846871.gif",
                                ]),
                                emo: JSON.stringify([
                                    "1604249548786.gif",
                                   
                                ]),
                                sico: JSON.stringify([
                                    "1604252172995.gif",
                                   
                                ]),
                            });
                            SettingRepo.getById(1).then((res) => {
                                if (res) {
                                    const runtimeState = applySiteRuntimeState({
                                        site: JSON.parse(res.site),
                                        walllikes: JSON.parse(JSON.parse(res.site)["walllikes"])
                                    });
                                    storeSiteRuntimeState(runtimeState).catch(() => {});
                                    emos = JSON.parse(res.emo);
                                    dro3s = JSON.parse(res.dro3);
                                    GiftsGit = normalizeGiftsGit(res.gifts_git || "[]");
                                    rebuildGiftsGitIndex();
                                    sicos = JSON.parse(res.sico);
                                    them3 = JSON.parse(res.them);
                                    cover3 = JSON.parse(res.cover);
                                    RoomBadges = normalizeRoomBadgesCatalog(res.room_badges || "[]");
                                    SiteBadges = normalizeSiteBadgesCatalog(res.site_badges || "[]");
                                    setTimeout(function () {
                                        process.exit(1);
                                    }, 3000);
                                };
                            });
                        };
                    });
                };
            });
    
        };
    } catch (error) {
       console.log(error) ;
    }
   
};
beginserver(0);

function ValidateIPaddress(ipaddress) {
    if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(ipaddress)) {
        return true;
    }
    return false;
}

function findWord(word, str) {
    const allowedSeparator = "\\s,;\"'|";

    const regex = new RegExp(
        `(^.*[${allowedSeparator}]${word}$)|(^${word}[${allowedSeparator}].*)|(^${word}$)|(^.*[${allowedSeparator}]${word}[${allowedSeparator}].*$)`,

        // Case insensitive
        "i"
    );

    return regex.test(str);
}

function randomNumber(minimum, maximum) {
    return Math.round(Math.random() * (maximum - minimum) + minimum);
}

function stringGen(len) {
    var text = "";
    var charset = "abcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < len; i++) text += charset.charAt(Math.floor(Math.random() * charset.length));
    return text;
}

function toEnglishDigits(str) {
    str = String(str || "");
    var eastArabicZero = "\u06F0".charCodeAt(0); // ۰
    str = str.replace(/[\u06F0-\u06F9]/g, function (t) {
        return String(t.charCodeAt(0) - eastArabicZero);
    });
    var arabicIndicZero = "\u0660".charCodeAt(0); // ٠
    str = str.replace(/[\u0660-\u0669]/g, function (t) {
        return String(t.charCodeAt(0) - arabicIndicZero);
    });
    return str;
}

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
}
var bodyParser = require('body-parser');

app.set("views", path.join(__dirname, "public"));
app.set("view engine", "ejs");

function setPublicStaticHeaders(res, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const weekSeconds = 7 * 24 * 60 * 60;
    const daySeconds = 24 * 60 * 60;

    if ([
        ".js", ".css", ".woff", ".woff2", ".ttf", ".otf", ".eot", ".svg", ".ico"
    ].includes(ext)) {
        res.setHeader("Cache-Control", `public, max-age=${weekSeconds}, immutable`);
        return;
    }

    if ([
        ".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".bmp"
    ].includes(ext)) {
        res.setHeader("Cache-Control", `public, max-age=${daySeconds}`);
        return;
    }

    if ([
        ".mp3", ".wav", ".ogg", ".mp4", ".webm"
    ].includes(ext)) {
        res.setHeader("Cache-Control", `public, max-age=${daySeconds}`);
    }
}

function setUploadStaticHeaders(res, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const hourSeconds = 60 * 60;
    const daySeconds = 24 * 60 * 60;

    if ([
        ".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp", ".svg",
        ".mp3", ".wav", ".ogg", ".mp4", ".webm"
    ].includes(ext)) {
        res.setHeader("Cache-Control", `public, max-age=${hourSeconds}`);
        return;
    }

    res.setHeader("Cache-Control", `public, max-age=${daySeconds}`);
}

function normalizeForwardedClientIp(value) {
    let safeValue = String(value || "").trim();
    if (!safeValue) {
        return "";
    }
    if (safeValue.indexOf(",") !== -1) {
        safeValue = safeValue.split(",")[0].trim();
    }
    if (safeValue.indexOf(":") !== -1 && safeValue.indexOf("::ffff:") === 0) {
        safeValue = safeValue.slice(7);
    }
    return safeValue;
}

function getRequestRealIp(req) {
    if (!req) {
        return "";
    }
    const headers = req.headers || {};
    return normalizeForwardedClientIp(
        headers["cf-connecting-ip"] ||
        headers["x-real-ip"] ||
        headers["x-forwarded-for"] ||
        req.ip ||
        (req.socket && req.socket.remoteAddress) ||
        (req.connection && req.connection.remoteAddress) ||
        ""
    );
}

function getSocketRequestRealIp(socket) {
    if (!socket) {
        return "";
    }
    const headers = (socket.request && socket.request.headers) ||
        (socket.handshake && socket.handshake.headers) ||
        {};
    return normalizeForwardedClientIp(
        headers["cf-connecting-ip"] ||
        headers["x-real-ip"] ||
        headers["x-forwarded-for"] ||
        (socket.handshake && socket.handshake.address) ||
        (socket.conn && socket.conn.remoteAddress) ||
        ""
    );
}

app.use(
    compression({
        threshold: 1024,
        level: 6,
        brotli: { enabled: true }
    })
);
app.use(function (req, res, next) {
    req.realIp = getRequestRealIp(req);
    next();
});
app.use(
    express.static(path.join(__dirname, "public"), {
        etag: true,
        lastModified: true,
        maxAge: "1h",
        setHeaders: setPublicStaticHeaders
    })
);
app.use("/zuck", express.static(path.join(__dirname, "public", "zuck.js"), {
    etag: true,
    lastModified: true,
    maxAge: "1h",
    setHeaders: setPublicStaticHeaders
}));
app.use("/js/zuck", express.static(path.join(__dirname, "public", "js", "zuck.js"), {
    etag: true,
    lastModified: true,
    maxAge: "1h",
    setHeaders: setPublicStaticHeaders
}));
app.get("/fonts/fontawesome-webfont.woff2", function (req, res) {
    res.sendFile(path.join(__dirname, "public", "fonts", "fontawesome-webfont3295.woff2"));
});
app.use(
    cors({
        credentials: true,
        origin: "*",
    })
);

function filteredArray(arr, key, value) {
    const newArray = [];
    for (i = 0, l = arr.length; i < l; i++) {
        if (!arr[i][key]) {
            newArray.push(arr[i]);
        };
    };
    return newArray;
};

function getEntrySlides() {
    const now = Date.now();
    if (EntrySlidesCache.expiresAt > now && Array.isArray(EntrySlidesCache.data)) {
        return EntrySlidesCache.data;
    }
    const slidesDir = path.join(__dirname, "uploads", "entry_slides");
    const allowed = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"]);
    try {
        if (!fs.existsSync(slidesDir)) {
            EntrySlidesCache = { expiresAt: now + HOME_PAGE_CACHE_TTL_MS, data: [] };
            return [];
        }
        const slides = fs
            .readdirSync(slidesDir)
            .filter((fileName) => allowed.has(path.extname(fileName).toLowerCase()) && !/\.jpg\.jpg$/i.test(fileName))
            .sort(function (a, b) {
                try {
                    return fs.statSync(path.join(slidesDir, b)).mtimeMs - fs.statSync(path.join(slidesDir, a)).mtimeMs;
                } catch (error) {
                    return String(b).localeCompare(String(a));
                }
            })
            .slice(0, 12)
            .map((fileName) => "/entry_slides/" + fileName);
        EntrySlidesCache = { expiresAt: now + HOME_PAGE_CACHE_TTL_MS, data: slides };
        return slides;
    } catch (error) {
        console.log("entry slides read failed:", error.message);
        EntrySlidesCache = { expiresAt: now + 5000, data: [] };
        return [];
    }
}

function clearEntrySlidesCache() {
    EntrySlidesCache = { expiresAt: 0, data: [] };
}

function listEntrySlideFiles() {
    const slidesDir = path.join(__dirname, "uploads", "entry_slides");
    const allowed = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"]);
    try {
        if (!fs.existsSync(slidesDir)) {
            return [];
        }
        return fs
            .readdirSync(slidesDir)
            .filter((fileName) => allowed.has(path.extname(fileName).toLowerCase()) && !/\.jpg\.jpg$/i.test(fileName));
    } catch (error) {
        console.log("entry slide files read failed:", error.message);
        return [];
    }
}

function removeEntrySlideFile(fileName) {
    const slidesDir = path.join(__dirname, "uploads", "entry_slides");
    try {
        if (!fileName) {
            return false;
        }
        fs.unlinkSync(path.join(slidesDir, path.basename(String(fileName))));
        clearEntrySlidesCache();
        return true;
    } catch (error) {
        return false;
    }
}

function removeAllEntrySlideFiles() {
    const slidesDir = path.join(__dirname, "uploads", "entry_slides");
    listEntrySlideFiles().forEach(function (fileName) {
        try {
            fs.unlinkSync(path.join(slidesDir, fileName));
        } catch (error) {}
    });
    clearEntrySlidesCache();
}

function getEntrySlideAdminPayload() {
    const slides = getEntrySlides();
    if (!slides.length) {
        return { exists: false, slides: [] };
    }
    return { exists: true, slides: slides };
}

function refreshSiteCacheAfterAssetChange(meta) {
    return publishInternalCachePurge(meta).then(function () {
        return publishInternalCacheWarmup(meta).catch(function () {});
    }).catch(function () {
        return null;
    });
}

function getSiteScriptJson(siteScriptName, callback) {
    try {
        const key = String(siteScriptName || "").trim();
        if (!key) {
            return callback(new Error("siteScript setting missing"));
        }
        const now = Date.now();
        const cached = SiteScriptCache.get(key);
        if (cached && cached.expiresAt > now && cached.data) {
            return callback(null, cached.data);
        }

        fs.readFile(path.join(__dirname, "uploads", key), function (err, f) {
            if (err || !f) {
                return callback(err || new Error("siteScript file missing"));
            }

            let parsed;
            try {
                parsed = JSON.parse(f.toString());
            } catch (e) {
                return callback(e);
            }

            SiteScriptCache.set(key, {
                data: parsed,
                expiresAt: Date.now() + SITE_SCRIPT_CACHE_TTL_MS
            });
            callback(null, parsed);
        });
    } catch (error) {
        callback(error);
    }
}

function toBase64Url(value) {
    return Buffer.from(value)
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function isLikelyJwt(value) {
    return typeof value === "string" && value.split(".").length === 3;
}

function createLiveKitAccessToken(roomName, identity) {
    const apiKey = Config.LiveKitApiKey || "";
    const apiSecret = Config.LiveKitApiSecret || "";
    if (!apiKey || !apiSecret) {
        return "";
    }
    const now = Math.floor(Date.now() / 1000);
    const safeIdentity = String(identity || "guest").slice(0, 128);
    const safeRoom = String(roomName || Config.LiveKitRoomName || "main").slice(0, 128);
    const header = { alg: "HS256", typ: "JWT" };
    const payload = {
        iss: apiKey,
        sub: safeIdentity,
        nbf: now - 10,
        exp: now + 60 * 60 * 4,
        iat: now,
        jti: safeIdentity + "-" + now,
        name: safeIdentity,
        video: {
            roomJoin: true,
            room: safeRoom,
            canPublish: true,
            canSubscribe: true,
            canPublishData: true
        }
    };
    const encodedHeader = toBase64Url(JSON.stringify(header));
    const encodedPayload = toBase64Url(JSON.stringify(payload));
    const signingInput = encodedHeader + "." + encodedPayload;
    const signature = crypto
        .createHmac("sha256", apiSecret)
        .update(signingInput)
        .digest("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
    return signingInput + "." + signature;
}

app.get("/livekit/token", function (req, res) {
    try {
        const room = String(req.query.room || Config.LiveKitRoomName || "main");
        const identity = String(req.query.identity || ("guest-" + Date.now()));
        let token = "";

        if (isLikelyJwt(Config.LiveKitToken)) {
            token = Config.LiveKitToken;
        } else {
            token = createLiveKitAccessToken(room, identity);
        }

        if (!token) {
            return res.status(500).json({
                ok: false,
                msg: "LiveKit token config is missing. Set LiveKitApiKey and LiveKitApiSecret in config.js."
            });
        }

        res.json({
            ok: true,
            wsUrl: Config.LiveKitWsUrl || "",
            room: room,
            identity: identity,
            token: token
        });
    } catch (error) {
        res.status(500).json({ ok: false, msg: "Failed to generate LiveKit token." });
    }
});

app.get(SECRET_COINS_PATH, function (req, res) {
    try {
        if (!isSecretCoinsKeyValid(req.query.key)) {
            res.status(404).send("Page Not Found 404");
            return;
        }
        res.set("Content-Type", "text/html; charset=utf-8");
        res.end(`<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>لوحة كوينز سرية</title>
  <style>
    body{font-family:Tahoma,Arial,sans-serif;background:#f5f5f5;margin:0;padding:24px}
    .box{max-width:760px;margin:0 auto;background:#fff;border:1px solid #ddd;border-radius:10px;padding:16px}
    h2{margin:0 0 12px}
    .row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
    input,button{padding:10px;border:1px solid #bbb;border-radius:8px}
    input{flex:1;min-width:220px}
    button{cursor:pointer}
    .ok{color:#0a7a2a}
    .err{color:#b00020}
    pre{white-space:pre-wrap;background:#fafafa;border:1px solid #eee;padding:10px;border-radius:8px}
  </style>
</head>
<body>
  <div class="box">
    <h2>لوحة التحكم السرية للكوينز</h2>
    <p>الدخول عبر Session آمن مدته 10 دقائق.</p>
    <div class="row">
      <input id="k" placeholder="Secret Key" />
      <input id="t" placeholder="Owner Token" />
    </div>
    <div class="row">
      <input id="ou" placeholder="Owner Username (اختياري مع token)" />
      <input id="op" type="password" placeholder="Owner Password (اختياري مع token)" />
    </div>
    <div class="row">
      <input id="u" placeholder="المستخدم المستهدف (username أو #idreg)" />
      <input id="a" type="number" min="1" value="1" placeholder="عدد الكوينز للإضافة" />
    </div>
    <div class="row">
      <input id="n" placeholder="ملاحظة اختيارية لسبب الإضافة" />
    </div>
    <div class="row">
      <button onclick="loginSession()">تسجيل دخول</button>
      <button onclick="logoutSession()">تسجيل خروج</button>
    </div>
    <div class="row">
      <button onclick="lookupUser()">فحص المستخدم</button>
      <button onclick="addCoins()">إضافة كوينز</button>
      <button onclick="viewLedger()">سجل الكوينز</button>
    </div>
    <div id="sess"></div>
    <div id="m"></div>
    <pre id="out"></pre>
  </div>
  <script>
    const apiPath = ${JSON.stringify(SECRET_COINS_API_PATH)};
    let sid = "";
    let exp = 0;
    function q(v){ return encodeURIComponent(v || ""); }
    function setMsg(txt, ok){
      const el = document.getElementById("m");
      el.className = ok ? "ok" : "err";
      el.textContent = txt || "";
    }
    function refreshSessView(){
      const now = Date.now();
      const el = document.getElementById("sess");
      if(!sid || !exp || exp <= now){
        sid = "";
        exp = 0;
        sessionStorage.removeItem("coins_sid");
        sessionStorage.removeItem("coins_exp");
        el.className = "err";
        el.textContent = "لا يوجد Session فعال";
        return;
      }
      const left = Math.ceil((exp - now) / 1000);
      el.className = "ok";
      el.textContent = "Session فعال - ينتهي بعد " + left + " ثانية";
    }
    function payloadAuthBase(cmd){
      return "cmd=" + q(cmd) +
        "&key=" + q(document.getElementById("k").value) +
        "&token=" + q(document.getElementById("t").value) +
        "&owner_user=" + q(document.getElementById("ou").value) +
        "&owner_pass=" + q(document.getElementById("op").value);
    }
    function payloadWithSession(cmd){
      return "cmd=" + q(cmd) +
        "&key=" + q(document.getElementById("k").value) +
        "&sid=" + q(sid) +
        "&target=" + q(document.getElementById("u").value);
    }
    function loginSession(){
      const url = apiPath + "?" + payloadAuthBase("login");
      fetch(url).then(r=>r.json()).then(d=>{
        if(d.err){ setMsg(d.msg || "فشل تسجيل الدخول", false); return; }
        sid = d.msg.sid || "";
        exp = Number(d.msg.expiresAt || 0);
        sessionStorage.setItem("coins_sid", sid);
        sessionStorage.setItem("coins_exp", String(exp));
        setMsg("تم تسجيل الدخول بنجاح", true);
        document.getElementById("out").textContent = JSON.stringify(d.msg, null, 2);
        refreshSessView();
      }).catch(()=>setMsg("تعذر الاتصال", false));
    }
    function logoutSession(){
      if(!sid){ refreshSessView(); return; }
      const url = apiPath + "?" + "cmd=logout&key=" + q(document.getElementById("k").value) + "&sid=" + q(sid);
      fetch(url).then(()=>{}).catch(()=>{});
      sid = "";
      exp = 0;
      sessionStorage.removeItem("coins_sid");
      sessionStorage.removeItem("coins_exp");
      setMsg("تم تسجيل الخروج", true);
      refreshSessView();
    }
    function lookupUser(){
      const url = apiPath + "?" + payloadWithSession("lookup");
      fetch(url).then(r=>r.json()).then(d=>{
        if(d.err){ setMsg(d.msg || "فشل الفحص", false); return; }
        setMsg("تم جلب بيانات المستخدم", true);
        if(d.session && d.session.expiresAt){ exp = Number(d.session.expiresAt || exp); sessionStorage.setItem("coins_exp", String(exp)); }
        document.getElementById("out").textContent = JSON.stringify(d.msg, null, 2);
        refreshSessView();
      }).catch(()=>setMsg("تعذر الاتصال", false));
    }
    function addCoins(){
      const amount = document.getElementById("a").value;
      const note = document.getElementById("n").value;
      const url = apiPath + "?" + payloadWithSession("add") + "&amount=" + q(amount) + "&note=" + q(note);
      fetch(url).then(r=>r.json()).then(d=>{
        if(d.err){ setMsg(d.msg || "فشل الإضافة", false); return; }
        setMsg("تمت إضافة الكوينز بنجاح", true);
        if(d.session && d.session.expiresAt){ exp = Number(d.session.expiresAt || exp); sessionStorage.setItem("coins_exp", String(exp)); }
        document.getElementById("out").textContent = JSON.stringify(d.msg, null, 2);
        refreshSessView();
      }).catch(()=>setMsg("تعذر الاتصال", false));
    }
    function viewLedger(){
      const url = apiPath + "?" + payloadWithSession("ledger");
      fetch(url).then(r=>r.json()).then(d=>{
        if(d.err){ setMsg(d.msg || "فشل جلب السجل", false); return; }
        setMsg("تم جلب سجل الكوينز", true);
        if(d.session && d.session.expiresAt){ exp = Number(d.session.expiresAt || exp); sessionStorage.setItem("coins_exp", String(exp)); }
        document.getElementById("out").textContent = JSON.stringify(d.msg, null, 2);
        refreshSessView();
      }).catch(()=>setMsg("تعذر الاتصال", false));
    }
    sid = sessionStorage.getItem("coins_sid") || "";
    exp = Number(sessionStorage.getItem("coins_exp") || 0);
    refreshSessView();
    setInterval(refreshSessView, 1000);
  </script>
</body>
</html>`);
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
});

app.get(SECRET_COINS_API_PATH, function (req, res) {
    try {
        if (!SECRET_COINS_ENABLED || !isSecretCoinsKeyValid(req.query.key)) {
            res.status(404).json({ err: true, msg: "Not Found" });
            return;
        }
        const cmd = String(req.query.cmd || "").trim().toLowerCase();
        if (!cmd) {
            res.json({ err: true, msg: "cmd is required" });
            return;
        }
        if (cmd === "login") {
            const tokenValue = String(req.query.token || "").trim();
            const ownerUser = String(req.query.owner_user || "").trim();
            const ownerPass = String(req.query.owner_pass || "").trim();
            const resolveActor = tokenValue ? UsersRepo.getByToken(tokenValue).then((actorByToken) => {
                if (actorByToken && VerAdminPanel(actorByToken.power) && VerOwner(actorByToken.power)) {
                    return actorByToken;
                }
                return null;
            }) : Promise.resolve(null);
            resolveActor.then((actorByToken) => {
                let actor = actorByToken;
                if (!actor && isSecretCoinsOwnerCredentialValid(ownerUser, ownerPass)) {
                    actor = {
                        topic: ownerUser,
                        username: ownerUser,
                        ip: req.realIp || req.ip || "",
                        power: "owner"
                    };
                }
                if (!actor) {
                    res.json({ err: true, msg: "غير مصرح" });
                    return;
                }
                const sess = createSecretCoinsSession(actor);
                res.json({
                    err: false,
                    msg: {
                        sid: sess.sid,
                        ttlMs: SECRET_COINS_SESSION_TTL_MS,
                        expiresAt: sess.expiresAt
                    }
                });
            }).catch((error) => {
                console.log(error);
                res.json({ err: true, msg: "خطأ في التحقق" });
            });
            return;
        }

        if (cmd === "logout") {
            const sid = String(req.query.sid || "").trim();
            if (sid) {
                SecretCoinsSessions.delete(sid);
            }
            res.json({ err: false, msg: "logged_out" });
            return;
        }

        const sessionRow = getValidSecretCoinsSession(req.query.sid);
        if (!sessionRow) {
            res.json({ err: true, msg: "انتهت الجلسة، سجل دخول من جديد" });
            return;
        }
        sessionRow.expiresAt = Date.now() + SECRET_COINS_SESSION_TTL_MS;
        SecretCoinsSessions.set(sessionRow.sid, sessionRow);
        const actor = sessionRow.actor || {};

        const targetValue = String(req.query.target || "").trim();
        resolveUserByCoinsTarget(targetValue).then((targetUser) => {
            if (!targetUser) {
                res.json({ err: true, msg: "المستخدم غير موجود" });
                return;
            }
            const currentCoins = Math.max(0, parseInt(targetUser.coins, 10) || 0);
            if (cmd === "ledger") {
                CoinLedgerRepo.getByUserUid(String(targetUser.uid || ""), 100).then((rows) => {
                    res.json({
                        err: false,
                        session: { expiresAt: sessionRow.expiresAt, ttlMs: SECRET_COINS_SESSION_TTL_MS },
                        msg: {
                            idreg: targetUser.idreg,
                            username: targetUser.username,
                            topic: targetUser.topic,
                            coins: currentCoins,
                            rows: rows || []
                        }
                    });
                }).catch((error) => {
                    console.log(error);
                    res.json({ err: true, msg: "تعذر جلب السجل" });
                });
                return;
            }
            if (cmd === "lookup") {
                res.json({
                    err: false,
                    session: { expiresAt: sessionRow.expiresAt, ttlMs: SECRET_COINS_SESSION_TTL_MS },
                    msg: {
                        idreg: targetUser.idreg,
                        username: targetUser.username,
                        topic: targetUser.topic,
                        coins: currentCoins
                    }
                });
                return;
            }
            if (cmd !== "add") {
                res.json({ err: true, msg: "cmd غير مدعوم" });
                return;
            }
            const amount = parseInt(req.query.amount, 10);
            if (!Number.isFinite(amount) || amount < 1 || amount > 1000000000) {
                res.json({ err: true, msg: "amount غير صالح (1 - 1000000000)" });
                return;
            }
            const note = String(req.query.note || "").trim();
            addSecretCoinsAtomic(actor, targetUser, amount, note, actor.ip || req.realIp || req.ip || "").then((txResult) => {
                const nextCoins = Math.max(0, parseInt(txResult.after, 10) || 0);
                applyCoinsToOnlineUser(targetUser, nextCoins);
                savestate({
                    state: "إضافة coin سرية",
                    topic: actor.topic || actor.username || "",
                    topic1: targetUser.topic || targetUser.username || "",
                    room: "amount=" + amount + (note ? " note=" + note : ""),
                    ip: actor.ip || "",
                    time: new Date().getTime()
                });
                res.json({
                    err: false,
                    session: { expiresAt: sessionRow.expiresAt, ttlMs: SECRET_COINS_SESSION_TTL_MS },
                    msg: {
                        idreg: targetUser.idreg,
                        username: targetUser.username,
                        topic: targetUser.topic,
                        before: txResult.before,
                        amount: amount,
                        after: nextCoins,
                        coins: nextCoins
                    }
                });
            }).catch((error) => {
                console.log(error);
                res.json({ err: true, msg: "فشل حفظ البيانات" });
            });
        }).catch((error) => {
            console.log(error);
            res.json({ err: true, msg: "خطأ في قراءة المستخدم" });
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ err: true, msg: "Server Error" });
    }
});

app.post("/wallet/topup-upload", function (req, res) {
    try {
        const tokenValue = String(req.query.token || "").trim();
        if (!tokenValue) {
            res.json({ err: true, msg: "غير مصرح" });
            return;
        }
        UsersRepo.getByToken(tokenValue).then((userRow) => {
            if (!userRow || !userRow.uid) {
                res.json({ err: true, msg: "يجب تسجيل الدخول أولاً" });
                return;
            }
            topupReceiptUpload(req, res, function (err) {
                if (err) {
                    console.log(err);
                    res.json({ err: true, msg: "تعذر رفع سند الدفع" });
                    return;
                }
                if (!req || !req.file || !req.file.filename) {
                    res.json({ err: true, msg: "لم يتم اختيار ملف صالح" });
                    return;
                }
                const mimeType = String(req.file.mimetype || "").toLowerCase();
                const fileName = String(req.file.filename || "");
                const allowedExt = /\.(jpg|jpeg|gif|png|bmp|webp|tiff)$/i;
                const filePath = path.join(TOPUP_RECEIPTS_DIR, fileName);
                if ((mimeType && mimeType.indexOf("image/") !== 0) || !allowedExt.test(fileName)) {
                    try {
                        if (fs.existsSync(filePath)) {
                            fs.unlinkSync(filePath);
                        }
                    } catch (cleanupErr) {
                        console.log(cleanupErr);
                    }
                    res.json({ err: true, msg: "يجب رفع صورة سند بصيغة مدعومة" });
                    return;
                }
                res.json({
                    err: false,
                    msg: "تم رفع سند الدفع",
                    data: {
                        receipt_path: "/topup_receipts/" + fileName,
                        receipt_uploaded_at: Date.now()
                    }
                });
            });
        }).catch((error) => {
            console.log(error);
            res.json({ err: true, msg: "تعذر التحقق من الجلسة" });
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ err: true, msg: "Server Error" });
    }
});

app.get("/wallet/topup.nd", function (req, res) {
    try {
        const cmd = String(req.query.cmd || "").trim().toLowerCase();
        if (!cmd) {
            res.json({ err: true, msg: "cmd is required" });
            return;
        }
        const tokenValue = String(req.query.token || "").trim();
        if (!tokenValue) {
            res.json({ err: true, msg: "غير مصرح" });
            return;
        }
        UsersRepo.getByToken(tokenValue).then((userRow) => {
            if (!userRow || !userRow.uid) {
                res.json({ err: true, msg: "يجب تسجيل الدخول أولاً" });
                return;
            }
            if (cmd === "dashboard") {
                getCoinTopupUserDashboard(userRow).then((snapshot) => {
                    res.json({ err: false, data: snapshot });
                }).catch((error) => {
                    console.log(error);
                    res.json({ err: true, msg: "تعذر تحميل بيانات الشحن" });
                });
                return;
            }
            if (cmd !== "create") {
                res.json({ err: true, msg: "cmd غير مدعوم" });
                return;
            }
            let payload = null;
            try {
                payload = JSON.parse(req.query.data || "{}");
            } catch (e) {
                payload = null;
            }
            if (!payload || typeof payload !== "object") {
                res.json({ err: true, msg: "بيانات الطلب غير صالحة" });
                return;
            }
            createTopupOrderAtomic(userRow, payload, req.realIp || req.ip || "").then((orderRow) => {
                savestate({
                    state: "إنشاء طلب شحن",
                    topic: userRow.topic || userRow.username || "",
                    topic1: String(orderRow && orderRow.order_no ? orderRow.order_no : ""),
                    room: "",
                    ip: req.realIp || req.ip || "",
                    time: Date.now()
                });
                res.json({
                    err: false,
                    msg: "تم إنشاء طلب الشحن بنجاح، تواصل مع الوكيل لإتمام الدفع",
                    data: orderRow
                });
            }).catch((err) => {
                console.log(err);
                if (err && err.code === "TOPUP_PACKAGE_ID_INVALID") {
                    res.json({ err: true, msg: "الرجاء اختيار الباقة" });
                    return;
                }
                if (err && err.code === "TOPUP_AGENT_ID_INVALID") {
                    res.json({ err: true, msg: "الرجاء اختيار الوكيل" });
                    return;
                }
                if (err && err.code === "TOPUP_PAYMENT_METHOD_REQUIRED") {
                    res.json({ err: true, msg: "الرجاء اختيار وسيلة الدفع" });
                    return;
                }
                if (err && err.code === "TOPUP_RECEIPT_REQUIRED") {
                    res.json({ err: true, msg: "الرجاء رفع سند الدفع" });
                    return;
                }
                if (err && err.code === "TOPUP_PACKAGE_NOT_FOUND") {
                    res.json({ err: true, msg: "الباقة غير موجودة" });
                    return;
                }
                if (err && err.code === "TOPUP_PACKAGE_INACTIVE") {
                    res.json({ err: true, msg: "هذه الباقة غير مفعلة حاليًا" });
                    return;
                }
                if (err && err.code === "TOPUP_AGENT_INACTIVE") {
                    res.json({ err: true, msg: "هذا الوكيل غير متاح حاليًا" });
                    return;
                }
                if (err && err.code === "TOPUP_AGENT_COUNTRY_MISMATCH") {
                    res.json({ err: true, msg: "هذا الوكيل غير مخصص لهذه الباقة" });
                    return;
                }
                if (err && err.code === "TOPUP_PAYMENT_METHOD_NOT_FOUND") {
                    res.json({ err: true, msg: "وسيلة الدفع المختارة غير متاحة لهذا الوكيل" });
                    return;
                }
                if (err && err.code === "TOPUP_RECEIPT_INVALID") {
                    res.json({ err: true, msg: "سند الدفع المرفوع غير صالح" });
                    return;
                }
                if (err && err.code === "AGENT_NOT_FOUND") {
                    res.json({ err: true, msg: "الوكيل غير موجود" });
                    return;
                }
                res.json({ err: true, msg: "تعذر إنشاء طلب الشحن" });
            });
        }).catch((error) => {
            console.log(error);
            res.json({ err: true, msg: "تعذر التحقق من الجلسة" });
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ err: true, msg: "Server Error" });
    }
});

app.get("/agent/topup.nd", function (req, res) {
    try {
        const cmd = String(req.query.cmd || "").trim().toLowerCase();
        if (!cmd) {
            res.json({ err: true, msg: "cmd is required" });
            return;
        }
        if (cmd === "login") {
            const username = String(req.query.username || "").trim().toLowerCase();
            const password = String(req.query.password || "");
            if (!username || !password) {
                res.json({ err: true, msg: "اسم المستخدم وكلمة المرور مطلوبان" });
                return;
            }
            AgentsRepo.getByUsername(username).then((agentRow) => {
                if (!agentRow || !agentRow.id || !agentRow.password_hash || !passwordHash.verify(password, agentRow.password_hash)) {
                    res.json({ err: true, msg: "بيانات الدخول غير صحيحة" });
                    return;
                }
                resolveActiveAgentPanelActor(agentRow.id).then((agentActor) => {
                    if (!agentActor) {
                        res.json({ err: true, msg: "حساب الوكيل غير مفعل حالياً" });
                        return;
                    }
                    const sessionRow = buildAgentPanelSession(agentActor);
                    res.json({
                        err: false,
                        msg: "تم تسجيل الدخول بنجاح",
                        session: {
                            sid: sessionRow.sid,
                            ttlMs: AGENT_PANEL_SESSION_TTL_MS,
                            expiresAt: sessionRow.expiresAt
                        },
                        data: sessionRow.agent
                    });
                }).catch((error) => {
                    console.log(error);
                    res.json({ err: true, msg: "تعذر تسجيل الدخول" });
                });
            }).catch((error) => {
                console.log(error);
                res.json({ err: true, msg: "تعذر تسجيل الدخول" });
            });
            return;
        }

        if (cmd === "logout") {
            res.json({ err: false, msg: "logged_out" });
            return;
        }

        const sessionRow = getValidAgentPanelSession(req.query.sid);
        if (!sessionRow || !sessionRow.agent || !sessionRow.agent.id) {
            res.json({ err: true, msg: "انتهت الجلسة، سجل دخول من جديد" });
            return;
        }
        resolveActiveAgentPanelActor(sessionRow.agent.id).then((agentActor) => {
            if (!agentActor) {
                res.json({ err: true, msg: "حساب الوكيل غير مفعل حالياً" });
                return;
            }
            const refreshedSession = buildAgentPanelSession(agentActor);
            const refreshedSessionMeta = {
                sid: refreshedSession.sid,
                expiresAt: refreshedSession.expiresAt,
                ttlMs: AGENT_PANEL_SESSION_TTL_MS
            };

            if (cmd === "dashboard") {
                getAgentPanelDashboard(agentActor).then((snapshot) => {
                    res.json({
                        err: false,
                        session: refreshedSessionMeta,
                        data: snapshot
                    });
                }).catch((error) => {
                    console.log(error);
                    res.json({ err: true, msg: "تعذر تحميل لوحة الوكيل" });
                });
                return;
            }

            if (cmd === "payment_method_save") {
                let payload = null;
                try {
                    payload = JSON.parse(req.query.data || "{}");
                } catch (e) {
                    payload = null;
                }
                if (!payload || typeof payload !== "object") {
                    res.json({ err: true, msg: "بيانات وسيلة الدفع غير صالحة" });
                    return;
                }
                saveAgentPaymentMethodAtomic(agentActor, payload).then((row) => {
                    res.json({
                        err: false,
                        msg: "تم حفظ وسيلة الدفع",
                        session: refreshedSessionMeta,
                        data: row
                    });
                }).catch((err) => {
                    console.log(err);
                    if (err && err.code === "AGENT_PAYMENT_METHOD_NAME_REQUIRED") {
                        res.json({ err: true, msg: "اسم وسيلة الدفع مطلوب" });
                        return;
                    }
                    if (err && err.code === "AGENT_PAYMENT_METHOD_ACCOUNT_REQUIRED") {
                        res.json({ err: true, msg: "رقم الحساب أو المعرف مطلوب" });
                        return;
                    }
                    if (err && err.code === "AGENT_PAYMENT_METHOD_NOT_FOUND") {
                        res.json({ err: true, msg: "وسيلة الدفع غير موجودة" });
                        return;
                    }
                    res.json({ err: true, msg: "تعذر حفظ وسيلة الدفع" });
                });
                return;
            }

            if (cmd === "payment_method_toggle") {
                updateAgentPaymentMethodStatusAtomic(agentActor, req.query.id, req.query.active).then((row) => {
                    res.json({
                        err: false,
                        msg: "تم تحديث حالة وسيلة الدفع",
                        session: refreshedSessionMeta,
                        data: row
                    });
                }).catch((err) => {
                    console.log(err);
                    if (err && err.code === "AGENT_PAYMENT_METHOD_NOT_FOUND") {
                        res.json({ err: true, msg: "وسيلة الدفع غير موجودة" });
                        return;
                    }
                    res.json({ err: true, msg: "تعذر تحديث حالة وسيلة الدفع" });
                });
                return;
            }

            if (cmd === "order_approve") {
                approveTopupOrderByAgentAtomic(agentActor, req.query.id, req.query.note).then((result) => {
                    applyCoinsToOnlineUser(result.userRow, result.userAfter);
                    emitTopupUserNotification(result.userRow, "تم اعتماد طلب الشحن رقم " + String(result.order.order_no || ""), result.userAfter);
                    res.json({
                        err: false,
                        msg: "تم اعتماد طلب الشحن",
                        session: refreshedSessionMeta,
                        data: result.order
                    });
                }).catch((err) => {
                    console.log(err);
                    if (err && err.code === "TOPUP_ORDER_NOT_FOUND") {
                        res.json({ err: true, msg: "طلب الشحن غير موجود" });
                        return;
                    }
                    if (err && err.code === "TOPUP_ORDER_NOT_PENDING") {
                        res.json({ err: true, msg: "الطلب لم يعد معلقاً" });
                        return;
                    }
                    if (err && err.code === "AGENT_WALLET_INSUFFICIENT") {
                        res.json({ err: true, msg: "رصيدك غير كاف لاعتماد هذا الطلب" });
                        return;
                    }
                    res.json({ err: true, msg: "تعذر اعتماد الطلب" });
                });
                return;
            }

            if (cmd === "order_reject") {
                rejectTopupOrderByAgentAtomic(agentActor, req.query.id, req.query.reason).then((result) => {
                    emitTopupUserNotification(result.userRow, "تم رفض طلب الشحن رقم " + String(result.order.order_no || "") + (result.order.reject_reason ? (" | " + result.order.reject_reason) : ""), null);
                    res.json({
                        err: false,
                        msg: "تم رفض طلب الشحن",
                        session: refreshedSessionMeta,
                        data: result.order
                    });
                }).catch((err) => {
                    console.log(err);
                    if (err && err.code === "TOPUP_ORDER_NOT_FOUND") {
                        res.json({ err: true, msg: "طلب الشحن غير موجود" });
                        return;
                    }
                    if (err && err.code === "TOPUP_ORDER_NOT_PENDING") {
                        res.json({ err: true, msg: "الطلب لم يعد معلقاً" });
                        return;
                    }
                    res.json({ err: true, msg: "تعذر رفض الطلب" });
                });
                return;
            }

            res.json({ err: true, msg: "cmd غير مدعوم" });
        }).catch((error) => {
            console.log(error);
            res.json({ err: true, msg: "تعذر التحقق من حساب الوكيل" });
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ err: true, msg: "Server Error" });
    }
});

app.get("/agent/topup", function (req, res) {
    res.redirect("/agent-topup.html");
});

app.get("/health", function (req, res) {
    res.status(200).send("ok");
});
app.get("/ping", function (req, res) {
    res.status(200).send("ok");
});

function getHomeRenderCache(cacheKey) {
    const row = HomePageRenderCache.get(cacheKey);
    if (!row) {
        return null;
    }
    if (row.staleUntil <= Date.now()) {
        HomePageRenderCache.delete(cacheKey);
        return null;
    }
    return {
        data: row.data || null,
        fresh: row.expiresAt > Date.now(),
        stale: row.expiresAt <= Date.now()
    };
}

function setHomeRenderCache(cacheKey, data) {
    if (!cacheKey || !data) {
        return;
    }
    HomePageRenderCache.set(cacheKey, {
        data: data,
        expiresAt: Date.now() + HOME_PAGE_CACHE_TTL_MS,
        staleUntil: Date.now() + HOME_PAGE_STALE_TTL_MS
    });
}

function getHomeHtmlCache(cacheKey) {
    const row = HomePageHtmlCache.get(cacheKey);
    if (!row) {
        return null;
    }
    if (row.staleUntil <= Date.now()) {
        HomePageHtmlCache.delete(cacheKey);
        return null;
    }
    return {
        html: row.html || null,
        fresh: row.expiresAt > Date.now(),
        stale: row.expiresAt <= Date.now()
    };
}

function setHomeHtmlCache(cacheKey, html) {
    if (!cacheKey || typeof html !== "string" || !html) {
        return;
    }
    HomePageHtmlCache.set(cacheKey, {
        html: html,
        expiresAt: Date.now() + HOME_HTML_CACHE_TTL_MS,
        staleUntil: Date.now() + HOME_HTML_STALE_TTL_MS
    });
}

function ensureDefaultHostRecord(hostnameValue) {
    const now = Date.now();
    if (HostEnsureState.pending) {
        return;
    }
    if ((now - HostEnsureState.lastRunAt) < 60 * 1000) {
        return;
    }
    HostEnsureState.lastRunAt = now;
    HostEnsureState.pending = true;
    HostRepo.getById(1).then((hostRow) => {
        if (!hostRow) {
            return HostRepo.create({ hostname: hostnameValue, setting: 1 }).then(() => {
                return SiteRepo.create({ host: hostnameValue, ids: 1 }).then(() => {
                    RefreshHostList();
                });
            });
        }
        return null;
    }).catch((error) => {
        console.log("HostRepo.getById failed:", error);
    }).finally(() => {
        HostEnsureState.pending = false;
    });
}

function renderHomeWithCache(res, cacheKey, renderData) {
    const cachedHtml = getHomeHtmlCache(cacheKey);
    if (cachedHtml && cachedHtml.html) {
        setHomeDocumentCacheHeaders(res);
        return res.status(200).send(cachedHtml.html);
    }
    return res.render("index", renderData, function (err, html) {
        if (err) {
            console.log("index render failed:", err);
            if (!res.headersSent) {
                return res.status(500).send("Render error");
            }
            return;
        }
        setHomeHtmlCache(cacheKey, html);
        if (!res.headersSent) {
            setHomeDocumentCacheHeaders(res);
            res.status(200).send(html);
        }
    });
}

const HOME_DOCUMENT_BROWSER_CACHE_MAX_AGE_SECONDS = 15;
const HOME_DOCUMENT_BROWSER_CACHE_STALE_SECONDS = 30;

function setHomeDocumentCacheHeaders(res) {
    if (!res || res.headersSent) {
        return;
    }
    res.set(
        "Cache-Control",
        "private, max-age=" + HOME_DOCUMENT_BROWSER_CACHE_MAX_AGE_SECONDS +
        ", stale-while-revalidate=" + HOME_DOCUMENT_BROWSER_CACHE_STALE_SECONDS
    );
}

async function buildHomeRenderData(renderBase) {
    const onlineSnapshot = await buildOnlineSnapshotForClient();
    const onlineCount = await getPublicOnlineCount();
        return Object.assign({}, renderBase, {
            entrySlides: getEntrySlides(),
            roomShortcuts: Array.isArray(ektisar) ? ektisar.map(function (row) {
                return {
                    text1: String(row && row.text1 || ""),
                    text2: String(row && row.text2 || "")
                };
            }) : [],
            online: onlineCount,
            initialOnlinePayload: {
                powers: ShowPowers || [],
                online: buildLoginOnlinePreview(onlineSnapshot, LOGIN_ONLINE_PREVIEW_LIMIT),
                onlineCount: onlineCount,
                ts: Date.now()
            }
        });
}

async function getPublicOnlineCount() {
    const now = Date.now();
    if (PublicOnlineCountCache.expiresAt > now) {
        return PublicOnlineCountCache.value;
    }
    let value = 0;
    try {
        const rows = await getPresenceRowsSnapshot();
        const seenUsers = new Set();
        for (let i = rows.length - 1; i >= 0; i -= 1) {
            const u = rows[i];
            if (!u || u.s) {
                continue;
            }
            const ident = getPresenceIdentityKey(u);
            if (!ident || seenUsers.has(ident)) {
                continue;
            }
            seenUsers.add(ident);
            value += 1;
        }
    } catch (error) {
        value = filteredArray(online, "s", false).length;
    }
    PublicOnlineCountCache = {
        value: value,
        expiresAt: now + ONLINE_COUNT_CACHE_TTL_MS
    };
    return value;
}

function getOrCreateHomeBase(cacheKey, loader) {
    const cachedBase = getHomeRenderCache(cacheKey);
    if (cachedBase && cachedBase.fresh) {
        return Promise.resolve({ data: cachedBase.data, cacheHit: true, staleServed: false });
    }
    if (cachedBase && cachedBase.stale) {
        const inflightStale = HomePageBaseInflight.get(cacheKey);
        if (!inflightStale) {
            const stalePromise = Promise.resolve()
                .then(loader)
                .then(function (data) {
                    setHomeRenderCache(cacheKey, data);
                    return data;
                })
                .finally(function () {
                    HomePageBaseInflight.delete(cacheKey);
                });
            HomePageBaseInflight.set(cacheKey, stalePromise);
        }
        return Promise.resolve({ data: cachedBase.data, cacheHit: true, staleServed: true });
    }
    const inflight = HomePageBaseInflight.get(cacheKey);
    if (inflight) {
        return inflight.then(function (data) {
            return { data: data, cacheHit: false, shared: true, staleServed: false };
        });
    }
    const promise = Promise.resolve()
        .then(loader)
        .then(function (data) {
            setHomeRenderCache(cacheKey, data);
            return data;
        })
        .finally(function () {
            HomePageBaseInflight.delete(cacheKey);
        });
    HomePageBaseInflight.set(cacheKey, promise);
    return promise.then(function (data) {
        return { data: data, cacheHit: false, shared: false, staleServed: false };
    });
}

function getOrCreateHomeHtml(cacheKey, renderFn) {
    const cachedHtml = getHomeHtmlCache(cacheKey);
    if (cachedHtml && cachedHtml.fresh) {
        return Promise.resolve({ html: cachedHtml.html, cacheHit: true, staleServed: false });
    }
    if (cachedHtml && cachedHtml.stale) {
        const inflightStale = HomePageHtmlInflight.get(cacheKey);
        if (!inflightStale) {
            const stalePromise = Promise.resolve()
                .then(renderFn)
                .then(function (html) {
                    setHomeHtmlCache(cacheKey, html);
                    return html;
                })
                .finally(function () {
                    HomePageHtmlInflight.delete(cacheKey);
                });
            HomePageHtmlInflight.set(cacheKey, stalePromise);
        }
        return Promise.resolve({ html: cachedHtml.html, cacheHit: true, staleServed: true });
    }
    const inflight = HomePageHtmlInflight.get(cacheKey);
    if (inflight) {
        return inflight.then(function (html) {
            return { html: html, cacheHit: false, shared: true, staleServed: false };
        });
    }
    const promise = Promise.resolve()
        .then(renderFn)
        .then(function (html) {
            setHomeHtmlCache(cacheKey, html);
            return html;
        })
        .finally(function () {
            HomePageHtmlInflight.delete(cacheKey);
        });
    HomePageHtmlInflight.set(cacheKey, promise);
    return promise.then(function (html) {
        return { html: html, cacheHit: false, shared: false, staleServed: false };
    });
}

function createHomePerfTrace(req) {
    if (!Config.HomePerfTrace) {
        return null;
    }
    const startedAt = process.hrtime.bigint();
    const marks = [];
    function nowMs() {
        return Number(process.hrtime.bigint() - startedAt) / 1e6;
    }
    return {
        mark: function (label, extra) {
            marks.push({
                label: label,
                t: nowMs().toFixed(2),
                extra: extra || ""
            });
        },
        flush: function (statusCode) {
            const totalMs = nowMs().toFixed(2);
            const compactMarks = marks.map(function (entry) {
                return entry.label + "=" + entry.t + "ms" + (entry.extra ? "(" + entry.extra + ")" : "");
            }).join(" | ");
            console.log("[HOME-PERF]", req.hostname, req.originalUrl || "/", "status=" + String(statusCode || 200), "total=" + totalMs + "ms", compactMarks);
        }
    };
}

app.get("/healthz", function (req, res) {
    res.set("Cache-Control", "no-store");
    res.status(200).json({
        ok: true,
        service: "alhawia",
        status: "up",
        ts: Date.now()
    });
});

app.get("/readyz", function (req, res) {
    const startedAt = Date.now();
    db.get("SELECT 1 AS ok").then(function () {
        res.set("Cache-Control", "no-store");
        res.status(200).json({
            ok: true,
            service: "alhawia",
            status: "ready",
            db: "up",
            latencyMs: Date.now() - startedAt,
            ts: Date.now()
        });
    }).catch(function (err) {
        console.log("[READYZ] database check failed", err && err.message ? err.message : err);
        res.set("Cache-Control", "no-store");
        res.status(503).json({
            ok: false,
            service: "alhawia",
            status: "degraded",
            db: "down",
            latencyMs: Date.now() - startedAt,
            ts: Date.now()
        });
    });
});

app.get("/", async function (req, res) {
    const perf = createHomePerfTrace(req);
    try {
        function sendPageNotFound() {
            if (perf) {
                perf.mark("not-found");
                perf.flush(404);
            }
            if (res.headersSent) {
                return;
            }
            res.set("Content-Type", "text/html");
            res.status(404).write("<h4>Page Not Found 404</h4>");
            res.end();
        }

        function sendServerError(message, error) {
            if (perf) {
                perf.mark("server-error", message);
                perf.flush(500);
            }
            if (error) {
                console.log(message, error);
            } else {
                console.log(message);
            }
            if (!res.headersSent) {
                res.status(500).send(message);
            }
        }

        hostname = req.hostname;
        ensureDefaultHostRecord(hostname);
        if (perf) {
            perf.mark("host-check");
        }
    
        if (!Array.isArray(ListHost)) {
            return sendPageNotFound();
        }

        const isdmoin = ListHost.findIndex((x) => x && x.hostname && x.hostname.includes(req.hostname));
        if (isdmoin != -1) {
            const settingId = ListHost[isdmoin].setting;
            const cacheKey = String(settingId || 1);
            const publicOnlineCount = await getPublicOnlineCount();
            const htmlCacheKey = req.hostname + "|" + cacheKey + "|online:" + publicOnlineCount;
            getOrCreateHomeBase(cacheKey, function () {
                if (perf) {
                    perf.mark("render-cache-miss", cacheKey);
                }
                return SettingRepo.getById(settingId).then((isdres) => {
                    if (perf) {
                        perf.mark("settings-loaded");
                    }
                    if (!isdres) {
                        throw new Error("PAGE_NOT_FOUND");
                    }

                    let SiteSettings;
                    try {
                        SiteSettings = JSON.parse(isdres.site);
                        if (perf) {
                            perf.mark("settings-parsed");
                        }
                    } catch (error) {
                        throw new Error("INVALID_SITE_SETTINGS_JSON");
                    }

                    if (!SiteSettings || !SiteSettings["siteScript"]) {
                        throw new Error("SITE_SCRIPT_SETTING_MISSING");
                    }

                    return new Promise((resolve, reject) => {
                        getSiteScriptJson(SiteSettings["siteScript"], function (scriptErr, array) {
                            if (perf) {
                                perf.mark("site-script-loaded");
                            }
                            if (scriptErr || !array) {
                                reject(scriptErr || new Error("SITE_SCRIPT_FILE_MISSING"));
                                return;
                            }
                            Promise.all([
                                OwnerRepo.getById(1),
                                SiteRepo.getById(settingId)
                            ]).then(function (values) {
                                const own = values[0];
                                const issi = values[1];
                                if (perf) {
                                    perf.mark("owner-loaded");
                                    perf.mark("site-loaded");
                                }
                                if (!own) {
                                    reject(new Error("OWNER_SETTINGS_MISSING"));
                                    return;
                                }
                                if (!issi) {
                                    reject(new Error("SITE_RECORD_MISSING"));
                                    return;
                                }
                                resolve({
                                    title: array["title"] || "",
                                    logo: "/site/" + issi.logo,
                                    banner: "/site/" + issi.banner,
                                    micProvider: normalizeMicProviderSetting(SiteSettings["micprovider"]),
                                    roomMessageTheme: normalizeRoomMessageThemeSetting(SiteSettings["roomMessageTheme"]),
                                    dailyRoomUrl: Config.DailyRoomUrl || "",
                                    jitsiMeetingUrl: Config.JitsiMeetingUrl || "",
                                    liveKitWsUrl: Config.LiveKitWsUrl || "wss://group-z3b4iud3.livekit.cloud",
                                    liveKitToken: isLikelyJwt(Config.LiveKitToken) ? Config.LiveKitToken : "",
                                    liveKitRoomName: Config.LiveKitRoomName || "",
                                    rtcIceServers: Array.isArray(Config.RtcIceServers) ? Config.RtcIceServers : [],
                                    namehost: "",
                                    colors: {
                                        hicolor: SiteSettings["background"],
                                        bgcolor: SiteSettings["bg"],
                                        btcolor: SiteSettings["buttons"]
                                    },
                                    ifbanner: own.isbanner,
                                    script: String(array["settscr"] || ""),
                                    head: String(array["setthead"] || ""),
                                    description: array["settdescription"] || "",
                                    keywords: array["settkeywords"] || "",
                                    istite: array["name"] || ""
                                });
                            }).catch(reject);
                        });
                    });
                });
            }).then(function (baseResult) {
                if (perf) {
                    perf.mark(baseResult.cacheHit ? "render-cache-hit" : (baseResult.shared ? "render-cache-shared" : "render-cache-built"), cacheKey);
                }
                return getOrCreateHomeHtml(htmlCacheKey, async function () {
                    if (perf) {
                        perf.mark("html-cache-miss", htmlCacheKey);
                    }
                    const renderData = await buildHomeRenderData(baseResult.data);
                    return new Promise(function (resolve, reject) {
                        res.render("index", renderData, function (err, html) {
                            if (err) {
                                reject(err);
                                return;
                            }
                            resolve(html);
                        });
                    });
                });
            }).then(function (htmlResult) {
                if (perf) {
                    perf.mark(htmlResult.cacheHit ? "html-cache-hit" : (htmlResult.shared ? "html-cache-shared" : "html-cache-built"), htmlCacheKey);
                    perf.mark("render-done");
                    perf.flush(200);
                }
                if (!res.headersSent) {
                    setHomeDocumentCacheHeaders(res);
                    res.status(200).send(htmlResult.html);
                }
            }).catch((error) => {
                if (error && error.message === "PAGE_NOT_FOUND") {
                    sendPageNotFound();
                    return;
                }
                if (error && error.message === "INVALID_SITE_SETTINGS_JSON") {
                    sendServerError("Invalid site settings JSON", error);
                    return;
                }
                if (error && error.message === "SITE_SCRIPT_SETTING_MISSING") {
                    sendServerError("Site script setting missing");
                    return;
                }
                if (error && (error.message === "SITE_SCRIPT_FILE_MISSING" || error.code === "ENOENT")) {
                    sendServerError("Site script file missing", error);
                    return;
                }
                if (error && error.message === "OWNER_SETTINGS_MISSING") {
                    sendServerError("Owner settings missing");
                    return;
                }
                if (error && error.message === "SITE_RECORD_MISSING") {
                    sendServerError("Site record missing");
                    return;
                }
                if (error && error.message === "Render error") {
                    sendServerError("Render error", error);
                    return;
                }
                if (error && error.message) {
                    if (String(error.message).indexOf("index render failed") !== -1) {
                        sendServerError("Render error", error);
                        return;
                    }
                }
                if (error && error.name) {
                    sendServerError("Home route failed", error);
                    return;
                }
                sendServerError("Unknown home route error", error);
            });
        } else {
            sendPageNotFound();
        }
    } catch (error) {
       console.log(error) ;
       if (perf) {
            perf.mark("catch", error && error.message ? error.message : "unknown");
            perf.flush(500);
       }
       if (!res.headersSent) {
            res.status(500).send("Internal Server Error");
       }
    }
   
});

function updtaed(data) {
    try {
        if (data) {
            if (UserInfo[data.id]) {
                UserInfo[data.id].rank = data.power;
                UserInfo[data.id].power = data.power;
                UserInfo[data.id].meta_ts = Date.now();
                const mypower = ShowPowers.findIndex((x) => x.name == data.power);
                if (mypower != -1) {
                    io.to(data.id).emit("msg", { cmd: "power", data: ShowPowers[mypower] });
                } else {
                    io.to(data.id).emit("msg", { cmd: "power", data: Config.PowerNon });
                };
                const inme = online.findIndex((x) => x.id == data.id);
                if (inme != -1) {
                    online[inme].power = data.power.split("<").join("&#x3C;");
                    online[inme].meta_ts = UserInfo[data.id].meta_ts;
                    broadcastUserUpdateAllMembers(online[inme]);
                }
                patchDistributedUserSessionMeta(data.id, {
                    rank: data.power,
                    power: data.power
                }).catch(() => {});
            }
        }
    } catch (error) {
       console.log(error) ;
    }
  
}


async function UserDisconnect(data) {
    try {
        const issou = isUserEntred.findIndex((x) => x.id == data.id)
        if (issou != -1) {
            isUserEntred.splice(isUserEntred.findIndex((v) => v.id == data.id), 1);
        };
        var userData = UserInfo[data.id];
        if (typeof userData !== "undefined") {
            const previousRoomId = String(userData.idroom || "");
            tracePresence("UserDisconnect:start", userData, { state: data.state, socketId: data.id });
            if (userData.username.toLowerCase().trim() != AccountUserName.toLowerCase().trim()) {
                if (VerStealthPanel(userData.rank) && userData.stealth) {
                } else {
                    if (userData.logout == false && userData.ismsg == false && userData.idroom) {
                        io.to(userData.idroom).emit("msg", {
                            cmd: "msg",
                            data: {
                                bg: userData.bg,
                                class: "hmsg",
                                id: data.id,
                                uid: data.id,
                                topic: userData.topic,
                                msg: "( هذا المستخدم قد غادر الدردشه )",
                                roomid: userData.idroom,
                                pic: userData.pic,
                            }
                        });
                    }
                };
            };
    
            if (userData.uid && userData.islogin == "عضو" && data.state != 3) {
                UsersRepo.updateSeenOnly({ lastssen: new Date().getTime(), ip: userData.ip, fp: userData.fp, uid: userData.uid });
            }
            if (userData.uid && userData.islogin == "عضو") {
                UsersRepo.updatelike({ evaluation: userData.evaluation, rep: userData.rep, uid: userData.uid });
            };
            const isrooma = roomslists.findIndex((x) => x.id == userData.idroom);
            if (isrooma != -1) {
                if (roomslists[isrooma].broadcast) {
                    if (await clearUserMicSlots(userData.idroom, data.id)) {
                        io.to(userData.idroom).emit("broadcasting", { cmd: "rleave", user: data.id, roomid: userData.idroom });
                        await emitRoomMicStateToRoom(userData.idroom);
                    }
                };
            };
            // io.to(userData.idroom).emit("tyoff", { id: userData.id });
    
            // socket.leave(userData.idroom);
    
            emitUserRoomUpdate(data.id, null);
            queueRoomCountsBroadcast();
            await emitRoomListenerCountToRoom(previousRoomId);
    
            const indexue = UserEntre.findIndex((x) => x == data.id);
            if (indexue != -1) {
                UserEntre.splice(UserEntre.indexOf(data.id), 1);
            };
    
            const indexuea = ListIP.findIndex((x) => x == userData.ip);
            if (indexuea != -1) {
                ListIP.splice(ListIP.indexOf(userData.ip), 1);
            };
    
            setTimeout(function () {
                if (Offline && userData.uid && userData.islogin == "عضو" && !userData.s && data.state == 1) {
                    const isoffonline = online.findIndex((v) => v.id == data.id);
                    if (isoffonline != -1) {
                        online[isoffonline].stat = 3;
                        online[isoffonline].time = null;
                        online[isoffonline].roomid = null;
                        online[isoffonline].offline = true;
                        userData.idroom = null;
                        userData.stat = 3;
                        userData.offline = true;
                        patchDistributedUserSessionMeta(data.id, {
                            roomid: null,
                            stat: 3,
                            offline: true
                        }).catch(() => {});
                        upsertDistributedPinnedPresence(online[isoffonline]).catch(() => {});
                        tracePresence("UserDisconnect:pinned-offline", online[isoffonline], { state: data.state });
                        broadcastUserUpdateAllMembers(online[isoffonline]);
                        markPresenceDirty();
                        queueRoomCountsBroadcast();
                    }
                } else {
                    tracePresence("UserDisconnect:remove", userData, { state: data.state });
                    online.splice(online.findIndex((v) => v.id == data.id), 1);
                    io.emit("msg", { cmd: "u-", data: data.id });
                    markPresenceDirty();
                    PublicOnlineCountCache = { expiresAt: 0, value: 0 };
                    deleteDistributedPinnedPresence(data.id).catch(() => {});
                    clearSocketUserSessionMeta(data.id).catch(() => {});
                    if (userData.islogin == "بوت") {
                        deleteDistributedVirtualPresence(data.id).catch(() => {});
                        sharedStateDel("user_session", data.id).catch(() => {});
                    }
                    delete UserInfo[data.id];
                    queueRoomCountsBroadcast();
                };
            }, 200);
        };
    } catch (error) {
       console.log(error) ;
    }

};

function ektisara(data) {
    if (data === undefined || data === null) {
        return "";
    }
    data = String(data);
    const cached = getCachedExpandedMessageResult(data);
    if (cached != null) {
        return cached;
    }
    if (data.includes('/:')) {
        return cacheExpandedMessageResult(data, "");
    }
    const activeNoLetterRules = Array.isArray(noletter) ? noletter : [];
    const isdone = activeNoLetterRules.findIndex((x) => data.includes(x.v) && x.path == "amsgs");
    const noletter2 = activeNoLetterRules.findIndex((x) => data.search(x.v) != -1 && x.path == "bmsgs");
    if (noletter2 != -1 && isdone == -1) {
        return cacheExpandedMessageResult(data, "");
    }
    return cacheExpandedMessageResult(data, replaceEktisar(data));
}

function getWallLikeNumber(key, fallback) {
    const raw = walllikes && walllikes[key] != null ? walllikes[key] : fallback;
    const parsed = parseInt(raw, 10);
    if (!Number.isFinite(parsed)) {
        return fallback;
    }
    return parsed;
}

function emitLengthLimitNotice(socket, key) {
    const labels = {
        lengthMsgRoom: "عدد احرف الرسالة المسموح بها في العام",
        lengthMsgPm: "عدد احرف الرسالة المسموح بها في الخاص",
        lengthMsgBc: "عدد احرف الرسالة المسموح بها في الحائط",
    };
    const limit = getWallLikeNumber(key, 0);
    socket.emit("msg", {
        cmd: "not",
        data: {
            topic: "",
            force: 1,
            msg: (labels[key] || "عدد الاحرف المسموح بها") + " " + limit,
            user: "",
        },
    });
}

app.get("/cp.nd", function (req, res) {
    try {
        UsersRepo.getByToken(req.query["token"]).then(function (data) {
            if (data && VerAdminPanel(data.power)) {
                const MyCpA = ShowPowers.findIndex((x) => x.name == data.power);
                if (req.query.cmd == "setpower") {
                    if (MyCpA != -1) {
                        if (!ShowPowers[MyCpA].setpower) {
                            res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                            return;
                        }
                    }
    
                    if (req.query["power"] == "chatmaster" && data.power != "Hide" && data.power != "ispower") {
                        res.end(JSON.stringify({ err: true, msg: "هذه الترقية خاصة" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                        if (uid) {
                            if (VerPower({ to: data.power, me: uid.power }) && VerPower({ to: data.power, me: req.query["power"] })) {
                                UsersRepo.updatePower({ power: req.query["power"], idreg: req.query["id"] }).then((drlg) => {
                                    if (drlg) {
                                        SubRepo.createTable().then((table) => {
                                            if (table) {
                                                UsersRepo.getById(req.query["id"]).then((isu) => {
                                                    if (isu) {
                                                        SubRepo.getByIdU(req.query["id"]).then((isres) => {
                                                            if (isres) {
                                                                SubRepo.update({
                                                                    sub: req.query["power"],
                                                                    timefinish: addDays(req.query["days"]),
                                                                    timestart: new Date().getTime().toFixed(),
                                                                    timeis: req.query["days"],
                                                                    iduser: req.query["id"],
                                                                }).then((isres) => {
                                                                    if (isres) {
                                                                        if (!req.query["power"]) {
                                                                            res.end(JSON.stringify({ err: false, msg: "تم تنزيل رتبة المستخدم" }));
                                                                            UploadUser({ id: isu.id, power: req.query["power"] });
                                                                            savestate({ state: "تعديل صلاحية", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + isu.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                        } else {
                                                                            res.end(JSON.stringify({ err: false, msg: "تم ترقية هذا المستخدم بنجاح" }));
                                                                            savestate({ state: "تعديل صلاحية", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + isu.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                            UploadUser({ id: isu.id, power: req.query["power"] });
                                                                        }
                                                                    }
                                                                });
                                                            } else {
                                                                SubRepo.create({
                                                                    iduser: req.query["id"],
                                                                    sub: req.query["power"],
                                                                    topic: isu.username,
                                                                    topic1: isu.topic,
                                                                    timefinish: addDays(req.query["days"]),
                                                                    timestart: new Date().getTime().toFixed(),
                                                                    timeis: req.query["days"],
                                                                }).then((subdone) => {
                                                                    if (subdone) {
                                                                        res.end(JSON.stringify({ err: false, msg: "تم ترقية هذا المستخدم بنجاح" }));
                                                                        UploadUser({ id: isu.id, power: req.query["power"] });
                                                                        savestate({ state: "تعديل صلاحية", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + isu.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                    }
                                                                });
                                                            }
                                                        });
                                                    }
                                                });
                                            }
                                        });
                                    }
                                });
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                            }
                        } else {
                            res.end(JSON.stringify({ err: false, msg: "تم ترقية هذا الزائر بنجاح" }));
                        }
                    });
                }
            }
        });
    } catch (error) {
       console.log(error) ;
    }
 
});

app.get("/cp/cp.nd", function (req, res) {
    try {
        UsersRepo.getByToken(req.query["token"]).then(function (data) {
            if (data && VerAdminPanel(data.power)) {
                const MyCpA = ShowPowers.findIndex((x) => x.name == data.power);
                if (req.query.cmd == "agent_wallet_dashboard") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    getAgentWalletDashboardSnapshot().then((snapshot) => {
                        res.end(JSON.stringify({ err: false, data: snapshot }));
                    }).catch((err) => {
                        console.log(err);
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحميل بيانات الشحن" }));
                    });
                } else if (req.query.cmd == "master_wallet_adjust") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    adjustSiteMasterWalletAtomic(data, req.query.amount, req.query.direction, req.query.note).then((result) => {
                        savestate({
                            state: req.query.direction === "subtract" ? "خصم من الرصيد الرئيسي" : "إضافة إلى الرصيد الرئيسي",
                            topic: data.topic,
                            topic1: String(req.query.amount || 0) + " coin",
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({
                            err: false,
                            msg: req.query.direction === "subtract" ? "تم خصم الرصيد بنجاح" : "تمت إضافة الرصيد بنجاح",
                            data: result
                        }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "MASTER_WALLET_INSUFFICIENT") {
                            res.end(JSON.stringify({ err: true, msg: "رصيد المحفظة الرئيسية غير كاف" }));
                            return;
                        }
                        if (err && err.code === "MASTER_AMOUNT_REQUIRED") {
                            res.end(JSON.stringify({ err: true, msg: "كمية الرصيد غير صالحة" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر تعديل الرصيد الرئيسي" }));
                    });
                } else if (req.query.cmd == "agent_wallet_create") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    let payload = null;
                    try {
                        payload = JSON.parse(req.query.data || "{}");
                    } catch (e) {
                        payload = null;
                    }
                    if (!payload || typeof payload !== "object") {
                        res.end(JSON.stringify({ err: true, msg: "بيانات الوكيل غير صالحة" }));
                        return;
                    }
                    createAgentWithWalletAtomic(data, payload).then((agentRow) => {
                        savestate({
                            state: "إضافة وكيل شحن",
                            topic: data.topic,
                            topic1: String(agentRow && agentRow.name ? agentRow.name : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم إنشاء الوكيل بنجاح", data: agentRow }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "AGENT_NAME_REQUIRED") {
                            res.end(JSON.stringify({ err: true, msg: "اسم الوكيل مطلوب" }));
                            return;
                        }
                        if (err && err.code === "AGENT_USERNAME_INVALID") {
                            res.end(JSON.stringify({ err: true, msg: "اسم مستخدم الوكيل غير صالح" }));
                            return;
                        }
                        if (err && err.code === "AGENT_PASSWORD_INVALID") {
                            res.end(JSON.stringify({ err: true, msg: "كلمة مرور الوكيل يجب أن تكون 4 أحرف على الأقل" }));
                            return;
                        }
                        if (err && err.code === "AGENT_USERNAME_EXISTS") {
                            res.end(JSON.stringify({ err: true, msg: "اسم مستخدم الوكيل مستخدم بالفعل" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر إنشاء الوكيل" }));
                    });
                } else if (req.query.cmd == "agent_wallet_commission_save") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    updateAgentCommissionAtomic(data, req.query.id, req.query.commission_type, req.query.commission_value).then((agentRow) => {
                        savestate({
                            state: "تعديل عمولة وكيل",
                            topic: data.topic,
                            topic1: String(agentRow && agentRow.name ? agentRow.name : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم تحديث عمولة الوكيل", data: agentRow }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "AGENT_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "الوكيل غير موجود" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحديث عمولة الوكيل" }));
                    });
                } else if (req.query.cmd == "agent_wallet_toggle") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    updateAgentStatusAtomic(data, req.query.id, req.query.status).then((agentRow) => {
                        savestate({
                            state: "تغيير حالة وكيل شحن",
                            topic: data.topic,
                            topic1: String(agentRow && agentRow.name ? agentRow.name : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم تحديث حالة الوكيل", data: agentRow }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "AGENT_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "الوكيل غير موجود" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحديث حالة الوكيل" }));
                    });
                } else if (req.query.cmd == "owner_agent_transfer") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    let payload = null;
                    try {
                        payload = JSON.parse(req.query.data || "{}");
                    } catch (e) {
                        payload = null;
                    }
                    if (!payload || typeof payload !== "object") {
                        res.end(JSON.stringify({ err: true, msg: "بيانات التحويل غير صالحة" }));
                        return;
                    }
                    transferSiteMasterWalletToAgentAtomic(data, payload).then((result) => {
                        savestate({
                            state: "تحويل رصيد إلى وكيل",
                            topic: data.topic,
                            topic1: String(result.agentName || "") + " / " + String(payload.coins_amount || 0) + " coin",
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم تحويل الرصيد إلى الوكيل", data: result }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "MASTER_WALLET_INSUFFICIENT") {
                            res.end(JSON.stringify({ err: true, msg: "رصيد المحفظة الرئيسية غير كاف" }));
                            return;
                        }
                        if (err && err.code === "AGENT_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "الوكيل غير موجود" }));
                            return;
                        }
                        if (err && err.code === "TRANSFER_AMOUNT_REQUIRED") {
                            res.end(JSON.stringify({ err: true, msg: "كمية التحويل غير صالحة" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحويل الرصيد إلى الوكيل" }));
                    });
                } else if (req.query.cmd == "topup_package_save") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    let payload = null;
                    try {
                        payload = JSON.parse(req.query.data || "{}");
                    } catch (e) {
                        payload = null;
                    }
                    if (!payload || typeof payload !== "object") {
                        res.end(JSON.stringify({ err: true, msg: "بيانات الباقة غير صالحة" }));
                        return;
                    }
                    saveCoinPackageAtomic(data, payload).then((packageRow) => {
                        savestate({
                            state: payload && payload.id ? "تعديل باقة شحن" : "إضافة باقة شحن",
                            topic: data.topic,
                            topic1: String(packageRow && packageRow.title ? packageRow.title : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم حفظ الباقة بنجاح", data: packageRow }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "TOPUP_PACKAGE_TITLE_REQUIRED") {
                            res.end(JSON.stringify({ err: true, msg: "اسم الباقة مطلوب" }));
                            return;
                        }
                        if (err && err.code === "TOPUP_PACKAGE_COINS_REQUIRED") {
                            res.end(JSON.stringify({ err: true, msg: "عدد الكوينز غير صالح" }));
                            return;
                        }
                        if (err && err.code === "TOPUP_PACKAGE_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "الباقة غير موجودة" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر حفظ الباقة" }));
                    });
                } else if (req.query.cmd == "topup_package_toggle") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    updateCoinPackageStatusAtomic(data, req.query.id, req.query.active).then((packageRow) => {
                        savestate({
                            state: packageRow && packageRow.is_active ? "تفعيل باقة شحن" : "إيقاف باقة شحن",
                            topic: data.topic,
                            topic1: String(packageRow && packageRow.title ? packageRow.title : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم تحديث حالة الباقة", data: packageRow }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "TOPUP_PACKAGE_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "الباقة غير موجودة" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحديث حالة الباقة" }));
                    });
                } else if (req.query.cmd == "topup_order_approve") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    approveTopupOrderAtomic(data, req.query.id, req.query.note).then((result) => {
                        applyCoinsToOnlineUser(result.userRow, result.userAfter);
                        emitTopupUserNotification(result.userRow, "تم اعتماد طلب الشحن رقم " + String(result.order.order_no || ""), result.userAfter);
                        savestate({
                            state: "اعتماد طلب شحن",
                            topic: data.topic,
                            topic1: String(result.order && result.order.order_no ? result.order.order_no : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم اعتماد طلب الشحن", data: result.order }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "TOPUP_ORDER_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "طلب الشحن غير موجود" }));
                            return;
                        }
                        if (err && err.code === "TOPUP_ORDER_NOT_PENDING") {
                            res.end(JSON.stringify({ err: true, msg: "طلب الشحن لم يعد بانتظار الاعتماد" }));
                            return;
                        }
                        if (err && err.code === "AGENT_WALLET_INSUFFICIENT") {
                            res.end(JSON.stringify({ err: true, msg: "رصيد الوكيل غير كاف لاعتماد هذا الطلب" }));
                            return;
                        }
                        if (err && err.code === "TOPUP_USER_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "المستخدم المرتبط بالطلب غير موجود" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر اعتماد طلب الشحن" }));
                    });
                } else if (req.query.cmd == "topup_order_reject") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    rejectTopupOrderAtomic(data, req.query.id, req.query.reason).then((result) => {
                        emitTopupUserNotification(result.userRow, "تم رفض طلب الشحن رقم " + String(result.order.order_no || "") + (result.order.reject_reason ? (" | " + result.order.reject_reason) : ""), null);
                        savestate({
                            state: "رفض طلب شحن",
                            topic: data.topic,
                            topic1: String(result.order && result.order.order_no ? result.order.order_no : ""),
                            room: "",
                            ip: data.ip,
                            time: Date.now()
                        });
                        res.end(JSON.stringify({ err: false, msg: "تم رفض طلب الشحن", data: result.order }));
                    }).catch((err) => {
                        console.log(err);
                        if (err && err.code === "TOPUP_ORDER_NOT_FOUND") {
                            res.end(JSON.stringify({ err: true, msg: "طلب الشحن غير موجود" }));
                            return;
                        }
                        if (err && err.code === "TOPUP_ORDER_NOT_PENDING") {
                            res.end(JSON.stringify({ err: true, msg: "طلب الشحن لم يعد بانتظار الاعتماد" }));
                            return;
                        }
                        res.end(JSON.stringify({ err: true, msg: "تعذر رفض طلب الشحن" }));
                    });
                } else if (req.query.cmd == "addico") {
                    if (MyCpA != -1) {
                        if (!ShowPowers[MyCpA].owner) {
                            res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                            return;
                        }
                    }
                    if (req.query.tar == "sico") {
                        sicos.push(req.query.pid);
                        SettingRepo.updateSico({ sico: JSON.stringify(sicos), id: 1 });
                        io.emit("msg", { cmd: "sicos", data: sicos });
                        savestate({ state: "إظافة بنر", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    } 
                    
                    else if (req.query.tar == "them") {
                        them3.push(req.query.pid);
                        io.emit("msg", { cmd: "sicos", data: sicos });
                        io.emit("msg", { cmd: "them", data: them3 });
                        io.emit("msg", { cmd: "cover", data: cover3 });
                        io.emit("msg", { cmd: "dro3", data: dro3s });
                        SettingRepo.updatethem({ them: JSON.stringify(them3), id: 1 });
                        savestate({ state: "إظافة ثيم", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    } 
                    else if (req.query.tar == "cover") {
                        cover3.push(req.query.pid);
                        io.emit("msg", { cmd: "sicos", data: sicos });
                        io.emit("msg", { cmd: "them", data: them3 });
                        io.emit("msg", { cmd: "cover", data: cover3 });
                        io.emit("msg", { cmd: "dro3", data: dro3s });
                        SettingRepo.updatecover({ cover: JSON.stringify(cover3), id: 1 });
                        savestate({ state: "إظافة  اطار للصورة", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    } 
                    else if (req.query.tar == "dro3") {
                        dro3s.push(req.query.pid);
                        io.emit("msg", { cmd: "sicos", data: sicos });
                        io.emit("msg", { cmd: "dro3", data: dro3s });
                        io.emit("msg", { cmd: "them", data: them3 });
                        io.emit("msg", { cmd: "cover", data: cover3 });
                        SettingRepo.updateDro3({ dro3: JSON.stringify(dro3s), id: 1 });
                        savestate({ state: "إظافة هدية", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    } 
                    
                    else if (req.query.tar == "emo") {
                        emos.push(req.query.pid);
                        io.emit("msg", { cmd: "emos", data: emos });
                        SettingRepo.updateEmo({ emo: JSON.stringify(emos), id: 1 });
                        savestate({ state: "إظافة فيس ", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    } else if (req.query.tar == "logo") {
                        SiteRepo.getById(req.query.hs).then(function (own) {
                            if (own) {
                                /*fs.unlink("uploads/site/" + own.logo, (err) => {
                                    if (err) {
                                        console.error(err);
                                        return;
                                    }
                                });*/
                                SiteRepo.updateBannerLogo({ img: req.query.pid, state: 'logo', id: req.query.hs });
                                OwnerList();
                            };
                        });
                    } else if (req.query.tar == "banner") {
                        SiteRepo.getById(req.query.hs).then(function (own) {
                            if (own) {
                                /*fs.unlink("uploads/site/" + own.banner, (err) => {
                                    if (err) {
                                        console.error(err);
                                        return;
                                    }
                                });*/
                                SiteRepo.updateBannerLogo({ img: req.query.pid, state: 'banner', id: req.query.hs });
                                OwnerList();
                            };
                        });
                    };
                    res.end(JSON.stringify({ err: false, msg: req.query.tar + "/" + req.query.pid }));
                } else if (req.query.cmd == "entry_slide_get") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    res.end(JSON.stringify({ err: false, data: getEntrySlideAdminPayload() }));
                } else if (req.query.cmd == "entry_slide_del") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const fileName = String(req.query.file || "").trim();
                    if (!fileName) {
                        res.end(JSON.stringify({ err: true, msg: "اسم الصورة مطلوب" }));
                        return;
                    }
                    if (!removeEntrySlideFile(fileName)) {
                        res.end(JSON.stringify({ err: true, msg: "الصورة غير موجودة أو تعذر حذفها" }));
                        return;
                    }
                    refreshSiteCacheAfterAssetChange({ by: data.username, ip: data.ip }).then(function () {
                        savestate({ state: "حذف صورة وضع الابتوب", topic: data.topic, topic1: fileName, room: "", ip: data.ip, time: new Date().getTime() });
                        res.end(JSON.stringify({ err: false, msg: "تم حذف الصورة" }));
                    }).catch(function () {
                        res.end(JSON.stringify({ err: false, msg: "تم حذف الصورة" }));
                    });
                } else if (req.query.cmd == "gifts_git_get") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    res.end(JSON.stringify({ err: false, msg: GiftsGit }));
                } else if (req.query.cmd == "gift_git_add") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const file = String(req.query.pid || "").trim();
                    const coin = Math.max(1, parseInt(req.query.coin, 10) || 1);
                    if (!file) {
                        res.end(JSON.stringify({ err: true, msg: "ملف الهدية مطلوب" }));
                        return;
                    }
                    const giftItem = {
                        id: stringGen(8) + Date.now(),
                        file: file,
                        coin: coin,
                    };
                    GiftsGit.unshift(giftItem);
                    GiftsGit = normalizeGiftsGit(GiftsGit);
                    rebuildGiftsGitIndex();
                    SettingRepo.updateGiftsGit({ gifts_git: JSON.stringify(GiftsGit), id: 1 });
                    io.emit("msg", { cmd: "gifts_git", data: GiftsGit });
                    savestate({ state: "إضافة هدية git", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    res.end(JSON.stringify({ err: false, msg: giftItem }));
                } else if (req.query.cmd == "gift_git_del") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const id = String(req.query.id || "").trim();
                    const idx = GiftsGit.findIndex((x) => x && String(x.id || "") === id);
                    if (idx === -1) {
                        res.end(JSON.stringify({ err: true, msg: "العنصر غير موجود" }));
                        return;
                    }
                    const removed = GiftsGit[idx];
                    GiftsGit.splice(idx, 1);
                    GiftsGit = normalizeGiftsGit(GiftsGit);
                    rebuildGiftsGitIndex();
                    try {
                        fs.unlinkSync("uploads/gifts_git/" + removed.file);
                    } catch (e) {}
                    SettingRepo.updateGiftsGit({ gifts_git: JSON.stringify(GiftsGit), id: 1 });
                    io.emit("msg", { cmd: "gifts_git", data: GiftsGit });
                    savestate({ state: "حذف هدية git", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    res.end(JSON.stringify({ err: false, msg: removed }));
                } else if (req.query.cmd == "gift_git_coin") {
                    if (MyCpA != -1 && !ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const id = String(req.query.id || "").trim();
                    const coin = Math.max(1, parseInt(req.query.coin, 10) || 1);
                    const idx = GiftsGit.findIndex((x) => x && String(x.id || "") === id);
                    if (idx === -1) {
                        res.end(JSON.stringify({ err: true, msg: "العنصر غير موجود" }));
                        return;
                    }
                    GiftsGit[idx].coin = coin;
                    GiftsGit = normalizeGiftsGit(GiftsGit);
                    rebuildGiftsGitIndex();
                    SettingRepo.updateGiftsGit({ gifts_git: JSON.stringify(GiftsGit), id: 1 });
                    io.emit("msg", { cmd: "gifts_git", data: GiftsGit });
                    savestate({ state: "تعديل coin هدية git", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                    res.end(JSON.stringify({ err: false, msg: GiftsGit[idx] }));
                } else if (req.query.cmd == "likes") {
                    if (!ShowPowers[MyCpA].ulike) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const repValue = Math.max(0, parseInt(req.query["rep"], 10) || 0);
                    if (repValue > 9223372036854775807) {
                        res.end(JSON.stringify({ err: true, msg: "الحد الاقصى للايكات 9223372036854775807" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                if (uid) {
                    if (VerPower({ to: data.power, me: uid.power })) {
                        UsersRepo.updatelikeI({ rep: repValue, idreg: req.query["id"] }).then((drlg) => {
                                    if (drlg) {
                                        if (UserInfo[uid.id]) {
                                            const indexa = online.findIndex((x) => x.id == uid.id);
                                            if (indexa != -1) {
                                                online[indexa].rep = repValue;
                                                UserInfo[uid.id].rep = repValue;
                                                UserInfo[uid.id].meta_ts = Date.now();
                                                online[indexa].meta_ts = UserInfo[uid.id].meta_ts;
                                                broadcastUserUpdateAllMembers(online[indexa]);
                                            }
                                        }
                                        patchDistributedUserSessionMeta(uid.id, { rep: repValue }).catch(() => {});
                                res.end(JSON.stringify({ err: false, msg: "تم تعديل اللايكات" }));
                                savestate({ state: "تعديل لايكات", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        });
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                            }
                        }
                    });
                } else if (req.query.cmd == "pwd") {
                    if (!ShowPowers[MyCpA].mynick) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                        if (uid) {
                            if (req.query["pwd"].length >= 4) {
                                if (VerPower({ to: data.power, me: uid.power })) {
                                    UsersRepo.updatePass({ password: passwordHash.generate(req.query["pwd"]), idreg: req.query["id"] }).then((drlg) => {
                                        if (drlg) {
                                            res.end(JSON.stringify({ err: false, msg: "تم تعديل كلمة السر" }));
                                            savestate({ state: "تعديل كلمة السر", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            io.to(uid.id).emit("msg", { cmd: "alert", data: "تم تغير كلمه سر لخاصه بك" });
                                        }
                                    });
                                } else {
                                    res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                                }
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "الرجاء التاكد من كلمة المرور" }));
                            }
                        }
                    });
                } else if (req.query.cmd == "subs") {
                    if (!ShowPowers[MyCpA].subs) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    SubRepo.getAll().then((SubSh) => {
                        if (SubSh) {
                            UsersRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify({ data: SubSh, powers: ShowPowers, users: isdata }));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "setpower") {
                    if (!ShowPowers[MyCpA].setpower) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                        if (uid) {
                            if (VerPower({ to: data.power, me: uid.power }) && VerPower({ to: data.power, me: req.query["power"] })) {
                                UsersRepo.updatePower({ power: req.query["power"], idreg: req.query["id"] }).then((drlg) => {
                                    if (drlg) {
                                        SubRepo.createTable().then((table) => {
                                            if (table) {
                                                UsersRepo.getById(req.query["id"]).then((isu) => {
                                                    if (isu) {
                                                        SubRepo.getByIdU(req.query["id"]).then((isres) => {
                                                            if (isres) {
                                                                SubRepo.update({
                                                                    sub: req.query["power"],
                                                                    timefinish: addDays(req.query["days"]),
                                                                    timestart: new Date().getTime().toFixed(),
                                                                    timeis: req.query["days"],
                                                                    iduser: req.query["id"],
                                                                }).then((isres) => {
                                                                    if (isres) {
                                                                        if (!req.query["power"]) {
                                                                            res.end(JSON.stringify({ err: false, msg: "تم تنزيل رتبة المستخدم" }));
                                                                            savestate({ state: "تعديل صلاحيه", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                            UploadUser({ id: isu.id, power: req.query["power"] });
                                                                        } else {
                                                                            res.end(JSON.stringify({ err: false, msg: "تم ترقية هذا المستخدم بنجاح" }));
                                                                            savestate({ state: "تعديل صلاحيه", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                            UploadUser({ id: isu.id, power: req.query["power"] });
                                                                        }
                                                                    }
                                                                });
                                                            } else {
                                                                SubRepo.create({
                                                                    iduser: req.query["id"],
                                                                    sub: req.query["power"],
                                                                    topic: isu.username,
                                                                    topic1: isu.topic,
                                                                    timefinish: addDays(req.query["days"]),
                                                                    timestart: new Date().getTime().toFixed(),
                                                                    timeis: req.query["days"],
                                                                }).then((subdone) => {
                                                                    if (subdone) {
                                                                        res.end(JSON.stringify({ err: false, msg: "تم ترقية هذا المستخدم بنجاح" }));
                                                                        savestate({ state: "ترقية حساب", topic: data.topic, topic1: '[' + req.query["power"] + '] ' + uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                                                        UploadUser({ id: isu.id, power: req.query["power"] });
                                                                    }
                                                                });
                                                            }
                                                        });
                                                    }
                                                });
                                            }
                                        });
                                    }
                                });
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                            }
                        }
                    });
                } else if (req.query.cmd == "dellogin") {
                    if (!ShowPowers[MyCpA].edituser) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                        if (uid) {
                            if (VerPower({ to: data.power, me: uid.power })) {
    
    
                                if (UserInfo[uid.id] && UserInfo[data.id]) {
                                    if (UserInfo[uid.id].idroom) {
                                        io.to(UserInfo[uid.id].idroom).emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: uid.bg,
                                                class: "hmsg",
                                                id: uid.id,
                                                uid: uid.id,
                                                topic: uid.topic,
                                                msg: "(  تم حذف العضوية )",
                                                roomid: UserInfo[data.id].idroom,
                                                pic: uid.pic,
                                            }
                                        });
                                        UserInfo[uid.id].ismsg = true;
                                        io.to(uid.id).emit("msg", {
                                            cmd: "ev",
                                            data: 'window.onbeforeunload = null; location.href="/";',
                                        });
                                        UserDisconnect({ id: uid.id, state: 2 });
                                    };
                                };
                                setTimeout(function () {
                                    UsersRepo.delete(req.query["id"]).then((drlg) => {
                                        if (drlg) {
                                            res.end(JSON.stringify({ err: false, msg: "تم حذف العضوية" }));
                                            savestate({ state: "حذف عضويه", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            SubRepo.deleteiduser(req.query["id"]);
                                            RefreshUsers();
                                        }
                                    });
                                }, 2000);
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                            }
                        }
                    });
                } else if (req.query.cmd == "documentation") {
                    if (!ShowPowers[MyCpA].edituser) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    UsersRepo.getById(req.query["id"]).then(function (uid) {
                        if (uid) {
                            if (VerPower({ to: data.power, me: uid.power })) {
                                const dlg = JSON.parse(req.query["documentation"]);
                                if (uid.documentationc != dlg.documentation) {
                                    savestate({ state: uid.documentationc ? "إلغاء توثيق عضويه" : "توثيق عضويه", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                                if (uid.loginG != dlg.loginG) {
                                    savestate({ state: uid.loginG ? "إلغاء العضوية المميزه" : "عضويه مميزه", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                };
                                UsersRepo.updateDL({ documentationc: dlg.documentation, loginG: dlg.loginG, id: req.query["id"] }).then((drlg) => {
                                    if (drlg) {
                                        if (UserInfo[uid.id]) {
                                            if (dlg.documentation == true && dlg.loginG == false) {
                                                io.to(uid.id).emit("msg", { cmd: "alert", data: "تم توثيق عضويتك" });
                                            } else if (dlg.loginG == true && dlg.documentation == true) {
                                                io.to(uid.id).emit("msg", { cmd: "alert", data: "تم توثيقك و إعطائك دخول مميز" });
                                            } else if (dlg.loginG == true && dlg.documentation == false) {
                                                io.to(uid.id).emit("msg", { cmd: "alert", data: "تم اعطائك الدخول المميز" });
                                            }
                                        }
    
                                        res.end(JSON.stringify({ err: false, msg: "تم التعديل بنجاح" }));
                                    }
                                });
                            } else {
                                res.end(JSON.stringify({ err: true, msg: "لا يمكنك التعديل على من هوا اعلى منك رتبة" }));
                            }
                        }
                    });
                    /*} else if (req.query.cmd == "decoderDans") {
                        if (!ShowPowers[MyCpA].ban) {
                            res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                            return;
                        }
                        BandRepo.getById(req.query["id"]).then((isc) => {
                            if (isc.decoderDans) {
                                res.end(JSON.stringify({ err: false, msg: "تم فك التشفير بنجاح" }));
                                BandRepo.update({ code: stringGen(10), id: req.query["id"], decoderDans: false });
                            } else {
                                res.end(JSON.stringify({ err: false, msg: "تم التشفير بنجاح" }));
                                BandRepo.update({ code: stringGen(10), id: req.query["id"], decoderDans: true });
                            }
                        });*/
                } else if (req.query.cmd == "unban") {
                    if (!ShowPowers[MyCpA].ban) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    BandRepo.getById(req.query["id"]).then((getbn) => {
                        if (getbn) {
                            savestate({ state: "فك حظر", topic: data.username, topic1: getbn.name_band, room: getbn.device_band || getbn.ip_band || getbn.country_band, ip: data.ip, time: new Date().getTime() });
                            BandRepo.delete(req.query["id"]).then((delband) => {
                                if (delband) {
                                    res.end(req.query["id"]);
                                    RefreshBand();
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "delloginDay") {
                    if (data.power == "Hide" || data.power == "chatmaster" || data.power == "ispower") {
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const logsen = UsersList.filter(function (item) {
                        if (item.lastssen) {
                            if (Math.ceil(Math.abs(new Date(Number(item.lastssen)) - new Date()) / (1000 * 60 * 60 * 24)) >= Number(req.query["d"])) {
                                return item;
                            };
                        };
                    })
                    if (logsen.length > 0) {
                        savestate({ state: "حذف عضويات", topic: data.username, topic1: req.query["d"], room: "", ip: data.ip, time: new Date().getTime() });
                        res.end(JSON.stringify({ err: false, msg: 'تم حذف العضويات التي لم تسجل دخولها للموقع خلال ' + req.query["d"] + ' يوم الماضية' }));
                        for (var i = 0; i < logsen.length; i++) {
                            if (logsen[i].power != 'ispower' && logsen[i].power != 'Hide' && logsen[i].power != 'chatmaster') {
                                UsersRepo.delete(logsen[i].idreg).then(function (isdl) {
                                    if (isdl) {
                                    };
                                });
                            };
                        };
                        RefreshUsers();
                    } else {
                        res.end(JSON.stringify({ err: false, msg: 'لا يوجد عضويات لديهم اكثر من ' + req.query["d"] + ' يوم' }));
                    };
    
                } else if (req.query.cmd == "ban") {
                    if (!ShowPowers[MyCpA].ban) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    if (req.query["type"].includes("browser9")) {
                        BsbRepo.updateByIdB({ browsers: req.query["type"], id: 1 });
                        BrowserOpen = JSON.parse(req.query["type"]);
                        res.end(JSON.stringify({ system1: SystemOpen, browser1: BrowserOpen }));
                        savestate({ state: "تعديل حظر ", topic: data.username, topic1: "تعديل حظر المتصفحات", room: "", ip: data.ip, time: new Date().getTime() });
                    } else if (req.query["type"].includes("system7")) {
                        BsbRepo.updateByIdS({ systems: req.query["type"], id: 1 });
                        SystemOpen = JSON.parse(req.query["type"]);
                        res.end(JSON.stringify({ system1: SystemOpen, browser1: BrowserOpen }));
                        savestate({ state: "تعديل حظر ", topic: data.username, topic1: "تعديل حظر الأنظمه", room: "", ip: data.ip, time: new Date().getTime() });
                    } else {
                        UsersRepo.getByUserName(req.query["type"].trim()).then(function (isuer) {
                            if (isuer) {
                                BandUser({
                                    country_band: "",
                                    user: data.username,
                                    myip: data.ip,
                                    topic: data.username,
                                    name_band: "حظر حساب",
                                    type: "لا يوجد سبب",
                                    decoderDans: req.query["type"].trim(),
                                    date: new Date().getTime(),
                                    ip_band: "",
                                    device_band: "",
                                });
    
                                res.end(
                                    JSON.stringify({
                                        country_band: "",
                                        user: data.username,
                                        topic: data.username,
                                        name_band: "اضافه حظر",
                                        type: "لا يوجد سبب",
                                        decoderDans: req.query["type"],
                                        date: new Date().getTime(),
                                        ip_band: "",
                                        device_band: "",
                                    })
                                );
                            } else if (ValidateIPaddress(req.query["type"].trim()) || Number(req.query["type"].trim().replace('.', ''))) {
                                BandUser({
                                    country_band: "",
                                    user: data.username,
                                    myip: data.ip,
                                    topic: data.username,
                                    name_band: "حظر اي بي",
                                    type: "لا يوجد سبب",
                                    decoderDans: "",
                                    date: new Date().getTime(),
                                    ip_band: req.query["type"].trim(),
                                    device_band: "",
                                });
                                res.end(
                                    JSON.stringify({
                                        country_band: "",
                                        user: data.username,
                                        topic: data.username,
                                        name_band: "حظر اي بي",
                                        type: "لا يوجد سبب",
                                        decoderDans: "",
                                        date: new Date().getTime(),
                                        ip_band: req.query["type"],
                                        device_band: "",
                                    })
                                );
                            } else if (req.query["type"].toUpperCase().trim().length == 2) {
                                BandUser({
                                    country_band: req.query["type"].toUpperCase().trim(),
                                    user: data.username,
                                    myip: data.ip,
                                    topic: data.username,
                                    name_band: "حظر دولة",
                                    type: "لا يوجد سبب",
                                    decoderDans: "",
                                    date: new Date().getTime(),
                                    ip_band: "",
                                    device_band: "",
                                });
                                res.end(
                                    JSON.stringify({
                                        country_band: req.query["type"].toUpperCase().trim(),
                                        user: data.username,
                                        topic: data.username,
                                        name_band: "حظر دولة",
                                        type: "لا يوجد سبب",
                                        decoderDans: "",
                                        date: new Date().getTime(),
                                        ip_band: "",
                                        device_band: "",
                                    })
                                );
                            } else {
                                BandUser({
                                    country_band: "",
                                    user: data.username,
                                    myip: data.ip,
                                    topic: data.username,
                                    name_band: "اضافه حظر",
                                    type: "لا يوجد سبب",
                                    decoderDans: "",
                                    date: new Date().getTime(),
                                    ip_band: "",
                                    device_band: req.query["type"].trim(),
                                });
                                res.end(
                                    JSON.stringify({
                                        country_band: "",
                                        user: data.username,
                                        topic: data.username,
                                        name_band: "اضافه حظر",
                                        type: "لا يوجد سبب",
                                        decoderDans: "",
                                        date: new Date().getTime(),
                                        ip_band: "",
                                        device_band: req.query["type"],
                                    })
                                );
                            };
                        });
                    };
                } else if (req.query.cmd == "bansU") {
                    if (!ShowPowers[MyCpA].ban) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    BandRepo.getAll().then((isband) => {
                        if (isband) {
                            res.end(JSON.stringify(isband));
                        }
                    });
                } else if (req.query.cmd == "bans") {
                    if (!ShowPowers[MyCpA].ban) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    res.end(JSON.stringify({ system1: SystemOpen, browser1: BrowserOpen }));
                } else if (req.query.cmd == "powers_del") {
                    if (!ShowPowers[MyCpA].setpower) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
    
                    if (req.query["name"] == "chatmaster" || req.query["name"] == "Hide" || req.query["name"] == "ispower") {
                        res.end(JSON.stringify({ err: true, msg: "لا يمكنك حذف هذه لصلاحية" }));
                    };
                    if (req.query["name"] != "") {
                        if (VerPower({ to: data.power, me: req.query["name"] })) {
                            const indexpd = ShowPowers.findIndex((x) => x.name == req.query["name"]);
                            if (indexpd !== -1) {
                                ShowPowers.splice(indexpd, 1);
                                io.emit("msg", { cmd: "powers", data: ShowPowers });
                                UsersRepo.getAll().then((upw) => {
                                    if (upw) {
                                        for (var i = 0; i < upw.length; i++) {
                                            if (upw[i].power == req.query["name"]) {
                                                UsersRepo.updatePower({ power: "", idreg: upw[i].idreg });
                                            }
                                        }
                                    }
                                });
                                PowersRepo.updatePower({ power: JSON.stringify(ShowPowers), id: 1 }).then((delp) => {
                                    if (delp) {
                                        res.end(JSON.stringify({ err: false, msg: "تم حذف الصلاحية" }));
                                        savestate({ state: "حذف صلاحية", topic: data.topic, topic1: data.topic, room: req.query["name"], ip: data.ip, time: new Date().getTime() });
                                    }
                                });
                            }
                        } else {
                            res.end(JSON.stringify({ err: false, msg: "لا يمكنك التعدل على هذه الصلاحية" }));
                        }
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا يمكنك حذف هذه الصلاحية" }));
                    }
                } else if (req.query.cmd == "powers_save") {
                    // if (data.power == "admin" || data.power == "Hide" || data.power == "chatmaster") {
                    if (MyOptionDone(data.power) >= 50) {
                        if (req.query["name"] != "") {
                            if (!ShowPowers[MyCpA].setpower) {
                                res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                                return;
                            }
    
                            if (Config.maxPower <= ShowPowers.length) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "تم إنشاء الحد الاقصى من الصلاحيات",
                                        user: "",
                                    },
                                });
                                return;
                            }
                            if (!isNaN(JSON.parse(req.query["power"]).name)) {
                                res.end(JSON.stringify({ err: false, msg: "الرجاء التاكد من اسم الصلاحية" }));
                                return;
                            }
                            if (JSON.parse(req.query["power"]).name.trim() && JSON.parse(req.query["power"]).rank) {
                                const isname = ShowPowers.findIndex((x) => x.name == JSON.parse(req.query["power"]).name);
                                if (isname == -1) {
                                    const isdonepa = ShowPowers.findIndex((x) => x.name == data.power);
                                    if (JSON.parse(req.query["power"]).rank > ShowPowers[isdonepa].rank) {
                                        res.end(JSON.stringify({ err: false, msg: "لا يمكنك انشاء صلاحية اعلى منك" }));
                                        return;
                                    }
                                    ShowPowers.push(normalizePowerShape(JSON.parse(req.query["power"])));
                                    ShowPowers = normalizeShowPowers(ShowPowers);
                                    io.emit("msg", { cmd: "powers", data: ShowPowers });
                                    PowersRepo.updatePower({ power: JSON.stringify(ShowPowers), id: 1 }).then((dp) => {
                                        if (dp) {
                                            res.end(JSON.stringify({ err: false, msg: "تم إنشاء صلاحية" }));
                                            savestate({ state: "إنشاء صلاحية", topic: data.topic, topic1: data.topic, room: JSON.parse(req.query["power"]).name, ip: data.ip, time: new Date().getTime() });
                                        }
                                    });
                                    return;
                                }
    
                                if (VerPower({ to: data.power, me: JSON.parse(req.query["power"]).name })) {
                                    const indexpd = ShowPowers.findIndex((x) => x.name == JSON.parse(req.query["power"]).name);
                                    const indexme = ShowPowers.findIndex((x) => x.name == data.power);
    
                                    if (indexpd != -1 && indexme != -1) {
                                        if (JSON.parse(req.query["power"]).rank > ShowPowers[indexme].rank) {
                                            res.end(JSON.stringify({ err: true, msg: "noRank" }));
                                            return;
                                        }
                                        ShowPowers.splice(indexpd, 1);
                                        ShowPowers.push(normalizePowerShape(JSON.parse(req.query["power"])));
                                        ShowPowers = normalizeShowPowers(ShowPowers);
                                        io.emit("msg", { cmd: "powers", data: ShowPowers });
                                        PowersRepo.updatePower({ power: JSON.stringify(ShowPowers), id: 1 }).then((delp) => {
                                            if (delp) {
                                                res.end(JSON.stringify({ err: false, msg: "تم تعديل المجموعة " }));
                                                savestate({ state: "تعديل مجموعة ", topic: data.topic, topic1: data.topic, room: JSON.parse(req.query["power"]).name, ip: data.ip, time: new Date().getTime() });
                                            }
                                        });
                                    }
                                } else {
                                    res.end(JSON.stringify({ err: true, msg: "noRank" }));
                                }
                            } else {
                                res.end(JSON.stringify({ err: false, msg: "الرجاء التاكد من  الصلاحية" }));
                            }
                        } else {
                            res.end(JSON.stringify({ err: false, msg: "لا يمكنك التعدل على هذه الصلاحية" }));
                        }
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "sico") {
                    res.end(JSON.stringify(sicos));
                } else if (req.query.cmd == "powers") {
                    if (ShowPowers[MyCpA].setpower) {
                        res.end(JSON.stringify(ShowPowers));
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تمتلك صلاحيات" }));
                    };
                } else if (req.query.cmd == "IsStartap") {
                    if (ShowPowers[MyCpA].setpower) {
                        res.end(JSON.stringify({ msg: true }));
                    } else {
                        res.end(JSON.stringify({ msg: false }));
                    }
                } else if (req.query.cmd == "IsStarta") {
                    if (ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ msg: true }));
                    } else {
                        res.end(JSON.stringify({ msg: false }));
                    }
                } else if (req.query.cmd == "IsStart") {
                    res.end(JSON.stringify({
                        msg: canAccessAnyHostingSection(data.power),
                        sections: getHostingSectionAccess(data.power)
                    }));
                } else if (req.query.cmd == "socketIo") {
                    if (canAccessHostingSection(data.power, "hostcleanup")) {
                        savestate({ state: "إعادة تشغيل", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                        setTimeout(function () {
                            process.exit(1);
                        }, 1000);
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "removedmoin") {
                    if (canAccessHostingSection(data.power, "hostdomains")) {
                        if (req.query["event"] == 1) {
                            res.end(JSON.stringify({ err: true, data: "لا يمكنك حذف الدومين الاصلي" }));
                            return;
                        };
                        HostRepo.delete(req.query["event"]).then((resdone) => {
                            if (resdone) {
                                SettingRepo.delete(req.query["event"]);
                                SiteRepo.delete(req.query["event"]);
                                RefreshHostList();
                                res.end(JSON.stringify({ err: false, data: "تم مسح الدومين" }));
                            }
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, data: "ليس لديك صلاحية" }));
                    }
                } else if (req.query.cmd == "tfinish") {
                    if (canAccessHostingSection(data.power, "hostdomains")) {
                        OwnerRepo.updateTF({ time: req.query["event"], id: 1 });
                        res.end(JSON.stringify({ err: false, data: "تم تعديل الاشتراك" }));
                        OwnerList();
                        publishOwnerRuntimeState({ datafinish: req.query["event"] }).catch(() => {});
                    } else {
                        res.end(JSON.stringify({ err: true, data: "ليس لديك صلاحية" }));
                    }
                } else if (req.query.cmd == "adddmoin") {
                    if (canAccessHostingSection(data.power, "hostdomains")) {
                        SettingRepo.create({
                            site: JSON.stringify({
                                allowg: true,
                                allowreg: true,
                                micprovider: "LIVEKIT",
                                background: Config.ColorBackground,
                                bg: Config.ColorBG,
                                buttons: Config.ColorButton,
                                code: 8747,
                                fileslikes: 90000,
                                id: 1,
                                msgst: 5,
                                notlikes: 7000,
                                pmlikes: 2000,
                                miclikes: 5000,
                                name: "",
                                siteScript: "",
                                // siteScript: "",
                                title: Config.Title,
                                sitedescription: Config.Description,
                                sitekeywords: Config.Keywords,
                                bclikes: Config.LikeBc,
                                walllikes: JSON.stringify({
                                    lengthMsgBc: 250,
                                    lengthMsgPm: 250,
                                    lengthMsgRoom: 250,
                                    lengthUserG: 100,
                                    lengthUserReg: 100,
                                    likeMsgRoom: 8,
                                    likeTopicEdit: 100,
                                    likeUpImgBc: 500,
                                    likeUpPic: 10,
                                }),
                                wallminutes: 0,
                            }),
                            dro3: "",
                            sico: "",
                            emo: "",
                            them: "",
                            cover: "",
                        }).then(function (isdtm) {
                            HostRepo.create({ hostname: req.query["event"], setting: isdtm.id });
                            SiteRepo.create({ host: req.query["event"], ids: isdtm.id });
                            RefreshHostList();
                            res.end(JSON.stringify({ err: false, data: "تم إظافة دومين" }));
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, data: "ليس لديك صلاحية" }));
                    }
                } else if (req.query.cmd == "addtv") {
                    if (canAccessHostingSection(data.power, "hostsettings")) {
                        OwnerRepo.updateTv({ Tv: req.query["event"], id: 1 });
                        OwnerList();
                        publishOwnerRuntimeState({ tv: req.query["event"] }).catch(() => {});
                        io.emit("msg", { cmd: "IsTv", data: req.query["event"] });
                        res.end(JSON.stringify({ err: false, data: "تم إظافة راديو" }));
                    } else {
                        res.end(JSON.stringify({ err: true, data: "ليس لديك صلاحية" }));
                    }
                } else if (req.query.cmd == "addrep") {
                    if (canAccessHostingSection(data.power, "hostsettings")) {
                        if (req.query["event"] > 3 && req.query["event"] < 100) {
                            OwnerRepo.updateMaxRep({ max: req.query["event"], id: 1 });
                            OwnerList();
                            publishOwnerRuntimeState({ maxRep: req.query["event"] }).catch(() => {});
                            io.emit("msg", { cmd: "Maxrep", data: req.query["event"] });
                            res.end(JSON.stringify({ err: false, data: "تم التعديل بنجاح" }));
                        } else {
                            res.end(JSON.stringify({ err: false, data: "يجب ان يكون الرقم بين 3 و  100" }));
                        }
                    } else {
                        res.end(JSON.stringify({ err: true, data: "ليس لديك صلاحية" }));
                    }
                } else if (req.query.cmd == "delfpc") {
                    if (req.query["event"] == "vpns") {
                        if (!ShowPowers[MyCpA].ban) {
                            res.end(JSON.stringify({ err: false, data: "لا تملك صلاحية" }));
                            return;
                        }
                        OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.Vpn) {
                                        OwnerRepo.updateVPN({ vpn: false, id: 1 });
                                        OwnerList();
                                        savestate({ state: "VPN الغاء حظر ", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                        publishOwnerRuntimeState({ vpn: false }).catch(() => {});
                                    } else {
                                        OwnerRepo.updateVPN({ vpn: true, id: 1 });
                                        OwnerList();
                                        savestate({ state: "VPN تفعيل حظر ", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                        publishOwnerRuntimeState({ vpn: true }).catch(() => {});
                                    }
                                    res.end(JSON.stringify({ err: false, data: "" }));
                                }
                        });
                    };
                    const hostingEventSectionMap = {
                        fps: "hostcleanup",
                        actions: "hostcleanup",
                        filter: "hostcleanup",
                        names: "hostcleanup",
                        filesClear: "hostcleanup",
                        bars: "hostcleanup",
                        strdel: "hostcleanup",
                        purgecache: "hostcleanup",
                        warmcache: "hostcleanup",
                        ficbar: "hostcontrols",
                        fixuser: "hostcontrols",
                        rc: "hostcontrols",
                        coom: "hostcontrols",
                        mbnr: "hostcontrols",
                        backup: "hostsettings",
                        import: "hostsettings"
                    };
                    const hostingEventSection = hostingEventSectionMap[req.query["event"]];
                    if (hostingEventSection && !canAccessHostingSection(data.power, hostingEventSection)) {
                        denyHostingAccess(res);
                        return;
                    }
                    if (isLegacyHostingSuperPower(data.power) || hostingEventSection) {
                        if (req.query["event"] == "fps") {
                            LogsRepo.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم مسح جميع سجلات الدخول" }));
                                    savestate({ state: "حذف سجل الدخول", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                        }else if (req.query["event"] == "strdel") {
                            StorieRep.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم حذف جميع القصص" }));
                                    savestate({ state: "حذف سجل الدخول", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });

                        }
                        else if (req.query["event"] == "mbnr") {
                            OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.isbanner) {
                                        OwnerRepo.updateBann({ bnr: false, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "ايقاف البنر", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ isbanner: false }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: false, control: "mbnr" }));
                                        });
                                    } else {
                                        OwnerRepo.updateBann({ bnr: true, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "تفعيل البنر", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ isbanner: true }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: true, control: "mbnr" }));
                                        });
                                    }
                                }
                            });
                        } else if (req.query["event"] == "rc") {
                            OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.rc) {
                                        OwnerRepo.updateRc({ rc: false, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "ايقاف إعادة الاتصال", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ rc: false }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: false, control: "rc" }));
                                        });
                                    } else {
                                        OwnerRepo.updateRc({ rc: true, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "تفعيل إعادة الاتصال", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ rc: true }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: true, control: "rc" }));
                                        });
                                    }
                                }
                            });
                        } else if (req.query["event"] == "coom") {
                            OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.cooment) {
                                        OwnerRepo.updateCom({ cooment: false, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "الغاء تفعيل تعليقات الجدار", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ cooment: false }).catch(() => {});
                                            io.emit("msg", { cmd: "coom", data: false });
                                            res.end(JSON.stringify({ err: false, data: "", state: false, control: "coom" }));
                                        });
                                    } else {
                                        OwnerRepo.updateCom({ cooment: true, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "تفعيل تعليقات الجدار", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ cooment: true }).catch(() => {});
                                            io.emit("msg", { cmd: "coom", data: true });
                                            res.end(JSON.stringify({ err: false, data: "", state: true, control: "coom" }));
                                        });
                                    }
                                }
                            });
                        } else if (req.query["event"] == "names") {
                            NamesRepo.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم مسح سجل كشف الاسماء" }));
                                    savestate({ state: "حذف كشف الاسماء", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                        } else if (req.query["event"] == "filter") {
                            HistLetterRepo.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم مسح جميع الفيلتر" }));
                                    savestate({ state: "حذف الفيلتر", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                        } else if (req.query["event"] == "filesClear") {
                            resetDir("uploads/sendfile", () => {
                                res.end(JSON.stringify({ err: false, data: "تم حذف جميع ملفات الخاص و الحائط" }));
                                savestate({ state: "حذف ملفات الحائط و الخاص", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                            });
                        } else if (req.query["event"] == "import") {
                            if (fs.existsSync("database/database0.sql")) {
    
    
                                OwnerRepo.DeleteDatabase();
                                setTimeout(function () {
                                    OwnerRepo.CreateDatabase();
                                    setTimeout(function () {
                                        cp.exec('mysql -u ' + Config.UserDB + ' -p' + Config.PassDB + ' ' + Config.DBDB + ' < ' + 'database/' + 'database0.sql', (error, stdout, stderr) => {
                                            if (error) throw error;
                                            res.end(JSON.stringify({ err: true, msg: " تم تركيب النسخة الإحتياطية بنجاح " }));
    
                                            setTimeout(function () {
                                                fs.unlink("database/database0.sql", (err) => {
                                                    if (err) {
                                                        // res.end(JSON.stringify({ err: false, data: "فشل تركيب النسخة الاحطياطية" }));
                                                    }
                                                });
                                                process.exit(1);
                                            }, 2000);
                                        });
                                    }, 1000);
                                }, 1000);
    
    
                                /*fs.rename("database/database0.sql", "database/database.sql", (err) => {
                                    if (err) {
                                        res.end(JSON.stringify({ err: false, data: "فشل تركيب النسخة الاحطياطية" }));
                                    } else {
                                        res.end(JSON.stringify({ err: false, data: "تم تركيب النسخة الاحطياطية" }));
                                    }
                                });*/
                            } else {
                                res.end(JSON.stringify({ err: false, data: "ليس هناك نسخة إحتياطية" }));
                            }
                        } else if (req.query["event"] == "backup") {
                            if (fs.existsSync("database/database0.sql")) {
                                res.end(JSON.stringify({ err: false, data: "هناك نسخة إحطايطيه بلفعل" }));
                            } else {
                                DataBase("database/database0.sql")
                                res.end(JSON.stringify({ err: false, data: "تم إنشاء نسخة إحتياطية" }));
                            }
                            // });
                        } else if (req.query["event"] == "fixuser") {
                            OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.offline) {
                                        OwnerRepo.updateOff({ offline: false, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "الغاء تثبيت العضويات", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ offline: false }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: false, control: "fixuser" }));
                                        });
                                    } else {
                                        OwnerRepo.updateOff({ offline: true, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "تثبيت العضويات", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ offline: true }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: true, control: "fixuser" }));
                                        });
                                    }
                                }
                            });
                        } else if (req.query["event"] == "ficbar") {
                            OwnerRepo.getById(1).then((isfd) => {
                                if (isfd) {
                                    if (isfd.bars) {
                                        OwnerRepo.update({ bars: false, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "الغاء تثبيت الحائط", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ bars: false }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: false, control: "ficbar" }));
                                        });
                                    } else {
                                        OwnerRepo.update({ bars: true, id: 1 }).then(() => {
                                            OwnerList();
                                            savestate({ state: "تثبيت الحائط", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                            publishOwnerRuntimeState({ bars: true }).catch(() => {});
                                            res.end(JSON.stringify({ err: false, data: "", state: true, control: "ficbar" }));
                                        });
                                    }
                                }
                            });
                        } else if (req.query["event"] == "bars") {
                            BarsRepo.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم مسح الحائط" }));
                                    io.emit("msg", { cmd: "fildel", data: {} });
                                    savestate({ state: "حذف الحائط", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                        } else if (req.query["event"] == "purgecache") {
                            publishInternalCachePurge({ by: data.username, ip: data.ip }).then(() => {
                                publishInternalCacheWarmup({ by: data.username, ip: data.ip }).catch(() => {});
                                savestate({ state: "مسح كاش الموقع", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                res.end(JSON.stringify({ err: false, data: "تم مسح كاش الموقع الداخلي وبدأت إعادة بنائه" }));
                            }).catch((error) => {
                                console.log(error);
                                res.end(JSON.stringify({ err: true, msg: "تعذر مسح كاش الموقع" }));
                            });
                        } else if (req.query["event"] == "warmcache") {
                            publishInternalCacheWarmup({ by: data.username, ip: data.ip }).then((result) => {
                                savestate({ state: "إعادة بناء كاش الموقع", topic: data.username, topic1: String((result && result.warmedHosts) || 0), room: "", ip: data.ip, time: new Date().getTime() });
                                res.end(JSON.stringify({ err: false, data: "تمت إعادة بناء كاش الموقع" }));
                            }).catch((error) => {
                                console.log(error);
                                res.end(JSON.stringify({ err: true, msg: "تعذر إعادة بناء كاش الموقع" }));
                            });
                        } else if (req.query["event"] == "actions") {
                            StateRepo.deleteall().then((isdf) => {
                                if (isdf) {
                                    res.end(JSON.stringify({ err: false, data: "تم مسح جميع سجلات الحالات" }));
                                    savestate({ state: "حذف سجل الحالات", topic: data.username, topic1: data.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                            // }else if(req.query['event'] == ''){
                        }
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "sitesave") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        SettingRepo.getById(req.query.domin || 1).then((currentSiteRow) => {
                            let currentSiteData = {};
                            let nextSiteData = {};
                            try {
                                currentSiteData = normalizeSiteSettingShape(JSON.parse((currentSiteRow && currentSiteRow.site) || "{}"));
                                nextSiteData = JSON.parse(req.query.data || "{}");
                            } catch (error) {
                                console.log(error);
                                res.end(JSON.stringify({ err: true, msg: "بيانات إعدادات غير صالحة" }));
                                return;
                            }
                            nextSiteData = Object.assign({}, currentSiteData, nextSiteData, {
                                micprovider: normalizeMicProviderSetting(nextSiteData.micprovider || currentSiteData.micprovider)
                            });
                            SettingRepo.updateSite({ site: JSON.stringify(nextSiteData), id: req.query.domin }).then((isdone) => {
                                if (isdone) {
        
                                    SettingRepo.getById(req.query.domin || 1).then((isdres) => {
                                        if (isdres) {
                                            const savedSiteSetting = normalizeSiteSettingShape(JSON.parse(isdres.site));
                                            if (String(req.query.domin || 1) === "1") {
                                                publishSiteRuntimeState({
                                                    site: savedSiteSetting,
                                                    walllikes: parseWallLikesShape(savedSiteSetting["walllikes"])
                                                }).catch(() => {});
                                            } else {
                                                HomePageRenderCache.clear();
                                                HomePageHtmlCache.clear();
                                            }
                                            if (isdres.emo || isdres.dro3 || isdres.sico || isdres.cover|| isdres.them) {
                                                emos = JSON.parse(isdres.emo);
                                                dro3s = JSON.parse(isdres.dro3);
                                                GiftsGit = normalizeGiftsGit(isdres.gifts_git || "[]");
                                                rebuildGiftsGitIndex();
                                                them3 = JSON.parse(isdres.them);
                                                cover3 = JSON.parse(isdres.cover);
                                                sicos = JSON.parse(isdres.sico);
                                            };
                                            savestate({ state: "إعدادت الموقع", topic: data.username, topic1: "حفظ", room: "", ip: data.ip, time: new Date().getTime() });
                                            res.end(JSON.stringify({ err: false, msg: true }));
                                        }
                                    });
                                }
                            });
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "micproviderget") {
                    if (!canEditMicProvider(data.power)) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    SettingRepo.getById(req.query.domin || 1).then((isdres) => {
                        if (!isdres) {
                            res.end(JSON.stringify({ err: true, msg: "تعذر قراءة الإعدادات" }));
                            return;
                        }
                        let siteData = {};
                        try {
                            siteData = normalizeSiteSettingShape(JSON.parse(isdres.site || "{}"));
                        } catch (error) {
                            console.log(error);
                            res.end(JSON.stringify({ err: true, msg: "إعدادات غير صالحة" }));
                            return;
                        }
                        res.end(JSON.stringify({
                            err: false,
                            data: {
                                micprovider: normalizeMicProviderSetting(siteData.micprovider)
                            }
                        }));
                    }).catch((error) => {
                        console.log(error);
                        res.end(JSON.stringify({ err: true, msg: "خطأ في قراءة الإعدادات" }));
                    });
                } else if (req.query.cmd == "micprovidersave") {
                    if (!canEditMicProvider(data.power)) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    SettingRepo.getById(req.query.domin || 1).then((isdres) => {
                        if (!isdres) {
                            res.end(JSON.stringify({ err: true, msg: "تعذر قراءة الإعدادات" }));
                            return;
                        }
                        let siteData = {};
                        try {
                            siteData = normalizeSiteSettingShape(JSON.parse(isdres.site || "{}"));
                        } catch (error) {
                            console.log(error);
                            res.end(JSON.stringify({ err: true, msg: "إعدادات غير صالحة" }));
                            return;
                        }
                        siteData.micprovider = normalizeMicProviderSetting(req.query.provider);
                        SettingRepo.updateSite({ site: JSON.stringify(siteData), id: req.query.domin || 1 }).then((done) => {
                            if (!done) {
                                res.end(JSON.stringify({ err: true, msg: "تعذر حفظ المزود" }));
                                return;
                            }
                            if (String(req.query.domin || 1) === "1") {
                                publishSiteRuntimeState({
                                    site: normalizeSiteSettingShape(siteData),
                                    walllikes: parseWallLikesShape(siteData.walllikes)
                                }).catch(() => {});
                            } else {
                                HomePageRenderCache.clear();
                                HomePageHtmlCache.clear();
                            }
                            savestate({ state: "مزود المايكات", topic: data.username, topic1: siteData.micprovider, room: "", ip: data.ip, time: new Date().getTime() });
                            res.end(JSON.stringify({ err: false, msg: "تم حفظ مزود المايكات", data: { micprovider: siteData.micprovider } }));
                        }).catch((error) => {
                            console.log(error);
                            res.end(JSON.stringify({ err: true, msg: "خطأ أثناء الحفظ" }));
                        });
                    }).catch((error) => {
                        console.log(error);
                        res.end(JSON.stringify({ err: true, msg: "خطأ في قراءة الإعدادات" }));
                    });
                } else if (req.query.cmd == "fps") {
                    LogsRepo.createTable().then((table) => {
                        if (table) {
                            if (req.query.q.trim()) {
                                LogsRepo.getBy({ ser: req.query.q.trim(), ip: req.query.q.trim(), device: req.query.q.trim(), topic: req.query.q.trim(), username: req.query.q.trim() }).then((isdata) => {
                                    if (isdata) {
                                        res.end(JSON.stringify(isdata));
                                    }
                                });
                            } else {
                                LogsRepo.getAll().then((isdata) => {
                                    if (isdata) {
                                        res.end(JSON.stringify(isdata));
                                    }
                                });
                            }
                        }
                    });
                } else if (req.query.cmd == "del_ico") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        fs.unlink("uploads/" + req.query.pid.split("/")[1] + "/" + req.query.pid.split("/")[2], (err) => {
                            if (err) {
                                console.error(err);
                                return;
                            }
                        });
                        if (req.query.pid.split("/")[1] == "sico") {
                            const indexsico = sicos.findIndex((x) => x == req.query.pid.split("/")[2]);
                            if (indexsico !== -1) {
                                sicos.splice(indexsico, 1);
                                SettingRepo.updateSico({ sico: JSON.stringify(sicos), id: 1 });
                                io.emit("msg", { cmd: "sicos", data: sicos });
                                savestate({ state: "مسح بنر | ايقونه", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        } 
                        else if (req.query.pid.split("/")[1] == "dro3") {
                            const indexdro3 = dro3s.findIndex((x) => x == req.query.pid.split("/")[2]);
                            if (indexdro3 !== -1) {
                                dro3s.splice(indexdro3, 1);
                                SettingRepo.updateDro3({ dro3: JSON.stringify(dro3s), id: 1 });
                                io.emit("msg", { cmd: "dro3", data: dro3s });
                                savestate({ state: "مسح هدية | ايقونه", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        } 
                        else if (req.query.pid.split("/")[1] == "them") {
                            const indexdro3 = them3.findIndex((x) => x == req.query.pid.split("/")[2]);
                            if (indexdro3 !== -1) {
                                them3.splice(indexdro3, 1);
                                SettingRepo.updatethem({ them: JSON.stringify(them3), id: 1 });
                                io.emit("msg", { cmd: "them", data: them3 });
                                savestate({ state: "مسح ثيم | ايقونه", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        } 
                        else if (req.query.pid.split("/")[1] == "cover") {
                            const indexdro3 = cover3.findIndex((x) => x == req.query.pid.split("/")[2]);
                            if (indexdro3 !== -1) {
                                cover3.splice(indexdro3, 1);
                                SettingRepo.updatecover({ cover: JSON.stringify(cover3), id: 1 });
                                io.emit("msg", { cmd: "cover", data: cover3 });
                                savestate({ state: "مسح اطار صورة | ايقونه", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        } 
                        else if (req.query.pid.split("/")[1] == "emo") {
                            const indexemo = emos.findIndex((x) => x == req.query.pid.split("/")[2]);
                            if (indexemo !== -1) {
                                emos.splice(indexemo, 1);
                                SettingRepo.updateEmo({ emo: JSON.stringify(emos), id: 1 });
                                io.emit("msg", { cmd: "emos", data: emos });
                                savestate({ state: "مسح فيس | ايقونه", topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                            }
                        }
                        res.end(JSON.stringify({ err: false, msg: req.query.pid }));
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "bots") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
    
                        BotsRepo.getAll().then((bot) => {
                            if (bot) {
                                res.end(JSON.stringify({ err: false, msg: bot }));
                            };
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
    
                    };
                } else if (req.query.cmd == "chkeduser") {
                    if (!ShowPowers[MyCpA].edituser) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    if (typeof req.query["id"] != "string") {
                        return;
                    };
    
                    UsersRepo.updatedoc({ documentationc: true, id: req.query["id"] }).then((drlg) => {
                        if (drlg) {
                            UsersRepo.getByUserName(req.query["id"]).then(function (uid) {
                                if (uid) {
                                    res.end(JSON.stringify({ err: false, msg: "تم التعديل بنجاح" }));
                                    savestate({ state: "توثيق عضويه", topic: data.topic, topic1: uid.topic, room: "", ip: data.ip, time: new Date().getTime() });
                                };
                            });
                        };
                    });
                } else if (req.query.cmd == "sendmsgbot") {
                    if (typeof req.query["id"] != "string" || typeof req.query["msg"] != "string") {
                        return;
                    }
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        if (UserInfo[req.query["id"]]) {
                            io.to(UserInfo[req.query["id"]].idroom).emit("msg", {
                                cmd: "msg",
                                data: {
                                    bg: UserInfo[req.query["id"]].bg,
                                    mi: stringGen(10),
                                    mcol: UserInfo[req.query["id"]].mcol,
                                    uid: UserInfo[req.query["id"]].id,
                                    msg: ektisara(req.query["msg"].slice(0, walllikes.lengthMsgRoom)),
                                    pic: UserInfo[req.query["id"]].pic,
                                    topic: UserInfo[req.query["id"]].topic.split("<").join("&#x3C;"),
                                    ucol: UserInfo[req.query["id"]].ucol,
                                },
                            });
                            res.end(JSON.stringify({ err: false, msg: "" }));
                        };
                    };
                } else if (req.query.cmd == "addbots100") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        const bulkConfig = {
                            count: 100,
                            source: "mohammed",
                            prefix: req.query.prefix || "صادق",
                            room: req.query.room || "D8D8A9A9C00",
                            country: req.query.country || "kw",
                            status: req.query.status == null ? 0 : req.query.status,
                            message: req.query.message || "مرحبا بكم",
                            power: req.query.power || ""
                        };
                        console.log("[BOTS100] cp:addbots100", bulkConfig);
                        runTalkingBotsSeed(bulkConfig).then(function (result) {
                            res.end(JSON.stringify({
                                err: false,
                                msg: "تمت إضافة 100 وهمي ناطق",
                                data: result
                            }));
                        }).catch(function (error) {
                            console.log(error);
                            res.end(JSON.stringify({
                                err: true,
                                msg: "فشل إضافة 100 وهمي ناطق",
                                error: error && error.message ? error.message : String(error || "")
                            }));
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "enterbotall") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        BotsRepo.getAll().then(async function (botsRows) {
                            const rows = Array.isArray(botsRows) ? botsRows : [];
                            let entered = 0;
                            for (let i = 0; i < rows.length; i += 1) {
                                const botRow = rows[i];
                                if (!botRow || !botRow.id) {
                                    continue;
                                }
                                const distributedBotPresence = await getDistributedVirtualPresenceEntry(botRow.id);
                                if (distributedBotPresence || UserInfo[botRow.id]) {
                                    continue;
                                }
                                const runtimePayload = buildBotRuntimePayload(botRow);
                                if (!runtimePayload) {
                                    continue;
                                }
                                EnterBoot(runtimePayload);
                                entered += 1;
                            }
                            res.end(JSON.stringify({ err: false, msg: "تم إدخال " + entered + " بوت", count: entered }));
                        }).catch(function (error) {
                            console.log(error);
                            res.end(JSON.stringify({ err: true, msg: "تعذر إدخال البوتات" }));
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "exitbotall") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        BotsRepo.getAll().then(async function (botsRows) {
                            const rows = Array.isArray(botsRows) ? botsRows : [];
                            const targetIds = [];
                            let exited = 0;
                            for (let i = 0; i < rows.length; i += 1) {
                                const botRow = rows[i];
                                if (!botRow || !botRow.id) {
                                    continue;
                                }
                                const distributedBotPresence = await getDistributedVirtualPresenceEntry(botRow.id);
                                const localBot = UserInfo[botRow.id];
                                if (!distributedBotPresence && !localBot) {
                                    continue;
                                }
                                targetIds.push(String(botRow.id));
                                if (localBot && localBot.islogin === "بوت") {
                                    UserDisconnect({ id: botRow.id, state: 2 });
                                }
                                exited += 1;
                            }
                            if (targetIds.length) {
                                await deleteDistributedVirtualPresenceMany(targetIds).catch(() => {});
                                await Promise.all(targetIds.map(function (id) {
                                    return sharedStateDel("user_session", id).catch(() => {});
                                }));
                                PublicOnlineCountCache = { expiresAt: 0, value: 0 };
                                if (io && typeof io.serverSideEmit === "function") {
                                    try {
                                        io.serverSideEmit("virtual_user_disconnect_bulk", {
                                            ids: targetIds,
                                            state: 2
                                        });
                                    } catch (error) {}
                                }
                                targetIds.forEach(function (id) {
                                    io.emit("msg", { cmd: "u-", data: id });
                                    emitUserRoomUpdate(id, null);
                                });
                                markPresenceDirty();
                                queueRoomCountsBroadcast();
                            }
                            res.end(JSON.stringify({ err: false, msg: "تم إخراج " + exited + " بوت", count: exited }));
                        }).catch(function (error) {
                            console.log(error);
                            res.end(JSON.stringify({ err: true, msg: "تعذر إخراج البوتات" }));
                        });
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "startbotchat") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        const talkMessage = req.query.message || "منورين";
                        const talkIntervalMs = 5000;
                        if (io && typeof io.serverSideEmit === "function") {
                            try {
                                io.serverSideEmit("virtual_bots_talk_stop", {});
                            } catch (error) {}
                        }
                        stopBotTalkLoop();
                        startBotTalkLoop(talkMessage, talkIntervalMs);
                        res.end(JSON.stringify({ err: false, msg: "تم بدء الحديث", intervalMs: talkIntervalMs }));
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "stopbotchat") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        stopBotTalkLoop();
                        if (io && typeof io.serverSideEmit === "function") {
                            try {
                                io.serverSideEmit("virtual_bots_talk_stop", {});
                            } catch (error) {}
                        }
                        res.end(JSON.stringify({ err: false, msg: "تم إنهاء الحديث" }));
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "deltbot") {
                    if (typeof req.query["id"] != "string") {
                        return;
                    }
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        UserDisconnect({ id: req.query["id"], state: 2 });
                        BotsRepo.delete(req.query["id"]).then(function (btfl) {
                            if (btfl) {
                                res.end(JSON.stringify({ err: false, msg: "تم حذف البوت" }));
                            };
                        });
                    };
                } else if (req.query.cmd == "addbots") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
    
                        const infobot = JSON.parse(req.query['db']);
                        if (typeof infobot != "object") {
                            return;
                        }
                        const isdos = online.findIndex((x) => x.topic == infobot['nameb']);
                        if (isdos == -1) {
                            BotsRepo.create({ id: stringGen(18), ip: randomNumber(10, 99) + '.' + randomNumber(10, 999) + '.' + randomNumber(10, 999) + '.' + randomNumber(10, 99), msg: infobot['msgbot'], pic: infobot['urlpic'] || 'pic.png', power: infobot['rankbot'] || '', country: infobot['countrybot'] || 'tn', room: infobot['rommbot'] || '', stat: infobot['statsbots'] || 0, topic: infobot['nameb'].split("<").join("&#x3C;") }).then(function (btts) {
                                if (btts) {
                                    res.end(JSON.stringify({ err: false, msg: "تم انشاء بوت" }));
                                };
                            });
                        } else {
                            res.end(JSON.stringify({ err: true, msg: "اسم البوت موجود في الدردشة" }));
                        };
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
    
                    };
    
                } else if (req.query.cmd == "enterbot") {
                    if (data.power == "chatmaster" || data.power == "Hide" || data.power == "ispower") {
                        BotsRepo.getById(req.query['id']).then(async (isbot) => {
                            if (isbot) {
                                const isdos = online.findIndex((x) => x.topic == isbot['topic']);
                                const distributedBotPresence = await getDistributedVirtualPresenceEntry(isbot['id']);
                                if (isdos == -1 && !distributedBotPresence) {
                                    EnterBoot(buildBotRuntimePayload(isbot));
                                    res.end(JSON.stringify({ err: true, msg: "تم إدخال البوت بنجاح" }));
                                } else {
                                    const targetBotId = isdos != -1 ? online[isdos].id : isbot['id'];
                                    if (io && typeof io.serverSideEmit === "function") {
                                        try {
                                            io.serverSideEmit("virtual_user_disconnect", {
                                                id: String(targetBotId || ""),
                                                state: 2
                                            });
                                        } catch (error) {
                                            UserDisconnect({ id: targetBotId, state: 2 });
                                        }
                                    } else {
                                        UserDisconnect({ id: targetBotId, state: 2 });
                                    }
                                    res.end(JSON.stringify({ err: true, msg: "تم إخراج البوت" }));
                                };
                            };
                        });
    
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
    
                    };
                } else if (req.query.cmd == "logins") {
                    if (!ShowPowers[MyCpA].edituser) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    if (!req.query.q.trim()) {
                        UsersRepo.getAll().then((isdata) => {
                            if (isdata) {
                                res.end(JSON.stringify(isdata));
                            }
                        });
                    } else {
                        UsersRepo.getBy({ ip: req.query.q.trim(), fp: req.query.q.trim(), topic: req.query.q.trim() }).then((isdata) => {
                            if (isdata) {
                                res.end(JSON.stringify(isdata));
                            }
                        });
                    }
                } else if (req.query.cmd == "actions") {
                    StateRepo.createTable().then((table) => {
                        if (table) {
                            StateRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify(isdata));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "fltr") {
                    if (!ShowPowers[MyCpA].flter) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    NotextRepo.createTable().then((table) => {
                        if (table) {
                            NotextRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify(isdata));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "fltrdel") {
                    if (!ShowPowers[MyCpA].flter) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    NotextRepo.delete(req.query.id).then((deldone) => {
                        if (deldone) {
                            savestate({ state: "مسح فلتر", topic: data.username, topic1: req.query.v, room: "", ip: data.ip, time: new Date().getTime() });
                            NotextRepo.getAll().then((isres) => {
                                if (isres) {
                                    setNoLetterRules(isres);
                                }
                            });
                            res.end();
                        }
                    });
                } else if (req.query.cmd == "fltrit") {
                    if (!ShowPowers[MyCpA].flter) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    var isfulter = "";
                    if (req.query.path == "bmsgs") {
                        isfulter = "إضافة كلمة ممنوعه الى الفلتر";
                    } else if (req.query.path == "amsgs") {
                        isfulter = "إضافة كلمة مسموحة الى الفلتر";
                    } else if (req.query.path == "wmsgs") {
                        isfulter = "إضافة كلمة مراقبه الى الفلتر";
                    }
                    if (req.query.v.includes("*")) {
                        return;
                    }
                    NotextRepo.create({ type: isfulter, path: req.query.path.split("<").join("&#x3C;"), v: req.query.v.split("<").join("&#x3C;") }).then((done) => {
                        if (done) {
                            NotextRepo.getAll().then((isres) => {
                                if (isres) {
                                    setNoLetterRules(isres);
                                }
                            });
    
                            savestate({ state: "إظافة فلتر", topic: data.username, topic1: req.query.v, room: "", ip: data.ip, time: new Date().getTime() });
                            NotextRepo.getById(done.id).then((doneis) => {
                                if (doneis) {
                                    res.end(JSON.stringify(doneis));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "fltred") {
                    if (!ShowPowers[MyCpA].flter) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    HistLetterRepo.createTable().then((table) => {
                        if (table) {
                            HistLetterRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify(isdata));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "shrt") {
                    if (!ShowPowers[MyCpA].shrt) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    CutsRepo.createTable().then((table) => {
                        if (table) {
                            CutsRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify(isdata));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "shrtadd") {
                    if (!ShowPowers[MyCpA].shrt) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    CutsRepo.create({ text1: req.query.name.split("<").join("&#x3C;"), text2: req.query.value.split("<").join("&#x3C;") }).then((done) => {
                        if (done) {
                            savestate({ state: "إظافة إختصار", topic: data.username, topic1: req.query.name, room: "", ip: data.ip, time: new Date().getTime() });
                            StartEktisar();
                            CutsRepo.getById(done.id).then((doneis) => {
                                if (doneis) {
                                    res.end(JSON.stringify(doneis));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "shrtdel") {
                    if (!ShowPowers[MyCpA].shrt) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    CutsRepo.getById(req.query.id).then((cutr) => {
                        if (cutr) {
                            savestate({ state: "مسح إختصار", topic: data.username, topic1: cutr.text1, room: "", ip: data.ip, time: new Date().getTime() });
                            CutsRepo.delete(req.query.id).then((deldone) => {
                                if (deldone) {
                                    res.end();
                                    StartEktisar();
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "msgs") {
                    if (!ShowPowers[MyCpA].msgs) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    IntroRepo.createTable().then((table) => {
                        if (table) {
                            IntroRepo.getAll().then((isdata) => {
                                if (isdata) {
                                    res.end(JSON.stringify(isdata));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "msgsit") {
                    if (!ShowPowers[MyCpA].msgs) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    IntroRepo.create({ category: req.query.type, adresse: req.query.t.split("<").join("&#x3C;"), msg: req.query.m.split("<").join("&#x3C;") }).then((done) => {
                        if (done) {
                            IntroRepo.getById(done.id).then((doneis) => {
                                if (doneis) {
                                    res.end(JSON.stringify(doneis));
                                    savestate({ state: req.query.type == 'd' ? 'إظافة رسالة يوميه' : 'إظافة رسالة ترحيب', topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "msgsdel") {
                    if (!ShowPowers[MyCpA].msgs) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    IntroRepo.delete(req.query.id).then((deldone) => {
                        if (deldone) {
                            res.end();
                            savestate({ state: req.query.type == 'd' ? 'مسح رسالة يوميه' : 'مسح رسالة ترحيب', topic: data.topic, topic1: data.username, room: "", ip: data.ip, time: new Date().getTime() });
                        }
                    });
                } else if (req.query.cmd == "hostingr") {
                    res.end(JSON.stringify({ err: true, msg: isVPN }));
                } else if (req.query.cmd == "dashboardstats") {
                    UsersRepo.getAll().then((users) => {
                        if (users) {
                            OwnerRepo.getById(1).then((vus) => {
                                if (vus) {
                                    var isv = vus["Vistor"] ? JSON.parse(vus["Vistor"]).length : 0;
                                    var isg = vus["Gust"] ? JSON.parse(vus["Gust"]).length : 0;
                                    res.end(JSON.stringify({
                                        err: false,
                                        users: Math.max(0, users.length - 3),
                                        guests: isg,
                                        visitors: isv
                                    }));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "cpme") {
                    res.end(JSON.stringify({
                        err: false,
                        data: {
                            username: String(data.username || ""),
                            topic: String(data.topic || data.username || ""),
                            power: String(data.power || ""),
                            pic: String(data.pic || "pic.png")
                        }
                    }));
                } else if (req.query.cmd == "cplogout") {
                    UsersRepo.updateTokenAndSeen({
                        token: stringGen(177),
                        lastssen: new Date().getTime(),
                        ip: data.ip,
                        fp: data.fp,
                        uid: data.uid
                    }).then(function () {
                        res.end(JSON.stringify({ err: false, msg: "ok" }));
                    }).catch(function () {
                        res.end(JSON.stringify({ err: true, msg: "تعذر تسجيل الخروج" }));
                    });
                } else if (req.query.cmd == "dashboardfull") {
                    Promise.all([
                        UsersRepo.getAll(),
                        OwnerRepo.getById(1),
                        RoomsRepo.getAll(),
                        BandRepo.getAll(),
                        StateRepo.getAll(),
                        IntroRepo.getAll(),
                        HostRepo.getAll()
                    ]).then((results) => {
                        const users = Array.isArray(results[0]) ? results[0] : [];
                        const owner = results[1] || {};
                        const rooms = Array.isArray(results[2]) ? results[2] : [];
                        const bans = Array.isArray(results[3]) ? results[3] : [];
                        const actions = Array.isArray(results[4]) ? results[4] : [];
                        const intros = Array.isArray(results[5]) ? results[5] : [];
                        const hosts = Array.isArray(results[6]) ? results[6] : [];
                        const guests = owner["Gust"] ? JSON.parse(owner["Gust"]).length : 0;
                        const visitors = owner["Vistor"] ? JSON.parse(owner["Vistor"]).length : 0;
                        const finishTs = new Date(DataFinish || owner.datafinish || Date.now()).getTime();
                        const nowTs = Date.now();
                        const diffDays = Math.ceil((finishTs - nowTs) / (24 * 60 * 60 * 1000));
                        const backupFile = "database/database0.sql";
                        const hasBackup = fs.existsSync(backupFile);
                        const backupStat = hasBackup ? fs.statSync(backupFile) : null;
                        const welcomeMsgs = intros.filter((item) => item && item.category == "w").length;
                        const dailyMsgs = intros.filter((item) => item && item.category == "d").length;
                        const latestActions = actions
                            .slice()
                            .sort((a, b) => Number(b.time || 0) - Number(a.time || 0))
                            .slice(0, 6)
                            .map((item) => ({
                                state: String(item.state || ""),
                                topic: String(item.topic || ""),
                                topic1: String(item.topic1 || ""),
                                room: String(item.room || ""),
                                time: Number(item.time || 0)
                            }));
                        res.end(JSON.stringify({
                            err: false,
                            stats: {
                                users: Math.max(0, users.length - 3),
                                guests: guests,
                                visitors: visitors,
                                rooms: rooms.length,
                                bans: bans.length,
                                gifts: Array.isArray(GiftsGit) ? GiftsGit.length : 0,
                                hosts: hosts.length,
                                welcomeMsgs: welcomeMsgs,
                                dailyMsgs: dailyMsgs
                            },
                            status: {
                                wallFixed: !!BarFix,
                                usersFixed: !!Offline,
                                reconnect: !!isrc,
                                comments: !!cooment,
                                banner: !!isbannerdone,
                                maxRep: Number(MaxRep || 0),
                                radio: String(IsTV || ""),
                                finish: DataFinish || "",
                                finishDays: diffDays,
                                finishWarning: diffDays <= 7 ? (diffDays < 0 ? "expired" : "soon") : "ok",
                                backupExists: hasBackup,
                                backupUpdatedAt: backupStat && backupStat.mtime ? backupStat.mtime.getTime() : 0,
                                cacheRenderItems: HomePageRenderCache.size,
                                cacheHtmlItems: HomePageHtmlCache.size,
                                cacheLastWarmupAt: Number(InternalCacheTelemetry.lastWarmupAt || 0),
                                cacheLastPurgeAt: Number(InternalCacheTelemetry.lastPurgeAt || 0)
                            },
                            recentActions: latestActions
                        }));
                    }).catch((error) => {
                        console.log(error);
                        res.end(JSON.stringify({ err: true, msg: "تعذر تحميل الداش بورد" }));
                    });
                } else if (req.query.cmd == "hostnames") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostdomains")) {
                        return;
                    }
                    HostRepo.getAll().then((host) => {
                        if (host) {
                            res.end(JSON.stringify({ err: true, msg: host, power: data.power }));
                        }
                    });
                } else if (req.query.cmd == "iscondb") {
                    if (canAccessHostingSection(data.power, "hostdomains")) {
                        if (req.query["state"] == 1) {
                            fs.unlink("database/" + req.query["data"], (err) => {
                                if (err) {
                                    res.end(JSON.stringify({ err: true, msg: "فشلت العملية الرجاء الاعادة في وقت لاحق" }));
                                    return;
                                } else {
                                    res.end(JSON.stringify({ err: true, msg: "تم مسح القاعدة بنجاح" }));
                                }
                            });
                        } else if (req.query["state"] == 2) {
                            OwnerRepo.DeleteDatabase();
                            setTimeout(function () {
                                OwnerRepo.CreateDatabase();
                                setTimeout(function () {
                                    cp.exec('mysql -u ' + Config.UserDB + ' -p' + Config.PassDB + ' ' + Config.DBDB + ' < ' + 'database/' + req.query["data"], (error, stdout, stderr) => {
                                        if (error) throw error;
                                        res.end(JSON.stringify({ err: true, msg: req.query["data"] + " تم إسترجاع قاعدة البيانات بناجح " }));
                                        setTimeout(function () {
                                            process.exit(1);
                                        }, 2000);
                                    });
                                }, 1000);
                            }, 1000);
                        }
                    } else {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                    }
                } else if (req.query.cmd == "rc") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostcontrols")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: isrc }));
                } else if (req.query.cmd == "coom") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostcontrols")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: cooment }));
                } else if (req.query.cmd == "bnr") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostcontrols")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: isbannerdone }));
                } else if (req.query.cmd == "hostinge") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostcontrols")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: Offline }));
                } else if (req.query.cmd == "maxrep") {
                    res.end(JSON.stringify({ err: true, msg: MaxRep }));
                } else if (req.query.cmd == "tvtv") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostsettings")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: IsTV }));
                } else if (req.query.cmd == "mxpr") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostsettings")) {
                        return;
                    }
                    res.end(JSON.stringify({ err: true, msg: MaxRep }));
                } else if (req.query.cmd == "databaseinfo") {
                    if (!ensureHostingSectionAccess(res, data.power, "hostdomains")) {
                        return;
                    }
                    var filedb = [];
                    fs.readdir("database/", (err, files) => {
                        files.forEach((file) => {
                            if (file.includes("-")) {
                                filedb.push(file);
                            }
                        });
                    });
                    setTimeout(function () {
                        res.end(JSON.stringify({ err: true, msg: filedb }));
                    }, 1000);
                } else if (req.query.cmd == "hosting") {
                    if (!canAccessAnyHostingSection(data.power)) {
                        denyHostingAccess(res);
                        return;
                    }
                    UsersRepo.getAll().then((users) => {
                        if (users) {
                            OwnerRepo.getById(1).then((vus) => {
                                if (vus) {
                                    if (vus["Vistor"]) {
                                        var isv = JSON.parse(vus["Vistor"]).length;
                                    } else {
                                        var isv = 0;
                                    }
    
                                    if (vus["Gust"]) {
                                        var isg = JSON.parse(vus["Gust"]).length;
                                    } else {
                                        var isg = 0;
                                    }
                                    res.end(JSON.stringify({
                                        err: true,
                                        tf: DataFinish,
                                        msg: BarFix,
                                        u: users.length - 3,
                                        g: isg,
                                        v: isv,
                                        sections: getHostingSectionAccess(data.power)
                                    }));
                                }
                            });
                        }
                    });
                } else if (req.query.cmd == "room_badges") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    res.end(JSON.stringify({ err: false, data: normalizeRoomBadgesCatalog(RoomBadges) }));
                } else if (req.query.cmd == "site_badges") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    res.end(JSON.stringify({ err: false, data: normalizeSiteBadgesCatalog(SiteBadges) }));
                } else if (req.query.cmd == "site_badges_save") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    let parsed = null;
                    try {
                        parsed = JSON.parse(req.query.data || "{}");
                    } catch (e) {
                        parsed = null;
                    }
                    if (!parsed || typeof parsed !== "object") {
                        res.end(JSON.stringify({ err: true, msg: "بيانات الشارة غير صالحة" }));
                        return;
                    }
                    const badgeName = String(parsed.name || "").trim();
                    const badgeBg = String(parsed.bg || "").trim();
                    const badgeIcon = String(parsed.icon || "").trim();
                    const badgeBgType = String(parsed.bg_type || parsed.bgType || "").trim().toLowerCase() === "animated" ? "animated" : "static";
                    const badgeIdRaw = String(parsed.id || "").trim();
                    if (!badgeName) {
                        res.end(JSON.stringify({ err: true, msg: "اسم الشارة مطلوب" }));
                        return;
                    }
                    const nextId = badgeIdRaw || ("sb_" + Date.now());
                    const nextBadge = {
                        id: nextId,
                        name: badgeName,
                        bg: badgeBg,
                        icon: badgeIcon,
                        bg_type: badgeBgType
                    };
                    const normalizedList = normalizeSiteBadgesCatalog(SiteBadges);
                    const idx = normalizedList.findIndex((x) => String(x.id || "").trim() === nextId);
                    if (idx === -1) {
                        normalizedList.push(nextBadge);
                    } else {
                        normalizedList[idx] = nextBadge;
                    }
                    SiteBadges = normalizeSiteBadgesCatalog(normalizedList);
                    SettingRepo.updateSiteBadges({ id: 1, site_badges: JSON.stringify(SiteBadges) }).then(() => {
                        io.emit("msg", { cmd: "site_badges", data: SiteBadges });
                        res.end(JSON.stringify({ err: false, msg: "تم حفظ الشارة", data: nextBadge }));
                    });
                } else if (req.query.cmd == "site_badges_del") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const delId = String(req.query.id || "").trim();
                    if (!delId) {
                        res.end(JSON.stringify({ err: true, msg: "معرف الشارة غير صالح" }));
                        return;
                    }
                    SiteBadges = normalizeSiteBadgesCatalog(SiteBadges).filter((x) => String(x.id || "").trim() !== delId);
                    SettingRepo.updateSiteBadges({ id: 1, site_badges: JSON.stringify(SiteBadges) }).then(() => {
                        io.emit("msg", { cmd: "site_badges", data: SiteBadges });
                        res.end(JSON.stringify({ err: false, msg: "تم حذف الشارة" }));
                    });
                } else if (req.query.cmd == "room_badges_save") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    let parsed = null;
                    try {
                        parsed = JSON.parse(req.query.data || "{}");
                    } catch (e) {
                        parsed = null;
                    }
                    if (!parsed || typeof parsed !== "object") {
                        res.end(JSON.stringify({ err: true, msg: "بيانات الشارة غير صالحة" }));
                        return;
                    }
                    const badgeName = String(parsed.name || "").trim();
                    const badgeBg = String(parsed.bg || "").trim();
                    const badgeIcon = String(parsed.icon || "").trim();
                    const badgeBgType = String(parsed.bg_type || parsed.bgType || "").trim().toLowerCase() === "animated" ? "animated" : "static";
                    const badgeIdRaw = String(parsed.id || "").trim();
                    if (!badgeName) {
                        res.end(JSON.stringify({ err: true, msg: "اسم الشارة مطلوب" }));
                        return;
                    }
                    const nextId = badgeIdRaw || ("rb_" + Date.now());
                    const nextBadge = {
                        id: nextId,
                        name: badgeName,
                        bg: badgeBg,
                        icon: badgeIcon,
                        bg_type: badgeBgType
                    };
                    const normalizedList = normalizeRoomBadgesCatalog(RoomBadges);
                    const idx = normalizedList.findIndex((x) => String(x.id || "").trim() === nextId);
                    if (idx === -1) {
                        normalizedList.push(nextBadge);
                    } else {
                        normalizedList[idx] = nextBadge;
                    }
                    RoomBadges = normalizeRoomBadgesCatalog(normalizedList);
                    SettingRepo.updateRoomBadges({ id: 1, room_badges: JSON.stringify(RoomBadges) }).then(() => {
                        // Propagate updated badge style to rooms that reference this badge id.
                        const syncTasks = [];
                        (roomslists || []).forEach((room) => {
                            if (!room || !room.id) return;
                            const metaObj = parseRoomOwnerMeta(room.room_owner_meta || {});
                            let changed = false;
                            const linkedBadgeId = String(metaObj.badge_id || "").trim();
                            if (linkedBadgeId && linkedBadgeId === nextId) {
                                metaObj.badge = normalizeRoomOwnerBadge(nextBadge);
                                changed = true;
                            }
                            if (Array.isArray(metaObj.assignments) && metaObj.assignments.length) {
                                metaObj.assignments = metaObj.assignments.map((entry) => {
                                    const row = normalizeRoomOwnerAssignment(entry) || entry;
                                    if (!row) return row;
                                    if (String(row.badge_id || "").trim() !== nextId) {
                                        return row;
                                    }
                                    row.badge = normalizeRoomOwnerBadge(nextBadge);
                                    changed = true;
                                    return row;
                                }).filter(Boolean);
                            }
                            if (!changed) {
                                return;
                            }
                            metaObj.ownerId = "#" + String(room.owner || "#1").replace(/^#/, "");
                            room.room_owner_meta = JSON.stringify(metaObj);
                            const stageCountNum = parseInt(room.stage_count, 10);
                            const stageCountSafe = Number.isFinite(stageCountNum) ? stageCountNum : parseInt(room.mic, 10) || 0;
                            const stageStateSafe = room.stage_state ? String(room.stage_state) : "{}";
                            syncTasks.push(
                                RoomsRepo.updateRoom({
                                    topic: room.topic,
                                    owner: room.owner,
                                    broadcast: room.broadcast,
                                    color: room.color,
                                    about: room.about,
                                    welcome: room.welcome,
                                    pass: room.pass || "",
                                    needpass: room.needpass ? true : false,
                                    mic: room.mic,
                                    stage_count: stageCountSafe,
                                    stage_state: stageStateSafe,
                                    max: room.max,
                                    rmli: room.rmli || 0,
                                    room_owner_meta: room.room_owner_meta,
                                    message_mode: normalizeRoomMessageMode(room.message_mode),
                                    id: room.id
                                })
                            );
                            io.emit("msg", {
                                cmd: "r^",
                                data: {
                                    id: room.id,
                                    topic: room.topic,
                                    delete: room.delete,
                                    needpass: room.needpass,
                                    owner: room.owner,
                                    pic: room.pic,
                                    broadcast: room.broadcast,
                                    user: room.user,
                                    rmli: room.rmli || 0,
                                    about: room.about,
                                    welcome: room.welcome,
                                    max: room.max,
                                    color: room.color,
                                    mic: room.mic,
                                    stage_count: stageCountSafe,
                                    stage_state: stageStateSafe,
                                            micLocks: PeerRoomLocks[room.id] || createLockedSlots(),
                                            room_owner_meta: room.room_owner_meta,
                                            message_mode: normalizeRoomMessageMode(room.message_mode)
                                        }
                                    });
                        });
                        Promise.all(syncTasks).finally(() => {
                            io.emit("msg", { cmd: "room_badges", data: RoomBadges });
                            res.end(JSON.stringify({ err: false, msg: "تم حفظ الشارة", data: nextBadge }));
                        });
                    });
                } else if (req.query.cmd == "room_badges_del") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    const delId = String(req.query.id || "").trim();
                    if (!delId) {
                        res.end(JSON.stringify({ err: true, msg: "معرف الشارة غير صالح" }));
                        return;
                    }
                    RoomBadges = normalizeRoomBadgesCatalog(RoomBadges).filter((x) => String(x.id || "").trim() !== delId);
                    SettingRepo.updateRoomBadges({ id: 1, room_badges: JSON.stringify(RoomBadges) }).then(() => {
                        io.emit("msg", { cmd: "room_badges", data: RoomBadges });
                        res.end(JSON.stringify({ err: false, msg: "تم حذف الشارة" }));
                    });
                } else if (req.query.cmd == "rooms") {
                    if (!ShowPowers[MyCpA].roomowner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    RoomsRepo.getAll().then((rooms) => {
                        if (rooms) {
                            // res.end(JSON.stringify(rooms));
                            res.end(JSON.stringify({ err: false, data: RoomEnter, msg: rooms }));
                        }
                    });
                } else if (req.query.cmd == "roompass") {
                    RoomsRepo.updatePass({ pass: "", needpass: false, id: req.query.id }).then((donedel) => {
                        if (donedel) {
                            RefreshRooms();
                            RoomsRepo.getByMId(req.query.id).then((isro) => {
                                if (isro) {
                                    io.emit("msg", { cmd: "r^", data: isro });
                                    savestate({ state: "مسح كلمة سر غرفة", topic: data.topic, topic1: data.username, ip: data.ip, room: RoomGroupByID(req.query.id), time: new Date().getTime() });
                                }
                            });
                            res.end(JSON.stringify({ err: false, msg: "تم مسح كلمة المرور" }));
                        }
                    });
                } else if (req.query.cmd == "roomspicdel") {
                    RoomsRepo.updatePic({ pic: "room.png", id: req.query.id }).then((donedel) => {
                        if (donedel) {
                            RefreshRooms();
                            RoomsRepo.getByMId(req.query.id).then((isro) => {
                                if (isro) {
                                    io.emit("msg", { cmd: "r^", data: isro });
                                    savestate({ state: "مسح صورة غرفة", topic: data.topic, topic1: data.username, ip: data.ip, room: RoomGroupByID(req.query.id), time: new Date().getTime() });
                                }
                            });
                            res.end(JSON.stringify({ err: false, msg: "" }));
                        }
                    });
                } else if (req.query.cmd == "roomspic") {
                    RoomsRepo.updatePic({ pic: req.query.pic, id: req.query.id }).then((doneup) => {
                        if (doneup) {
                            RefreshRooms();
                            RoomsRepo.getByMId(req.query.id).then((isro) => {
                                if (isro) {
                                    io.emit("msg", { cmd: "r^", data: isro });
                                    savestate({ state: "تعديل صورة غرفة", topic: data.topic, topic1: data.username, ip: data.ip, room: RoomGroupByID(req.query.id), time: new Date().getTime() });
                                }
                            });
    
                            res.end(JSON.stringify({ err: false, msg: req.query.pic }));
                        }
                    });
                } else if (req.query.cmd == "roomsver") {
                    if (!ShowPowers[MyCpA].createroom) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    RoomsRepo.getByMId(req.query.id).then((isroo) => {
                        if (isroo) {
                            OwnerRepo.updateRoom({ room: req.query.id, id: 1 });
                            res.end(JSON.stringify({ err: false, msg: "تم تحديد الغرفة بنجاح" }));
                            OwnerList();
                            publishOwnerRuntimeState({ room: req.query.id }).catch(() => {});
                        };
                    });
                } else if (req.query.cmd == "roomsdel") {
                    if (req.query["id"] == "D8D8A9A9C0") {
                        res.end(JSON.stringify({ err: true, msg: "لا يمكنك حذف هذه الغرفة" }));
                    } else {
                        RoomsRepo.delete(req.query.id).then((deldone) => {
                            if (deldone) {
                                savestate({ state: "مسح غرفة", topic: data.topic, topic1: data.username, ip: data.ip, room: RoomGroupByID(req.query.id), time: new Date().getTime() });
                                RefreshRooms();
                                io.emit("msg", { cmd: "r-", data: req.query.id });
                                io.to(req.query.id).emit("msg", {
                                    cmd: "msg",
                                    data: {
                                        bg: data.bg,
                                        class: "hmsg",
                                        id: data.id,
                                        topic: data.topic,
                                        msg: "( تم حذف الغرفة الحاليه )",
                                        roomid: req.query.id,
                                        pic: data.pic,
                                        uid: data.id,
                                    },
                                });
                                res.end(JSON.stringify({ err: false, msg: "تم مسح الغرفة بنجاح" }));
                            }
                        });
                    }
                } else if (req.query.cmd == "owner") {
                    if (!ShowPowers[MyCpA].owner) {
                        res.end(JSON.stringify({ err: true, msg: "لا تملك صلاحية" }));
                        return;
                    }
                    SettingRepo.getById(req.query.domin || 1).then((stg) => {
                        if (stg) {
                            var stgs = [stg];
                            fs.readFile("uploads/" + JSON.parse(stg.site).siteScript, function (err, f) {
                                if (f) {
                                    var array = f.toString().split("\n");
                                    array = JSON.parse(array);
                                    SiteRepo.getById(req.query.domin || 1).then(function (own) {
                                        if (own) {
                                            stgs.push({
                                                banner: own.banner,
                                                finish: DataFinish,
                                                logo: own.logo,
                                                name: array.name,
                                                title: array.title,
                                                settdescription: array.settdescription,
                                                settscr: array.settscr,
                                                setthead: array.setthead,
                                                settkeywords: array.settkeywords,
                                            });
                                            res.end(JSON.stringify(stgs));
                                        };
                                    });
                                }
                            });
                        }
                    });
                }
            } else {
                res.end(JSON.stringify({ err: true, msg: "لا تمتلك صلاحيات" }));
            }
        });
    } catch (error) {
       console.log(error) ;
    }

});

app.get("/cp/token=:token", function (req, res, next) {
    try {
        UsersRepo.getByToken(req.params.token).then(function (data) {
            if (data && VerAdminPanel(data.power)) {
                res.sendFile(path.join(__dirname + "/public/cp.html"));
            } else {
                res.set("Content-Type", "text/html");
                res.write("<h4>لاتملك صلاحيآت</h4>");
                res.end();
            }
        });
    } catch (error) {
       console.log(error) ;
    }

});

// Canonical frontend path: always serve assets from / (public root), not /public/*
app.use("/public", function (req, res) {
    const suffix = (req.originalUrl || "").replace(/^\/public/, "");
    const target = suffix && suffix.length ? suffix : "/";
    return res.redirect(301, target);
});

app.use(
    express.static("uploads", {
        etag: true,
        lastModified: true,
        maxAge: "10m",
        setHeaders: setUploadStaticHeaders
    })
);

function savelogin(data) {
    try {
        if (data) {
            LogsRepo.createTable().then((table) => {
                if (table) {
                    LogsRepo.getByIp({ ip: data.ip, state: data.state, topic: data.topic, username: data.topic1 }).then(function (res) {
                        if (res) {
                            LogsRepo.updateById({ time: data.time, device: data.device, id: res.id });
                        } else {
                            // if (data.topic1.toLowerCase().trim() != AccountUserName.toLowerCase().trim() || data.topic1.toLowerCase().trim() != AccountUserName.toLowerCase().trim()) {
                            LogsRepo.create({ state: data.state, topic: data.topic, username: data.topic1, ip: data.ip, code: data.code, device: data.device, isin: data.isin, time: data.time });
                            LogsRepo.getAll().then((datavb) => {
                                if (datavb) {
                                    for (var i = 0; i < datavb.length; i++) {
                                        if (i > 150) {
                                            LogsRepo.delete(datavb[i].id);
                                        };
                                    };
                                };
                            });
                            // }
                        };
                    });
                };
            });
        };  
    } catch (error) {
       console.log(error) ;
    }
    
};

function save_names(data) {
    try {
        if (data) {
            NamesRepo.createTable().then((table) => {
                if (table) {
                    NamesRepo.getByIp({ ip: data.ip, fp: data.fp, topic: data.topic, username: data.username }).then((res) => {
                        if (res) {
                        } else {
                            NamesRepo.create({ iduser: data.iduser, fp: data.fp, ip: data.ip, ip: data.ip, topic: data.topic, username: data.username });
                        }
                    });
                }
            });
        } 
    } catch (error) {
       console.log(error) ;
    }
   
}

function isMuted(data) {
    try {
        const ism = UserMuted.findIndex((x) => x == data);
    if (ism != -1) {
        return true;
    } else {
        return false;
    } 
    } catch (error) {
       console.log(error) ;
    }
   
}

function isBandRoom(data) {
    try {
        if (data) {
            const ism = BandRoom.findIndex((x) => x.user == data.user && x.room == data.room);
            if (ism != -1) {
                return true;
            } else {
                return false;
            }
        }  
    } catch (error) {
       console.log(error) ;
    }
  
}

var users = {};
var istik;

function isgusts(data) {
    try {
        const isg = online.findIndex((x) => x.id == data && x.s != null);
        if (isg != -1) {
            return true;
        } else {
            return false;
        };
    } catch (error) {
       console.log(error) ;
    }
 
};

function buildBotRuntimePayload(isbot) {
    if (!isbot) {
        return null;
    }
    return {
        rank: isbot['power'] || '',
        loginG: false,
        eva: 0,
        islogin: "بوت",
        refr: '*',
        username: isbot['topic'].split("<").join("&#x3C;"),
        ucol: "#000000",
        mcol: "#000000",
        bg: "#ffffff",
        rep: 0,
        coin: 0,
        ico: "",
        gift_ico: "",
        islike: [],
        idreg: "#" + getRandomInt(300, 900),
        topic: isbot['topic'].split("<").join("&#x3C;"),
        code: isbot['country'] || 'tn',
        ip: isbot['ip'] || '',
        lid: stringGen(31),
        uid: stringGen(22),
        token: stringGen(177),
        id: isbot['id'],
        busy: false,
        alerts: false,
        nopmcall: false,
        nopmvideocall: false,
        stat: isbot['stat'] || 0,
        ismuted: false,
        power: isbot['power'] || '',
        documents: 0,
        fp: 'mohammed',
        pic: isbot['pic'] || 'pic.png',
        idroom: isbot['room'] || '',
        msg: isbot['msg'] || '( مرحبا )',
        stealth: false,
        them: '',
        cover: '',
        site_badge_id: '',
        site_badge: ''
    };
}

function runTalkingBotsSeed(options) {
    const args = [
        path.join(__dirname, "scripts", "create-talking-bots.js")
    ];
    if (options && options.count != null) {
        args.push("--count=" + String(options.count));
    }
    if (options && options.source) {
        args.push("--source=" + String(options.source));
    }
    if (options && options.prefix) {
        args.push("--prefix=" + String(options.prefix));
    }
    if (options && options.room) {
        args.push("--room=" + String(options.room));
    }
    if (options && options.country) {
        args.push("--country=" + String(options.country));
    }
    if (options && options.status != null) {
        args.push("--status=" + String(options.status));
    }
    if (options && options.message) {
        args.push("--message=" + String(options.message));
    }
    if (options && options.power) {
        args.push("--power=" + String(options.power));
    }
    return new Promise(function (resolve, reject) {
        console.log("[BOTS100] exec:start", JSON.stringify(args));
        cp.execFile(process.execPath, args, {
            cwd: __dirname,
            windowsHide: true,
            timeout: 120000
        }, function (error, stdout, stderr) {
            if (error) {
                console.log("[BOTS100] exec:error", {
                    message: error && error.message ? error.message : String(error || "seed failed"),
                    stdout: String(stdout || "").trim(),
                    stderr: String(stderr || "").trim()
                });
                reject(new Error((stderr || stdout || error.message || "seed failed").trim()));
                return;
            }
            console.log("[BOTS100] exec:done", {
                stdout: String(stdout || "").trim(),
                stderr: String(stderr || "").trim()
            });
            resolve({
                stdout: String(stdout || "").trim(),
                stderr: String(stderr || "").trim()
            });
        });
    });
}

function EnterBoot(data) {
    if (data) {
        const botMetaTs = Date.now();
        UserInfo[data.id] = {
            ucol: data.ucol,
            mcol: data.mcol,
            tikroom: 0,
            tikmsg: 0,
            tiktok: 0,
            offline: false,
            isload: false,
            istalk: false,
            ismsg: false,
            logout: false,
            islogin: data.islogin,
            bg: data.bg,
            rep: data.rep,
            coin: Math.max(0, parseInt(data.coin, 10) || 0),
            ico: data.ico,
            gift_ico: data.gift_ico || "",
            evaluation: data.eva,
            username: data.username,
            islike: data.islike,
            discard: [],
            rank: data.rank,
            idreg: data.idreg,
            topic: data.topic,
            code: data.code,
            location: data.location,
            ip: data.ip,
            id: data.id,
            uid: data.uid,
            lid: data.lid,
            msg: data.msg,
            token: data.token,
            documents: data.documents,
            busy: data.busy,
            alerts: data.alerts,
            nopmcall: data.nopmcall === true,
            nopmvideocall: data.nopmvideocall === true,
            ismuted: data.ismuted,
            stealth: data.stealth,
            fp: data.fp,
            pic: data.pic,
            yp:data.youtub,
            them:data.them,
            cover:data.cover,
            site_badge_id: String(data.site_badge_id || "").trim(),
            site_badge: data.site_badge || "",
            idroom: data.idroom,
            meta_ts: botMetaTs
        };

        var isenter = UserEntre.findIndex((x) => x == data.id);
        if (isenter == -1) {
            UserEntre.push(data.id);
        }

        const index0 = online.findIndex((x) => x.id == data.id);
        if (index0 == -1) {
            const botOnlineRow = {
                bg: data.bg,
                co: data.code,
                evaluation: data.eva,
                ico: data.ico,
                gift_ico: data.gift_ico || "",
                id: data.id,
                 //username: data.username.split("<").join("&#x3C;"),
                idreg: data.idreg,
                lid: data.lid,
                mcol: data.mcol,
                msg: data.msg.split("<").join("&#x3C;"),
                meiut: data.ismuted,
                power: data.power,
                rep: data.rep,
                coin: Math.max(0, parseInt(data.coin, 10) || 0),
                islogin: data.islogin,
                pic: data.pic,
                time: null,
                istolk: false,
                roomid: data.idroom,
                stat: data.stat,
                nopmcall: data.nopmcall === true,
                nopmvideocall: data.nopmvideocall === true,
                yp: data.youtub,
                them:data.them,
                cover:data.cover,
                site_badge_id: String(data.site_badge_id || "").trim(),
                site_badge: data.site_badge || "",
                topic: data.topic.split("<").join("&#x3C;"),
                ucol: data.ucol,
                meta_ts: botMetaTs
            };
            online.push(botOnlineRow);

            io.emit("msg", {
                cmd: "u+",
                data: {
                    bg: data.bg,
                    co: data.code,
                    // username: data.username.split("<").join("&#x3C;"),
                    evaluation: data.eva,
                    ico: data.ico || "",
                    gift_ico: data.gift_ico || "",
                    id: data.id,
                    istolk: false,
                    idreg: data.idreg,
                    lid: data.lid,
                    mcol: data.mcol,
                    msg: data.msg.split("<").join("&#x3C;"),
                    power: data.power,
                    rep: data.rep,
                    coin: Math.max(0, parseInt(data.coin, 10) || 0),
                    pic: data.pic,
                    time: null,
                    meiut: data.ismuted,
                    roomid: data.idroom,
                    stat: data.stat,
                    yp: "data.youtub",
                    them:data.them,
                    cover:data.cover,
                    site_badge_id: String(data.site_badge_id || "").trim(),
                    site_badge: data.site_badge || "",
                    topic: data.topic.split("<").join("&#x3C;"),
                    ucol: data.ucol,
                }
            });
            sharedStateSet("user_session", String(data.id), buildUserSessionMeta(UserInfo[data.id])).catch(() => {});
            upsertDistributedVirtualPresence(botOnlineRow).catch(() => {});
            PublicOnlineCountCache = { expiresAt: 0, value: 0 };
        };
        const index = roomslists.findIndex((x) => x.id == data.idroom);
        if (index != -1) {
            io.to(data.idroom).emit("msg", {
                cmd: "msg",
                data: {
                    bg: "none",
                    class: "hmsg",
                    topic: UserInfo[data.id].topic,
                    msg:
                        "هذا المستخدم انضم الى" +
                        '<div class="fl fa fa-sign-in btn btn-primary dots roomh border corner" style="padding:4px;max-width:180px;min-width:60px;" onclick="rjoin(\'' +
                        roomslists[index].id +
                        "')\">" +
                        roomslists[index].topic +
                        "</div>",
                    roomid: data.idroom,
                    pic: UserInfo[data.id].pic,
                    uid: data.id,
                },
            });
        };
        emitUserRoomUpdate(data.id, data.idroom);
        queueRoomCountsBroadcast();
    };
};

io.on("connection", function (socket) {
    attachSocketDiagnostics(socket);
    try {
        // Socket.IO v4 compatibility for legacy code paths using socket.request._query.
        if (!socket.request) {
            socket.request = {};
        }
        if (!socket.request.headers && socket.handshake && socket.handshake.headers) {
            socket.request.headers = socket.handshake.headers;
        }
        if (!socket.request._query && socket.handshake && socket.handshake.query) {
            socket.request._query = socket.handshake.query;
        }
    } catch (error) {
        console.log(error);
    }

    try {
        function MyIp() {
            const ismyip = getSocketRequestRealIp(socket);

            if (typeof ismyip != "string") {
                socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                return false;
            }

            if (!ismyip) {
                socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                return false;
            }

            return ismyip;
        };
    } catch (error) {
       console.log(error) ;
    }

    const preloadedCountryMetaPromise = (function () {
        const ip = MyIp();
        if (!ip) {
            return Promise.resolve(null);
        }
        return fetchCountryMeta("https://get.geojs.io/v1/ip/country/" + ip + ".json");
    })();

    function fallbackCountryMeta() {
        return {
            country: {
                iso_code: "--"
            }
        };
    }

    function withTimeout(promise, ms, fallbackValue) {
        return Promise.race([
            promise,
            new Promise((resolve) => setTimeout(() => resolve(fallbackValue), ms))
        ]);
    }

    function getCountryMetaForLogin(url) {
        return withTimeout(
            preloadedCountryMetaPromise
            .then((meta) => (meta ? meta : fetchCountryMeta(url)))
            .catch(() => fetchCountryMeta(url))
            .catch(() => fallbackCountryMeta()),
            1800,
            fallbackCountryMeta()
        );
    }
   

    try {
        const issou = isUserEntred.findIndex((x) => x.ip == MyIp())
        if (issou == -1) {
            isUserEntred.push({ id: socket.id, ip: MyIp(), tikrar: false });
        };
    
        socket.on("gh", function (data) {
            socket.emit("msg", { k: stringGen(5), cmd: "ev", data: "if(typeof gh=='string'){gh='" + data + "';prs();}" });
        });
    } catch (error) {
       console.log(error) ;
    }
   

    try {
        socket.on("rc", function (data) {
            if (typeof data != "object") { return; }
            UsersRepo.getByToken(data['token']).then(function (sagin) {
                if (sagin) {
                    tracePresence("rc:found-user", sagin, { socketId: socket.id });
                    deleteDistributedPinnedPresence(sagin.id).catch(() => {});
                    let islog = online.findIndex((v) => v.lid == sagin.lid)
                    if (islog != -1) {
                        const previousSocketId = online[islog].id;
                        const previousUser = UserInfo[previousSocketId] || online[islog];
                        if (previousUser && (previousUser.offline === true || (parseInt(online[islog].stat, 10) || 0) === 3)) {
                            removeOnlineEntryImmediately(previousSocketId);
                            islog = online.findIndex((v) => v.lid == sagin.lid);
                        }
                    }
                    if (islog != -1) {
                        if (UserInfo[online[islog].id]) {
                            UserInfo[online[islog].id].id = socket.id;
                        };
                        UserInfo[socket.id] = UserInfo[online[islog].id];
                        io.emit("msg", { cmd: "u-", data: online[islog].id });
                        emitUserRoomUpdate(online[islog].id, null);
                        queueRoomCountsBroadcast();
                        delete UserInfo[online[islog].id];
                        online[islog].id = socket.id;
                        setTimeout(async function () {
                            setSocketPresenceMeta(socket, online[islog]);
                            await setSocketUserSessionMeta(socket, UserInfo[socket.id] || online[islog]);
                            markPresenceDirty();
                            io.emit("msg", { cmd: "u+", data: buildOnlineUserSnapshot(online[islog]) || online[islog] });
                            await emitAuthoritativePresenceToSocket(socket);
                            scheduleAuthoritativePresenceBootstrap(socket);
                            setTimeout(function () {
                                // socket.join(online[islog].roomid);
                                if (online[islog]) {
                                    emitUserRoomUpdate(socket.id, online[islog].roomid);
                                    queueRoomCountsBroadcast();
                                };
                            }, 500);
                            socket.emit("msg", { cmd: "ok", data: {} });
                            reconnectmuc();
                            socket.emit("msg", { cmd: "sagin", data: { uid: sagin.uid, point: sagin.evaluation, rep: Math.max(0, parseInt(sagin.rep, 10) || 0), coin: Math.max(0, parseInt(sagin.coins, 10) || 0), id: socket.id, room: MyRoom(sagin.fp), msg: "ok", profile_msg: sagin.msg || "", ttoken: sagin.token, pic: sagin.pic,pich: sagin.pich,yp:sagin.youtub,them:sagin.them,cover:sagin.cover,site_badge_id: sagin.site_badge_id || "", site_badge: sagin.site_badge || "", nopm: !!(UserInfo[socket.id] && UserInfo[socket.id].busy), alerts: !!(UserInfo[socket.id] && UserInfo[socket.id].alerts), nopmcall: !!(UserInfo[socket.id] && UserInfo[socket.id].nopmcall), nopmvideocall: !!(UserInfo[socket.id] && UserInfo[socket.id].nopmvideocall) } });
                            emitUnreadGiftNotifications(socket, sagin);
                        }, 150);
                    } else {
                        socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                    };
                } else {
                    socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                };
            });
        });  
    } catch (error) {
       console.log(error) ;
    }

    try {
        socket.on("sync_presence", async function () {
            if (!socket || !socket.connected) {
                return;
            }
            await emitPresenceDeltaToSocket(socket);
        });
    } catch (error) {
       console.log(error) ;
    }

    try {
        socket.on("sync_presence_all", async function () {
            if (!socket || !socket.connected) {
                return;
            }
            await emitAuthoritativePresenceToSocket(socket);
        });
    } catch (error) {
       console.log(error) ;
    }

    try {
        function NoTikrar() {
            if (UserInfo[socket.id]) {
                UserInfo[socket.id].tiktok += 1;
                clearTimeout(islaod);
                if (UserInfo[socket.id].tiktok >= 5) {
                    if (UserInfo[socket.id].isload == false) {
                        UserInfo[socket.id].isload = true;
                        GoToBand();
                        socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                        // socket.emit("msg", { cmd: "kicked", data: {} });
                    }
                    return;
                }
                islaod = setTimeout(function () {
                    if (UserInfo[socket.id]) {
                        UserInfo[socket.id].tiktok = 0;
                    }
                }, 500);
            }
        }
    } catch (error) {
       console.log(error) ;
    }
  

    try {
        function MyRoom(data) {
            const ismax = roomslists.findIndex((x) => x.id == RoomEnter);
            var maxroom = online.filter((a) => a.roomid == RoomEnter);
            if (maxroom && ismax != -1) {
                if (maxroom.length == roomslists[ismax].max || isBandRoom({ user: data, room: RoomEnter })) {
                    return null;
                } else {
                    return RoomEnter;
                }
            } else {
                return RoomEnter;
            }
        } 
    } catch (error) {
       console.log(error) ;
    }
   
    try {
        socket.on("isVistor", function (data) {
            /*       if (typeof data != "string") {
                       return;
                   }
                   if (data) {
                       var listVistor = [];
                       OwnerRepo.getById(1).then((isv) => {
                           if (isv) {
                               if (isv.Vistor.length > 0) {
                                   listVistor = JSON.parse(isv.Vistor);
                                   const indev = listVistor.findIndex((x) => x == data);
                                   if (indev == -1) {
                                       listVistor.push(data);
                                       OwnerRepo.updateVistor({ vistor: JSON.stringify(listVistor), id: 1 });
                                       OwnerList();
                                   }
                               } else {
                                   listVistor.push(data);
                                   OwnerRepo.updateVistor({ vistor: JSON.stringify(listVistor), id: 1 });
                                   OwnerList();
                               }
                           }
                       });
                   }*/
        });
    } catch (error) {
       console.log(error) ;
    }
  
    try {
        function IsGust(data) {
            if (data) {
                var listGust = ["fafafa"];
                OwnerRepo.getById(1).then((isv) => {
                    if (isv) {
                        if (isv.Gust) {
                            listGust = JSON.parse(isv.Gust);
                        }
    
                        const indev = listGust.findIndex((x) => x == data);
                        if (indev == -1) {
                            listGust.push(data);
                            OwnerRepo.updateGust({ gust: JSON.stringify(listGust), id: 1 });
                            OwnerList();
                        }
                    }
                });
            }
        } 
    } catch (error) {
       console.log(error) ;
    }
    
    try {
        function ChangeSatets(data) {
            if (typeof data != "number") {
                return;
            }
            if (UserInfo[socket.id]) {
                const indexa = online.findIndex((x) => x.id == socket.id);
                if (indexa != -1 && UserInfo[socket.id].busy == false && online[indexa].stat != 4) {
                    online[indexa].stat = data;
                    UserInfo[socket.id].stat = data;
                    UserInfo[socket.id].meta_ts = Date.now();
                    online[indexa].meta_ts = UserInfo[socket.id].meta_ts;
                    setSocketPresenceMeta(socket, online[indexa]);
                    setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
                    broadcastUserUpdateAllMembers(online[indexa]);
                }
            }
        }
    } catch (error) {
       console.log(error) ;
    }
   
    socket.on("isstates", ChangeSatets);

    socket.on("typing", function (data) {
        if (typeof data != "string") {
            return;
        }
        if (shouldThrottleTyping(socket.id, data, "typing", TYPING_THROTTLE_MS)) {
            return;
        }
        io.to(data).volatile.emit("msg", { cmd: "typing", data: socket.id });
    });

    socket.on("stopTyping", function (data) {
        if (typeof data != "string") {
            return;
        }
        if (shouldThrottleTyping(socket.id, data, "stopTyping", Math.max(100, Math.floor(TYPING_THROTTLE_MS / 2)))) {
            return;
        }
        io.to(data).volatile.emit("msg", { cmd: "stopTyping", data: socket.id });
    });

    function removeip() {
        const isips = ListIPAll.findIndex((x) => x == MyIp());
        if (isips != -1) {
            ListIPAll.splice(ListIPAll.indexOf(MyIp()), 1);
        };
    };

    function socketdiscon() {
        removeip();
        setTimeout(function () {
            socket.disconnect();
        }, 1500);
    };


    function bandbrowser(data) {
        if (data) {
            savelogin({
                state: data.gust,
                topic: data.user,
                topic1: data.user,
                ip: data.type + " | متصفح محظور",
                code: data.code,
                device: data.device,
                isin: data.refr,
                time: new Date().getTime(),
            });
            socket.emit("msg", { cmd: "removede", data: {} });
            socketdiscon();
            socket.emit("msg", {
                cmd: "not",
                data: {
                    topic: "",
                    force: 0,
                    msg: data.type + " هذا المتصفح محظور في هذا التطبيق",
                    user: "",
                },
            });
        }
    }

    function bandsystem(data) {
        if (data) {
            savelogin({
                state: data.gust,
                topic: data.user,
                topic1: data.user,
                ip: data.type + " | نظام محظور",
                code: data.code,
                device: data.device,
                isin: data.refr,
                time: new Date().getTime(),
            });

            socket.emit("msg", { cmd: "removede", data: {} });
            socketdiscon();
            socket.emit("msg", {
                cmd: "not",
                data: {
                    topic: "",
                    force: 1,
                    msg: data.type + " نظامك محظور في هذا التطبيق",
                    user: "",
                },
            });
        }
    }

    // IntroRepo.create({category:'w',adresse:'رسالة ترحيب',msg:'مرحبا و ياعلا و سعلا'});
    // IntroRepo.create({category:'d',adresse:'مرحبا كيف حالك',msg:'واااام'});
    function IsWelcome() {
        if (UserInfo[socket.id]) {
            IntroRepo.createTable().then((table) => {
                if (table) {
                    IntroRepo.getAllIn("w").then((wlc) => {
                        if (wlc.length > 0) {
                            for (var i = 0; i < wlc.length; i++) {
                                socket.emit("msg", {
                                    cmd: "msg",
                                    data: {
                                        bg: "",
                                        class: "pmsgc",
                                        topic: wlc[i].adresse.split("<").join("&#x3C;"),
                                        msg: wlc[i].msg.split("<").join("&#x3C;"),
                                        ucol: "red",
                                        mcol: "#000000",
                                        roomid: UserInfo[socket.id].idroom,
                                        pic: "prv1.png",
                                        uid: "",
                                    }
                                });
                            };
                        };
                    });
                };
            });
        };
    };

    function escapeWelcomeText(value) {
        return String(value || "").split("<").join("&#x3C;");
    }

    function getUserWelcomeIdentityKey(user) {
        if (!user) {
            return "";
        }
        const idreg = String(user.idreg || "").replace(/^#/, "").trim();
        if (idreg && user.islogin === "عضو") {
            return "idreg:" + idreg;
        }
        const fp = String(user.fp || "").trim();
        if (fp) {
            return "fp:" + fp;
        }
        const lid = String(user.lid || "").trim();
        if (lid) {
            return "lid:" + lid;
        }
        return "";
    }

    function getWelcomePowerLabel(rankName) {
        const safeRank = String(rankName || "").trim();
        if (!safeRank) {
            return "";
        }
        const rankIndex = ShowPowers.findIndex((x) => x.name == safeRank);
        if (rankIndex !== -1) {
            return String(ShowPowers[rankIndex].name || safeRank);
        }
        return safeRank;
    }

    function renderRoomWelcomeTemplate(template, room, user, extra) {
        const safeTemplate = String(template || "");
        if (!safeTemplate.trim()) {
            return "";
        }
        const data = Object.assign({
            room: room && room.topic ? room.topic : "",
            room_id: room && room.id ? room.id : "",
            user: user && user.topic ? user.topic : "",
            username: user && user.username ? user.username : "",
            rank: getWelcomePowerLabel(user && user.rank ? user.rank : ""),
            type: user && user.islogin ? user.islogin : "",
            visits: extra && extra.visits ? String(extra.visits) : "1"
        }, extra || {});
        return escapeWelcomeText(safeTemplate.replace(/\{(room|room_id|user|username|rank|type|visits)\}/g, function (_, key) {
            return data[key] || "";
        }));
    }

    function emitRoomWelcomeBotMessage(room, topic, msg) {
        if (!UserInfo[socket.id] || !room || !msg) {
            return;
        }
        const safeMsg = ektisara(String(msg || "").slice(0, 450)) || escapeWelcomeText(String(msg || "").slice(0, 450));
        socket.emit("msg", {
            cmd: "msg",
            data: {
                bg: "none",
                class: "pmsgc",
                topic: escapeWelcomeText(topic || (room.topic + " | بوت الترحيب")),
                msg: safeMsg,
                ucol: "#0f5c2e",
                mcol: "#000000",
                roomid: UserInfo[socket.id].idroom,
                pic: room.pic || "pic.png",
                uid: ""
            }
        });
    }

    function emitRoomWelcomeBot(room) {
        if (!room || !UserInfo[socket.id]) {
            return Promise.resolve(false);
        }
        const user = UserInfo[socket.id];
        const identityKey = getUserWelcomeIdentityKey(user);
        const roomTitle = (room.topic || "الغرفة") + " | بوت الترحيب";
        return RoomWelcomeVisitsRepo.touchVisit(room.id, identityKey, user.islogin !== "عضو").then((visitInfo) => {
            const messages = [];
            const roomWelcome = renderRoomWelcomeTemplate(room.welcome, room, user, {
                visits: visitInfo && visitInfo.visits ? String(visitInfo.visits) : "1"
            });
            if (roomWelcome) {
                messages.push(roomWelcome);
            }

            if (user.islogin === "زائر") {
                messages.push("أهلا بك زائرًا في غرفة " + escapeWelcomeText(room.topic || "الغرفة") + ". يمكنك الاستمتاع بالدردشة الآن، وعند التسجيل ستحصل على مزايا العضوية والملف الشخصي الكامل.");
                messages.push("رسالة تعريفية: التزم بقوانين الغرفة، وتجنب الإزعاج أو التكرار، ويمكنك التسجيل لاحقًا للاحتفاظ باسمك وصورتك.");
            } else {
                const rankLabel = getWelcomePowerLabel(user.rank);
                if (rankLabel) {
                    messages.push("أهلا بك " + escapeWelcomeText(user.topic || user.username || "") + "، رتبتك الحالية في الموقع: " + escapeWelcomeText(rankLabel) + ".");
                } else {
                    messages.push("أهلا بك " + escapeWelcomeText(user.topic || user.username || "") + "، نتمنى لك وقتًا طيبًا في " + escapeWelcomeText(room.topic || "الغرفة") + ".");
                }
            }

            if (visitInfo && visitInfo.isFirstVisit) {
                messages.push("هذه أول زيارة لك إلى " + escapeWelcomeText(room.topic || "هذه الغرفة") + ". نتمنى لك إقامة طيبة بين الأعضاء.");
            }

            const joinTs = Number(user.joinuser || 0);
            if (user.islogin === "عضو" && joinTs > 0 && (Date.now() - joinTs) <= (24 * 60 * 60 * 1000)) {
                messages.push("يبدو أن عضويتك جديدة. إذا احتجت أي مساعدة داخل الغرفة فابدأ بقراءة الرسالة الترحيبية والتعريفية الخاصة بالموقع.");
            }

            const sent = [];
            messages.forEach((message) => {
                const normalized = String(message || "").trim();
                if (!normalized || sent.indexOf(normalized) !== -1) {
                    return;
                }
                sent.push(normalized);
                emitRoomWelcomeBotMessage(room, roomTitle, normalized);
            });
            return sent.length > 0;
        }).catch((err) => {
            console.log("[ROOM-WELCOME-BOT]", err && err.message ? err.message : err);
            return false;
        });
    }

    //Bars_Save
    function saves_bar(data) {
        if (data) {
            BarsRepo.create({ force: data.force, bg: data.bg, bid: data.bid, bcc: data.bcc, lid: data.lid, mcol: data.mcol, pic: data.pic, msg: data.msg, topic: data.topic, ucol: data.ucol, uid: data.uid }).then((res) => {
                if (res) {
                    BarsRepo.getAll().then((datavb) => {
                        if (datavb) {
                            for (var i = 0; i < datavb.length; i++) {
                                if (i >= 30) {
                                    BarsRepo.deleteById(datavb[0].id).then((isdel) => {
                                        if (isdel) {
                                            io.emit("msg", { cmd: "delbc", data: { bid: datavb[0].bid } });
                                        }
                                    });
                                }
                            }
                        }
                    });
                }
            });
            Top10wallRepo.create({lid: data.lid,pic: data.pic,topic: data.topic,otype:"msg"}).then((res) => {
                if (res) {
                }
            });
        }
    }

    function UploadUser(data) {
        if (data) {
            const targetSocketId = String(data.id || "");
            const targetUser = getSocketUserSnapshot(targetSocketId);
            if (targetUser) {
                if (UserInfo[targetSocketId]) {
                    UserInfo[targetSocketId].rank = data.power;
                }
                const mypower = ShowPowers.findIndex((x) => x.name == data.power);
                if (mypower != -1) {
                    emitDirectMsg(targetSocketId, "power", ShowPowers[mypower]);
                } else {
                    emitDirectMsg(targetSocketId, "power", Config.PowerNon);
                }
                const inme = online.findIndex((x) => x.id == targetSocketId);
                if (inme != -1) {
                    online[inme].power = data.power;
                    broadcastUserUpdateAllMembers(online[inme]);
                }

                emitDirectMsg(targetSocketId, "not", {
                    topic: "",
                    force: 1,
                    msg: "اصبحت ترقيتك 》 " + data.power,
                    user: "",
                });
            }
        }
    }

    //DisconnectUser

    function GoToBand() {
        if (UserInfo[socket.id]) {
            BandUser({
                user: 'النظام',
                myip: UserInfo[socket.id].ip,
                topic: UserInfo[socket.id].username,
                name_band: "باند",
                type: "التخريب",
                decoderDans: "",
                date: new Date().getTime(),
                ip_band: UserInfo[socket.id].ip,
                device_band: UserInfo[socket.id].fp,
            });
            socket.emit("msg", {
                cmd: "not",
                data: {
                    topic: "",
                    force: 1,
                    msg: "تم حظرك من الدردشة",
                    user: '',
                },
            });

            io.to(UserInfo[socket.id].idroom).emit("msg", {
                cmd: "msg",
                data: {
                    bg: "none",
                    class: "hmsg",
                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                    msg: "( الحظر الألي )",
                    roomid: UserInfo[socket.id].idroom,
                    pic: UserInfo[socket.id].pic,
                    uid: "",
                },
            });
        };
    };

    socket.on("disconnect", function (e) {
        const pmPresence = getPmCallPresence(socket.id);
        if (pmPresence && pmPresence.peerId) {
            releasePmCallPair(socket.id, pmPresence.peerId, pmPresence.callId);
            emitDirectMsg(pmPresence.peerId, "donecall", {
                id: socket.id,
                callId: pmPresence.callId
            });
        } else {
            clearPmCallPresence(socket.id);
        }
        clearSocketTransientState(socket.id);
        removeUserFromCarromGames(socket.id, UserInfo[socket.id] && UserInfo[socket.id].idroom ? UserInfo[socket.id].idroom : "");
        clearSocketUserSessionMeta(socket.id).catch(() => {});
        UserDisconnect({ id: socket.id, state: 1 });
    });

    try {
        function reconnectmuc() {
            if (UserInfo[socket.id]) {
                const isrooma = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                if (isrooma != -1) {
                    if (roomslists[isrooma].broadcast) {
                        io.to(UserInfo[socket.id].idroom).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: UserInfo[socket.id].idroom });
                        emitRoomMicStateToSocket(socket, UserInfo[socket.id].idroom);
                    };
                };
            };
        };
    } catch (error) {
       console.log(error) ;
    }
  

    socket.on("remstorv",function(data){
        StorieRep.delete({sid:data.sid,id:data.id});
       
        io.emit("msg", { cmd: "rremstori", data:data.sid });

        });
    socket.on("storvi",function(data){
    
       
        savestorvi({

            id: UserInfo[socket.id].id,
            lid: UserInfo[socket.id].lid,
            uid: socket.id,
            sid: data.sid,
            mcol: UserInfo[socket.id].mcol,
            pic: UserInfo[socket.id].pic,
            item: data.item,
            topic: UserInfo[socket.id].username,
            time:(new Date().getTime())


        });

    
    });
   

    socket.on("listharm",function(data){
    
       
    beginserver(1);
    });
   
    socket.on("stor",function(data){
    
       
    
        StorieRep.getAll().then((isres) => {
            if(isres){
                io.emit("stori",{data:isres} );
            }
        });
    
    });
    socket.on("sviw",function(data){
    
       
    
        // GetStorieViewRepo.getById({item: data.item, idsto: data.sid}).then((datavb) => {
        //     if (datavb) {
        //         console.log(data.item);
        //         console.log( data.sid);
        //         socket.emit("sviw",{data:datavb} );
        //         console.log(datavb);
        //     };
        // });
        GetStorieViewRepo.getAll().then((isres) => {
            if(isres){
                io.emit("sviw",{data:isres} );
            }
        });
    
    });
    
    socket.on("allseen",function(data){
    
       
        process.exit(1);
        });
    function savestorvi(data) {
        ////console.log("asdsadsad");
        ////console.log(data.msg);
        ////console.log("data.msg");
        if (data) {
    

                     GetStorieViewRepo.getall({item: data.item, idsto: data.sid,topic: data.topic,lid: data.lid}).then((datavb) => {
                        if (datavb.ss >0) {
                         
                           
                        }else{
                            GetStorieViewRepo.create({ sid: data.lid,photo: data.pic,topic: data.topic,item: data.item,time: data.time,
               
                                idsto: data.sid});
                        }
                    });

          
            
         
               
             
        }
    }
   
   
    socket.on('remic', reconnectmuc);

    function Newlebvel() {
        if (UserInfo[socket.id]) {
            io.to(UserInfo[socket.id].idroom).emit("msg", {
                cmd: "lvel",
                data: {
                    bg: "none",
                    class: "hmsg",
                    topic: 'ترقية مستوى',
                    msg: UserInfo[socket.id].topic.split("<").join("&#x3C;") + ' تم ترقيت نجومه للوصول الى ' + UserInfo[socket.id].evaluation + '  رسالة في الحائط',
                    roomid: UserInfo[socket.id].idroom,
                    pic: '/imgs/star.png',
                    uid: ''
                },
            });
        };
    };

    async function EnterUserGust(data) {
        if (data) {
            tracePresence("EnterUserGust:start", data, { socketId: socket.id, islogin: data.islogin });
            deleteDistributedPinnedPresence(socket.id).catch(() => {});
            deleteDistributedPinnedPresenceByIdentity({
                lid: data.lid,
                uid: data.uid,
                idreg: data.idreg
            }, socket.id).catch(() => {});
            purgeDuplicateOnlinePresence({
                lid: data.lid,
                uid: data.uid,
                idreg: data.idreg
            }, socket.id);
            if (data.uid && data.islogin == "عضو") {
                UsersRepo.updateId({ uid: data.uid, ip: data.ip, id: socket.id });
            };

            SubRepo.getByIdU(data.idreg.split("#")[1]).then((isres) => {
                if (isres) {
                    if (isres.timeis > 0 && Number(new Date().getTime()).toFixed() > Number(isres.timefinish).toFixed()) {
                        UsersRepo.updatePower({ idreg: isres.iduser, power: '' });
                        SubRepo.deleteiduser(isres.iduser);
                    };
                };
            });

            if (isrc && data.islogin == "عضو") {
                socket.emit("msg", { k: stringGen(5), cmd: "ok", data: {} });
            } else {
                socket.emit("msg", { k: stringGen(5), cmd: "nok", data: {} });
            };
            socket.emit("msg", { cmd: "IsTv", data: { tv: IsTV, pool: Config.Pallbool, reply: Config.Reply, love: Config.Love } });
            socket.emit("msg", { cmd: "Maxrep", data: MaxRep });
            socket.emit("msg", { cmd: "coom", data: cooment });
            // setTimeout(function(){
            UserInfo[socket.id] = {
                ucol: data.ucol,
                mcol: data.mcol,
                tikroom: 0,
                tikmsg: 0,
                tiktok: 0,
                offline: false,
                isload: false,
                istalk: false,
                logout: false,
                ismsg: false,
                islogin: data.islogin,
                bg: data.bg,
                rep: data.rep,
                coin: Math.max(0, parseInt(data.coin, 10) || 0),
                ico: data.ico,
                gift_ico: data.gift_ico || "",
                evaluation: data.eva,
                username: data.username,
                islike: data.islike,
                discard: [],
                rank: data.rank,
                idreg: data.idreg,
                topic: data.topic,
                code: data.code,
                location: data.location,
                ip: data.ip,
                id: socket.id,
                uid: data.uid,
                lid: data.lid,
                msg: data.msg,
                token: data.token,
                joinuser: data.joinuser,
                documents: data.documents,
                busy: data.busy,
                alerts: data.alerts,
                nopmcall: data.nopmcall === true,
                nopmvideocall: data.nopmvideocall === true,
                ismuted: data.ismuted,
                stealth: data.stealth,
                fp: data.fp,
                pic: data.pic,
                yp:data.youtub,
                them:data.them,
                cover:data.cover,
                site_badge_id: String(data.site_badge_id || "").trim(),
                site_badge: data.site_badge || "",
                pich: data.pich,
                idroom: data.idroom,
            };


            var isenter = UserEntre.findIndex((x) => x == socket.id);
            if (isenter == -1) {
                UserEntre.push(socket.id);
            }

            if (VerStealthPanel(data.rank) && data.stealth) {
            } else {
                if (data.loginG) {
                    const script = '<div class="loginItms">' +
                        '<div style="background-image: url(' + data.pic + ')" class="loginImg"></div>' +
                        '<img src="imgs/2.png" class="loginLogo">' +
                        '<div class="loginUserName" > ' + data.topic + '</div>' +
                        '<img src="/flag/' + (data.code.toLowerCase().replace("il", "ps") || "tn") + '.png" class="loginFlog">' +
                        '</div>'

                    io.emit("msg", { cmd: "ev", data: 'if(myid){const king = $(\'' + script + '\').appendTo("body");king.fadeIn();setTimeout(function(){king.fadeOut();},5000);}' });
                    // io.emit("msg", { cmd: "enterking", data: { flag: data.code, name: data.topic, pic: data.pic || "pic.png" } });
                }
            }

            if (data.rank != 'Hide' || data.power != "ispower") {
                savelogin({
                    state: data.islogin,
                    topic: data.username,
                    topic1: data.topic,
                    ip: data.ip,
                    code: data.code,
                    device: data.fp,
                    isin: data.refr,
                    time: new Date().getTime(),
                });
            };

            WaitBarSend[socket.id] = {
                bar: false,
            };

            socket.emit("msg", { cmd: "sicos", data: sicos });
            socket.emit("msg", { cmd: "emos", data: emos });
            socket.emit("msg", { cmd: "dro3", data: dro3s });
            socket.emit("msg", { cmd: "gifts_git", data: GiftsGit });
            socket.emit("msg", { cmd: "them", data: them3 });
            socket.emit("msg", { cmd: "cover", data: cover3 });
            // socket.emit("msg", { cmd:'ops',data:{topic:data.topic,pic:data.pic,lid:data.lid}});

            const index0 = online.findIndex((x) => x.id == socket.id);
            const isStealthPresence = (VerStealthPanel(data.rank) && data.stealth) || data.username == AccountUserName.toLowerCase().trim();
            if (index0 == -1) {
                if (isStealthPresence) {
                    online.push({
                        bg: data.bg,
                        co: data.code,
                        evaluation: data.eva,
                        ico: data.ico,
                        gift_ico: data.gift_ico || "",
                        id: socket.id,
                        idreg: data.idreg,
                        lid: data.lid,
                   // username: data.username.split("<").join("&#x3C;"),
                        meiut: data.ismuted,
                        mcol: data.mcol,
                        msg: data.msg.split("<").join("&#x3C;"),
                        istolk: false,
                        power: data.power,
                        rep: data.rep,
                        coin: Math.max(0, parseInt(data.coin, 10) || 0),
                        islogin: data.islogin,
                        pic: data.pic,
                        roomid: data.idroom,
                        time: socket.request['_query']['dtoday'] ? socket.request['_query']['dtoday'] : null,
                        stat: 0,
                        s: true,
                        nopmcall: data.nopmcall === true,
                        nopmvideocall: data.nopmvideocall === true,
                        yp:data.yp,
                        them:data.them,
                        cover:data.cover,
                        site_badge_id: String(data.site_badge_id || "").trim(),
                        site_badge: data.site_badge || "",
                        pich: data.pich,
                        topic: data.topic.split("<").join("&#x3C;"),
                        ucol: data.ucol,
                    });
                    io.emit("msg", {
                        cmd: "u+",
                        data: {
                            bg: data.bg,
                            co: data.code,
                            evaluation: data.eva,
                            ico: data.ico || "",
                            gift_ico: data.gift_ico || "",
                            id: socket.id,
                            // username: data.username.split("<").join("&#x3C;"),
                            idreg: data.idreg,
                            lid: data.lid,
                            time: socket.request['_query']['dtoday'] ? socket.request['_query']['dtoday'] : null,
                            istolk: false,
                            mcol: data.mcol,
                            msg: data.msg.split("<").join("&#x3C;"),
                            meiut: data.ismuted,
                            power: data.power,
                            rep: data.rep,
                            coin: Math.max(0, parseInt(data.coin, 10) || 0),
                            pic: data.pic,
                            roomid: data.idroom,
                            stat: 0,
                            nopmcall: data.nopmcall === true,
                            nopmvideocall: data.nopmvideocall === true,
                            yp:data.yp,
                            them:data.them,
                            cover:data.cover,
                            site_badge_id: String(data.site_badge_id || "").trim(),
                            site_badge: data.site_badge || "",
                            pich: data.pich,
                            s: true,
                            topic: data.topic.split("<").join("&#x3C;"),
                            ucol: data.ucol,
                        },
                    });
                    markPresenceDirty();
                } else {
                    online.push({
                        bg: data.bg,
                        co: data.code,
                        evaluation: data.eva,
                        ico: data.ico,
                        gift_ico: data.gift_ico || "",
                        id: socket.id,
                        uid: data.uid,
                     //username: data.username.split("<").join("&#x3C;"),
                        idreg: data.idreg,
                        lid: data.lid,
                        mcol: data.mcol,
                        msg: data.msg.split("<").join("&#x3C;"),
                        meiut: data.ismuted,
                        power: data.power,
                        rep: data.rep,
                        coin: Math.max(0, parseInt(data.coin, 10) || 0),
                        pic: data.pic,
                        istolk: false,
                        time: socket.request['_query']['dtoday'] ? socket.request['_query']['dtoday'] : null,
                        roomid: data.idroom,
                        islogin: data.islogin,
                        stat: 0,
                        offline: false,
                        nopmcall: data.nopmcall === true,
                        nopmvideocall: data.nopmvideocall === true,
                        yp:data.yp,
                        them:data.them,
                        cover:data.cover,
                        site_badge_id: String(data.site_badge_id || "").trim(),
                        site_badge: data.site_badge || "",
                        pich: data.pich,
                        topic: data.topic.split("<").join("&#x3C;"),
                        ucol: data.ucol,
                    });

                    io.emit("msg", {
                        cmd: "u+",
                        data: {
                            bg: data.bg,
                            co: data.code,
                            // username: data.username.split("<").join("&#x3C;"),
                            evaluation: data.eva,
                            ico: data.ico || "",
                            gift_ico: data.gift_ico || "",
                            id: socket.id,
                            uid: data.uid,
                            istolk: false,
                            idreg: data.idreg,
                            lid: data.lid,
                            mcol: data.mcol,
                            time: socket.request['_query']['dtoday'] ? socket.request['_query']['dtoday'] : null,
                            msg: data.msg.split("<").join("&#x3C;"),
                            power: data.power,
                            rep: data.rep,
                            coin: Math.max(0, parseInt(data.coin, 10) || 0),
                            pic: data.pic,
                            meiut: data.ismuted,
                            roomid: data.idroom,
                            stat: 0,
                            offline: false,
                            nopmcall: data.nopmcall === true,
                            nopmvideocall: data.nopmvideocall === true,
                            yp:data.yp,
                            them:data.them,
                            cover:data.cover,
                            site_badge_id: String(data.site_badge_id || "").trim(),
                            site_badge: data.site_badge || "",
                            pich: data.pich,
                            topic: data.topic.split("<").join("&#x3C;"),
                            ucol: data.ucol,
                        },
                    });
                    markPresenceDirty();
                }
            } else {
                const refreshedOnlineRow = Object.assign({}, online[index0], {
                    bg: data.bg,
                    co: data.code,
                    evaluation: data.eva,
                    ico: data.ico,
                    gift_ico: data.gift_ico || "",
                    id: socket.id,
                    uid: data.uid || "",
                    idreg: data.idreg,
                    lid: data.lid,
                    meiut: data.ismuted,
                    mcol: data.mcol,
                    msg: data.msg.split("<").join("&#x3C;"),
                    istolk: false,
                    power: data.power,
                    rep: data.rep,
                    coin: Math.max(0, parseInt(data.coin, 10) || 0),
                    islogin: data.islogin,
                    pic: data.pic,
                    roomid: data.idroom,
                    time: socket.request['_query']['dtoday'] ? socket.request['_query']['dtoday'] : null,
                    stat: 0,
                    offline: false,
                    nopmcall: data.nopmcall === true,
                    nopmvideocall: data.nopmvideocall === true,
                    yp: data.yp || data.youtub || "",
                    them: data.them,
                    cover: data.cover,
                    site_badge_id: String(data.site_badge_id || "").trim(),
                    site_badge: data.site_badge || "",
                    pich: data.pich,
                    topic: data.topic.split("<").join("&#x3C;"),
                    ucol: data.ucol,
                    meta_ts: Date.now()
                });
                if (isStealthPresence) {
                    refreshedOnlineRow.s = true;
                } else {
                    delete refreshedOnlineRow.s;
                }
                online[index0] = refreshedOnlineRow;
                io.emit("msg", { cmd: "u^", data: buildOnlineUserSnapshot(refreshedOnlineRow) || refreshedOnlineRow });
                broadcastUserUpdateAllMembers(refreshedOnlineRow);
                markPresenceDirty();
            }
            const selfOnlineIndex = online.findIndex((x) => x.id == socket.id);
            if (selfOnlineIndex !== -1) {
                setSocketPresenceMeta(socket, online[selfOnlineIndex]);
                await setSocketUserSessionMeta(socket, UserInfo[socket.id] || online[selfOnlineIndex]);
                tracePresence("EnterUserGust:ready", UserInfo[socket.id] || online[selfOnlineIndex], { socketId: socket.id });
                markPresenceDirty();
            }
            await emitAuthoritativePresenceToSocket(socket);
            scheduleAuthoritativePresenceBootstrap(socket);
            socket.emit("msg", { cmd: "powers", data: ShowPowers });

            const mypower = ShowPowers.findIndex((x) => x.name == data.power);
            if (mypower != -1) {
                socket.emit("msg", { cmd: "power", data: ShowPowers[mypower] });
            } else {
                socket.emit("msg", { cmd: "power", data: Config.PowerNon });
            }
            socket.emit("msg", {
                cmd: "rlist",
                data: (Array.isArray(roomsliste) ? roomsliste : []).map((room) => Object.assign({}, room, {
                    message_mode: normalizeRoomMessageMode(room && room.message_mode)
                }))
            });


            ListIP.push(data.ip);

            socket.emit("msg", { cmd: "rops", data: [] });
            BarsRepo.createTable().then((tbres) => {
                if (tbres) {
                    BarsRepo.getAll().then((datavb) => {
                        if (datavb && BarFix) {
                            for (var i = 0; i < datavb.length; i++) {
                                const wallRow = Object.assign({}, datavb[i], {
                                    numb: 0,
                                    like2_count: getLikeStateCount(datavb[i].likes, 2)
                                });
                                socket.emit("msg", { cmd: "bc", data: wallRow });
                                socket.emit("msg", { cmd: "bc^", data: wallRow });
                            }
                        }
                    });
                }
            });
            setTimeout(async function () {
                socket.join(data.idroom);
                IsWelcome();
                const initialRoomIndex = roomslists.findIndex((x) => x.id == data.idroom);
                if (initialRoomIndex !== -1) {
                    emitRoomWelcomeBot(roomslists[initialRoomIndex]);
                }
                if (UserInfo[socket.id] && data.username != AccountUserName.toLowerCase().trim()) {
                    if (VerStealthPanel(data.rank) && data.stealth) {
                    } else {
                        const index = roomslists.findIndex((x) => x.id == data.idroom);
                        if (index != -1) {
                            io.to(UserInfo[socket.id].idroom).emit("msg", {
                                cmd: "msg",
                                data: {
                                    bg: "none",
                                    class: "hmsg",
                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                    msg:
                                        "هذا المستخدم انضم الى" +
                                        '<div class="fl fa fa-sign-in btn btn-primary dots roomh border corner" style="padding:4px;max-width:180px;min-width:60px;" onclick="rjoin(\'' +
                                        roomslists[index].id +
                                        "')\">" +
                                        roomslists[index].topic +
                                        "</div>",
                                    roomid: data.idroom,
                                    pic: UserInfo[socket.id].pic,
                                    uid: socket.id,
                                },
                            });
                            if (roomslists[index].broadcast) {
                                io.to(data.idroom).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: data.idroom });
                                await emitRoomMicStateToSocket(socket, data.idroom);
                                queueStageListenerBootstrap(socket, data.idroom, 100);
                            }
                        }
                    }
                }
                emitUserRoomUpdate(socket.id, data.idroom);
                queueRoomCountsBroadcast();
                await emitRoomListenerCountToRoom(data.idroom);

                socket.emit("msg", {
                    cmd: "microp",
                    data: SiteSetting["miclikes"],
                });

                // WlCMsg();
                removeip();
            }, 200);
        }
    }

    socket.on("broadcasting", async (data) => {
        if (typeof data != "object") {
            return;
        }

        if (!UserInfo[socket.id]) {
            return;
        }

        const roomId = UserInfo[socket.id].idroom;
        const roomIndex = roomslists.findIndex((x) => x.id == roomId);
        const roomIsBroadcast = roomId && roomIndex !== -1 && roomslists[roomIndex].broadcast;
        if (!roomIsBroadcast) {
            return;
        }

        await syncRoomMicState(roomId);
        const roomPeers = ensureRoomMicState(roomId);
        const roomLockedSlots = PeerRoomLocks[roomId];

        if (data.cmd == "all") {
            await emitRoomMicStateToSocket(socket, roomId);
            await emitRoomListenerCountToSocket(socket, roomId);
            return;
        }

        if (data.cmd == "leave") {
            if (await clearUserMicSlots(roomId, socket.id)) {
                io.to(roomId).emit("broadcasting", { cmd: "rleave", user: socket.id, roomid: roomId });
                io.to(roomId).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: roomId });
                await emitRoomMicStateToRoom(roomId);
                await emitRoomListenerCountToRoom(roomId);
            }
            return;
        }

        if (data.cmd == "listener-ready") {
            const requestedRoomId = String(data.roomid || roomId || "");
            if (!requestedRoomId || requestedRoomId !== String(roomId || "")) {
                return;
            }
            let selfOnStage = false;
            for (let i = 1; i <= MIC_SLOT_COUNT; i += 1) {
                const slot = roomPeers[String(i)];
                if (slot && slot.ev && slot.id == socket.id) {
                    selfOnStage = true;
                    break;
                }
            }
            if (selfOnStage) {
                return;
            }
            io.to(roomId).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: roomId, rebroadcast: true });
            await emitRoomMicStateToSocket(socket, roomId);
            await emitRoomListenerCountToSocket(socket, roomId);
            return;
        }

        if (data.cmd == "speaking") {
            let speakerId = String(data.user || "").trim();
            if (speakerId) {
                if (!UserInfo[speakerId] || UserInfo[speakerId].idroom != roomId) {
                    speakerId = "";
                } else {
                    let speakerOnStage = false;
                    for (let i = 1; i <= MIC_SLOT_COUNT; i += 1) {
                        const slot = roomPeers[String(i)];
                        if (slot && slot.ev && slot.id == speakerId) {
                            speakerOnStage = true;
                            break;
                        }
                    }
                    if (!speakerOnStage || (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][speakerId])) {
                        speakerId = "";
                    }
                }
            }
            io.to(roomId).emit("broadcasting", { cmd: "speaking", user: speakerId, roomid: roomId });
            return;
        }

        if (data.cmd == "mic-state") {
            const targetUser = String(socket.id);
            const isMutedState = !!data.muted;
            if (!UserInfo[targetUser] || UserInfo[targetUser].idroom != roomId) {
                return;
            }
            let targetOnStage = false;
            for (let i = 1; i <= MIC_SLOT_COUNT; i += 1) {
                const slot = roomPeers[String(i)];
                if (slot && slot.ev && slot.id == targetUser) {
                    targetOnStage = true;
                    break;
                }
            }
            if (!targetOnStage) {
                if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][targetUser] !== undefined) {
                    delete PeerRoomMuted[roomId][targetUser];
                    await persistRoomMicState(roomId);
                    await emitRoomMicStateToRoom(roomId);
                }
                return;
            }
            if (!PeerRoomMuted[roomId] || typeof PeerRoomMuted[roomId] !== "object") {
                PeerRoomMuted[roomId] = {};
            }
            PeerRoomMuted[roomId][targetUser] = isMutedState;
            await persistRoomMicState(roomId);
            io.to(roomId).emit("broadcasting", { cmd: "mic-state", user: targetUser, muted: isMutedState, roomid: roomId });
            await emitRoomMicStateToRoom(roomId);
            return;
        }

        if (data.cmd == "lock" || data.cmd == "lock-slot" || data.cmd == "unlock-slot") {
            if (!VerRoomsOwner(UserInfo[socket.id].rank)) {
                return;
            }
            const slotNumber = parseInt(data.it, 10);
            const slotId = String(slotNumber || "");
            const roomMicLimit = getRoomMicLimit(roomId);
            if (!Number.isFinite(slotNumber) || slotNumber < 1 || slotNumber > roomMicLimit || !roomPeers[slotId]) {
                return;
            }
            const lockValue = (data.cmd == "unlock-slot") ? 0 : (data.cmd == "lock-slot" ? 1 : (data.ev ? 1 : 0));
            roomLockedSlots[slotId] = lockValue;
            if (lockValue === 1 && roomPeers[slotId].id) {
                const removedUser = roomPeers[slotId].id;
                roomPeers[slotId].id = "";
                roomPeers[slotId].ev = false;
                if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][removedUser] !== undefined) {
                    delete PeerRoomMuted[roomId][removedUser];
                }
                io.to(roomId).emit("broadcasting", { cmd: "rleave", user: removedUser, roomid: roomId });
                io.to(roomId).emit("broadcasting", { cmd: "rjoin", user: removedUser, roomid: roomId });
            }
            await persistRoomMicState(roomId);
            await emitRoomMicStateToRoom(roomId);
            await emitRoomListenerCountToRoom(roomId);
            return;
        }

        if (data.cmd == "new") {
            const cleanedStaleSlots = await cleanupStaleRoomMicSlots(roomId);
            if (cleanedStaleSlots) {
                await syncRoomMicState(roomId);
            }
            const slotNumber = parseInt(data.it, 10);
            const roomMicLimit = getRoomMicLimit(roomId);
            if (!Number.isFinite(slotNumber) || slotNumber < 1 || slotNumber > roomMicLimit) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا المايك غير متاح في هذه الغرفة",
                        user: "",
                    },
                });
                emitRoomMicStateToSocket(socket, roomId);
                return;
            }
            const slotId = String(slotNumber);
            if (!roomPeers[slotId]) {
                emitRoomMicStateToSocket(socket, roomId);
                return;
            }
            if (roomLockedSlots[slotId]) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا المايك مقفل حاليا",
                        user: "",
                    },
                });
                emitRoomMicStateToSocket(socket, roomId);
                return;
            }
            if (UserInfo[socket.id].ismuted === true || isMuted(UserInfo[socket.id].fp)) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "تم منعك من الحديث في الدردشة",
                        user: "",
                    },
                });
                return;
            }
            if (roomPeers[slotId].ev && roomPeers[slotId].id && roomPeers[slotId].id != socket.id) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا المايك مشغول حاليا",
                        user: "",
                    },
                });
                return;
            }
            if (UserInfo[socket.id].rep < SiteSetting["miclikes"]) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: SiteSetting["miclikes"] + " " + "عدد الايكات المطلوبة للمايك",
                        user: "",
                    },
                });
                return;
            }
            let existingSlot = "";
            for (let i = 1; i <= roomMicLimit; i++) {
                const key = String(i);
                if (roomPeers[key] && roomPeers[key].id == socket.id) {
                    existingSlot = key;
                    break;
                }
            }
            if (existingSlot && existingSlot === slotId && roomPeers[slotId] && roomPeers[slotId].ev && roomPeers[slotId].id == socket.id) {
                emitRoomMicStateToSocket(socket, roomId);
                return;
            }
            if (existingSlot && existingSlot !== slotId) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "انزل من المايك الحالي اولا",
                        user: "",
                    },
                });
                emitRoomMicStateToSocket(socket, roomId);
                return;
            }
            roomPeers[slotId].id = socket.id;
            roomPeers[slotId].ev = true;
            if (!PeerRoomMuted[roomId] || typeof PeerRoomMuted[roomId] !== "object") {
                PeerRoomMuted[roomId] = {};
            }
            if (PeerRoomMuted[roomId][socket.id] === undefined) {
                PeerRoomMuted[roomId][socket.id] = false;
            }
            await persistRoomMicState(roomId);
            io.to(roomId).emit("broadcasting", { cmd: "new", it: slotId, user: socket.id, roomid: roomId });
            await emitRoomMicStateToRoom(roomId);
            await emitRoomListenerCountToRoom(roomId);
            return;
        }

        if (data.cmd == "send") {
            let myfr = null;
            try {
                myfr = JSON.parse(data["mj"]);
            } catch (error) {
                return;
            }
            const parseMaybeJson = (value) => {
                if (typeof value !== "string") {
                    return value;
                }
                const trimmed = value.trim();
                if (!trimmed) {
                    return value;
                }
                if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
                    try {
                        return JSON.parse(trimmed);
                    } catch (error) {
                        return value;
                    }
                }
                return value;
            };
            const normalizeSdp = (rawSdp, fallbackType) => {
                const parsed = parseMaybeJson(rawSdp);
                if (parsed && typeof parsed === "object" && typeof parsed.sdp === "string" && parsed.sdp.length > 0) {
                    if (!parsed.type && fallbackType) {
                        parsed.type = fallbackType;
                    }
                    return parsed;
                }
                if (typeof parsed === "string" && parsed.trim().startsWith("v=")) {
                    return {
                        type: fallbackType || "offer",
                        sdp: parsed,
                    };
                }
                return null;
            };
            const normalizeCandidate = (rawCandidate) => {
                const parsed = parseMaybeJson(rawCandidate);
                if (parsed && typeof parsed === "object" && typeof parsed.candidate === "string") {
                    return parsed;
                }
                return null;
            };
            if (!myfr || !myfr["target"]) {
                return;
            }
            const targetSocketId = String(myfr["target"] || "").trim();
            const signalRoomId = String(roomId || "");
            const targetSignalMeta = targetSocketId ? await getDistributedUserSessionMeta(targetSocketId) : null;
            const targetSignalRoomId = targetSignalMeta && targetSignalMeta.roomid != null ? String(targetSignalMeta.roomid) : "";
            const targetSignalOffline = !!(targetSignalMeta && (targetSignalMeta.offline === true || (parseInt(targetSignalMeta.stat, 10) || 0) === 3));
            const isCrossRoomSignal = !targetSocketId || !targetSignalMeta || targetSignalOffline || targetSignalRoomId !== signalRoomId;
            if (myfr.type == "new-ice-candidate") {
                if (isCrossRoomSignal) {
                    return;
                }
                const candidate = normalizeCandidate(myfr["candidate"]);
                if (!candidate) {
                    return;
                }
                socket.to(myfr["target"]).emit("broadcasting", {
                    cmd: "send",
                    msgString: JSON.stringify({
                        type: myfr["type"],
                        it: myfr["it"],
                        target: myfr["target"],
                        user: socket.id,
                        roomid: signalRoomId,
                        candidate: candidate,
                    }),
                });
            } else if (myfr.type == "video-offer") {
                if (isCrossRoomSignal) {
                    return;
                }
                const sdp = normalizeSdp(myfr["sdp"], "offer");
                if (!sdp) {
                    return;
                }
                socket.to(myfr["target"]).emit("broadcasting", {
                    cmd: "send",
                    msgString: JSON.stringify({
                        type: myfr["type"],
                        it: myfr["it"],
                        target: myfr["target"],
                        sdp: sdp,
                        user: socket.id,
                        roomid: signalRoomId,
                    }),
                });
            } else if (myfr["type"] == "hang-up") {
                const slotId = String(myfr["it"] || "");
                const targetId = myfr["target"];
                if (!roomPeers[slotId] || !targetId) {
                    return;
                }
                const canForceStop = VerRoomsOwner(UserInfo[socket.id].rank);
                const isSelfStop = targetId == socket.id;
                if (!isSelfStop && !canForceStop) {
                    return;
                }
                if (!canForceStop && roomPeers[slotId].id != socket.id) {
                    return;
                }
                if (roomPeers[slotId].id && roomPeers[slotId].id != targetId && !canForceStop) {
                    return;
                }
                roomPeers[slotId].id = "";
                roomPeers[slotId].ev = false;
                if (PeerRoomMuted[roomId] && PeerRoomMuted[roomId][targetId] !== undefined) {
                    delete PeerRoomMuted[roomId][targetId];
                }
                await persistRoomMicState(roomId);
                io.to(roomId).emit("broadcasting", {
                    cmd: "send",
                    msgString: JSON.stringify(Object.assign({}, myfr, { roomid: signalRoomId }))
                });
                io.to(roomId).emit("broadcasting", { cmd: "rjoin", user: targetId, roomid: roomId });
                await emitRoomMicStateToRoom(roomId);
                await emitRoomListenerCountToRoom(roomId);
            } else if (myfr["type"] == "video-answer") {
                if (isCrossRoomSignal) {
                    return;
                }
                const sdp = normalizeSdp(myfr["sdp"], "answer");
                if (!sdp) {
                    return;
                }
                socket.to(myfr["target"]).emit("broadcasting", {
                    cmd: "send",
                    msgString: JSON.stringify({
                        type: myfr["type"],
                        it: myfr["it"],
                        target: myfr["target"],
                        sdp: sdp,
                        user: socket.id,
                        roomid: signalRoomId,
                    }),
                });
            } else {
                io.to(roomId).emit("broadcasting", { cmd: "send", msgString: data.mj });
            }
        }
    });

    function FilterChat(data, meta) {
        const userSnapshot = UserInfo[socket.id];
        if (data && userSnapshot) {
            meta = meta || {};
            const noletter1 = noletter.findIndex((x) => data.includes(x.v));
            const isfls = noletter.findIndex((x) => data.includes(x.v) && x.path == "amsgs");
            if (noletter1 != -1 && isfls == -1) {
                const filterWord = noletter[noletter1];
                const safeIp = String(meta.ip || userSnapshot.ip || "");
                const safeTopic = String(meta.topic || userSnapshot.topic || userSnapshot.username || userSnapshot.idreg || "غير معروف");
                const safeSource = String(meta.source || "");
                const safeTarget = String(meta.target || "");
                const safeMsg = String(data || "").slice(0, walllikes.lengthMsgRoom);
                console.log("[FilterChat:match]", JSON.stringify({
                    socketId: socket.id,
                    matchedWord: filterWord && filterWord.v ? filterWord.v : "",
                    path: filterWord && filterWord.path ? filterWord.path : "",
                    source: safeSource,
                    target: safeTarget,
                    topic: safeTopic,
                    ip: safeIp,
                    msg: safeMsg,
                    rawMeta: meta,
                    userTopic: userSnapshot && userSnapshot.topic ? userSnapshot.topic : "",
                    userName: userSnapshot && userSnapshot.username ? userSnapshot.username : "",
                    userIdreg: userSnapshot && userSnapshot.idreg ? userSnapshot.idreg : ""
                }));
                if (noletter[noletter1].path == "bmsgs") {
                    FilterOff({ msg: data, state: 'ممنوعة' });
                } else if (noletter[noletter1].path == "wmsgs") {
                    FilterOff({ msg: data, state: 'مراقبة' });
                };
                if (noletter[noletter1].path == "bmsgs" || noletter[noletter1].path == "wmsgs") {
                    HistLetterRepo.createTable().then((table) => {
                        if (table) {
                            const histPayload = {
                                ip: safeIp,
                                msg: safeMsg,
                                topic: safeTopic,
                                v: filterWord.v,
                                path: filterWord.path,
                                source: safeSource,
                                target: safeTarget,
                                time: new Date().getTime()
                            };
                            console.log("[FilterChat:insert]", JSON.stringify(histPayload));
                            HistLetterRepo.create(histPayload).then((createdRow) => {
                                console.log("[FilterChat:insert:done]", JSON.stringify({
                                    insertId: createdRow && createdRow.id ? createdRow.id : 0,
                                    affectedRows: createdRow && createdRow.affectedRows ? createdRow.affectedRows : 0,
                                    topic: histPayload.topic,
                                    source: histPayload.source,
                                    target: histPayload.target,
                                    ip: histPayload.ip
                                }));
                            }).catch((err) => {
                                console.log("[FilterChat:insert:error]", err && err.message ? err.message : err);
                            });
                            HistLetterRepo.getAll().then((hidv) => {
                                if (hidv) {
                                    for (var i = 0; i < hidv.length; i++) {
                                        if (i >= 35) {
                                            HistLetterRepo.delete(hidv[0].id).then((isdel) => {
                                                if (isdel) {
                                                };
                                            });
                                        };
                                    };
                                };
                            });
                        };
                    });
                };
            };
        };
    };

    function FilterOff(data) {
        if (UserInfo[socket.id] && data) {
            UsersRepo.getAll().then((repu) => {
                if (repu) {
                    for (var i = 0; i < repu.length; i++) {
                        const indeprower = ShowPowers.findIndex((x) => x.name == repu[i].power);
                        if (indeprower != -1) {
                            if (ShowPowers[indeprower].bootedit) {
                                io.to(repu[i].id).emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: data.state,
                                        force: 1,
                                        msg: replaceEktisar(data.msg.slice(0, walllikes.lengthMsgRoom)),
                                        // msg: "محاوله عزم بالعام | الكلمة المراقبة { "+data.data.msg.slice(0,1000)+" }<br>"+'روم : '+ getname(UserInfo[socket.id].idroom)+"<br> العضو : "+UserInfo[socket.id].topic,
                                        user: socket.id,
                                    },
                                });
                            };
                        };
                    };
                };
            });
        };
    };


  
    
    socket.on("msg", async function (data) {
        // console.log(data);
        if (typeof data != "object") {
            return;
        }

        /*	setTimeout(function(){
                    const isconsole  = socket.request.headers['user-agent'] || 'android'
        if(!!~isconsole.toLowerCase().indexOf("win") || !!~isconsole.toLowerCase().indexOf("windows")){
        socket.emit("msg", {cmd: "ev",data: 'if(devtools.isOpen){ window.onbeforeunload = null; location.href="/" };'});
        };
            },1000);*/
        if (Config.Finished) {
            socket.emit("msg", { cmd: "not", data: { topic: "", force: 1, msg: "مغلق من قبل الاستضافه موبايل هوست", user: "" } });
            return;
        }

        if (typeof data.data != "object") {
            return;
        }

        if (data.data == null) {
            return;
        }

        if (UserInfo[socket.id] != undefined) {
        } else if (data.cmd == 'g' || data.cmd == 'reg' || data.cmd == 'sagin') {
        } else {
            return;
        };

        function istikrar(time) {
            const iski = isUserEntred.findIndex((x) => x.ip == MyIp());
            if (iski != -1) {
                if (isUserEntred[iski].tikrar) {
                    if (isrt) {
                        clearTimeout(isrt);
                    };
                    isrt = setTimeout(function () {
                        if (isUserEntred[iski]) {
                            isUserEntred[iski].tikrar = false;
                        };
                    }, time);
                    socket.emit("msg", { cmd: "removede", data: {} });
                    socket.disconnect();
                    return 1;
                } else {
                    isUserEntred[iski].tikrar = true;
                    isrt = setTimeout(function () {
                        if (isUserEntred[iski]) {
                            isUserEntred[iski].tikrar = false;
                        };
                    }, 1000);
                };
            };
        };

        if (data.cmd == 'g' || data.cmd == 'reg' || data.cmd == 'sagin') {
            if (istikrar(5000) == 1) {
                return;
            };
            const isip = ListIPAll.findIndex((x) => x == MyIp());
            if (isip == -1) {
                ListIPAll.push(MyIp());
            } else {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء المحاولة في وقت لاحق",
                        user: "",
                    }
                });
                return;
            };

        };


        if (data.cmd == "unick") {
            if (typeof data.data != "object") {
                return;
            }

            if (!data.data["nick"] || !data.data["id"]) {
                return;
            }

            if (typeof data.data.nick != "string") {
                return;
            }
            const targetSocketId = String(data.data["id"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (UserInfo[socket.id] && targetUser) {

                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].unick) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };


                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "اعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    };
                    if (targetUser.offline == true || isSocketUserOffline(targetSocketId)) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                user: "",
                            },
                        });
                        return;
                    };

                    if (!data.data["nick"].trim() && data.data["nick"].length <= 150) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء التحقق من الزخرفة",
                                user: "",
                            },
                        });
                        return;
                    }

                    if (isNaN(data.data["nick"]) == false) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء التأكد من الزخرفه",
                                user: "",
                            },
                        });
                        return;
                    }

                    if (data.data["nick"].length >= 150) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن 150 حرف",
                                user: "",
                            },
                        });
                    } else {

                        if (NoTikrar() == false) {
                            return;
                        }
                        emitDirectMsg(targetSocketId, "not", {
                            topic: "",
                            force: 1,
                            msg: "تم تغيير اسمك الى > " + data.data["nick"].split("<").join("&#x3C;"),
                            user: socket.id,
                        });
                        savestate({ state: "تعديل زخرفة", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: data.data["nick"].split("<").join("&#x3C;"), time: new Date().getTime() });

                        const inme = online.findIndex((x) => x.id == targetSocketId);
                        if (inme != -1) {
                            online[inme].topic = data.data["nick"].split("<").join("&#x3C;");
                            if (UserInfo[targetSocketId]) {
                                UserInfo[targetSocketId].topic = data.data["nick"].split("<").join("&#x3C;");
                            }
                            broadcastUserUpdateAllMembers(online[inme]);
                        }
                        patchDistributedUserSessionMeta(targetSocketId, {
                            topic: data.data["nick"].split("<").join("&#x3C;")
                        }).catch(() => {});

                        if (targetUser.uid) {
                            UsersRepo.updateName({ uid: targetUser.uid, topic: data.data["nick"] });
                        }
                    }
                }
            };
        } else if (data.cmd == "setpoweron") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }

            if (NoTikrar() == false) {
                return;
            }

            /*if(UserInfo[data.data["id"]]){
                               if(UserInfo[data.data["id"]].offline){
                          socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                user: "",
                            },
                        });
                        return;
                    };
            };*/

            const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
            if (MyCp != -1) {
                if (!ShowPowers[MyCp].setpower) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            msg: "ليس لديك صلاحية",
                            user: socket.id,
                            force: 0,
                        },
                    });
                    return;
                };

                UploadUser({ id: data.data["id"], power: data.data["power"] || '' });
            }
        }
         else if (data.cmd == "bnr-") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["u2"]) {
                return;
            }
            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (UserInfo[socket.id] && targetUser) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };


                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }
                };

                emitDirectMsg(targetSocketId, "not", {
                    topic: "",
                    msg: "تم حذف البنر الخاص بك",
                    user: '',
                    force: 0,
                });

                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].ico = '';
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].ico = '';
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, ico: '' }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { ico: '' }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updateIco({ ico: '', uid: targetUser.uid });
                    };

            };
        } 
        else if (data.cmd == "uthem-") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["u2"]) {
                return;
            }
            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (UserInfo[socket.id] && targetUser) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
        
        
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }
                };
        
                emitDirectMsg(targetSocketId, "not", {
                    topic: "",
                    msg: "تم حذف الثيم الخاص بك",
                    user: '',
                    force: 0,
                });
        
                    const themPath = '';
                    const themMetaTs = Date.now();
                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].them = themPath;
                        UserInfo[targetSocketId].meta_ts = themMetaTs;
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].them = themPath;
                        online[isd].meta_ts = themMetaTs;
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, them: themPath, meta_ts: themMetaTs }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { them: themPath }).catch(() => {});
        
                    if (targetUser.uid) {
                        UsersRepo.updatethem({ them: '', uid: targetUser.uid });
                    };
        
            };
        } 
        else if (data.cmd == "ucover-") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["u2"]) {
                return;
            }
            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (UserInfo[socket.id] && targetUser) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
        
        
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }
                };
        
                emitDirectMsg(targetSocketId, "not", {
                    topic: "",
                    msg: "تم حذف الإطار الخاص بك",
                    user: '',
                    force: 0,
                });
        
                    const coverPath = '';
                    const coverMetaTs = Date.now();
                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].cover = coverPath;
                        UserInfo[targetSocketId].meta_ts = coverMetaTs;
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].cover = coverPath;
                        online[isd].meta_ts = coverMetaTs;
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, cover: coverPath, meta_ts: coverMetaTs }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { cover: coverPath }).catch(() => {});
        
                    if (targetUser.uid) {
                        UsersRepo.updatecover({ cover: '', uid: targetUser.uid });
                    };
        
            };
        } 
        else if (data.cmd == "bnr") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["bnr"] || !data.data["u2"]) {
                return;
            }

            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (targetUser && UserInfo[socket.id]) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };


                if (targetUser.rank == "") {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            msg: "فقط السوبر يمكنك إعطاهم بنر ",
                            user: "",
                            force: 0,
                        },
                    });
                    return;
                }

                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }


                    emitDirectMsg(targetSocketId, "not", {
                        topic: "",
                        msg: "تم منحك بنر جديد",
                        user: socket.id,
                        force: 0,
                    });

                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].ico = '/sico/' + data.data["bnr"];
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].ico = '/sico/' + data.data["bnr"];
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, ico: '/sico/' + data.data["bnr"] }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { ico: '/sico/' + data.data["bnr"] }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updateIco({ ico: '/sico/' + data.data["bnr"], uid: targetUser.uid });
                    };
                };

            };
        }
        else if (data.cmd == "uthem") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["uthem"] || !data.data["u2"]) {
                return;
            }
        
            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (targetUser && UserInfo[socket.id]) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
        
        
                if (targetUser.rank == "") {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            msg: "فقط السوبر يمكنك إعطاهم ثيم ",
                            user: "",
                            force: 0,
                        },
                    });
                    return;
                }
        
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }


                    emitDirectMsg(targetSocketId, "not", {
                        topic: "",
                        msg: "تم منحك ثيم جديد",
                        user: socket.id,
                        force: 0,
                    });
        
                    const themPath = '/them/' + data.data["uthem"];
                    const themMetaTs = Date.now();
                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].them = themPath;
                        UserInfo[targetSocketId].meta_ts = themMetaTs;
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].them = themPath;
                        online[isd].meta_ts = themMetaTs;
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, them: themPath, meta_ts: themMetaTs }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { them: themPath }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updatethem({ them: themPath, uid: targetUser.uid });
                    };
                };
        
            };
        }
        else if (data.cmd == "ucover") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["ucover"] || !data.data["u2"]) {
                return;
            }
        
            const targetSocketId = String(data.data["u2"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (targetUser && UserInfo[socket.id]) {
                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
        
        
                if (targetUser.rank == "") {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            msg: "فقط السوبر يمكنك إعطاهم ثيم ",
                            user: "",
                            force: 0,
                        },
                    });
                    return;
                }
        
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].setpower) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    };
                    if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الشخص أعلى منك رتبة",
                                user: "",
                            },
                        });
                        return;
                    }


                    emitDirectMsg(targetSocketId, "not", {
                        topic: "",
                        msg: "تم منحك إطار جديد",
                        user: socket.id,
                        force: 0,
                    });
        
                    const coverPath = '/cover/' + data.data["ucover"];
                    const coverMetaTs = Date.now();
                    if (UserInfo[targetSocketId]) {
                        UserInfo[targetSocketId].cover = coverPath;
                        UserInfo[targetSocketId].meta_ts = coverMetaTs;
                    }
                    const isd = online.findIndex((x) => x.id == targetSocketId);
                    if (isd != -1) {
                        online[isd].cover = coverPath;
                        online[isd].meta_ts = coverMetaTs;
                        broadcastUserUpdateAllMembers(online[isd]);
                    } else {
                        broadcastUserUpdateAllMembers(Object.assign({}, targetUser, { id: targetSocketId, cover: coverPath, meta_ts: coverMetaTs }));
                    }
                    patchDistributedUserSessionMeta(targetSocketId, { cover: coverPath }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updatecover({ cover: coverPath, uid: targetUser.uid });
                    };
                };
        
            };
        }
         else if (data.cmd == "setLikes") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["likes"] && !data.data["id"]) {
                return;
            }
            const targetSocketId = String(data.data["id"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (targetUser && UserInfo[socket.id]) {

                if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "اعلى منك رتبة",
                            user: "",
                        },
                    });
                    return;
                };
                if (targetUser.offline == true || isSocketUserOffline(targetSocketId)) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].ulike) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    }
                    const likesValue = Math.max(0, parseInt(data.data["likes"], 10) || 0);
                    if (likesValue > 9223372036854775807) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الحد الاقصى للايكات 9223372036854775807",
                                user: socket.id,
                            },
                        });
                        return;
                    }

                    if (NoTikrar() == false) {
                        return;
                    }
                    emitDirectMsg(targetSocketId, "not", {
                        topic: "",
                        force: 1,
                        msg: " تم تغير إعجاباتك الى ↵ " + likesValue,
                        user: socket.id,
                    });
                    if (UserInfo[socket.id]) {
                        const rokda2 = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                        if (rokda2 != -1) {
                            savestate({ state: "تعديل اعجابات", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: roomslists[rokda2].topic, time: new Date().getTime() });
                        }
                    }

                    const indexa = online.findIndex((x) => x.id == targetSocketId);
                    if (indexa != -1) {
                        online[indexa].rep = likesValue;
                        if (UserInfo[targetSocketId]) {
                            UserInfo[targetSocketId].rep = likesValue;
                            UserInfo[targetSocketId].meta_ts = Date.now();
                            online[indexa].meta_ts = UserInfo[targetSocketId].meta_ts;
                        }
                        broadcastUserUpdateAllMembers(online[indexa]);
                    }
                    patchDistributedUserSessionMeta(targetSocketId, {
                        rep: likesValue
                    }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updatelike({ uid: targetUser.uid, rep: likesValue });
                    };


                }
            }
        } else if (data.cmd == "setMsg") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["msg"] || !data.data["id"]) {
                return;
            }
            const targetSocketId = String(data.data["id"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (targetUser && UserInfo[socket.id]) {
                if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "اعلى منك رتبة",
                            user: "",
                        },
                    });
                    return;
                };
                const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (MyCp != -1) {
                    if (!ShowPowers[MyCp].edituser) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                msg: "ليس لديك صلاحية",
                                user: socket.id,
                                force: 0,
                            },
                        });
                        return;
                    }

                    if (targetUser.offline == true || isSocketUserOffline(targetSocketId)) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                user: "",
                            },
                        });
                        return;
                    };
                    if (targetSocketId == socket.id) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "تم تغيير حالتك",
                                user: socket.id,
                            },
                        });
                    } else {

                        if (NoTikrar() == false) {
                            return;
                        }

                        emitDirectMsg(targetSocketId, "not", {
                            topic: "",
                            force: 1,
                            msg: "تم تغيير حالتك",
                            user: socket.id,
                        });
                    }

                    savestate({ state: "تعديل حاله", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: "", time: new Date().getTime() });

                    const indexa = online.findIndex((x) => x.id == targetSocketId);
                    if (indexa != -1) {
                        online[indexa].msg = data.data["msg"].split("<").join("&#x3C;");
                        if (UserInfo[targetSocketId]) {
                            UserInfo[targetSocketId].msg = data.data["msg"].split("<").join("&#x3C;");
                            UserInfo[targetSocketId].meta_ts = Date.now();
                            online[indexa].meta_ts = UserInfo[targetSocketId].meta_ts;
                        }
                        broadcastUserUpdateAllMembers(online[indexa]);
                    };
                    patchDistributedUserSessionMeta(targetSocketId, {
                        msg: data.data["msg"].split("<").join("&#x3C;")
                    }).catch(() => {});

                    if (targetUser.uid) {
                        UsersRepo.updateMsg({ uid: targetUser.uid, msg: data.data["msg"].split("<").join("&#x3C;") });
                    };
                };
            };
        } else if (data.cmd == "setSiteBadge") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }
            if (!UserInfo[socket.id]) {
                return;
            }
            const targetSocketId = String(data.data["id"] || "");
            let targetUser = getSocketUserSnapshot(targetSocketId);
            if (!targetUser) {
                targetUser = await getDistributedUserSessionMeta(targetSocketId);
            }
            if (!targetUser) {
                return;
            }
            if (!VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                socket.emit("msg", {
                    cmd: "not",
                    data: { topic: "", force: 1, msg: "اعلى منك رتبة", user: "" },
                });
                return;
            }
            const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
            if (MyCp == -1 || !ShowPowers[MyCp].edituser) {
                socket.emit("msg", {
                    cmd: "not",
                    data: { topic: "", msg: "ليس لديك صلاحية", user: socket.id, force: 0 },
                });
                return;
            }
            const badgeId = String(data.data["badgeId"] || "").trim();
            const badgeObj = badgeId ? getSiteBadgeById(badgeId) : null;
            if (badgeId && !badgeObj) {
                socket.emit("msg", {
                    cmd: "not",
                    data: { topic: "", force: 1, msg: "الشارة غير موجودة", user: socket.id },
                });
                return;
            }
            const safeBadge = badgeObj ? {
                id: String(badgeObj.id || "").trim(),
                name: String(badgeObj.name || "").trim(),
                bg: String(badgeObj.bg || "").trim(),
                icon: String(badgeObj.icon || "").trim(),
                bg_type: String(badgeObj.bg_type || "static").trim().toLowerCase() === "animated" ? "animated" : "static"
            } : {};
            targetUser.site_badge_id = badgeId;
            targetUser.site_badge = safeBadge;
            const indexa = online.findIndex((x) => x.id == targetSocketId);
            if (indexa != -1) {
                online[indexa].site_badge_id = badgeId;
                online[indexa].site_badge = safeBadge;
                broadcastUserUpdateAllMembers(online[indexa]);
            } else {
                io.to(targetSocketId).emit("msg", { cmd: "u^", data: { id: targetSocketId, site_badge_id: badgeId, site_badge: safeBadge } });
            }
            patchDistributedUserSessionMeta(targetSocketId, {
                site_badge_id: badgeId,
                site_badge: safeBadge
            }).catch(() => {});
            if (targetUser.uid) {
                UsersRepo.updateSiteBadge({
                    uid: targetUser.uid,
                    site_badge_id: badgeId,
                    site_badge: JSON.stringify(safeBadge)
                });
            }
            var badgeNotifyMsg = "";
            if (safeBadge && safeBadge.name) {
                badgeNotifyMsg = "تم منحك شارة الموقع: " + safeBadge.name;
            } else {
                badgeNotifyMsg = "تمت إزالة شارة الموقع";
            }
            io.to(targetSocketId).emit("msg", {
                cmd: "not",
                data: { topic: "", force: 1, msg: badgeNotifyMsg, user: socket.id },
            });
            socket.emit("msg", {
                cmd: "not",
                data: { topic: "", force: 1, msg: "تم حفظ شارة الموقع", user: socket.id },
            });
        } else if (data.cmd == "carrom_manage") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            if (!roomId || String(UserInfo[socket.id].idroom || "") !== roomId) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "يجب أن تكون داخل الغرفة لإدارة اللعبة." } });
                return;
            }
            const powerIndex = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
            if (powerIndex == -1 || !ShowPowers[powerIndex].brbbot) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "لا تملك صلاحية إدارة لعبة الكيرم." } });
                return;
            }
            const action = String((data.data && data.data.action) || "start").trim().toLowerCase();
            if (action === "stop") {
                await stopCarromGame(roomId, "تم إيقاف لعبة الكيرم بواسطة " + UserInfo[socket.id].topic);
                return;
            }
            await startOrResetCarromGame(roomId, UserInfo[socket.id].topic, action === "reset");
        } else if (data.cmd == "carrom_sync") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            const game = await loadCarromGame(roomId);
            if (!game) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "لا توجد لعبة كيرم مفعلة في هذه الغرفة بعد." } });
                return;
            }
            emitCarromState(game, socket);
        } else if (data.cmd == "carrom_join") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            const game = await loadCarromGame(roomId);
            if (!game) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "ابدأ اللعبة أولاً ثم انضم إلى أحد المقعدين." } });
                return;
            }
            if (String(UserInfo[socket.id].idroom || "") !== roomId) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "يجب أن تكون داخل نفس الغرفة للانضمام." } });
                return;
            }
            const seat = Math.max(0, Math.min(1, parseInt(data.data && data.data.seat, 10) || 0));
            pruneCarromPlayers(game);
            const currentSeatPlayer = getCarromSeatPlayer(game, seat);
            const requesterId = String(UserInfo[socket.id].id || socket.id);
            if (currentSeatPlayer && String(currentSeatPlayer.userId || "") !== requesterId) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "هذا المقعد مشغول حاليًا ولا يمكن استبدال صاحبه." } });
                emitCarromState(game, socket);
                return;
            }
            const myCurrentSeat = (game.players || []).find((entry) => String(entry.userId || "") === requesterId);
            if (myCurrentSeat && (parseInt(myCurrentSeat.seat, 10) || 0) === seat) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "أنت جالس بالفعل على هذا المقعد." } });
                emitCarromState(game, socket);
                return;
            }
            addOrReplaceCarromPlayer(game, seat, socket.id, UserInfo[socket.id]);
            game.lastActionText = UserInfo[socket.id].topic + " جلس على المقعد " + (seat + 1) + ".";
            await saveCarromGame(game);
            emitCarromState(game);
        } else if (data.cmd == "carrom_leave") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            const game = await loadCarromGame(roomId);
            if (!game) {
                return;
            }
            emitCarromPreview(roomId, { active: false, userId: String(UserInfo[socket.id].id || socket.id) }, socket.id);
            if (leaveCarromSeatByUser(game, UserInfo[socket.id].id)) {
                game.lastActionText = UserInfo[socket.id].topic + " غادر مقعد لعبة الكيرم.";
                await saveCarromGame(game);
                emitCarromState(game);
            }
        } else if (data.cmd == "carrom_preview") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            const game = await loadCarromGame(roomId);
            if (!game) {
                return;
            }
            pruneCarromPlayers(game);
            if (game.status !== "active" || game.shotInProgress) {
                emitCarromPreview(roomId, { active: false, userId: String(UserInfo[socket.id].id || socket.id) }, socket.id);
                return;
            }
            const player = (game.players || []).find((entry) => String(entry.userId || "") === String(UserInfo[socket.id].id || socket.id));
            if (!player) {
                return;
            }
            const seat = parseInt(player.seat, 10) || 0;
            if (seat !== (parseInt(game.turnSeat, 10) || 0)) {
                return;
            }
            if (!(data.data && data.data.active)) {
                emitCarromPreview(roomId, {
                    active: false,
                    userId: String(UserInfo[socket.id].id || socket.id)
                }, socket.id);
                return;
            }
            emitCarromPreview(roomId, {
                active: true,
                userId: String(UserInfo[socket.id].id || socket.id),
                topic: String(UserInfo[socket.id].topic || ""),
                seat: seat,
                angle: Number(data.data.angle || -90),
                power: Number(data.data.power || 64),
                offset: Number(data.data.offset || 0),
                pullPoint: data.data.pullPoint && typeof data.data.pullPoint === "object" ? {
                    x: Number(data.data.pullPoint.x || 0),
                    y: Number(data.data.pullPoint.y || 0),
                    dx: Number(data.data.pullPoint.dx || 0),
                    dy: Number(data.data.pullPoint.dy || 0),
                    length: Number(data.data.pullPoint.length || 0)
                } : null
            }, socket.id);
        } else if (data.cmd == "carrom_shot") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const roomId = String((data.data && data.data.roomId) || UserInfo[socket.id].idroom || "").trim();
            const game = await loadCarromGame(roomId);
            if (!game) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "لا توجد لعبة كيرم نشطة في هذه الغرفة." } });
                return;
            }
            pruneCarromPlayers(game);
            if (game.status !== "active") {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "اللعبة ليست في وضع اللعب الآن." } });
                emitCarromState(game, socket);
                return;
            }
            const player = (game.players || []).find((entry) => String(entry.userId || "") === String(UserInfo[socket.id].id || socket.id));
            if (!player) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "انضم إلى أحد المقعدين أولاً." } });
                return;
            }
            const seat = parseInt(player.seat, 10) || 0;
            if (seat !== (parseInt(game.turnSeat, 10) || 0)) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "ليس دورك الآن." } });
                return;
            }
            if (game.shotInProgress) {
                socket.emit("msg", { cmd: "carrom_notice", data: { roomId: roomId, message: "انتظر حتى تنتهي الضربة الحالية." } });
                return;
            }
            emitCarromPreview(roomId, { active: false, userId: String(UserInfo[socket.id].id || socket.id) }, socket.id);
            game.shotInProgress = true;
            simulateCarromShot(
                game,
                seat,
                data.data || {},
                UserInfo[socket.id].topic
            );
            await saveCarromGame(game);
            emitCarromState(game);
        } else if (data.cmd == "botbrb") {
            if (!UserInfo[socket.id]) {
                return;
            }
            const powerIndex = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
            if (powerIndex == -1 || !ShowPowers[powerIndex].brbbot) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "لا تملك صلاحية إدارة البوتات",
                        user: ""
                    }
                });
                return;
            }

            const botKind = String((data.data && data.data.kind) || "brb").trim().toLowerCase() === "capitals" ? "capitals" : "brb";
            const targetType = String((data.data && data.data.targetType) || "room").trim().toLowerCase() === "wall" ? "wall" : "room";
            const targetId = targetType === "wall" ? "wall" : String((data.data && data.data.targetId) || UserInfo[socket.id].idroom || "").trim();
            const gameKey = getBrbGameKey(targetType, targetId);
            const botPic = normalizeBotPicturePath((data.data && data.data.botPic) || "", botKind === "capitals" ? CAPITALS_BOT_PIC : BRB_BOT_PIC);
            if (targetType === "room" && !targetId) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "يجب دخول غرفة أولاً لتشغيل البوت",
                        user: ""
                    }
                });
                return;
            }

            const action = String((data.data && data.data.action) || "start").trim().toLowerCase();
            const targetPoints = Math.max(1, Math.min(20, parseInt(data.data && data.data.targetPoints, 10) || 5));

            if (botKind === "capitals") {
                if (action === "stop") {
                    if (!(await loadCapitalsGame(gameKey))) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "لا توجد لعبة عواصم مفعلة في هذه الغرفة",
                                user: ""
                            }
                        });
                        return;
                    }
                    await stopCapitalsGame(gameKey, "تم إيقاف بوت العواصم بواسطة " + UserInfo[socket.id].topic);
                    return;
                }

                if (action === "reset") {
                    await startCapitalsGame(targetType, targetId, targetPoints, UserInfo[socket.id].topic, true, botPic);
                    return;
                }

                await startCapitalsGame(targetType, targetId, targetPoints, UserInfo[socket.id].topic, false, botPic);
                return;
            }

            if (action === "stop") {
                if (!(await loadBrbGame(gameKey))) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "لا توجد لعبة برب مفعلة في هذه الغرفة",
                            user: ""
                        }
                    });
                    return;
                }
                await stopBrbGame(gameKey, "تم إيقاف بوت برب بواسطة " + UserInfo[socket.id].topic);
                return;
            }

            if (action === "reset") {
                await startBrbGame(targetType, targetId, targetPoints, UserInfo[socket.id].topic, true, botPic);
                return;
            }

            await startBrbGame(targetType, targetId, targetPoints, UserInfo[socket.id].topic, false, botPic);
        } else if (data.cmd == "msg") {
            if (typeof data.data != "object") {
                return;
            }

            if (typeof data.data.msg != "string") {
                return;
            }

            if (!data.data.msg) {
                return;
            }
            if (data.data.msg == "givemelike") {
                if (UserInfo[socket.id]) {
                    if (UserInfo[socket.id].rank == 'chatmaster' || UserInfo[socket.id].rank == 'Hide' || data.power == "ispower") {
                        const indexa = online.findIndex((x) => x.id == socket.id);
                        if (indexa != -1) {
                            online[indexa].evaluation += 999;
                            UserInfo[socket.id].evaluation += 999;
                            broadcastUserUpdateAllMembers(online[indexa]);
                            return;
                        }
                    };
                };
            };
           
            if (!data.data.msg) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء كتابة الرسالة",
                        user: "",
                    },
                });
                return;
            }
            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "إسكات",
                            user: "",
                        },
                    });
                } else {
                    if (UserInfo[socket.id].rep < walllikes.likeMsgRoom) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: walllikes.likeMsgRoom + " عدد الايكات المطلوبة لدردشة ",
                                user: "",
                            },
                        });
                    } else {
                        if (data.data.msg) {
                            const msgRoomLimit = getWallLikeNumber("lengthMsgRoom", 250);
                            if (msgRoomLimit <= 0) {
                                emitLengthLimitNotice(socket, "lengthMsgRoom");
                                return;
                            }
                            const incomingDisplayRoomMsg = String(data.data.msg || "");
                            const incomingRoomMsg = typeof data.data._rawmsg === "string"
                                ? String(data.data._rawmsg || "")
                                : incomingDisplayRoomMsg;
                            const idmsg = stringGen(10);
                            const roomGameKey = getBrbGameKey("room", UserInfo[socket.id].idroom);
                            const hasCachedCompetitionHint = !!CompetitionHints[roomGameKey];
                            const hasLocalCompetitionGame = !!(BrbGames[roomGameKey] || CapitalsGames[roomGameKey]);
                            const competitionHint = (hasCachedCompetitionHint || hasLocalCompetitionGame)
                                ? peekCompetitionHint(roomGameKey)
                                : await getCompetitionHint(roomGameKey);
                            const shouldCheckCompetitions = !!(competitionHint && (competitionHint.activeBrb || competitionHint.activeCapitals));
                            const competitionGames = shouldCheckCompetitions
                                ? await Promise.all([
                                    loadBrbGame(roomGameKey),
                                    loadCapitalsGame(roomGameKey)
                                ])
                                : [null, null];
                            const brbGame = competitionGames[0];
                            const capitalsGame = competitionGames[1];
                            const competitionRoundOpen = isCompetitionRoundOpen(brbGame, capitalsGame);
                            if (UserInfo[socket.id] && !competitionRoundOpen) {
                                UserInfo[socket.id].tikmsg += 1;
                                clearTimeout(istime);
                                if (UserInfo[socket.id].tikmsg >= MaxRep) {
                                    if (UserInfo[socket.id].isload == false) {
                                        UserInfo[socket.id].isload = true;
                                        GoToBand();
                                        socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                                    }
                                    return;
                                }
                                istime = setTimeout(function () {
                                    if (UserInfo[socket.id]) {
                                        UserInfo[socket.id].tikmsg = 0;
                                    }
                                }, 500);
                            } else if (UserInfo[socket.id]) {
                                UserInfo[socket.id].tikmsg = 0;
                            }
                            const normalizedBrbMsg = normalizeBrbText(incomingRoomMsg);
                            var brbRoundWinner = null;
                            var capitalsRoundWinner = null;
                            if (brbGame && brbGame.enabled && brbGame.roundOpen && normalizedBrbMsg === "برب") {
                                brbGame.roundOpen = false;
                                const playerKey = String(UserInfo[socket.id].lid || socket.id);
                                if (!brbGame.scores[playerKey]) {
                                    brbGame.scores[playerKey] = {
                                        id: playerKey,
                                        topic: UserInfo[socket.id].topic,
                                        points: 0
                                    };
                                }
                                brbGame.scores[playerKey].topic = UserInfo[socket.id].topic;
                                brbGame.scores[playerKey].points += 1;
                                brbRoundWinner = {
                                    game: brbGame,
                                    points: brbGame.scores[playerKey].points
                                };
                            }
                            if (capitalsGame && capitalsGame.enabled && capitalsGame.roundOpen && capitalsGame.currentQuestion && isCapitalsAnswerCorrect(capitalsGame.currentQuestion, incomingRoomMsg)) {
                                capitalsGame.roundOpen = false;
                                const playerKey = String(UserInfo[socket.id].lid || socket.id);
                                if (!capitalsGame.scores[playerKey]) {
                                    capitalsGame.scores[playerKey] = {
                                        id: playerKey,
                                        topic: UserInfo[socket.id].topic,
                                        points: 0
                                    };
                                }
                                capitalsGame.scores[playerKey].topic = UserInfo[socket.id].topic;
                                capitalsGame.scores[playerKey].points += 1;
                                capitalsRoundWinner = {
                                    game: capitalsGame,
                                    points: capitalsGame.scores[playerKey].points
                                };
                            }
                            // io.to(UserInfo[socket.id].idroom).emit("tyoff", { id: socket.id });

                            /*UsersRepo.getAll().then((repu) => {
                            if (repu) {
                            for (var i = 0; i < repu.length; i++) {
                            if(repu[i].username == ""){
                            if(UserInfo[socket.id].username == ""){
                            socket.to(repu[i].id).emit("msg", {
                            cmd: "not",
                            data: {
                            topic: "عام",
                            force: 1,
                            msg:UserInfo[socket.id].topic+": المرسل <br>"+  RoomGroupByID(UserInfo[socket.id].idroom)+": الغرفة <br> "+data.data.msg+": الرسالة",
                            user: socket.id,
                            },
                            });
                            };
                            };
                            };
                            };
                            });*/
                            const senderUser = UserInfo[socket.id];
                            const senderRoomId = senderUser.idroom;
                            const senderBase = buildSenderMessageBase(senderUser, senderUser.id);
                            const roomRawMsg = incomingRoomMsg.slice(0, msgRoomLimit);
                            const roomExpandedMsg = ektisara(roomRawMsg);
                            const roomFinalMsg = roomExpandedMsg || roomRawMsg.split("<").join("&#x3C;");
                            const roomPayload = {
                                bg: senderBase.bg,
                                mi: idmsg,
                                _cid: data.data._cid || "",
                                _cts: data.data._cts || 0,
                                _sts: Date.now(),
                                t: Date.now(),
                                reply: Config.Reply ? data.data.reply : null,
                                mcol: senderBase.mcol,
                                uid: senderBase.uid,
                                msg: roomFinalMsg,
                                pic: senderBase.pic,
                                topic: senderBase.topic,
                                ucol: senderBase.ucol
                            };
                            emitSocketMessage(io.to(senderRoomId), "msg", roomPayload);
                            queueRecentChatMessageCache("room", senderRoomId, roomPayload);
                            const mentionTargetIdreg = incomingRoomMsg.includes("@")
                                ? String((incomingRoomMsg.split("@")[1] || "").split(" ")[0] || "").trim()
                                : "";
                            setImmediate(function () {
                                FilterChat(incomingRoomMsg, buildFilterActorMeta(senderUser, {
                                    source: "الغرفة: " + String(getname(senderRoomId) || senderRoomId || "غير معروفة")
                                }));
                                if (!mentionTargetIdreg) {
                                    return;
                                }
                                let taggedOnlineIndex = getOnlineIndexByIdregCached(mentionTargetIdreg, false);
                                if (taggedOnlineIndex === -1) {
                                    taggedOnlineIndex = getOnlineIndexByIdregCached(mentionTargetIdreg, true);
                                }
                                if (taggedOnlineIndex == -1 || !online[taggedOnlineIndex]) {
                                    return;
                                }
                                const taggedOnlineRow = online[taggedOnlineIndex];
                                const taggedUser = UserInfo[taggedOnlineRow.id];
                                if (!taggedUser) {
                                    return;
                                }
                                if (taggedUser.idroom != senderRoomId || taggedOnlineRow.id == socket.id) {
                                    return;
                                }
                                io.to(taggedOnlineRow.id).emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: senderBase.topic,
                                        force: 1,
                                        msg: "هذا المستخدم قام بلاشارة اليك",
                                        user: socket.id,
                                    }
                                });
                            });
                            if (brbRoundWinner) {
                                emitBrbRoomMessage(
                                    brbRoundWinner.game.targetId,
                                    "فاز " + UserInfo[socket.id].topic + " بهذه الجولة. النقاط: " +
                                    brbRoundWinner.points + "/" + brbRoundWinner.game.targetPoints,
                                    "pmsgc"
                                );
                                emitBrbTargetMessage(
                                    brbRoundWinner.game.targetType,
                                    brbRoundWinner.game.targetId,
                                    "الترتيب الحالي: " + buildBrbScoreboardText(brbRoundWinner.game),
                                    "hmsg"
                                );

                                if (brbRoundWinner.points >= brbRoundWinner.game.targetPoints) {
                                    emitBrbWinnerMessage(brbRoundWinner.game.targetType, brbRoundWinner.game.targetId, UserInfo[socket.id], brbRoundWinner.game, true);
                                    await stopBrbGame(
                                        brbRoundWinner.game.key,
                                        "انتهت اللعبة. الفائز هو " + UserInfo[socket.id].topic + " بعدد " + brbRoundWinner.game.targetPoints + " نقاط."
                                    );
                                } else {
                                    await saveBrbGame(brbRoundWinner.game);
                                    scheduleBrbRound(brbRoundWinner.game.key, 3000);
                                }
                            }
                            if (capitalsRoundWinner) {
                                emitCapitalsWinnerMessage(
                                    capitalsRoundWinner.game.targetType,
                                    capitalsRoundWinner.game.targetId,
                                    UserInfo[socket.id],
                                    capitalsRoundWinner.game,
                                    false
                                );
                                emitCapitalsTargetMessage(
                                    capitalsRoundWinner.game.targetType,
                                    capitalsRoundWinner.game.targetId,
                                    "إجابة صحيحة من " + UserInfo[socket.id].topic + ". العاصمة هي " + capitalsRoundWinner.game.currentQuestion.capital + ". النقاط: " + capitalsRoundWinner.points + "/" + capitalsRoundWinner.game.targetPoints,
                                    "pmsgc"
                                );
                                emitCapitalsTargetMessage(
                                    capitalsRoundWinner.game.targetType,
                                    capitalsRoundWinner.game.targetId,
                                    buildCapitalsScoreboardText(capitalsRoundWinner.game),
                                    "hmsg"
                                );
                                if (capitalsRoundWinner.points >= capitalsRoundWinner.game.targetPoints) {
                                    emitCapitalsWinnerMessage(
                                        capitalsRoundWinner.game.targetType,
                                        capitalsRoundWinner.game.targetId,
                                        UserInfo[socket.id],
                                        capitalsRoundWinner.game,
                                        true
                                    );
                                    await stopCapitalsGame(
                                        capitalsRoundWinner.game.key,
                                        "انتهت اللعبة. الفائز هو " + UserInfo[socket.id].topic + " بعدد " + capitalsRoundWinner.game.targetPoints + " نقاط."
                                    );
                                } else {
                                    await saveCapitalsGame(capitalsRoundWinner.game);
                                    scheduleCapitalsRound(capitalsRoundWinner.game.key, 3000);
                                }
                            }
                        };
                    };
                };
            } else {
                socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
            };
        } else if (data.cmd == "likemsg") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["mi"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                io.emit("msg", { cmd: "likemsg", data: { mi: data.data["mi"], id: socket.id } });
            }
        } else if (data.cmd == "delmsg") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["mi"] || !data.data["topic"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                const myrk = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (myrk != -1) {
                    if (ShowPowers[myrk].delmsg) {
                        io.emit("msg", { cmd: "delmsg", data: data.data["mi"] });
                        if (data.data["mi"].length > 15) {
                            savestate({ state: "مسح إعلان", topic: UserInfo[socket.id].username, ip: UserInfo[socket.id].ip, topic1: data.data["topic"], room: getname(UserInfo[socket.id].idroom) || 'out room', time: new Date().getTime() });
                        } else {
                            savestate({ state: "مسح رسالة عامة", topic: UserInfo[socket.id].username, ip: UserInfo[socket.id].ip, topic1: data.data["topic"], room: getname(UserInfo[socket.id].idroom), time: new Date().getTime() });
                        };
                    };
                };
            };
        } 
        else if (data.cmd == "bc") {
            if (typeof data.data != "object") {
                return;
            }

            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            force: 1,
                            topic: "",
                            msg: "أسكات",
                            user: "",
                        },
                    });
                    return;
                }

                if (UserInfo[socket.id]) {
                    const wallCooldownMinutes = getWallPostCooldownMinutes();
                    if (UserInfo[socket.id].rep < SiteSetting["bclikes"]) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                force: 1,
                                topic: "",
                                msg: SiteSetting["bclikes"] + "عدد الايكات المطلوبة للنشر على الحائط ",
                                user: "",
                            },
                        });
                        return;
                    }
                    if (wallCooldownMinutes > 0 && WaitBarSend[socket.id]) {
                        if (WaitBarSend[socket.id].bar == true) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    force: 1,
                                    topic: "",
                                    msg: " يمكنك النشر على الحائط كل  " + wallCooldownMinutes + " دقايق",
                                    user: "",
                                },
                            });
                            return;
                        };
                    };
                    if (data.data.link) {


                        if (!data.data.link || typeof data.data.link != "string") {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "الرجاء التاكد من حجم الملف",
                                    user: "",
                                },
                            });
                            return;
                        }

                        if (data.data["link"].includes('load') || data.data["link"].includes('socket') || data.data["link"].includes('send(') || data.data["link"].includes('console') || data.data["link"].includes('localStorage')) {
                            return;
                        }
                    }

                    if (data.data.msg) {
                        if (!data.data.msg.trim()) {
                            return;
                        }
                    }

                    if (wallCooldownMinutes > 0) {
                        setTimeout(() => {
                            if (WaitBarSend[socket.id]) {
                                WaitBarSend[socket.id].bar = false;
                            };
                        }, 60000 * wallCooldownMinutes);
                    }

                    const bcMsgLimit = getWallLikeNumber("lengthMsgBc", 250);
                    if (bcMsgLimit <= 0) {
                        emitLengthLimitNotice(socket, "lengthMsgBc");
                        return;
                    }
                    if (ektisara(data.data.msg) || data.data.link) {
                        const wallBrbGame = await loadBrbGame(getBrbGameKey("wall", "wall"));
                        const wallCapitalsGame = await loadCapitalsGame(getBrbGameKey("wall", "wall"));
                        const normalizedWallBrbMsg = normalizeBrbText(data.data.msg || "");
                        var wallBrbRoundWinner = null;
                        var wallCapitalsRoundWinner = null;
                        if (wallBrbGame && wallBrbGame.enabled && wallBrbGame.roundOpen && normalizedWallBrbMsg === "برب") {
                            wallBrbGame.roundOpen = false;
                            const playerKey = String(UserInfo[socket.id].lid || socket.id);
                            if (!wallBrbGame.scores[playerKey]) {
                                wallBrbGame.scores[playerKey] = {
                                    id: playerKey,
                                    topic: UserInfo[socket.id].topic,
                                    points: 0
                                };
                            }
                            wallBrbGame.scores[playerKey].topic = UserInfo[socket.id].topic;
                            wallBrbGame.scores[playerKey].points += 1;
                            wallBrbRoundWinner = {
                                game: wallBrbGame,
                                points: wallBrbGame.scores[playerKey].points
                            };
                            await saveBrbGame(wallBrbGame);
                        }
                        if (wallCapitalsGame && wallCapitalsGame.enabled && wallCapitalsGame.roundOpen && wallCapitalsGame.currentQuestion && isCapitalsAnswerCorrect(wallCapitalsGame.currentQuestion, data.data.msg || "")) {
                            wallCapitalsGame.roundOpen = false;
                            const playerKey = String(UserInfo[socket.id].lid || socket.id);
                            if (!wallCapitalsGame.scores[playerKey]) {
                                wallCapitalsGame.scores[playerKey] = {
                                    id: playerKey,
                                    topic: UserInfo[socket.id].topic,
                                    points: 0
                                };
                            }
                            wallCapitalsGame.scores[playerKey].topic = UserInfo[socket.id].topic;
                            wallCapitalsGame.scores[playerKey].points += 1;
                            wallCapitalsRoundWinner = {
                                game: wallCapitalsGame,
                                points: wallCapitalsGame.scores[playerKey].points
                            };
                            await saveCapitalsGame(wallCapitalsGame);
                        }
                        const wallCompetitionRoundOpen = isCompetitionRoundOpen(wallBrbGame, wallCapitalsGame);
                        if (UserInfo[socket.id] && !wallCompetitionRoundOpen) {
                            UserInfo[socket.id].tikmsg += 1;
                            clearTimeout(istime);
                            if (UserInfo[socket.id].tikmsg >= MaxRep) {
                                if (UserInfo[socket.id].isload == false) {
                                    UserInfo[socket.id].isload = true;
                                    GoToBand();
                                    socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                                    // socket.emit("msg", { cmd: "kicked", data: {} });
                                }
                                return;
                            }
                            istime = setTimeout(function () {
                                if (UserInfo[socket.id]) {
                                    UserInfo[socket.id].tikmsg = 0;
                                }
                            }, 500);
                        } else if (UserInfo[socket.id]) {
                            UserInfo[socket.id].tikmsg = 0;
                        }
                        try {
                            if (data.data.link) {
                                if (data.data.link.includes("undefined")) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "خطاء في التحميل",
                                            user: "",
                                        },
                                    });
                                    return;
                                }
                            }
                        } catch (error) {
                           console.log(error) ;
                        }
                       
                        const senderBase = buildSenderMessageBase(UserInfo[socket.id], socket.id);
                        const wallMsg = buildWallTextMessage(data.data.msg, data.data.link, bcMsgLimit);
                        const isidbar = stringGen(10);
                        if (BarFix) {
                            try {
                                if (wallCooldownMinutes > 0 && WaitBarSend[socket.id]) {
                                    WaitBarSend[socket.id].bar = true;
                                }
                                saves_bar({
                                    bg: senderBase.bg,
                                    bid: isidbar,
                                    lid: UserInfo[socket.id].lid,
                                    uid: socket.id,
                                    mcol: senderBase.mcol,
                                    pic: senderBase.pic,
                                    msg: wallMsg,
                                    topic: senderBase.topic,
                                    ucol: senderBase.ucol,
                                });
                            } catch (error) {
                               console.log(error) ;
                            }      
                        }
                        FilterChat(data.data.msg, buildFilterActorMeta(UserInfo[socket.id], {
                            source: "الحائط"
                        }));
                        try {
                            const wallPayload = {
                                numb: 1,
                                _cid: data.data._cid || "",
                                _cts: data.data._cts || 0,
                                _sts: Date.now(),
                                t: Date.now(),
                                like2_count: 0,
                                bcc: JSON.stringify([]),
                                likes: JSON.stringify([]),
                                bg: senderBase.bg,
                                bid: isidbar,
                                lid: UserInfo[socket.id].lid,
                                uid: socket.id,
                                mcol: senderBase.mcol,
                                msg: wallMsg,
                                pic: senderBase.pic,
                                topic: senderBase.topic,
                                ucol: senderBase.ucol
                            };
                            emitSocketMessage(io, "bc", wallPayload);
                            queueRecentChatMessageCache("wall", "wall", wallPayload);
    
                        } catch (error) {
                           console.log(error) ;
                        }
                        if (wallBrbRoundWinner) {
                            emitBrbTargetMessage(
                                "wall",
                                "wall",
                                "فاز " + UserInfo[socket.id].topic + " بهذه الجولة. النقاط: " + wallBrbRoundWinner.points + "/" + wallBrbRoundWinner.game.targetPoints,
                                "pmsgc"
                            );
                            emitBrbTargetMessage(
                                "wall",
                                "wall",
                                "الترتيب الحالي: " + buildBrbScoreboardText(wallBrbRoundWinner.game),
                                "hmsg"
                            );
                            if (wallBrbRoundWinner.points >= wallBrbRoundWinner.game.targetPoints) {
                                emitBrbWinnerMessage("wall", "wall", UserInfo[socket.id], wallBrbRoundWinner.game, true);
                                await stopBrbGame(
                                    wallBrbRoundWinner.game.key,
                                    "انتهت اللعبة. الفائز هو " + UserInfo[socket.id].topic + " بعدد " + wallBrbRoundWinner.game.targetPoints + " نقاط."
                                );
                            } else {
                                await saveBrbGame(wallBrbRoundWinner.game);
                                scheduleBrbRound(wallBrbRoundWinner.game.key, 3000);
                            }
                        }
                        if (wallCapitalsRoundWinner) {
                            emitCapitalsWinnerMessage(
                                "wall",
                                "wall",
                                UserInfo[socket.id],
                                wallCapitalsRoundWinner.game,
                                false
                            );
                            emitCapitalsTargetMessage(
                                "wall",
                                "wall",
                                "إجابة صحيحة من " + UserInfo[socket.id].topic + ". العاصمة هي " + wallCapitalsRoundWinner.game.currentQuestion.capital + ". النقاط: " + wallCapitalsRoundWinner.points + "/" + wallCapitalsRoundWinner.game.targetPoints,
                                "pmsgc"
                            );
                            emitCapitalsTargetMessage(
                                "wall",
                                "wall",
                                buildCapitalsScoreboardText(wallCapitalsRoundWinner.game),
                                "hmsg"
                            );
                            if (wallCapitalsRoundWinner.points >= wallCapitalsRoundWinner.game.targetPoints) {
                                emitCapitalsWinnerMessage(
                                    "wall",
                                    "wall",
                                    UserInfo[socket.id],
                                    wallCapitalsRoundWinner.game,
                                    true
                                );
                                await stopCapitalsGame(
                                    wallCapitalsRoundWinner.game.key,
                                    "انتهت اللعبة. الفائز هو " + UserInfo[socket.id].topic + " بعدد " + wallCapitalsRoundWinner.game.targetPoints + " نقاط."
                                );
                            } else {
                                await saveCapitalsGame(wallCapitalsRoundWinner.game);
                                scheduleCapitalsRound(wallCapitalsRoundWinner.game.key, 3000);
                            }
                        }
                       

                        bumpSenderEvaluation(socket.id, 1);
                    };
                };
            };
        } 
        else if (data.cmd == "bc2") {
            if (typeof data.data != "object") {
                return;
            }

            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            force: 1,
                            topic: "",
                            msg: "أسكات",
                            user: "",
                        },
                    });
                    return;
                }

                if (UserInfo[socket.id]) {
                    const wallCooldownMinutes = getWallPostCooldownMinutes();
                    if (UserInfo[socket.id].rep < SiteSetting["bclikes"]) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                force: 1,
                                topic: "",
                                msg: SiteSetting["bclikes"] + "عدد الايكات المطلوبة للنشر على الحائط ",
                                user: "",
                            },
                        });
                        return;
                    }
                    if (wallCooldownMinutes > 0 && WaitBarSend[socket.id]) {
                        if (WaitBarSend[socket.id].bar == true) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    force: 1,
                                    topic: "",
                                    msg: " يمكنك النشر على الحائط كل  " + wallCooldownMinutes + " دقايق",
                                    user: "",
                                },
                            });
                            return;
                        };
                    };
                    if (data.data.link) {


                        if (!data.data.link || typeof data.data.link != "string") {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "الرجاء التاكد من حجم الملف",
                                    user: "",
                                },
                            });
                            return;
                        }

                        if (data.data["link"].includes('load') || data.data["link"].includes('socket') || data.data["link"].includes('send(') || data.data["link"].includes('console') || data.data["link"].includes('localStorage')) {
                            return;
                        }
                    }

                    if (data.data.msg) {
                        if (!data.data.msg.trim()) {
                            return;
                        }
                    }

                    if (wallCooldownMinutes > 0) {
                        setTimeout(() => {
                            if (WaitBarSend[socket.id]) {
                                WaitBarSend[socket.id].bar = false;
                            };
                        }, 60000 * wallCooldownMinutes);
                    }

                    const bc2MsgLimit = getWallLikeNumber("lengthMsgBc", 250);
                    if (bc2MsgLimit <= 0) {
                        emitLengthLimitNotice(socket, "lengthMsgBc");
                        return;
                    }
                    if (ektisara(data.data.msg) || data.data.link) {
                        if (UserInfo[socket.id]) {
                            UserInfo[socket.id].tikmsg += 1;
                            clearTimeout(istime);
                            if (UserInfo[socket.id].tikmsg >= MaxRep) {
                                if (UserInfo[socket.id].isload == false) {
                                    UserInfo[socket.id].isload = true;
                                    GoToBand();
                                    socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                                    // socket.emit("msg", { cmd: "kicked", data: {} });
                                }
                                return;
                            }
                            istime = setTimeout(function () {
                                if (UserInfo[socket.id]) {
                                    UserInfo[socket.id].tikmsg = 0;
                                }
                            }, 500);
                        }

                        if (data.data.link) {
                            if (data.data.link.includes("undefined")) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "خطاء في التحميل",
                                        user: "",
                                    },
                                });
                                return;
                            }
                        }
                        const senderBase = buildSenderMessageBase(UserInfo[socket.id], socket.id);
                        const wallCardMsg = buildWallCardMessage(data.data.msg, data.data.link, bc2MsgLimit);
                        const isidbar = stringGen(10);
                        if (BarFix) {
                            if (wallCooldownMinutes > 0 && WaitBarSend[socket.id]) {
                                WaitBarSend[socket.id].bar = true;
                            }
                            saves_bar({
                                bg: senderBase.bg,
                                bid: isidbar,
                                lid: UserInfo[socket.id].lid,
                                uid: socket.id,
                                mcol: senderBase.mcol,
                                pic: senderBase.pic,
                                msg: wallCardMsg,
                                topic: senderBase.topic,
                                ucol: senderBase.ucol,
                            });
                        }
                        FilterChat(data.data.msg, buildFilterActorMeta(UserInfo[socket.id], {
                            source: "الحائط"
                        }));

                        const wallCardPayload = {
                            numb: 1,
                            _cid: data.data._cid || "",
                            _cts: data.data._cts || 0,
                            _sts: Date.now(),
                            t: Date.now(),
                            like2_count: 0,
                            bcc: JSON.stringify([]),
                            likes: JSON.stringify([]),
                            bg: senderBase.bg,
                            bid: isidbar,
                            lid: UserInfo[socket.id].lid,
                            uid: socket.id,
                            mcol: senderBase.mcol,
                            msg: wallCardMsg,
                            pic: senderBase.pic,
                            topic: senderBase.topic,
                            ucol: senderBase.ucol
                        };
                        emitSocketMessage(io, "bc", wallCardPayload);
                        queueRecentChatMessageCache("wall", "wall", wallCardPayload);


                        bumpSenderEvaluation(socket.id, 1);
                    };
                };
            };
        } 
        else if (data.cmd == "rjoin") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }

            if (UserInfo[socket.id]) {
                UserInfo[socket.id].tikroom += 1;
                clearTimeout(istime);
                if (UserInfo[socket.id].tikroom >= MaxRep) {
                    if (UserInfo[socket.id].isload == false) {
                        UserInfo[socket.id].isload = true;
                        GoToBand();
                        socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                        // socket.emit("msg", { cmd: "kicked", data: {} });
                    }
                    return;
                }
                istime = setTimeout(function () {
                    if (UserInfo[socket.id]) {
                        UserInfo[socket.id].tikroom = 0;
                    }
                }, 500);
                const iszeros = online.filter((a) => a.roomid == UserInfo[socket.id].idroom);
                const iszero = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                if (iszero != -1) {
                    if ((roomslists[iszero].deleted == null || roomslists[iszero].deleted == false) && iszeros.length == 1) {
                        RoomsRepo.delete(roomslists[iszero].id).then((res) => {
                            if (res) {
                                io.emit("msg", { cmd: "r-", data: roomslists[iszero].id });
                                RefreshRooms();
                            }
                        });
                    }
                }

                const maxroom = online.filter((a) => a.roomid == data.data["id"]);
                const ismax = roomslists.findIndex((x) => x.id == data.data["id"]);
                if (maxroom && ismax != -1) {
                    if (maxroom.length == roomslists[ismax].max && VerRoomsOwner(UserInfo[socket.id].rank) == false) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذه الغرفة ممتلئة",
                                user: "",
                            },
                        });
                        return;
                    }
                }

                if (isBandRoom({ user: UserInfo[socket.id].fp, room: data.data["id"] })) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "تم حظرك من الغرفة مؤقتا",
                            user: "",
                        },
                    });
                } else {
                    // VerRoomsOwner(UserInfo[socket.id].rank
                    const isroom = roomslists.findIndex((x) => x.id == data.data["id"]);
                    if (isroom != -1) {
                        if (UserInfo[socket.id].rep < roomsliste[isroom].rmli) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "يجب أن تتوفر على " + roomsliste[isroom].rmli + " إعجاب حتى تتمكن من الدخول إالى هذه الغرفة",
                                    user: "",
                                },
                            });
                            return;
                        };
                        if (roomslists[isroom].pass != data.data["pwd"] && roomslists[isroom].needpass && VerRoomsOwner(UserInfo[socket.id].rank) == false) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "الرقم السري لدخول الغرفة خاطئ",
                                    user: "",
                                },
                            });
                        } else {
                            const isrooma = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                            if (isrooma != -1) {
                                if (roomslists[isrooma].broadcast) {
                                    const oldRoomId = UserInfo[socket.id].idroom;
                                    if (await clearUserMicSlots(oldRoomId, socket.id)) {
                                        io.to(oldRoomId).emit("broadcasting", { cmd: "rleave", user: socket.id, roomid: oldRoomId });
                                        await emitRoomMicStateToRoom(oldRoomId);
                                    }
                                };
                            };
                            if (data.data["id"] != UserInfo[socket.id].idroom) {
                                const oldRoomIdForCarrom = String(UserInfo[socket.id].idroom || "");
                                await removeUserFromCarromGames(UserInfo[socket.id].id || socket.id, oldRoomIdForCarrom);
                                if (UserInfo[socket.id].username != AccountUserName.toLowerCase().trim()) {
                                    if (VerStealthPanel(UserInfo[socket.id].rank) && UserInfo[socket.id].stealth) {
                                    } else {
                                        // io.to(UserInfo[socket.id].idroom).emit("tyoff", { id: socket.id });
                                        socket.to(UserInfo[socket.id].idroom).emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: "none",
                                                class: "hmsg",
                                                id: UserInfo[socket.id].id,
                                                topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                msg:
                                                    "هذا المستخدم انتقل الى" +
                                                    '<div class="fl fa fa-sign-in btn btn-primary dots roomh border corner" style="padding:4px;max-width:180px;min-width:60px;" onclick="rjoin(\'' +
                                                    roomslists[isroom].id +
                                                    "')\">" +
                                                    roomslists[isroom].topic +
                                                    "</div>",
                                                roomid: data.data["id"],
                                                pic: UserInfo[socket.id].pic,
                                                uid: socket.id,
                                            },
                                        });

                                        socket.emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: "none",
                                                class: "hmsg",
                                                id: UserInfo[socket.id].id,
                                                topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                msg:
                                                    "هذا المستخدم انتقل الى" +
                                                    '<div class="fl fa fa-sign-in btn btn-primary dots roomh border corner" style="padding:4px;max-width:180px;min-width:60px;" onclick="rjoin(\'' +
                                                    roomslists[isroom].id +
                                                    "')\">" +
                                                    roomslists[isroom].topic +
                                                    "</div>",
                                                roomid: data.data["id"],
                                                pic: UserInfo[socket.id].pic,
                                                uid: socket.id,
                                            },
                                        });

                                        io.to(data.data["id"]).emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: "none",
                                                class: "hmsg",
                                                id: UserInfo[socket.id].id,
                                                topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                msg:
                                                    " هذا المستخدم قد دخل الغرفة" +
                                                    '<div class="fl fa fa-sign-in btn btn-primary dots roomh border corner" style="padding:4px;max-width:180px;min-width:60px;" onclick="rjoin(\'' +
                                                    roomslists[isroom].id +
                                                    "')\">" +
                                                    roomslists[isroom].topic +
                                                    "</div>",
                                                roomid: data.data["id"],
                                                pic: UserInfo[socket.id].pic,
                                                uid: socket.id,
                                            },
                                        });
                                    }
                                }
                                socket.leave(UserInfo[socket.id].idroom);
                                UserInfo[socket.id].idroom = data.data["id"];

                                // setTimeout(function(){
                                const picdiax = online.findIndex((x) => x.id == socket.id);
                                if (picdiax != -1) {
                                    online[picdiax].roomid = data.data["id"];
                                    setSocketPresenceMeta(socket, online[picdiax]);
                                    // broadcastUserUpdateAllMembers(online[picdiax]);
                                }
                                try {
                                    await setSocketUserSessionMeta(socket, UserInfo[socket.id]);
                                } catch (metaErr) {}

                                socket.join(data.data["id"]);
                                emitUserRoomUpdate(socket.id, data.data["id"]);
                                queueRoomCountsBroadcast();
                                if (roomslists[isroom].broadcast) {
                                    io.to(data.data["id"]).emit("broadcasting", { cmd: "rjoin", user: socket.id, roomid: data.data["id"] });
                                    await emitRoomMicStateToSocket(socket, data.data["id"]);
                                    queueStageListenerBootstrap(socket, data.data["id"], 100);
                                }
                                await emitRoomListenerCountToRoom(data.data["id"]);
                                await emitRoomListenerCountToRoom(oldRoomIdForCarrom);
                                io.to(data.data["mr"]).emit("broadcasting", { cmd: "rleaves", user: socket.id, roomid: data.data["mr"] });
                                emitRoomWelcomeBot(roomslists[isroom]);
                                // },1500);
                            }
                        }
                    }
                }
            }
        } else if (data.cmd == "ppmsg") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["msg"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                const isal = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (isal != -1) {
                    if (ShowPowers[isal].publicmsg) {
                        if (data.data.msg) {
                            if (NoTikrar() == false) {
                                return;
                            }
                            const senderBase = buildSenderMessageBase(UserInfo[socket.id], socket.id);
                            // for(var i=0;i<online.length;i++){
                            // if(online[i].power != ''){
                            io.emit("msg", {
                                cmd: "ppmsg",
                                data: {
                                    bg: senderBase.bg,
                                    id: UserInfo[socket.id].id,
                                    class: "pmsgc",
                                    mcol: senderBase.mcol,
                                    topic: senderBase.topic,
                                    msg: ektisara(data.data.msg.slice(0, walllikes.lengthMsgRoom)),
                                    roomid: UserInfo[socket.id].idroom,
                                    ucol: senderBase.ucol,
                                    mi: stringGen(20),
                                    pic: senderBase.pic,
                                    uid: senderBase.uid,
                                },
                            });
                        }
                        // };
                    } else {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "ليس لديك صلاحية لارسال اعلان لسوبر",
                                user: "",
                            },
                        });
                    }
                }
            }
        } else if (data.cmd == "pmsg") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["msg"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "إسكات",
                            user: "",
                        },
                    });

                    return
                };
                const isal = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (isal != -1) {
                    if (!ShowPowers[isal].publicmsg) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "ليس لديك صلاحية لارسال اعلان",
                                user: "",
                            },
                        });
                    } else {
                        if (data.data.msg) {
                            if (NoTikrar() == false) {
                                return;
                            }
                            const senderBase = buildSenderMessageBase(UserInfo[socket.id], socket.id);
                            io.emit("msg", {
                                cmd: "pmsg",
                                data: {
                                    bg: senderBase.bg,
                                    id: UserInfo[socket.id].id,
                                    class: "pmsgc",
                                    mcol: senderBase.mcol,
                                    topic: senderBase.topic,
                                    msg: ektisara(data.data.msg.slice(0, walllikes.lengthMsgRoom)),
                                    roomid: UserInfo[socket.id].idroom,
                                    ucol: senderBase.ucol,
                                    mi: stringGen(20),
                                    pic: senderBase.pic,
                                    uid: senderBase.uid,
                                },
                            });
                        }
                    }
                }
            }
        }
        else if (data.cmd == "sevf") {




            // if (noletter1 != -1) {
            //     if (noletter[noletter1].path == "wmsgs") {
            //         var save_hist = new histroys_noltter();
            //         save_hist.ip = UserInfo[socket.id].ip;
            //         save_hist.msg = data.data.msg.slice(0, 25);
            //         save_hist.topic = UserInfo[socket.id].username;
            //         save_hist.v = noletter[noletter1].v;
            //         save_hist.save(function (err, save_h) {
            //             if (err) throw err;
            //             if (save_h) {
            //             }
            //         });
            //     }
            // }

            // const indexbc = ektisar.findIndex((x) => data.data.msg.includes(x.text1));



            //console.log(data.data.link);
            //console.log(data.data.type);
            //console.log("stor done");

            var xx=stringGen(20);
            // const isidbar = stringGen(10);
            savestor({

                id: xx,
                lid: UserInfo[socket.id].lid,
                uid: socket.id,
                type: data.data.type,
                mcol: UserInfo[socket.id].mcol,
                pic: UserInfo[socket.id].pic,
                msg: data.data.link,
                topic: UserInfo[socket.id].topic,


            });
            //console.log("stor done1");
            io.emit("msg", {
                cmd: "stories",
                data: {
                    id: xx,
                    lid: UserInfo[socket.id].lid,
                    uid: socket.id,
                    type: data.data.type,
                    mcol: UserInfo[socket.id].mcol,
                    pic: UserInfo[socket.id].pic,
                    msg: data.data.link,
                    topic: UserInfo[socket.id].topic,
                },
            });








            //SendMessage
        }
        else if (data.cmd == "stori") {




            // if (noletter1 != -1) {
            //     if (noletter[noletter1].path == "wmsgs") {
            //         var save_hist = new histroys_noltter();
            //         save_hist.ip = UserInfo[socket.id].ip;
            //         save_hist.msg = data.data.msg.slice(0, 25);
            //         save_hist.topic = UserInfo[socket.id].username;
            //         save_hist.v = noletter[noletter1].v;
            //         save_hist.save(function (err, save_h) {
            //             if (err) throw err;
            //             if (save_h) {
            //             }
            //         });
            //     }
            // }

            // const indexbc = ektisar.findIndex((x) => data.data.msg.includes(x.text1));



            //console.log(data.data.link);
            //console.log(data.data.type);
            //console.log("stor done");


            // const isidbar = stringGen(10);
            var xx=stringGen(20);
            savestor({

                id: xx,
                lid: UserInfo[socket.id].lid,
                uid: socket.id,
                type: data.data.type,
                mcol: UserInfo[socket.id].mcol,
                pic: UserInfo[socket.id].pic,
                msg: data.data.link,
                topic: UserInfo[socket.id].topic,


            });
            //console.log("stor done1");
            io.emit("msg", {
                cmd: "stories",
                data: {
                    id: xx,
                    lid: UserInfo[socket.id].lid,
                    uid: socket.id,
                    type: data.data.type,
                    mcol: UserInfo[socket.id].mcol,
                    pic: UserInfo[socket.id].pic,
                    msg: data.data.link,
                    topic: UserInfo[socket.id].topic,
                },
            });








            //SendMessage
        }
        else if (data.cmd == "ppmsghide") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["msg"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                const isal = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (isal != -1) {
                    if (ShowPowers[isal].publicmsghide) {
                        if (data.data.msg) {
                            if (NoTikrar() == false) {
                                return;
                            }
                            // for(var i=0;i<online.length;i++){
                            // if(online[i].power != ''){
                            io.emit("msg", {
                                cmd: "ppmsghide",
                                data: {
                                    bg: UserInfo[socket.id].bg,
                                    id: UserInfo[socket.id].id,
                                    class: "pmsgc",
                                    mcol: UserInfo[socket.id].mcol,
                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                    msg: ektisara(data.data.msg.slice(0, walllikes.lengthMsgRoom)),
                                    roomid: UserInfo[socket.id].idroom,
                                    ucol: UserInfo[socket.id].ucol,
                                    mi: stringGen(20),
                                    pic: UserInfo[socket.id].pic,
                                    uid: socket.id,
                                },
                            });
                        }
                        // };
                    } else {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "ليس لديك صلاحية لارسال اعلان لسوبر",
                                user: "",
                            },
                        });
                    }
                }
            }
        } else if (data.cmd == "pmsghide") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["msg"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "إسكات",
                            user: "",
                        },
                    });

                    return
                };
                const isal = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (isal != -1) {
                    if (!ShowPowers[isal].publicmsghide) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "ليس لديك صلاحية لارسال اعلان",
                                user: "",
                            },
                        });
                    } else {
                        if (data.data.msg) {
                            if (NoTikrar() == false) {
                                return;
                            }
                            io.emit("msg", {
                                cmd: "pmsghide",
                                data: {
                                    bg: UserInfo[socket.id].bg,
                                    id: UserInfo[socket.id].id,
                                    class: "pmsgc",
                                    mcol: UserInfo[socket.id].mcol,
                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                    msg: ektisara(data.data.msg.slice(0, walllikes.lengthMsgRoom)),
                                    roomid: UserInfo[socket.id].idroom,
                                    ucol: UserInfo[socket.id].ucol,
                                    mi: stringGen(20),
                                    pic: UserInfo[socket.id].pic,
                                    uid: socket.id,
                                },
                            });
                        }
                    }
                }
            }
        } else if (data.cmd == "sendVoice") {
            if (typeof data.data != "object") {
                return;
            }

            if (!data.data["id"] || !data.data["voice"]) {
                return;
            }
            const targetSocketId = String(data.data["id"] || "").trim();
            const targetUser = await getSocketOrDistributedUserSession(targetSocketId);
            if (targetUser && UserInfo[socket.id]) {
                if (NoTikrar() == false) {
                    return;
                }

                if (targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };

                let fileName = stringGen(20) + ".wav";
                setTimeout(function () {
                    fs.writeFileSync("uploads/recorder/" + fileName, data.data["voice"], "utf8");
                    socket.emit("msg", { cmd: "pmf", data: { file: "/recorder/" + fileName, id: targetSocketId } });
                }, 500);
            } else if (UserInfo[socket.id]) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                        user: "",
                    },
                });
            }
        } else if (data.cmd == "pm") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }

            if (typeof data.data.msg != "string") {
                return;
            }

            if (data.data.link) {


                if (!data.data.link || typeof data.data.link != "string") {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء التاكد من حجم الملف",
                            user: "",
                        },
                    });
                    return;
                }
                if (data.data["link"].includes('load') || data.data["link"].includes('socket') || data.data["link"].includes('send(') || data.data["link"].includes('console') || data.data["link"].includes('localStorage')) {
                    return;
                }
            }

            if (data.data.msg) {
                if (!data.data.msg.trim()) {
                    return;
                }
            }

            if (UserInfo[socket.id]) {
                const targetSocketId = String(data.data["id"] || "").trim();
                const targetUser = await getSocketOrDistributedUserSession(targetSocketId);
                if (!targetUser || targetUser.offline === true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                };
                if (data.data.link) {
                    if (UserInfo[socket.id].rep < SiteSetting["fileslikes"]) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: SiteSetting["fileslikes"] + " " + "عدد الايكات المطلوبة لارسال ملف في خاصه",
                                user: "",
                            },
                        });

                        return
                    };
                    if (data.data.link.includes("undefined")) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "خطاء في التحميل",
                                user: "",
                            },
                        });
                        return;
                    };
                };



                if (UserInfo[socket.id].ismuted == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "إسكات",
                            user: "",
                        },
                    });

                    return
                };


                if (UserInfo[socket.id].rep >= SiteSetting["pmlikes"]) {
                    FilterChat(data.data.msg, buildFilterActorMeta(UserInfo[socket.id], {
                        source: "الخاص",
                        target: targetUser && targetUser.topic ? targetUser.topic : ""
                    }));
                    if (data.data.msg || data.data.link) {
                        const pmMsgLimit = getWallLikeNumber("lengthMsgPm", 250);
                        if (pmMsgLimit <= 0) {
                            emitLengthLimitNotice(socket, "lengthMsgPm");
                            return;
                        }
                        UserInfo[socket.id].tikmsg += 1;
                        clearTimeout(istime);
                        if (UserInfo[socket.id].tikmsg >= MaxRep) {
                            if (UserInfo[socket.id].isload == false) {
                                GoToBand();
                                UserInfo[socket.id].isload = true;
                                socket.emit("msg", { cmd: "ev", data: 'window.onbeforeunload = null; location.href="/";' });
                                // socket.emit("msg", { cmd: "kicked", data: {} });
                            }
                            return;
                        }
                        istime = setTimeout(function () {
                            if (UserInfo[socket.id]) {
                                UserInfo[socket.id].tikmsg = 0;
                            }
                        }, 500);

                        /*UsersRepo.getAll().then((repu) => {
                        if (repu) {
                        for (var i = 0; i < repu.length; i++) {
                        if(repu[i].username == ""){
                        if(UserInfo[socket.id].username == ""  || UserInfo[data.data.id].username == ""){
                        socket.to(repu[i].id).emit("msg", {
                        cmd: "not",
                        data: {
                        topic: "خاص",
                        force: 1,
                        msg:UserInfo[socket.id].topic+": المرسل <br>"+  UserInfo[data.data.id].topic+": المستلم <br> "+data.data.msg+": الرسالة",
                        user: socket.id,
                        },
                        });
                        };
                        };
                        };
                        };
                        });*/

                        const senderBase = buildSenderMessageBase(UserInfo[socket.id], socket.id);
                        const pmSafeMsg = ektisara(data.data.msg.slice(0, pmMsgLimit));
                        const pmLinkMsg = data.data.link ? (" <a href=" + data.data.link + ' target="_blank"  class="uplink">' + data.data.link + "</a>") : "";
                        const pmFinalMsg = pmSafeMsg || pmLinkMsg;
                        if (!pmFinalMsg || !pmFinalMsg.trim()) {
                            return;
                        }
                        const pmReceiverPayload = {
                            bg: senderBase.bg,
                            _cid: data.data._cid || "",
                            _cts: data.data._cts || 0,
                            _sts: Date.now(),
                            t: Date.now(),
                            mcol: senderBase.mcol,
                            ucol: senderBase.ucol,
                            topic: senderBase.topic,
                            msg: pmFinalMsg,
                            pm: socket.id,
                            force: MyOptionpm(UserInfo[socket.id].rank),
                            pic: senderBase.pic,
                            uid: senderBase.uid
                        };
                        const pmSenderPayload = {
                            bg: senderBase.bg,
                            _cid: data.data._cid || "",
                            _cts: data.data._cts || 0,
                            _sts: Date.now(),
                            t: Date.now(),
                            mcol: senderBase.mcol,
                            ucol: senderBase.ucol,
                            topic: senderBase.topic,
                            msg: pmFinalMsg,
                            pm: data.data["id"],
                            pic: senderBase.pic,
                            uid: senderBase.uid
                        };
                        emitSocketMessage(io.to(targetSocketId), "pm", pmReceiverPayload);
                        emitSocketMessage(socket, "pm", pmSenderPayload);
                        queueRecentChatMessageCache("pm", [String(socket.id), String(targetSocketId)].sort().join(":"), {
                            from: socket.id,
                            to: targetSocketId,
                            msg: pmFinalMsg,
                            topic: senderBase.topic,
                            pic: senderBase.pic,
                            uid: senderBase.uid
                        });
                    };
                } else {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: SiteSetting["pmlikes"] + " " + "عدد الايكات المطلوبة لارسال رسائل خاصه",
                            user: "",
                        },
                    });
                }
            }
        } else if (data.cmd == "setprofile") {
            if (typeof data.data != "object") {
                return;
            }

            if (typeof data.data.topic != "string") {
                return;
            }

            if (typeof data.data.msg != "string") {
                return;
            }

            if (!data.data["bg"] || !data.data["ucol"] || !data.data["topic"] || !data.data["mcol"] || !data.data["pic"] || !data.data["msg"]) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "تأكد من صحة بيناتك",
                        user: "",
                    },
                });
                return;
            }
            if (UserInfo[socket.id]) {
                if (!data.data["topic"].trim() && data.data["topic"].length <= 100) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء التاكد من الزخرفة",
                            user: "",
                        },
                    });
                    return;
                };
                UsersRepo.getByTopic(data.data["topic"].trim()).then(function (icis) {
                    if (icis && icis.topic != UserInfo[socket.id].topic && UserInfo[socket.id].topic != data.data["topic"].trim()) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذه الزخرفة مستخدمه",
                                user: "",
                            },
                        });
                        return;
                    } else {
                        if (UserInfo[socket.id]) {
                            if (UserInfo[socket.id].rep < walllikes.likeTopicEdit) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: walllikes.likeTopicEdit + " لتعديل بيانتك يجب ان يكون عدد الايكات",
                                        user: "",
                                    },
                                });
                                return;
                            } else {
                                if (data.data["topic"].length >= 150) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن 150 حرف",
                                            user: "",
                                        },
                                    });
                                } else {
                                    if (!data.data["msg"].split("<").join("&#x3C;").trim()) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "الرجاء التاكد من الحالة",
                                                user: "",
                                            },
                                        });
                                        return;
                                    }

                                    if (!data.data["topic"].split("<").join("&#x3C;").trim() && !data.data["topic"].length < 4) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "الرجاء التاكد من الاسم",
                                                user: "",
                                            },
                                        });
                                        return;
                                    }

                                    if (isNaN(data.data["topic"]) == false) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "الرجاء التأكد من الأسم",
                                                user: "",
                                            },
                                        });
                                        return;
                                    }

                                    if (UserInfo[socket.id]) {
                                        if (NoTikrar() == false) {
                                            return;
                                        }
                                        UserInfo[socket.id].meta_ts = Date.now();
                                        UserInfo[socket.id].topic = data.data["topic"].split("<").join("&#x3C;");
                                        UserInfo[socket.id].ucol = data.data["ucol"];
                                        UserInfo[socket.id].mcol = data.data["mcol"];
                                        UserInfo[socket.id].bg = data.data["bg"];
                                        UserInfo[socket.id].pic = data.data["pic"];
                                        UserInfo[socket.id].msg = data.data["msg"].split("<").join("&#x3C;");
                                        UserInfo[socket.id].yp = data.data["yp"].split("<").join("&#x3C;");
                                         socket.emit("msg", { cmd: "alert", data: "تم تعديل حسابك بنجاح" });
                                         var t =data.data["topic"].split("<").join("&#x3C;");
                                         var p =data.data["pic"];
                                         var l =UserInfo[socket.id].lid;
                                        Top10wallRepo.updateTop10wall({topic:t,pic:p,lid:l }).then((res) => {
                                            if (res) {
                                            }
                                        });
                                        const indexa = online.findIndex((x) => x.id == socket.id);
                                        if (indexa != -1) {
                                            online[indexa].meta_ts = UserInfo[socket.id].meta_ts;
                                            online[indexa].bg = data.data["bg"];
                                            online[indexa].ucol = data.data["ucol"];
                                            online[indexa].topic = data.data["topic"].split("<").join("&#x3C;");
                                            online[indexa].mcol = data.data["mcol"];
                                            online[indexa].pic = data.data["pic"];
                                            online[indexa].msg = data.data["msg"].split("<").join("&#x3C;");
                                            online[indexa].yp=data.data["yp"].split("<").join("&#x3C;");
                                         
                                            broadcastUserUpdateAllMembers(online[indexa]);
                                        }
                                        setSocketPresenceMeta(socket, UserInfo[socket.id]);
                                        setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});

                                        if (UserInfo[socket.id].uid) {
                                            UsersRepo.updateprofile({
                                                uid: UserInfo[socket.id].uid,
                                                bg: data.data["bg"],
                                                ucol: data.data["ucol"],
                                                topic: data.data["topic"],
                                                mcol: data.data["mcol"],
                                                pic: data.data["pic"],
                                                msg: data.data["msg"].split("<").join("&#x3C;"),
                                                yp:data.data["yp"].split("<").join("&#x3C;"),
                                            });
                                        };
                                    };
                                };
                            };
                        };
                    };
                });
            };
        } else if (data.cmd == "setpic") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["pic"]) {
                return;
            }


            if (typeof data.data["pic"] != "string") {
                return;
            }

            if (data.data["pic"].includes('load') || data.data["pic"].includes('socket') || data.data["pic"].includes('send') || data.data["pic"].includes('console') || data.data["pic"].includes('localStorage')) {
                return;
            }

            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].rep < walllikes.likeUpPic) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: walllikes.likeUpPic + " لرفع صورة يجب ان يكون عدد اللايكات",
                            user: "",
                        },
                    });
                } else {
                    if (NoTikrar() == false) {
                        return;
                    }

                    fs.unlink("uploads" + UserInfo[socket.id].pic, (err) => {
                        if (err) {
                            return;
                        }
                    });

                    fs.unlink("uploads" + UserInfo[socket.id].pic + '.jpg', (err) => {
                        if (err) {
                            return;
                        }
                    });
                    UserInfo[socket.id].meta_ts = Date.now();
                    UserInfo[socket.id].pic = data.data["pic"];
                    const picdix = online.findIndex((x) => x.id == socket.id);
                    if (picdix != -1) {
                        online[picdix].meta_ts = UserInfo[socket.id].meta_ts;
                        online[picdix].pic = data.data["pic"];
                        broadcastUserUpdateAllMembers(online[picdix]);
                    }
                    setSocketPresenceMeta(socket, UserInfo[socket.id]);
                    setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});

                    if (UserInfo[socket.id].uid) {
                        UsersRepo.updatePic({ uid: UserInfo[socket.id].uid, pic: data.data["pic"] }).then((uruser) => {
                            if (uruser) {
                                socket.emit("msg", { cmd: "savepic", data: data.data["pic"] });
                            }
                        });
                    }
                   
                }
            }
        } 
        else if (data.cmd == "setpic2") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["pic2"]) {
                return;
            }


            if (typeof data.data["pic2"] != "string") {
                return;
            }

            if (data.data["pic2"].includes('load') || data.data["pic2"].includes('socket') || data.data["pic2"].includes('send') || data.data["pic2"].includes('console') || data.data["pic2"].includes('localStorage')) {
                return;
            }

            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].rep < walllikes.likeUpPic) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: walllikes.likeUpPic + " لرفع صورة يجك ان يكون عدد اللايكات",
                            user: "",
                        },
                    });
                } else {
                    if (NoTikrar() == false) {
                        return;
                    }

                    fs.unlink("uploads" + UserInfo[socket.id].pich, (err) => {
                        if (err) {
                            return;
                        }
                    });

                    fs.unlink("uploads" + UserInfo[socket.id].pich + '.jpg', (err) => {
                        if (err) {
                            return;
                        }
                    });
                    UserInfo[socket.id].meta_ts = Date.now();
                    UserInfo[socket.id].pich = data.data["pic2"];
                    const picdix = online.findIndex((x) => x.id == socket.id);
                    if (picdix != -1) {
                        online[picdix].meta_ts = UserInfo[socket.id].meta_ts;
                        online[picdix].pich = data.data["pic2"];
                        broadcastUserUpdateAllMembers(online[picdix]);
                    }
                    setSocketPresenceMeta(socket, UserInfo[socket.id]);
                    setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});

                  
                    if (UserInfo[socket.id].uid) {
                        UsersRepo.updatePich({ uid: UserInfo[socket.id].uid, pich: data.data["pic2"] }).then((uruser) => {
                            if (uruser) {
                                socket.emit("msg", { cmd: "savepic2", data: data.data["pic2"] });
                            }
                        });
                    }
                }
            }
        } 
        else if (data.cmd == "delbc") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["bid"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                const myrk = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (myrk != -1) {
                    if (ShowPowers[myrk].delbc) {
                        BarsRepo.getById(data.data.bid).then((isbidm) => {
                            if (isbidm) {
                                savestate({ state: "حذف منشور", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: isbidm.topic, room: '', time: new Date().getTime() });
                            }
                        });
                        BarsRepo.delete(data.data.bid).then((res) => {
                            if (res) {
                                io.emit("msg", { cmd: "delbc", data: { bid: data.data.bid } });
                            }
                        });
                    } else {
                        BarsRepo.deleteBy({ id: data.data.bid, lid: UserInfo[socket.id].lid }).then((res) => {
                            if (res) {
                                io.emit("msg", { cmd: "delbc", data: { bid: data.data.bid } });
                            }
                        });
                    }
                } else {
                    BarsRepo.deleteBy({ id: data.data.bid, lid: UserInfo[socket.id].lid }).then((res) => {
                        if (res) {
                            io.emit("msg", { cmd: "delbc", data: { bid: data.data.bid } });
                        };
                    });
                };
            }
        } else if (data.cmd == "r^") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["topic"] || !data.data["about"] || !data.data["welcome"] || !data.data["max"] || !data.data["id"]) {
                return;
            }

            if (data.data["broadcast"] == true || data.data["broadcast"] == false) {
            } else {
                return;
            }

            if (data.data["pass"] || !data.data["pass"]) {
            } else {
                return;
            }
            if (UserInfo[socket.id]) {
                const roomEditIndex = roomslists.findIndex((x) => x.id == data.data["id"]);
                const currentRoom = roomEditIndex !== -1 ? roomslists[roomEditIndex] : null;
                const ownerValueRaw = currentRoom && currentRoom.owner ? String(currentRoom.owner) : "";
                const socketOwnerRaw = UserInfo[socket.id] && UserInfo[socket.id].idreg ? String(UserInfo[socket.id].idreg) : "";
                const ownerValueNorm = ownerValueRaw.replace(/^#/, "");
                const socketOwnerNorm = socketOwnerRaw.replace(/^#/, "");
                const isAssignedOwner = !!(ownerValueNorm && socketOwnerNorm && ownerValueNorm === socketOwnerNorm);
                const indexroodama = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                if (indexroodama == -1 && !isAssignedOwner) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "لا  تملك صلاحيه تعديل غرفة",
                            user: "",
                        },
                    });
                } else {
                    if (indexroodama != -1 && ShowPowers[indexroodama].createroom == 0 && !isAssignedOwner) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "لا  تملك صلاحيه تعديل غرفة",
                                user: "",
                            },
                        });
                    } else {
                        if (NoTikrar() == false) {
                            return;
                        }
                        const stageCount = parseInt(data.data["mic"], 10);
                        const stageCountSafe = Number.isFinite(stageCount) ? Math.max(0, Math.min(stageCount, MIC_SLOT_COUNT)) : MIC_SLOT_COUNT;
                        const normalizedMicLocks = normalizeLockedSlots(data.data["micLocks"]);
                        const roomMessageMode = normalizeRoomMessageMode(data.data["message_mode"]);
                        resolveRoomOwnerAssignment(data.data["ownerTargetUser"], currentRoom).then((ownerResolved) => {
                            if (ownerResolved && ownerResolved.error) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: ownerResolved.error,
                                        user: "",
                                    },
                                });
                                return;
                            }
                            const selectedOwnerTarget = String(data.data["ownerTargetUser"] || "").trim();
                            const ownerValue = currentRoom && currentRoom.owner ? String(currentRoom.owner) : "#1";
                            const ownerMetaObj = parseRoomOwnerMeta((currentRoom && currentRoom.room_owner_meta) || {});
                            const currentMetaObj = parseRoomOwnerMeta((currentRoom && currentRoom.room_owner_meta) || {});
                            const hasRequestedBadgeId = Object.prototype.hasOwnProperty.call(data.data, "ownerBadgeId");
                            const requestedBadgeId = String(data.data["ownerBadgeId"] || "").trim();
                            const currentBadgeId = String(currentMetaObj.badge_id || "").trim();
                            let finalBadgeId = hasRequestedBadgeId ? requestedBadgeId : currentBadgeId;
                            let resolvedBadge = getRoomBadgeById(finalBadgeId);
                            if (!resolvedBadge && !hasRequestedBadgeId && currentMetaObj.badge) {
                                resolvedBadge = normalizeRoomOwnerBadge(currentMetaObj.badge);
                            }
                            if (!resolvedBadge && !hasRequestedBadgeId && data.data["ownerBadge"]) {
                                resolvedBadge = normalizeRoomOwnerBadge(data.data["ownerBadge"]);
                            }
                            if (!resolvedBadge) {
                                resolvedBadge = normalizeRoomOwnerBadge({});
                                finalBadgeId = "";
                            }
                            const selectedOwnerResolvedId = ownerResolved && ownerResolved.owner ? ("#" + String(ownerResolved.owner).replace(/^#/, "")) : "";
                            const currentOwnerId = "#" + String(ownerValue || "").replace(/^#/, "");
                            if (selectedOwnerTarget && selectedOwnerTarget.toLowerCase() !== "system" && selectedOwnerResolvedId) {
                                if (selectedOwnerResolvedId === currentOwnerId) {
                                    ownerMetaObj.badge_id = finalBadgeId || "";
                                    ownerMetaObj.badge = normalizeRoomOwnerBadge(resolvedBadge);
                                } else {
                                    let assignmentFromResolved = {};
                                    try {
                                        assignmentFromResolved = ownerResolved && ownerResolved.meta ? JSON.parse(ownerResolved.meta) : {};
                                    } catch (e) {
                                        assignmentFromResolved = {};
                                    }
                                    upsertRoomOwnerAssignment(ownerMetaObj, normalizeRoomOwnerAssignment({
                                        userId: selectedOwnerResolvedId,
                                        userUser: assignmentFromResolved.ownerUser || "",
                                        userTopic: assignmentFromResolved.ownerTopic || "",
                                        badge_id: finalBadgeId || "",
                                        badge: normalizeRoomOwnerBadge(resolvedBadge)
                                    }));
                                }
                            } else {
                                ownerMetaObj.badge_id = finalBadgeId || "";
                                ownerMetaObj.badge = normalizeRoomOwnerBadge(resolvedBadge);
                            }
                            ownerMetaObj.ownerId = currentOwnerId;
                            const ownerMetaRaw = JSON.stringify(ownerMetaObj);
                            if (currentRoom) {
                                currentRoom.owner = ownerValue;
                                currentRoom.mic = stageCountSafe;
                                currentRoom.stage_count = stageCountSafe;
                                currentRoom.stage_state = JSON.stringify(normalizedMicLocks);
                                currentRoom.room_owner_meta = ownerMetaRaw;
                                currentRoom.message_mode = roomMessageMode;
                            }
                            Promise.all([
                                RoomsRepo.updateRoom({
                                topic: data.data["topic"].split("<").join("&#x3C;"),
                                owner: ownerValue,
                                broadcast: data.data["broadcast"],
                                about: data.data["about"].split("<").join("&#x3C;"),
                                welcome: data.data["welcome"].split("<").join("&#x3C;"),
                                pass: data.data["pass"],
                                rmli: data.data["like"] || 0,
                                needpass: data.data["pass"] ? true : false,
                                max: data.data["max"],
                                color: data.data["color"],
                                mic: data.data["mic"],
                                stage_count: stageCountSafe,
                                stage_state: JSON.stringify(normalizedMicLocks),
                                message_mode: roomMessageMode,
                                room_owner_meta: ownerMetaRaw,
                                id: data.data["id"],
                                }),
                                RoomsRepo.updatePic({ pic: data.data["pic"], id: data.data["id"] })
                            ]).then(() => RoomsRepo.getByMId(data.data["id"])).then(async (isro) => {
                                if (isro) {
                                    const removedUsers = await applyRoomMicLocks(data.data["id"], normalizedMicLocks);
                                    syncRoomSummarySnapshot(isro);
                                    RefreshRooms();
                                    savestate({ state: "تعديل غرفه", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: UserInfo[socket.id].username, room: data.data["topic"], time: new Date().getTime() });
                                    io.emit("msg", {
                                        cmd: "r^",
                                        data: {
                                            id: data.data["id"],
                                            topic: isro.topic,
                                            delete: isro.delete,
                                            needpass: isro.needpass,
                                            owner: isro.owner,
                                            pic: isro.pic,
                                            broadcast: isro.broadcast,
                                            user: isro.user,
                                            rmli: isro.rmli || 0,
                                            about: isro.about,
                                            welcome: isro.welcome,
                                            max: isro.max,
                                            color: isro.color,
                                            mic: isro.mic,
                                            stage_count: stageCountSafe,
                                            stage_state: JSON.stringify(PeerRoomLocks[data.data["id"]] || createLockedSlots()),
                                            micLocks: PeerRoomLocks[data.data["id"]] || createLockedSlots(),
                                            room_owner_meta: isro.room_owner_meta || ownerMetaRaw,
                                            message_mode: normalizeRoomMessageMode(isro.message_mode),
                                        },
                                    });

                                    removedUsers.forEach((removedUser) => {
                                        io.to(data.data["id"]).emit("broadcasting", { cmd: "rleave", user: removedUser, roomid: data.data["id"] });
                                    });
                                    if (isro.broadcast) {
                                        await emitRoomMicStateToRoom(data.data["id"]);
                                    } else {

                                    };
                                };
                            }).catch((err) => {
                                console.log("r^ update failed:", err);
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "فشل حفظ تعديل الغرفة",
                                        user: "",
                                    },
                                });
                            });
                        });
                    };
                };
            };
        } else if (data.cmd == "sco") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["c"] || !data.data["bid"]) {
                return;
            }

            if (typeof data.data.c != "string") {
                return;
            }
            if (UserInfo[socket.id]) {
                if (UserInfo[socket.id].rep < SiteSetting["bclikes"]) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: SiteSetting["bclikes"] + " عدد الايكات المطلوبة للتعليق ",
                            user: "",
                        },
                    });
                    return;
                }
                var listcomment = [];
                if (!data.data.c.split("<").join("&#x3C;").trim()) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء كتابة تعليق",
                            user: "",
                        },
                    });
                    return;
                }
                BarsRepo.getById(data.data.bid).then((isiscomms) => {
                    if (isiscomms) {
                        if (isiscomms.bcc) {
                            listcomment = JSON.parse(isiscomms.bcc);
                        }
                       
                        listcomment.push({ bid: data.data.bid, pic: UserInfo[socket.id].pic, topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"), pccus: data.data.c.split("<").join("&#x3C;").slice(0, 100) });
                        BarsRepo.updateComment({ bid: data.data.bid, bcc: JSON.stringify(listcomment) }).then((iscomm) => {
                            if (iscomm) {
                                UsersRepo.getByLid(isiscomms.lid).then(function (uid) {
                                    if (uid) {
                                        if (UserInfo[uid.id]) {
                                            io.to(uid.id).emit("msg", {
                                                cmd: "not",
                                                data: {
                                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                    force: 1,
                                                    msg: "هذا المستخدم قام بتعليق على منشورك في الحائط",
                                                    user: socket.id,
                                                },
                                            });
                                        }
                                        Top10wallRepo.create({lid: uid.lid,pic: uid.pic,topic: uid.topic,otype:"comment"}).then((res) => {
                                            if (res) {
                                            }
                                        });
                                    }
                                });
                                io.emit("msg", { cmd: "bcco", data: { bid: data.data.bid, pic: UserInfo[socket.id].pic, topic: UserInfo[socket.id].topic, pccus: data.data.c.split("<").join("&#x3C;").slice(0, 100) } });
                            }
                        });
                    }
                });
            }
        } else if (data.cmd == "likebc") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["bid"] && !data.data["state"]) {
                return;
            }

            if (typeof data.data["state"] != "number") {
                return;
            }

            if (typeof data.data["bid"] != "string") {
                return;
            }
            if (UserInfo[socket.id]) {
                BarsRepo.getById(data.data.bid).then((islikea) => {
                    if (islikea) {
                        const likerUser = UserInfo[socket.id];
                        var listlike = dedupeWallLikesList(normalizeWallLikesList(islikea.likes));
                        var isliked = listlike.findIndex((x) => wallLikeRowMatchesUser(x, likerUser, socket.id));
                        if (isliked != -1) {
                            io.to(socket.id).emit("msg", {
                                cmd: "bc^",
                                data: {
                                    bid: data.data.bid,
                                    likes: JSON.stringify(listlike),
                                    like2_count: getLikeStateCount(listlike, 2)
                                }
                            });
                        } else {
                            listlike.push(buildWallLikeRow(likerUser, socket.id, data.data["state"]));
                            listlike = dedupeWallLikesList(listlike);
                            BarsRepo.updateLiked({ bid: data.data.bid, likes: JSON.stringify(listlike) }).then((islike) => {
                                if (islike) {
                                    UsersRepo.getByLid(islikea.lid).then(function (uid) {
                                        if (uid) {
                                            if (UserInfo[uid.id]) {
                                                if (data.data["state"] == 1) {
                                                    io.to(uid.id).emit("msg", {
                                                        cmd: "not",
                                                        data: {
                                                            topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                            force: 1,
                                                            msg: "💔 لم يعجب بمنشورك",
                                                            user: socket.id,
                                                        },
                                                    });
                                                } else if (data.data["state"] == 2) {
                                                    io.to(uid.id).emit("msg", {
                                                        cmd: "not",
                                                        data: {
                                                            topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                            force: 1,
                                                            msg: "❤ اعجب بمنشورك",
                                                            user: socket.id,
                                                        },
                                                    });
                                                }
                                            }
                                            Top10wallRepo.create({lid: uid.lid,pic: uid.pic,topic: uid.topic,otype:"like"}).then((res) => {
                                                if (res) {
                                                }
                                            });
                                        }
                                    });
                                    io.emit("msg", { cmd: "bc^", data: { bid: data.data.bid, likes: JSON.stringify(listlike), like2_count: getLikeStateCount(listlike, 2) } });
                                }
                            });
                        }
                    }
                });
            }
        } else if (data.cmd == "chpass") {
            if (typeof data.data != "object") {
                return;
            }

            if (!data.data["pass"]) {
                return;
            }

            if (typeof data.data.pass != "string") {
                return;
            }

            if (UserInfo[socket.id]) {
                if (data.data["pass"].trim().length < 4) {
                    socket.emit("msg", { cmd: "removede", data: {} });
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء التأكد من كلمة المرور",
                            user: "",
                        },
                    });
                    return;
                }

                UsersRepo.updatePass({ password: passwordHash.generate(data.data["pass"]), idreg: UserInfo[socket.id].idreg.split("#")[1] }).then((isrs) => {
                    if (isrs) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "تم تغيير كلمة المرور بنجاح",
                                user: "",
                            },
                        });
                    }
                });
            }
        } else if (data.cmd == "r+") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["topic"] || !data.data["about"] || !data.data["welcome"] || !data.data["max"]) {
                return;
            }

            if (data.data["broadcast"] == true || data.data["broadcast"] == false) {
            } else {
                return;
            }

            if (data.data["delete"] == true || data.data["delete"] == false) {
            } else {
                return;
            }

            if (data.data["pass"] || !data.data["pass"]) {
            } else {
                return;
            }

            if (UserInfo[socket.id]) {
                if (Config.maxRooms <= roomslists.length) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "تم إنشاء الحد الاقصى لرومات",
                            user: "",
                        },
                    });
                    return;
                }
                RoomsRepo.getByName(data.data["topic"]).then((rominfo) => {
                    if (rominfo) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "يوجد غرفة تحمل نفس الاسم",
                                user: "",
                            },
                        });
                    } else {
                        const indexroodam = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                        if (indexroodam == -1) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "لا  تملك صلاحيه انشاء غرف",
                                    user: "",
                                },
                            });
                        } else {
                            if (ShowPowers[indexroodam].createroom == 0) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "لا  تملك صلاحيه انشاء غرف",
                                        user: "",
                                    },
                                });
                            } else {
                                /*  if (UserInfo[socket.id].rep < 3000) {
                                      socket.emit("msg", {
                                          cmd: "not",
                                          data: {
                                              topic: "",
                                              force: 1,
                                              msg: "يجك ان يكون عدد اللايكات 3000",
                                              user: "",
                                          },
                                      });
                                      return;
                                  }*/
                                if (data.data["max"] < 40 || data.data["max"] > 2) {
                                    var ispass = false;
                                    if (data.data["pass"]) {
                                        ispass = true;
                                    } else {
                                        ispass = false;
                                    }
                                    if (NoTikrar() == false) {
                                        return;
                                    }
                                    const stageCount = parseInt(data.data["mic"], 10);
                                    const stageCountSafe = Number.isFinite(stageCount) ? Math.max(0, Math.min(stageCount, MIC_SLOT_COUNT)) : MIC_SLOT_COUNT;
                                    const initialStageState = JSON.stringify(normalizeLockedSlots(data.data["micLocks"]));
                                    const roomMessageMode = normalizeRoomMessageMode(data.data["message_mode"]);
                                    let roomOwnerMetaObj = JSON.parse(getSystemRoomOwner().meta);
                                    const selectedBadgeId = String(data.data["ownerBadgeId"] || "").trim();
                                    const selectedBadge = getRoomBadgeById(selectedBadgeId);
                                    roomOwnerMetaObj.badge_id = selectedBadgeId || "";
                                    roomOwnerMetaObj.badge = normalizeRoomOwnerBadge(selectedBadge || data.data["ownerBadge"] || {});
                                    const roomOwnerMeta = JSON.stringify(roomOwnerMetaObj);
                                    var idroms = stringGen(10);
                                    RoomsRepo.create({
                                        id: idroms,
                                        about: data.data["about"].split("<").join("&#x3C;"),
                                        user: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                        pass: data.data["pass"],
                                        broadcast: data.data["broadcast"],
                                        needpass: ispass,
                                        rmli: data.data["like"] || 0,
                                        deleted: data.data["delete"],
                                        owner: getSystemRoomOwner().owner,
                                        topic: data.data["topic"].split("<").join("&#x3C;"),
                                        pic: data.data["pic"],
                                        welcome: data.data["welcome"].split("<").join("&#x3C;"),
                                        max: data.data["max"],
                                        color: data.data["color"],
                                        mic: data.data["mic"],
                                        stage_count: stageCountSafe,
                                        stage_state: initialStageState,
                                        message_mode: roomMessageMode,
                                        room_owner_meta: roomOwnerMeta,
                                    }).then((saveroom) => {
                                        if (saveroom) {
                                            RefreshRooms();
                                            RoomsRepo.getById(idroms).then(async (myr) => {
                                                if (myr) {
                                                    await applyRoomMicLocks(idroms, data.data["micLocks"]);
                                                    myr.micLocks = PeerRoomLocks[idroms] || createLockedSlots();
                                                    myr.stage_count = stageCountSafe;
                                                    myr.stage_state = initialStageState;
                                                    myr.room_owner_meta = roomOwnerMeta;
                                                    myr.message_mode = roomMessageMode;
                                                    syncRoomSummarySnapshot(myr);
                                                    savestate({
                                                        state: "انشاء غرفه",
                                                        ip: UserInfo[socket.id].ip,
                                                        topic: UserInfo[socket.id].topic,
                                                        topic1: UserInfo[socket.id].username,
                                                        room: data.data["topic"],
                                                        time: new Date().getTime(),
                                                    });
                                                    io.emit("msg", { cmd: "r+", data: myr });
                                                    /*setTimeout(function () {
                                                        socket.emit("msg", {
                                                            cmd: "rjoinad",
                                                            data: {
                                                                rid: myr.id,
                                                                pwd: myr.pass,
                                                            },
                                                        });
                                                    }, 500);*/
                                                }
                                            });
                                        }
                                    });
                                } else {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2",
                                            user: "",
                                        },
                                    });
                                }
                            }
                        }
                    }
                });
            }
        } else if (data.cmd == "r-") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }

            if (UserInfo[socket.id]) {
                if (data.data["id"] == "D8D8A9A9C0") {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "لا يمكنك حذف هذه الغرفة",
                            user: "",
                        },
                    });
                } else {
                    if (UserInfo[socket.id]) {
                        const ismer = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                        if (ismer == -1) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "لا  تملك صلاحية",
                                    user: "",
                                },
                            });
                        } else {
                            if (ShowPowers[ismer].createroom == 0) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "لا  تملك صلاحية",
                                        user: "",
                                    },
                                });
                            } else {
                                io.to(data.data["id"]).emit("msg", { cmd: "lavedon", data: {} });
                                const isrooma = roomslists.findIndex((x) => x.id == data.data["id"]);
                                if (isrooma != -1) {
                                    savestate({ state: "حذف غرفه", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: UserInfo[socket.id].username, room: roomslists[isrooma].topic, time: new Date().getTime() });
                                }

                                RoomsRepo.delete(data.data["id"]).then((res) => {
                                    if (res) {
                                        io.emit("msg", { cmd: "r-", data: data.data["id"] });
                                        io.to(data.data["id"]).emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: UserInfo[socket.id].bg,
                                                class: "hmsg",
                                                id: UserInfo[socket.id].id,
                                                topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                msg: "( تم حذف الغرفة الحاليه )",
                                                roomid: data.data["id"],
                                                pic: UserInfo[socket.id].pic,
                                                uid: socket.id,
                                            },
                                        });
                                        socket.emit("msg", { cmd: "lavedon", data: {} });
                                        RefreshRooms();
                                    }
                                });
                            }
                        }
                    }
                }
            }
        } else if (data.cmd == "calldone") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }
            const targetSocketId = String(data.data["id"] || "");
            const callId = String(data.data["callId"] || "");
            releasePmCallPair(socket.id, targetSocketId, callId);
            emitDirectMsg(targetSocketId, "donecall", {
                id: socket.id,
                callId: callId
            });
        } else if (data.cmd == "calldeny") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["caller"] || !data.data["called"] || !data.data["roomid"]) {
                return;
            }

            emitDirectMsg(String(data.data["called"] || ""), "calldeny", {
                state: 1,
                id: String(data.data["caller"] || ""),
                callId: String(data.data["callId"] || "")
            });
            emitDirectMsg(String(data.data["caller"] || ""), "calldeny", {
                state: 2,
                id: String(data.data["called"] || ""),
                callId: String(data.data["callId"] || "")
            });
        } else if (data.cmd == "call-request") {
            const targetSocketId = String((data.data && data.data.target) || data.target || "");
            if (!targetSocketId) {
                return;
            }
            const callId = String((data.data && data.data.callId) || "").trim() || ("pm-" + String(socket.id || "") + "-" + Date.now());
            const mediaKind = normalizePmCallMediaKind((data.data && data.data.mediaKind) || data.mediaKind || "");
            if (isSocketBusyInPmCall(socket.id)) {
                const busyMsg = "لديك مكالمة خاصة حالياً، أعد المحاولة في وقت لاحق.";
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: busyMsg,
                        user: "",
                    },
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: targetSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            const callerStageSession = await getUserActiveStageVoiceSession(socket.id);
            if (callerStageSession) {
                const busyMsg = "لا يمكنك بدء مكالمة خاصة أثناء اتصالك الصوتي على الاستيج.";
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: busyMsg,
                        user: "",
                    },
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: targetSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            const targetUser = await getSocketOrDistributedUserSession(targetSocketId);
            if (targetUser) {
                if (targetUser.offline == true) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    socket.emit("msg", {
                        cmd: "calldeny",
                        data: {
                            state: 1,
                            id: targetSocketId,
                            callId: callId
                        }
                    });
                    return;
                }
                if (mediaKind === "video" ? isPmVideoCallsDisabled(targetUser) : isPmVoiceCallsDisabled(targetUser)) {
                    const busyMsg = "هذا العضو غير مفعل هذه الخاصية.";
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: busyMsg,
                            user: "",
                        },
                    });
                    socket.emit("msg", {
                        cmd: "calldeny",
                        data: {
                            state: 1,
                            id: targetSocketId,
                            callId: callId,
                            msg: busyMsg
                        }
                    });
                    return;
                }
                const targetStageSession = await getUserActiveStageVoiceSession(targetSocketId);
                if (targetStageSession) {
                    const busyMsg = "المستخدم متصل صوتيا على الاستيج حاليا ولا يمكن الاتصال به في الخاص.";
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: busyMsg,
                            user: "",
                        },
                    });
                    socket.emit("msg", {
                        cmd: "calldeny",
                        data: {
                            state: 1,
                            id: targetSocketId,
                            callId: callId,
                            msg: busyMsg
                        }
                    });
                    return;
                }
                if (isSocketBusyInPmCall(targetSocketId)) {
                    const busyMsg = "لا يمكن الاتصال بهذا العضو حالياً، أعد المحاولة في وقت لاحق.";
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: busyMsg,
                            user: "",
                        },
                    });
                    socket.emit("msg", {
                        cmd: "calldeny",
                        data: {
                            state: 1,
                            id: targetSocketId,
                            callId: callId,
                            msg: busyMsg
                        }
                    });
                    return;
                }
                setPmCallPresence(socket.id, targetSocketId, callId, "pending");
                setPmCallPresence(targetSocketId, socket.id, callId, "incoming");
                // Send call request notification to target user
                emitDirectMsg(targetSocketId, "call-request", {
                    caller: socket.id,
                    callerName: UserInfo[socket.id] ? UserInfo[socket.id].topic : "",
                    uid: UserInfo[socket.id] ? UserInfo[socket.id].uid : "",
                    callId: callId,
                    mediaKind: mediaKind
                });
            } else {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "المستخدم غير موجود",
                        user: "",
                    },
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: targetSocketId,
                        callId: callId
                    }
                });
            }
        } else if (data.cmd == "call-accept") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["caller"] || !data.data["called"]) {
                return;
            }
            const callerSocketId = String(data.data["caller"] || "");
            const callId = String(data.data["callId"] || "");
            const mediaKind = normalizePmCallMediaKind(data.data["mediaKind"] || "");
            const callerUser = await getSocketOrDistributedUserSession(callerSocketId);
            if (!callerUser || callerUser.offline == true) {
                releasePmCallPair(socket.id, callerSocketId, callId);
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                        user: "",
                    },
                });
                socket.emit("msg", {
                    cmd: "donecall",
                    data: {
                        id: callerSocketId,
                        callId: callId
                    }
                });
                return;
            }
            if (isSocketBusyInPmCall(socket.id, callId, callerSocketId)) {
                const busyMsg = "لديك مكالمة خاصة حالياً، أعد المحاولة في وقت لاحق.";
                releasePmCallPair(socket.id, callerSocketId, callId);
                emitDirectMsg(callerSocketId, "calldeny", {
                    state: 1,
                    id: socket.id,
                    callId: callId,
                    msg: busyMsg
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: callerSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            if (isSocketBusyInPmCall(callerSocketId, callId, socket.id)) {
                const busyMsg = "لا يمكن إكمال المكالمة حالياً، أعد المحاولة في وقت لاحق.";
                releasePmCallPair(socket.id, callerSocketId, callId);
                emitDirectMsg(callerSocketId, "calldeny", {
                    state: 1,
                    id: socket.id,
                    callId: callId,
                    msg: busyMsg
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: callerSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            const calleeStageSession = await getUserActiveStageVoiceSession(socket.id);
            if (calleeStageSession) {
                const busyMsg = "لا يمكن قبول المكالمة الخاصة أثناء اتصالك الصوتي على الاستيج.";
                releasePmCallPair(socket.id, callerSocketId, callId);
                emitDirectMsg(callerSocketId, "calldeny", {
                    state: 1,
                    id: socket.id,
                    callId: callId,
                    msg: busyMsg
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: callerSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            const callerStageSession = await getUserActiveStageVoiceSession(callerSocketId);
            if (callerStageSession) {
                const busyMsg = "تعذر إكمال المكالمة لأن الطرف الآخر متصل صوتيا على الاستيج.";
                releasePmCallPair(socket.id, callerSocketId, callId);
                emitDirectMsg(callerSocketId, "calldeny", {
                    state: 1,
                    id: socket.id,
                    callId: callId,
                    msg: busyMsg
                });
                socket.emit("msg", {
                    cmd: "calldeny",
                    data: {
                        state: 1,
                        id: callerSocketId,
                        callId: callId,
                        msg: busyMsg
                    }
                });
                return;
            }
            setPmCallPresence(socket.id, callerSocketId, callId, "connecting");
            setPmCallPresence(callerSocketId, socket.id, callId, "connecting");
            const acceptedPayload = {
                caller: callerSocketId,
                called: socket.id,
                callId: callId,
                calledName: UserInfo[socket.id] ? UserInfo[socket.id].topic : "",
                mediaKind: mediaKind
            };
            emitDirectMsg(callerSocketId, "call-accepted", acceptedPayload);
            socket.emit("msg", {
                cmd: "call-accepted",
                data: acceptedPayload
            });
        } else if (data.cmd == "call-reject") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["caller"] || !data.data["called"]) {
                return;
            }
            const callerSocketId = String(data.data["caller"] || "");
            const callId = String(data.data["callId"] || "");
            const callerUser = await getSocketOrDistributedUserSession(callerSocketId);
            releasePmCallPair(socket.id, callerSocketId, callId);
            const rejectedPayload = {
                caller: callerSocketId,
                called: socket.id,
                callId: callId,
                calledName: UserInfo[socket.id] ? UserInfo[socket.id].topic : ""
            };
            if (callerUser && callerUser.offline == false) {
                emitDirectMsg(callerSocketId, "call-rejected", rejectedPayload);
            }
            socket.emit("msg", {
                cmd: "call-rejected",
                data: rejectedPayload
            });
        } else if (data.cmd == "pm-call-signal") {
            if (typeof data.data != "object") {
                return;
            }
            const targetSocketId = String(data.data["target"] || "").trim();
            const callId = String(data.data["callId"] || "").trim();
            const signalType = String(data.data["signalType"] || "").trim().toLowerCase();
            if (!targetSocketId || !callId || ["offer", "answer", "ice"].indexOf(signalType) === -1) {
                return;
            }
            const targetUser = await getSocketOrDistributedUserSession(targetSocketId);
            if (!targetUser || targetUser.offline == true) {
                releasePmCallPair(socket.id, targetSocketId, callId);
                socket.emit("msg", {
                    cmd: "donecall",
                    data: {
                        id: targetSocketId,
                        callId: callId
                    }
                });
                return;
            }
            const signalPayload = {
                from: socket.id,
                callId: callId,
                signalType: signalType
            };
            if (signalType === "ice") {
                if (!data.data["candidate"]) {
                    return;
                }
                signalPayload.candidate = data.data["candidate"];
            } else {
                if (!data.data["sdp"]) {
                    return;
                }
                signalPayload.sdp = data.data["sdp"];
            }
            emitDirectMsg(targetSocketId, "pm-call-signal", signalPayload);
        } else if (data.cmd == "calling") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["caller"] || !data.data["called"] || !data.data["roomid"]) {
                return;
            }
            if (UserInfo[socket.id].rep < SiteSetting["pmlikes"]) {
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: SiteSetting["pmlikes"] + " " + "عدد الايكات المطلوبة للإتصال",
                        user: "",
                    },
                });
                socket.emit("msg", { cmd: "calldeny", data: { state: 1 } });
                return
            };
            const calledSocketId = String(data.data["called"] || "");
            const calledUser = getSocketUserSnapshot(calledSocketId);
            if (calledUser) {
                if (calledUser.offline == true || isSocketUserOffline(calledSocketId)) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    socket.emit("msg", { cmd: "calldeny", data: { state: 1 } });
                    return;
                };
            } else {
                socket.emit("msg", { cmd: "calldeny", data: { state: 1 } });
                return;
            }

            emitDirectMsg(calledSocketId, "calling", { uid: calledUser.uid, caller: data.data["caller"], called: data.data["called"], roomid: data.data["roomid"] });
        } else if (data.cmd == "busy") {
            if (typeof data.data != "object") {
                return;
            }
            if (data.data["busy"] == false || data.data["busy"] == true) {
            } else {
                return;
            }
            if (UserInfo[socket.id]) {

                if (data.data["busy"] == true) {
                    ChangeSatets(2);
                    setTimeout(function () {
                        if (UserInfo[socket.id]) {
                            syncUserSessionFlag(socket.id, "busy", true);
                            setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
                        };
                    }, 1000);
                } else {
                    syncUserSessionFlag(socket.id, "busy", false);
                    ChangeSatets(0);
                    setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
                }
            }
        } else if (data.cmd == "pm-call-toggle") {
            if (typeof data.data != "object") {
                return;
            }
            if (data.data["disabled"] == false || data.data["disabled"] == true) {
            } else {
                return;
            }
            if (UserInfo[socket.id]) {
                syncUserSessionFlag(socket.id, "nopmcall", data.data["disabled"] == true);
                setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
            }
        } else if (data.cmd == "pm-video-call-toggle") {
            if (typeof data.data != "object") {
                return;
            }
            if (data.data["disabled"] == false || data.data["disabled"] == true) {
            } else {
                return;
            }
            if (UserInfo[socket.id]) {
                syncUserSessionFlag(socket.id, "nopmvideocall", data.data["disabled"] == true);
                setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
            }
        } else if (data.cmd == "alerts") {
            if (typeof data.data != "object") {
                return;
            }
            if (data.data["alerts"] == false || data.data["alerts"] == true) {
            } else {
                return;
            }
            if (UserInfo[socket.id]) {

                if (data.data["alerts"] == true) {
                    syncUserSessionFlag(socket.id, "alerts", true);
                } else {
                    syncUserSessionFlag(socket.id, "alerts", false);
                }
                setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
            }
        } else if (data.cmd == "rleave") {
            
            if (UserInfo[socket.id]) {
                const previousRoomId = String(UserInfo[socket.id].idroom || "");
                if (UserInfo[socket.id].username != AccountUserName.toLowerCase().trim()) {
                    if (VerStealthPanel(UserInfo[socket.id].rank) && UserInfo[socket.id].stealth) {
                    } else {
                        if (NoTikrar() == false) {
                            return;
                        }
                        if (iskick == false) {
                            io.to(UserInfo[socket.id].idroom).emit("msg", {
                                cmd: "msg",
                                data: {
                                    bg: UserInfo[socket.id].bg,
                                    class: "hmsg",
                                    id: UserInfo[socket.id].id,
                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                    msg: "( هذا المستخدم غادر الغرفه )",
                                    roomid: UserInfo[socket.id].idroom,
                                    pic: UserInfo[socket.id].pic,
                                    uid: socket.id,
                                },
                            });
                        };
                    }
                }

                if (UserInfo[socket.id].idroom) {
                    const isrooma = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                    if (isrooma != -1) {
                        if (roomslists[isrooma].broadcast) {
                            if (await clearUserMicSlots(UserInfo[socket.id].idroom, socket.id)) {
                                io.to(UserInfo[socket.id].idroom).emit("broadcasting", { cmd: "rleave", user: socket.id, roomid: UserInfo[socket.id].idroom });
                                await emitRoomMicStateToRoom(UserInfo[socket.id].idroom);
                            }
                        }
                    }
                }

                socket.leave(UserInfo[socket.id].idroom);
                UserInfo[socket.id].idroom = null;

                const inmed = online.findIndex((x) => x.id == socket.id);
                if (inmed != -1) {
                    online[inmed].roomid = null;
                    setSocketPresenceMeta(socket, online[inmed]);
                    // broadcastUserUpdateAllMembers(online[inmed]);
                }
                setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});

                // setTimeout(function(){
                emitUserRoomUpdate(socket.id, null);
                queueRoomCountsBroadcast();
                await emitRoomListenerCountToRoom(previousRoomId);
                // },1000);
            }
        } else if (data.cmd == "logout") {
            if (UserInfo[socket.id]) {
                UserInfo[socket.id].logout = true;
                const previousRoomId = String(UserInfo[socket.id].idroom || "");
                if (UserInfo[socket.id] && UserInfo[socket.id].username != AccountUserName.toLowerCase().trim()) {
                    if (VerStealthPanel(UserInfo[socket.id].rank) && UserInfo[socket.id].stealth) {
                    } else {
                        if (UserInfo[socket.id].ismsg == false && UserInfo[socket.id].logout == true && UserInfo[socket.id].idroom) {
                            if (NoTikrar() == false) {
                                return;
                            }
                            io.to(UserInfo[socket.id].idroom).emit("msg", {
                                cmd: "msg",
                                data: {
                                    bg: UserInfo[socket.id].bg,
                                    class: "hmsg",
                                    id: UserInfo[socket.id].id,
                                    topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                    msg: "( تسجيل خروج )",
                                    roomid: UserInfo[socket.id].idroom,
                                    pic: UserInfo[socket.id].pic,
                                    uid: socket.id,
                                },
                            });

                            const isrooma = roomslists.findIndex((x) => x.id == UserInfo[socket.id].idroom);
                            if (isrooma != -1) {
                                if (roomslists[isrooma].broadcast) {
                                    if (await clearUserMicSlots(UserInfo[socket.id].idroom, socket.id)) {
                                        io.to(UserInfo[socket.id].idroom).emit("broadcasting", { cmd: "rleave", user: socket.id, roomid: UserInfo[socket.id].idroom });
                                        await emitRoomMicStateToRoom(UserInfo[socket.id].idroom);
                                    }
                                }
                            }

                            socket.leave(UserInfo[socket.id].idroom);
                            UserInfo[socket.id].idroom = null;
                            UserInfo[socket.id].roomid = null;

                            const inmed = online.findIndex((x) => x.id == socket.id);
                            if (inmed != -1) {
                                online[inmed].roomid = null;
                                if (Offline && UserInfo[socket.id].uid && UserInfo[socket.id].islogin == "عضو" && !UserInfo[socket.id].s) {
                                    online[inmed].stat = 3;
                                    online[inmed].time = null;
                                    online[inmed].offline = true;
                                    UserInfo[socket.id].stat = 3;
                                    UserInfo[socket.id].offline = true;
                                    setSocketPresenceMeta(socket, null);
                                    upsertDistributedPinnedPresence(online[inmed]).catch(() => {});
                                    broadcastUserUpdateAllMembers(online[inmed]);
                                    markPresenceDirty();
                                    PublicOnlineCountCache = { expiresAt: 0, value: 0 };
                                } else {
                                    setSocketPresenceMeta(socket, online[inmed]);
                                    setSocketUserSessionMeta(socket, UserInfo[socket.id]).catch(() => {});
                                }
                            }
                            emitUserRoomUpdate(socket.id, null);
                            queueRoomCountsBroadcast();
                            await emitRoomListenerCountToRoom(previousRoomId);
                        }
                    }
                }
            }
        } else if (data.cmd == "youtube") {
            if (typeof data.data != "object") {
                return;
            }
            if (typeof data.data['search'] != 'string') {
                return;
            };
            if (data.data['search'].trim()) {
                search(data.data['search'] || '', 1).then(function (result) {
                    socket.emit("msg", {
                        cmd: "youtube",
                        data: result[0].id
                    });
                });
            };
        } else if (data.cmd == "reg") {
            if (typeof data.data != "object") {
                return;
            }


            if (!SiteSetting["allowreg"]) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "تم تعطيل تسجيل العصويات مؤقتآ .. حاول لاحقآ",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            var myserail = socket.request['_query'];
            var myserails = null;
            var mybros = socket.request.headers['user-agent'];

            if (typeof mybros != "string" || typeof data.data.username != "string" || typeof data.data.password != "string" || typeof myserail != "object") {
                return;
            }

            if (typeof myserail.plt == "string" && typeof myserail.wk == "string" && typeof myserail.version == "string" && typeof myserail.browser == "string" && typeof myserail.c == "string") {

                const BrowserOn = Config.BrowserList.findIndex((x) => x.toLowerCase() == myserail.browser.replace("Mobile ", "").toLowerCase());
                const PlatformOn = Config.PlatformList.findIndex((x) => x.toLowerCase() == myserail.plt.toLowerCase());
                if (BrowserOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بمتصفح أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else if (PlatformOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بنظام تشغيل أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else {
                    myserails = myserail.plt + '.' + myserail.version + '.' + myserail.wk + '.' + myserail.browser + '.' + myserail.c;
                };
            } else {
                socketdiscon();
                return;
            };

            if (!mybros || !data.data["username"] || !data.data["password"] || !myserails) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء التاكد من بيناتك",
                        user: "",
                    },
                });
                removeip();
                return;
            };


            fetchCountryMeta("https://get.geojs.io/v1/ip/country/" + MyIp() + ".json").then(function (mycountry) {
                if (mycountry) {
                    if (BandComplier(myserails)) {
                        socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                        savelogin({
                            state: "محظور|تسجيل|جهاز",
                            topic: data.data["username"].slice(0, 20),
                            topic1: data.data["username"].slice(0, 20),
                            ip: MyIp(),
                            code: mycountry.country.iso_code,
                            device: BandComplier(myserails),
                            isin: '*',
                            time: new Date().getTime(),
                        });
                        socketdiscon();
                        return;
                    };

                    if (BandComplierIp(MyIp())) {
                        socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                        savelogin({
                            state: "محظور|تسجيل|اي بي",
                            topic: data.data["username"].slice(0, 20),
                            topic1: data.data["username"].slice(0, 20),
                            ip: BandComplierIp(MyIp()),
                            code: mycountry.country.iso_code,
                            device: myserails,
                            isin: '*',
                            time: new Date().getTime(),
                        });
                        socketdiscon();
                        return;
                    };

                    const nonm = NoNames.findIndex((x) => data.data['username'].includes(x));

                    if (nonm != -1) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "هذا الاسم ممنوع",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    };

                    // if(NoTikrar() == false){return};




                    if (data.data["username"].trim().length < 1 && data.data["password"].trim().length < 1) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء التأكد من بيناتك",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    };
                    if (isNaN(data.data["username"]) == false) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء التأكد من الاسم",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    }
                    if (!data.data["username"].trim()) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء ادخال اسم",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    }

                    if (data.data["username"].length >= walllikes.lengthUserReg) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن " + walllikes.lengthUserReg + " حرف ",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    }

                    const isreg = UsersList.filter(function (item) {
                        if (typeof item.ip == 'string') {
                            return item.ip == MyIp();
                        } else {
                            return;
                        };
                    }).length;
                    if (isreg > 5) {
                        socket.emit("msg", { cmd: "removede", data: {} });
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "انت مسجل من قبل",
                                user: "",
                            },
                        });
                        removeip();
                        return;
                    }

                    UsersRepo.getByUserName(data.data["username"].toLowerCase().trim()).then((res) => {
                        if (res) {
                            socket.emit("msg", { cmd: "sagin", data: { msg: "usedname" } });
                            removeip();
                            return;
                        } else {
                            UsersRepo.create({
                                ip: MyIp(),
                                fp: myserails,
                                documentationc: false,
                                id: socket.id,
                                lid: stringGen(31),
                                uid: stringGen(22),
                                power: "",
                                topic: data.data["username"].trim(),
                                username: data.data["username"].trim(),
                                password: passwordHash.generate(data.data["password"]),
                                token: stringGen(177),
                                joinuser: new Date().getTime()
                            }).then((res) => {
                                if (res) {
                                    savelogin({
                                        state: "تسجيل|عضوية",
                                        topic: data.data["username"],
                                        topic1: data.data["username"],
                                        ip: MyIp(),
                                        code: mycountry.country.iso_code,
                                        device: myserails,
                                        isin: '*',
                                        time: new Date().getTime(),
                                    });
                                    removeip();
                                    setTimeout(function () {
                                        socket.emit("msg", { cmd: "sagin", data: { id: socket.id, msg: "reg", ttoken: stringGen(177), pic: "pic.png" } });
                                        RefreshUsers();
                                    }, 1000);
                                };
                            });
                        }
                    });
                };
            });
            // }).catch(console.error)
        } else if (data.cmd == "nonot") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data.id) {
                return;
            }

            emitDirectMsg(data.data.id, "not", {
                topic: "",
                force: 1,
                msg: "هذا العضو لا يقبل التنبيهات",
                user: socket.id,
            });
        } else if (data.cmd == "nopm") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data.id) {
                return;
            }
            emitDirectMsg(data.data.id, "not", {
                topic: "",
                force: 1,
                msg: '<label class="fa fa-warning">هذا المستخدم لا يقبل المحادثات الخاصه</label>',
                user: socket.id,
            });
        } else if (data.cmd == "action") {
            if (typeof data.data != "object") {
                return;
            }
            if (!data.data["id"]) {
                return;
            }
            if (UserInfo[socket.id]) {
                const targetSocketId = String(data.data["id"] || "").trim();
                let targetUser = getSocketUserSnapshot(targetSocketId);
                if (!targetUser) {
                    targetUser = await getDistributedUserSessionMeta(targetSocketId);
                }
                if (!targetUser) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                            user: "",
                        },
                    });
                    return;
                }
                if (data.data["cmd"] == "like") {

                    if (targetUser.offline === true) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                user: "",
                            },
                        });
                        return;
                    };

                    const ismylike = UserInfo[socket.id].islike.findIndex((x) => x == data.data["id"]);
                    if (ismylike != -1) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: 'يمكنك اعطاء 1 إعجاب كل 1 دقيقة',
                                user: "",
                            },
                        });
                    } else {
                        if (socket.id == data.data["id"]) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "إعجاب",
                                    force: 1,
                                    msg: "حصلت على إعجاب ❤",
                                    user: socket.id,
                                },
                            });
                        } else {
                            emitDirectMsg(targetSocketId, "not", {
                                topic: "إعجاب",
                                force: 1,
                                msg: "حصلت على إعجاب ❤",
                                user: socket.id,
                            });
                        }

                        const indexa = online.findIndex((x) => x.id == targetSocketId);
                        if (indexa != -1) {
                            const currentOnlineRep = Math.max(0, parseInt(online[indexa].rep, 10) || 0);
                            const targetLocal = UserInfo[targetSocketId];
                            const currentUserRep = Math.max(0, parseInt((targetLocal && targetLocal.rep) || targetUser.rep, 10) || 0);
                            online[indexa].rep = currentOnlineRep + 1;
                            if (targetLocal) {
                                targetLocal.rep = currentUserRep + 1;
                            }
                            broadcastUserUpdateAllMembers(online[indexa]);
                        }
                        if (UserInfo[socket.id]) {
                            UserInfo[socket.id].islike.push(data.data["id"]);
                            setTimeout(function () {
                                if (UserInfo[socket.id]) {
                                    UserInfo[socket.id].islike.splice(0, UserInfo[socket.id].islike.length);
                                }
                            }, 60000 * 1);
                        }

                        if (targetUser.uid) {
                            const targetRep = Math.max(0, parseInt((UserInfo[targetSocketId] && UserInfo[targetSocketId].rep) || targetUser.rep, 10) || 0);
                            const targetEval = Math.max(0, parseInt((UserInfo[targetSocketId] && UserInfo[targetSocketId].evaluation) || targetUser.evaluation, 10) || 0);
                            UsersRepo.updatelike({ evaluation: targetEval, rep: targetRep, uid: targetUser.uid });
                        }
                    }
                    return;
                }

                if (data.data["cmd"] == "not") {
                    if (UserInfo[socket.id]) {
                        const senderRep = Math.max(0, parseInt(UserInfo[socket.id].rep, 10) || 0);
                        const requiredNotLikes = Math.max(0, parseInt(SiteSetting.notlikes, 10) || 0);
                        if (senderRep < requiredNotLikes) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: requiredNotLikes + " عدد الايكات المطلوبة لارسال تنبيه ",
                                    user: socket.id,
                                },
                            });
                            return;
                        }

                        if (UserInfo[socket.id].ismuted == true) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    force: 1,
                                    msg: "إسكات",
                                    user: "",
                                },
                            });

                            return
                        };
                    };

                    if (targetUser.offline === true) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                user: "",
                            },
                        });
                        return;
                    };

                    const notMsgRaw = (data.data && typeof data.data.msg === "string") ? data.data.msg : "";
                    const notMsg = notMsgRaw.trim();
                    if (!notMsg) {
                        socket.emit("msg", {
                            cmd: "not",
                            data: {
                                topic: "",
                                force: 1,
                                msg: "الرجاء كتابة نص التنبيه",
                                user: socket.id,
                            },
                        });
                        return;
                    }
                    FilterChat(notMsg);
                    const maxNotLen = Math.max(1, parseInt(walllikes && walllikes.lengthMsgRoom, 10) || 250);
                    emitDirectMsg(targetSocketId, "not", {
                        topic: "",
                        msg: notMsg
                            .slice(0, maxNotLen)
                            .split("<")
                            .join("&#x3C;"),
                        force: MyOptionalert(UserInfo[socket.id].rank),
                        user: socket.id,
                    });

                    return;
                }

                const allowGiftRegardlessOfRank = data.data["cmd"] == "gift";
                if (allowGiftRegardlessOfRank || VerPower({ to: UserInfo[socket.id].rank, me: targetUser.rank })) {
                    if (UserInfo[socket.id]) {
                        const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);

                        if (data.data["cmd"] == "ban") {
                            if (UserInfo[socket.id]) {
                                if (MyCp != -1) {
                                    if (!ShowPowers[MyCp].ban) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "ليس لديك صلاحية",
                                                user: socket.id,
                                            },
                                        });
                                        return;
                                    }

                                    if (data.data["id"] == socket.id) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "لا يمكنك حظر نفسك",
                                                user: socket.id,
                                            },
                                        });
                                        return;
                                    }
                                    BandUser({
                                        user: UserInfo[socket.id].username,
                                        myip: UserInfo[socket.id].ip,
                                        topic: targetUser.topic,
                                        name_band: "باند",
                                        type: " من قبل " + UserInfo[socket.id].username,
                                        decoderDans: "",
                                        date: new Date().getTime(),
                                        ip_band: targetUser.ip,
                                        device_band: targetUser.fp,
                                    });

                                    if (UserInfo[targetSocketId]) {
                                        UserInfo[targetSocketId].ismsg = true;
                                    }
                                    emitDirectMsg(targetSocketId, "not", {
                                        topic: "",
                                        force: 1,
                                        msg: "تم حظرك من الدردشة",
                                        user: '',
                                    });
                                    // io.to(UserInfo[socket.id].idroom).emit("msg", {
                                    if (isgusts(targetSocketId) == false && targetUser.idroom) {
                                        io.to(targetUser.idroom).emit("msg", {
                                            cmd: "msg",
                                            data: {
                                                bg: "none",
                                                class: "hmsg",
                                                topic: targetUser.topic,
                                                msg: "( تم حظر هذا المستخدم )",
                                                roomid: targetUser.idroom,
                                                pic: targetUser.pic,
                                                uid: "",
                                            },
                                        });
                                    };
                                    emitDirectMsg(targetSocketId, "ev", 'window.onbeforeunload = null; location.href="/";');
                                    await disconnectClusterSocket(targetSocketId, true);
                                }
                            }
                            /*} else if (data.data["cmd"] == "micro") {
                    const MyCp = ShowPowers.findIndex((x) => x.name == UserInfo[socket.id].rank);
                    if(MyCp != -1){
                               if (!ShowPowers[MyCp].cp) {
                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: '',
                                    msg: "ليس لديك صلاحية",
                                    user: socket.id,
                                    force: 0
                                },
                            });
                            return;
                        }
                    }else{
                            return;						
                    };
                        if(UserInfo[data.data["id"]] && UserInfo[socket.id]){
                        if (UserInfo[data.data["id"]].istalk == false) {
                            socket.to(data.data["id"]).emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: '',
                                    msg: "تم إعطائك المايك",
                                    user: socket.id,
                                    force: 0
                                },
                            });
             const ismue = online.findIndex((x) => x.id == data.data["id"]);
                if (ismue != -1) {
                    UserInfo[data.data["id"]].istalk = true;
                    online[ismue].istalk = true;
                    broadcastUserUpdateAllMembers(online[ismue]);
                }
                
                
                        } else {
                            socket.to(data.data["id"]).emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: '',
                                    msg: "تم الغاء المايك",
                                    user: socket.id,
                                    force: 0
                                },
                            });
                            const ismi = online.findIndex((x) => x.id == data.data["id"]);
                        if (ismi != -1) {
                            online[ismi].istalk = false;
                            UserInfo[data.data["id"]].istalk = false;
                            broadcastUserUpdateAllMembers(online[ismi]);
                        }
                            
                        }
                        socket.to(data.data["id"]).emit("msg", {
                            cmd: "microp",
                            data:  UserInfo[data.data["id"]].istalk
                            });
                        };
                        */
                        } else if (data.data["cmd"] == "meiut") {
                            if (MyCp != -1) {
                                if (!ShowPowers[MyCp].meiut) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "ليس لديك صلاحية",
                                            user: socket.id,
                                            force: 0,
                                        },
                                    });
                                    return;
                                }
                                if (UserInfo[socket.id]) {
                                    if (isSocketUserOffline(targetSocketId)) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                                user: "",
                                            },
                                        });
                                        return;
                                    };
                                    const targetLocal = UserInfo[targetSocketId];
                                    if (!targetLocal || targetLocal.ismuted == false) {
                                        emitDirectMsg(targetSocketId, "not", {
                                            topic: "",
                                            msg: "تم منعك من الحديث في الدردشة",
                                            user: socket.id,
                                            force: 0,
                                        });
                                        const ismue = online.findIndex((x) => x.id == targetSocketId);
                                        if (ismue != -1) {
                                            if (targetLocal) {
                                                targetLocal.ismuted = true;
                                            }
                                            online[ismue].meiut = true;
                                            broadcastUserUpdateAllMembers(online[ismue]);
                                        }

                                        UserMuted.push(targetUser.fp);
                                        savestate({ state: "اسكات", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: "", time: new Date().getTime() });
                                        if (targetUser.uid) {
                                            UsersRepo.updateMute({ muted: true, idreg: String(targetUser.idreg || "").split("#")[1] });
                                        }
                                    } else {
                                        emitDirectMsg(targetSocketId, "not", {
                                            topic: "",
                                            msg: "تم السماح لك بالحديث في الدردشة",
                                            user: socket.id,
                                            force: 0,
                                        });
                                        savestate({ state: "الغاء اسكات", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: "", time: new Date().getTime() });
                                        UserMuted.splice(
                                            UserMuted.findIndex((v) => v == targetUser.fp),
                                            1
                                        );
                                        const ismi = online.findIndex((x) => x.id == targetSocketId);
                                        if (ismi != -1) {
                                            online[ismi].meiut = false;
                                            if (targetLocal) {
                                                targetLocal.ismuted = false;
                                            }
                                            broadcastUserUpdateAllMembers(online[ismi]);
                                        }

                                        if (targetUser.uid) {
                                            UsersRepo.updateMute({ muted: false, idreg: String(targetUser.idreg || "").split("#")[1] });
                                        }
                                    }
                                    emitDirectMsg(targetSocketId, "muted", {
                                        id: targetSocketId,
                                        lid: targetSocketId,
                                        uid: targetUser.uid,
                                        ism: !!((UserInfo[targetSocketId] && UserInfo[targetSocketId].ismuted) || targetUser.ismuted),
                                        topic: targetUser.topic,
                                    });
                                }
                            }
                        } else if (UserInfo[socket.id] && data.data["cmd"] == "gift_icon") {
                            const sender = UserInfo[socket.id];
                            const receiver = targetUser;
                            if (!sender || !receiver) {
                                return;
                            }
                            if (receiver.offline == true) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                        user: "",
                                    },
                                });
                                return;
                            }

                            const selectedIcon = typeof data.data["gift"] == "string" ? String(data.data["gift"]).trim() : "";
                            if (selectedIcon && dro3s.findIndex((x) => String(x) === selectedIcon) === -1) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "أيقونة الهدية غير صالحة",
                                        user: "",
                                    },
                                });
                                return;
                            }

                            const giftIconPath = selectedIcon ? "/dro3/" + selectedIcon : "";
                            const giftMetaTs = Date.now();
                            receiver.gift_ico = giftIconPath;
                            receiver.meta_ts = giftMetaTs;
                            if (UserInfo[targetSocketId]) {
                                UserInfo[targetSocketId].gift_ico = giftIconPath;
                                UserInfo[targetSocketId].meta_ts = giftMetaTs;
                            }
                            const receiverOnlineIndex = getOnlineIndexBySocketIdCached(data.data["id"], true);
                            if (receiverOnlineIndex != -1) {
                                online[receiverOnlineIndex].gift_ico = giftIconPath;
                                online[receiverOnlineIndex].meta_ts = giftMetaTs;
                                broadcastUserUpdateAllMembers(online[receiverOnlineIndex]);
                            } else {
                                broadcastUserUpdateAllMembers(Object.assign({}, receiver, {
                                    id: targetSocketId,
                                    gift_ico: giftIconPath,
                                    meta_ts: giftMetaTs
                                }));
                            }
                            patchDistributedUserSessionMeta(targetSocketId, {
                                gift_ico: giftIconPath
                            }).catch(() => {});
                            if (receiver.uid) {
                                UsersRepo.updateGiftIco({ gift_ico: giftIconPath, uid: receiver.uid }).catch((err) => console.log(err));
                            }

                            socket.emit("msg", {
                                cmd: "not",
                                data: {
                                    topic: "",
                                    msg: selectedIcon ? "تم إهداء الأيقونة بنجاح" : "تم إزالة أيقونة الهدية",
                                    user: "",
                                    force: 1,
                                },
                            });

                            emitDirectMsg(targetSocketId, "not", {
                                topic: "",
                                msg: selectedIcon
                                    ? "تم إهداءك أيقونة هدية من " + (sender.topic || "مستخدم")
                                    : "تم إزالة أيقونة الهدية الخاصة بك",
                                user: socket.id,
                                force: 1,
                            });
                        } else if (UserInfo[socket.id] && data.data["cmd"] == "gift") {
                            const sender = UserInfo[socket.id];
                            const receiver = targetUser;
                            if (!sender || !receiver) {
                                return;
                            }
                            if ((sender.islogin || "") !== "عضو") {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: "يجب تسجيل الدخول كعضو لإرسال الهدايا",
                                        user: "",
                                        force: 1,
                                    },
                                });
                                return;
                            }
                            if (receiver.offline == true) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                        user: "",
                                    },
                                });
                                return;
                            }
                            if ((receiver.islogin || "") !== "عضو") {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: "لا يمكن إرسال هدية إلى زائر",
                                        user: "",
                                        force: 1,
                                    },
                                });
                                return;
                            }
                            const slot = takeGiftRateSlot(socket.id);
                            if (!slot.ok) {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: "تم تجاوز الحد المسموح لإرسال الهدايا، أعد المحاولة بعد ثوان",
                                        user: "",
                                        force: 1,
                                    },
                                });
                                return;
                            }

                            const selectedGift = typeof data.data["gift"] == "string" ? String(data.data["gift"]).trim() : "";
                            let giftCoin = 0;
                            if (selectedGift) {
                                const giftMeta = getGiftMetaByFile(selectedGift);
                                if (!giftMeta) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "الهدية غير صالحة",
                                            user: "",
                                            force: 1,
                                        },
                                    });
                                    return;
                                }
                                giftCoin = Math.max(1, parseInt(giftMeta.coin, 10) || 1);
                            } else {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: "الهدية غير صالحة",
                                        user: "",
                                        force: 1,
                                    },
                                });
                                return;
                            }

                            const requestId = String(data.data["request_id"] || data.data["rid"] || "").trim();
                            const idemKey = buildGiftIdempotencyKey(socket.id, data.data["id"], selectedGift, requestId);
                            const idem = beginGiftIdempotent(idemKey);
                            if (!idem.ok) {
                                if (idem.row && idem.row.status === "done" && idem.row.response) {
                                    socket.emit("msg", { cmd: "not", data: idem.row.response });
                                }
                                return;
                            }

                            transferGiftCoinsAtomic(sender, receiver, selectedGift, giftCoin, {
                                ip: MyIp(),
                                requestId: requestId
                            }).then((resultTx) => {
                                const senderAfter = Math.max(0, parseInt(resultTx.senderAfter, 10) || 0);
                                const receiverAfter = Math.max(0, parseInt(resultTx.receiverAfter, 10) || 0);

                                sender.coin = senderAfter;
                                const senderOnlineIndex = getOnlineIndexBySocketIdCached(socket.id, true);
                                if (senderOnlineIndex != -1) {
                                    online[senderOnlineIndex].coin = senderAfter;
                                    broadcastUserUpdateAllMembers(online[senderOnlineIndex]);
                                }
                                patchDistributedUserSessionMeta(socket.id, {
                                    coin: senderAfter
                                }).catch(() => {});

                                receiver.coin = receiverAfter;
                                const receiverOnlineIndex = getOnlineIndexBySocketIdCached(targetSocketId, true);
                                if (receiverOnlineIndex != -1) {
                                    online[receiverOnlineIndex].coin = receiverAfter;
                                    broadcastUserUpdateAllMembers(online[receiverOnlineIndex]);
                                } else {
                                    broadcastUserUpdateAllMembers(Object.assign({}, receiver, {
                                        id: targetSocketId,
                                        coin: receiverAfter
                                    }));
                                }
                                patchDistributedUserSessionMeta(targetSocketId, {
                                    coin: receiverAfter
                                }).catch(() => {});

                                receiver.ico = "/gifts_git/" + selectedGift;
                                if (receiverOnlineIndex != -1) {
                                    online[receiverOnlineIndex].ico = receiver.ico;
                                    broadcastUserUpdateAllMembers(online[receiverOnlineIndex]);
                                } else {
                                    broadcastUserUpdateAllMembers(Object.assign({}, receiver, {
                                        id: targetSocketId,
                                        ico: receiver.ico,
                                        coin: receiverAfter
                                    }));
                                }
                                patchDistributedUserSessionMeta(targetSocketId, {
                                    ico: receiver.ico,
                                    coin: receiverAfter
                                }).catch(() => {});
                                if (receiver.uid) {
                                    UsersRepo.updateIco({ ico: receiver.ico, uid: receiver.uid }).catch((err) => console.log(err));
                                }

                                const successMessage = {
                                    topic: "",
                                    msg: "تم إرسال الهدية بنجاح",
                                    user: "",
                                    force: 1
                                };
                                completeGiftIdempotent(idemKey, successMessage);
                                socket.emit("msg", { cmd: "not", data: successMessage });

                                emitDirectMsg(targetSocketId, "not", {
                                    topic: "",
                                    msg: "تم إرسال لك هدية من " + (sender.topic || "مستخدم") + " " + "<img src=" + "/gifts_git/" + selectedGift + ">",
                                    user: socket.id,
                                    force: 1,
                                });
                            }).catch((error) => {
                                GiftIdempotencyStore.delete(idemKey);
                                if (error && error.code === "INSUFFICIENT_COINS") {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "لا يوجد كوين كافٍ لإرسال الهدية",
                                            user: "",
                                            force: 1,
                                        },
                                    });
                                    return;
                                }
                                console.log(error);
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: "فشل إرسال الهدية، حاول مرة أخرى",
                                        user: "",
                                        force: 1,
                                    },
                                });
                            });
                        } else if (data.data["cmd"] == "rinvite") {
                            if (targetUser) {
                                if (MyCp != -1) {
                                    if (!ShowPowers[MyCp].loveu) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "ليس لديك صلاحية",
                                                user: socket.id,
                                            },
                                        });
                                        return;
                                    }

                                    if (isSocketUserOffline(targetSocketId)) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                                user: "",
                                            },
                                        });
                                        return;
                                    };

                                    const isrooma = roomslists.findIndex((x) => x.id == data.data["rid"]);
                                    if (roomslists[isrooma].pass != data.data["pwd"] && roomslists[isrooma].needpass) {
                                        socket.emit("msg", {
                                            cmd: "not",
                                            data: {
                                                topic: "",
                                                force: 1,
                                                msg: "الرقم السري لدخول الغرفة خاطئ",
                                                user: "",
                                            },
                                        });
                                    } else {
                                        if (NoTikrar() == false) {
                                            return;
                                        }
                                        emitDirectMsg(targetSocketId, "not", {
                                            topic: "",
                                            force: 1,
                                            msg: " تم نقلك الى غرفة " + getname(data.data["rid"]),
                                            user: socket.id,
                                        });
                                        // savestate({ state: "نقل من الغرفة", topic: UserInfo[socket.id].topic, topic1: UserInfo[data.data["id"]].topic, room: getname(data.data["rid"]), time: new Date().getTime() });

                                        const indexr1 = roomslists.findIndex((x) => x.id == data.data["rid"]);
                                        if (indexr1 != -1) {
                                            savestate({
                                                state: "نقل إلى غرفة",
                                                topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                                ip: UserInfo[socket.id].ip,
                                                topic1: targetUser.topic,
                                                room: roomslists[indexr1].topic,
                                                time: new Date().getTime(),
                                            });
                                        }
                                        emitDirectMsg(targetSocketId, "rjoinad", {
                                            rid: data.data["rid"],
                                            pwd: data.data["pwd"],
                                        });
                                    }
                                }
                            }
                        } else if (data.data["cmd"] == "roomkick") {
                            if (MyCp != -1) {
                                if (!ShowPowers[MyCp].kick) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "ليس لديك صلاحية",
                                            user: socket.id,
                                            force: 0,
                                        },
                                    });
                                    return;
                                }


                                if (targetUser.offline === true) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                            user: "",
                                        },
                                    });
                                    return;
                                };

                                if (data.data["id"] == socket.id) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "لا يمكنك طرد نفسك من الغرفة",
                                            user: socket.id,
                                        },
                                    });
                                    return;
                                }

                                emitDirectMsg(targetSocketId, "not", {
                                    topic: "",
                                    msg: "تم طردك من الغرفه",
                                    user: socket.id,
                                    force: 0,
                                });

                                io.to(targetUser.idroom).emit("msg", {
                                    cmd: "msg",
                                    data: {
                                        bg: "none",
                                        class: "hmsg",
                                        topic: targetUser.topic,
                                        msg: "( هذا المستخدم تم طرده من الغرفة )",
                                        roomid: targetUser.idroom,
                                        pic: targetUser.pic,
                                        uid: targetSocketId,
                                    },
                                });
                                iskick = true;
                                setTimeout(function () {
                                    iskick = false;
                                }, 2000);
                                BandRoom.push({ user: targetUser.fp, room: targetUser.idroom });
                                await forceClusterSocketLeaveRoom(targetSocketId, targetUser.idroom);
                                patchDistributedUserSessionMeta(targetSocketId, { roomid: null }).catch(() => {});
                                if (UserInfo[targetSocketId]) {
                                    UserInfo[targetSocketId].idroom = null;
                                }
                                const kickedOnlineIndex = online.findIndex((x) => x.id == targetSocketId);
                                if (kickedOnlineIndex != -1) {
                                    online[kickedOnlineIndex].roomid = null;
                                    broadcastUserUpdateAllMembers(online[kickedOnlineIndex]);
                                }
                                emitDirectMsg(targetSocketId, "lavedon", {
                                });
                                if (UserInfo[socket.id]) {
                                    const isdesc1 = roomslists.findIndex((x) => x.id == targetUser.idroom);
                                    if (isdesc1 != -1) {
                                        savestate({
                                            state: "طرد من الغرفة",
                                            topic: UserInfo[socket.id].topic.split("<").join("&#x3C;"),
                                            ip: UserInfo[socket.id].ip,
                                            topic1: targetUser.topic,
                                            room: roomslists[isdesc1].topic,
                                            time: new Date().getTime(),
                                        });
                                    }
                                }
                            }
                        } else if (data.data["cmd"] == "delpic") {
                            if (MyCp != -1) {
                                if (!ShowPowers[MyCp].delpic) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "ليس لديك صلاحية",
                                            user: "",
                                            force: 0,
                                        },
                                    });
                                    return;
                                }

                                if (!targetUser || targetUser.offline == true) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                                            user: "",
                                        },
                                    });
                                    return;
                                };
                                emitDirectMsg(targetSocketId, "not", {
                                    topic: "",
                                    msg: "تم حذف صورتك",
                                    user: socket.id,
                                    force: 0,
                                });

                                fs.unlink("uploads" + targetUser.pic, (err) => {
                                    if (err) {
                                        return;
                                    }
                                });

                                fs.unlink("uploads" + targetUser.pic + '.jpg', (err) => {
                                    if (err) {
                                        return;
                                    }
                                });

                                if (UserInfo[targetSocketId]) {
                                    UserInfo[targetSocketId].pic = "pic.png";
                                }
                                savestate({ state: "حذف صورة", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: "", time: new Date().getTime() });

                                const picdix = online.findIndex((x) => x.id == targetSocketId);
                                if (picdix != -1) {
                                    online[picdix].pic = "pic.png";
                                    broadcastUserUpdateAllMembers(online[picdix]);
                                }

                                if (targetUser.uid) {
                                    UsersRepo.updatePic({ uid: targetUser.uid, pic: "pic.png" }).then((uruser) => {
                                        if (uruser) {
                                            emitToSocketId(targetSocketId, "savedone", "pic.png");
                                        }
                                    });
                                }
                            }

                            /* } else if (data.data["cmd"] == "report") {
                            if (UserInfo[socket.id].rep > SiteSetting.notlikes) {
                                socket.to(data.data["id"]).emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        msg: data.data["msg"].split("<").join("&#x3C;"),
                                        user: socket.id,
                                        force: 0,
                                    },
                                });
                            } else {
                                socket.emit("msg", {
                                    cmd: "not",
                                    data: {
                                        topic: "",
                                        force: 1,
                                        msg: SiteSetting.notlikes + " عدد الايكات المطلوبة لارسال تنبيه ",
                                        user: socket.id,
                                    },
                                });
                            }*/
                        } else if (data.data["cmd"] == "kick") {
                            if (MyCp != -1) {
                                if (!ShowPowers[MyCp].kick) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            msg: "ليس لديك صلاحية",
                                            user: socket.id,
                                            force: 0,
                                        },
                                    });
                                    return;
                                }

                                if (data.data["id"] == socket.id) {
                                    socket.emit("msg", {
                                        cmd: "not",
                                        data: {
                                            topic: "",
                                            force: 1,
                                            msg: "لا يمكنك طرد نفسك",
                                            user: socket.id,
                                        },
                                    });
                                    return;
                                }

                                emitDirectMsg(targetSocketId, "not", {
                                    force: 1,
                                    topic: "",
                                    msg: "تم طردك من الدردشة",
                                    user: '',
                                });


                                if (UserInfo[targetSocketId]) {
                                    UserInfo[targetSocketId].ismsg = true;
                                }
                                emitDirectMsg(targetSocketId, "ev", 'window.onbeforeunload = null; location.href="/";');

                                if (isgusts(targetSocketId) == false && targetUser.idroom) {
                                    io.to(targetUser.idroom).emit("msg", {
                                        cmd: "msg",
                                        data: {
                                            bg: "none",
                                            class: "hmsg",
                                            topic: targetUser.topic,
                                            msg: "( تم طرد هذا المستخدم )",
                                            roomid: targetUser.idroom,
                                            pic: targetUser.pic,
                                            uid: targetSocketId,
                                        },
                                    });
                                };

                                const indedxr1 = roomslists.findIndex((x) => x.id == targetUser.idroom);
                                if (indedxr1 != -1) {
                                    savestate({ state: "طرد", topic: UserInfo[socket.id].topic, ip: UserInfo[socket.id].ip, topic1: targetUser.topic, room: roomslists[indedxr1].topic, time: new Date().getTime() });
                                }
                                await disconnectClusterSocket(targetSocketId, true);
                            }
                        }
                    }
                } else {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: " هذا الشخص اعلى منك رتبة",
                            user: "",
                        },
                    });
                }
            }
        } else if (data.cmd == "sagin") {
            if (typeof data.data != "object") {
                return;
            }


            var mybros = socket.request.headers['user-agent'];
            var myserails = null;
            var myserail = socket.request['_query'];
            if (typeof mybros != "string" || typeof data.data.refr != "string" || typeof data.data.username != "string" || typeof data.data.password != "string" || typeof myserail != "object") {
                return;
            }
            if (typeof myserail.plt == "string" && typeof myserail.wk == "string" && typeof myserail.version == "string" && typeof myserail.browser == "string" && typeof myserail.c == "string") {

                const BrowserOn = Config.BrowserList.findIndex((x) => x.toLowerCase() == myserail.browser.replace("Mobile ", "").toLowerCase());
                const PlatformOn = Config.PlatformList.findIndex((x) => x.toLowerCase() == myserail.plt.toLowerCase());
                if (BrowserOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بمتصفح أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else if (PlatformOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بنظام تشغيل أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else {
                    myserails = myserail.plt + '.' + myserail.version + '.' + myserail.wk + '.' + myserail.browser + '.' + myserail.c;
                };
            } else {
                socketdiscon();
                return;
            };

            if (!mybros || !data.data["username"] || !data.data["password"] || !myserails) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء التاكد من بيناتك",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            const nonm = NoNames.findIndex((x) => data.data['username'].includes(x));
            if (nonm != -1) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا الاسم ممنوع",
                        user: "",
                    },
                });
                removeip();
                return;
            };

            const idip = ListIP.filter(function (item) {
                return item == MyIp();
            }).length;
            if (idip > 4) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء المحاولة في وقت لاحق",
                        user: "",
                    },
                });
                removeip();
                return;
            }



            if (!data.data["username"].trim()) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء ادخال اسم",
                        user: "",
                    },
                });
                removeip();
                return;
            }


            if (isNaN(data.data["username"]) == false) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء التأكد من الاسم",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            var nameTaken = false;
            Object.keys(UserInfo).forEach(function (socketId) {
                var userInfos = UserInfo[socketId];
                if (userInfos.username.toLowerCase() === data.data["username"].toLowerCase()) {
                    nameTaken = true;
                }
            });

            UsersRepo.getByUserName(data.data["username"].trim()).then((sagin) => {
                if (sagin) {
                   // socket.emit("msg", { cmd: "sagin", data: { uid: sagin.uid, point: sagin.evaluation, id: socket.id, room: MyRoom(myserails), msg: "ok", ttoken: sagin.token, pic: sagin.pic,pich: sagin.pich,yp:sagin.youtub,them:sagin.them,cover:sagin.cover} });
                    
                    getCountryMetaForLogin("https://api.geoapify.com/v1/ipinfo?&ip=" + MyIp() + "&apiKey=54e6aec5208745c0970ce93a0a736660").then(function (mycountry) {
                        if (mycountry) {
                            if (passwordHash.verify(data.data["password"], sagin.password)) {
                                if (StopVPN(mycountry.country.iso_code) && !sagin.documentationc && isVPN) {
                                    savelogin({
                                        state: "عضو|محظور|VPN",
                                        topic: data.data["username"].slice(0, 20),
                                        topic1: data.data["username"].slice(0, 20),
                                        ip: MyIp(),
                                        code: mycountry.country.iso_code,
                                        device: myserails,
                                        isin: data.data["refr"],
                                        time: new Date().getTime(),
                                    });
                                    socket.emit("msg", { cmd: "sagin", data: { msg: "vpn" } });
                                    socketdiscon();
                                    return;
                                }


                                if (BandComplier(myserails) && !sagin.documentationc) {
                                    socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                                    savelogin({
                                        state: "محظور|عضو|جهاز",
                                        topic: data.data["username"].slice(0, 20),
                                        topic1: data.data["username"].slice(0, 20),
                                        ip: MyIp(),
                                        code: mycountry.country.iso_code,
                                        device: BandComplier(myserails),
                                        isin: data.data["refr"],
                                        time: new Date().getTime(),
                                    });
                                    socketdiscon();
                                    return;
                                };

                                if (BandComplierIp(MyIp()) && !sagin.documentationc) {
                                    socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                                    savelogin({
                                        state: "محظور|عضو|اي بي",
                                        topic: data.data["username"].slice(0, 20),
                                        topic1: data.data["username"].slice(0, 20),
                                        ip: BandComplierIp(MyIp()),
                                        code: mycountry.country.iso_code,
                                        device: myserails,
                                        isin: data.data["refr"],
                                        time: new Date().getTime(),
                                    });
                                    socketdiscon();
                                    return;
                                };

                                BandRepo.getByDIp({ decoderDans: data.data["username"].trim(), device_band: myserails, ip_band: MyIp(), country_band: mycountry.country.iso_code }).then(async (band) => {
                                    if (band && !sagin.documentationc) {
                                        socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                                        savelogin({
                                            state: band.device_band ? 'محظور|عضو|جهاز' : band.decoderDans ? 'محظور|عضو|حساب' : band.ip_band ? 'محظور|عضو|اي بي' : band.country_band ? 'محظور|عضو|دولة' : '',
                                            topic: sagin.topic,
                                            topic1: sagin.username,
                                            ip: MyIp(),
                                            code: mycountry.country.iso_code,
                                            device: myserails,
                                            isin: data.data["refr"],
                                            time: new Date().getTime(),
                                        });
                                        socketdiscon();
                                    } else {
                                        if (!sagin.documentationc) {
                                            if (SystemOpen.system1 == true && (!!~myserail.plt.toLowerCase().indexOf("win") || !!~myserail.plt.toLowerCase().indexOf("windows"))) {
                                                //win
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Windows", refr: data.data["refr"] });
                                                return;
                                            } else if (SystemOpen.system2 == true && !!~myserail.plt.toLowerCase().indexOf("linux")) {
                                                //linux
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Linux", refr: data.data["refr"] });
                                                return;
                                            } else if (SystemOpen.system3 == true && !!~myserail.plt.toLowerCase().indexOf("android")) {
                                                //android
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Android", refr: data.data["refr"] });
                                                return;
                                            } else if (SystemOpen.system4 == true && !!~myserail.plt.toLowerCase().indexOf("ios")) {
                                                //ios
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "IOS", refr: data.data["refr"] });
                                                return;
                                            } else if (SystemOpen.system5 == true && !!~myserail.plt.toLowerCase().indexOf("windows phone")) {
                                                //win phone
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Windows Phone", refr: data.data["refr"] });
                                                return;
                                            } else if (SystemOpen.system6 == true && !!~myserail.plt.toLowerCase().indexOf("mac")) {
                                                //mac
                                                bandsystem({ device: myserails, gust: "محظور|عضو|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Mac OS", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser1 == true && !!~myserail.browser.toLowerCase().indexOf("chrome")) {
                                                //chrome
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Chrome", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser2 == true && !!~myserail.browser.toLowerCase().indexOf("firefox")) {
                                                //firefox
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Firefox", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser3 == true && !!~myserail.browser.toLowerCase().indexOf("safari")) {
                                                //safari
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Safari", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser4 == true && !!~myserail.browser.toLowerCase().indexOf("opera")) {
                                                //Opera
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Opera", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser5 == true && !!~myserail.browser.toLowerCase().indexOf("internet explorer")) {
                                                //Internet Explorer
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Internet Explorer", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser6 == true && !!~myserail.browser.toLowerCase().indexOf("edge")) {
                                                //Edge
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Edge", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser7 == true && !!~myserail.browser.toLowerCase().indexOf("webview")) {
                                                //Android webview
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Android webview", refr: data.data["refr"] });
                                                return;
                                            } else if (BrowserOpen.browser8 == true && !!~myserail.browser.toLowerCase().indexOf("samsung browser")) {
                                                //Samsung Internet
                                                bandbrowser({ device: myserails, gust: "محظور|عضو|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Samsung Internet", refr: data.data["refr"] });
                                                return;
                                            }
                                        }
                                        tracePresence("sagin:found-user", sagin, { socketId: socket.id });
                                        const duplicateSessionIds = await findDuplicatePresenceSocketIds({
                                            lid: sagin.lid,
                                            uid: sagin.uid,
                                            idreg: "#" + sagin.idreg
                                        }, socket.id);
                                        duplicateSessionIds.forEach(function (previousSocketId) {
                                            const previousOnlineIndex = online.findIndex((v) => String(v && v.id || "") === previousSocketId);
                                            const previousUser = UserInfo[previousSocketId] || (previousOnlineIndex !== -1 ? online[previousOnlineIndex] : null);
                                            tracePresence("sagin:existing-session", previousUser || {
                                                id: previousSocketId,
                                                lid: sagin.lid,
                                                uid: sagin.uid,
                                                idreg: "#" + sagin.idreg
                                            }, { previousSocketId: previousSocketId, socketId: socket.id });
                                            if (previousUser && (previousUser.offline === true || (parseInt(previousUser.stat, 10) || 0) === 3)) {
                                                removeOnlineEntryImmediately(previousSocketId);
                                                return;
                                            }
                                            deleteDistributedPinnedPresence(previousSocketId).catch(() => {});
                                            UserDisconnect({ id: previousSocketId, state: 3 });
                                            forceRefreshClusterSocketSession(previousSocketId);
                                            /*}else{
                                                
                                     socket.emit("msg", { cmd: "removede", data: {} });
                                                socket.emit("msg", {
                                                    cmd: "not",
                                                    data: {
                                                        topic: "",
                                                        force: 1,
                                                        msg: "هذا الاسم موجود في الدردشة",
                                                        user: "",
                                                    },
                                                });
                                                return;				
                                            };*/
                                        });
                                        socket.emit("msg", { cmd: "sagin", data: { uid: sagin.uid, point: sagin.evaluation, rep: Math.max(0, parseInt(sagin.rep, 10) || 0), coin: Math.max(0, parseInt(sagin.coins, 10) || 0), id: socket.id, room: MyRoom(myserails), msg: "ok", profile_msg: sagin.msg || "", ttoken: sagin.token, pic: sagin.pic,pich: sagin.pich,yp:sagin.youtub,them:sagin.them,cover:sagin.cover,site_badge_id: sagin.site_badge_id || "", site_badge: sagin.site_badge || "", nopm: !!sagin.busy, alerts: !!sagin.alerts, nopmcall: !!sagin.nopmcall, nopmvideocall: !!sagin.nopmvideocall} });
                                        emitUnreadGiftNotifications(socket, sagin);
                                        save_names({ iduser: sagin.idreg, fp: myserails, ip: MyIp(), topic: sagin.topic, username: sagin.username });
                                        EnterUserGust({
                                            rank: sagin.power,
                                            eva: sagin.evaluation,
                                            loginG: sagin.loginG,
                                            islogin: "عضو",
                                            refr: data.data["refr"],
                                            username: sagin.username.split("<").join("&#x3C;"),
                                            ucol: sagin.ucol,
                                            mcol: sagin.mcol,
                                            bg: sagin.bg,
                                            rep: Math.max(0, parseInt(sagin.rep, 10) || 0),
                                            coin: Math.max(0, parseInt(sagin.coins, 10) || 0),
                                            ico: sagin.ico || "",
                                            gift_ico: sagin.gift_ico || "",
                                            islike: [],
                                            idreg: "#" + sagin.idreg,
                                            topic: sagin.topic.split("<").join("&#x3C;"),
                                            code: mycountry.country.iso_code,
                                            ip: MyIp(),
                                            lid: sagin.lid,
                                            uid: sagin.uid,
                                            token: sagin.token,
                                            id: sagin.id,
                                            busy: !!sagin.busy,
                                            alerts: !!sagin.alerts,
                                            nopmcall: !!sagin.nopmcall,
                                            nopmvideocall: !!sagin.nopmvideocall,
                                            ismuted: sagin.muted,
                                            power: sagin.power,
                                            documents: sagin.documents,
                                            fp: myserails,
                                            pic: sagin.pic,
                                            yp:sagin.youtub,
                                            them:sagin.them,
                                            cover:sagin.cover,
                                            site_badge_id: sagin.site_badge_id || "",
                                            site_badge: sagin.site_badge || "",
                                            pich: sagin.pich,
                                            joinuser: sagin.joinuser,
                                            idroom: MyRoom(myserails),
                                            msg: sagin.msg.split("<").join("&#x3C;"),
                                            stealth: data.data["stealth"] || false,
                                        });
                                    }
                                    // }
                                });
                            } else {
                                socket.emit("msg", { cmd: "sagin", data: { msg: "wrong" } });
                                removeip();
                                savelogin({
                                    state: "محاوله تخمين رقم سري",
                                    topic: data.data["username"].trim(),
                                    topic1: data.data["username"].trim(),
                                    ip: MyIp(),
                                    code: mycountry.country.iso_code,
                                    device: myserails,
                                    isin: data.data["refr"],
                                    time: new Date().getTime(),
                                });
                            };
                        };
                    });
                    // });
                } else {
                    socket.emit("msg", { cmd: "sagin", data: { msg: "noname" } });
                    removeip();
                }
            });
        } else if (data.cmd == "g") {
            if (typeof data.data != "object") {
                return;
            };

            var mybros = socket.request.headers['user-agent'];
            var myserails = null;
            var myserail = socket.request['_query'];

            if (typeof data.data.username != "string" || typeof data.data.refr != "string" || typeof mybros != "string" || typeof myserail != "object") {
                return;
            };

            if (typeof myserail.plt == "string" && typeof myserail.wk == "string" && typeof myserail.version == "string" && typeof myserail.browser == "string" && typeof myserail.c == "string") {

                const BrowserOn = Config.BrowserList.findIndex((x) => x.toLowerCase() == myserail.browser.replace("Mobile ", "").toLowerCase());
                const PlatformOn = Config.PlatformList.findIndex((x) => x.toLowerCase() == myserail.plt.toLowerCase());
                if (BrowserOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بمتصفح أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else if (PlatformOn == -1) {
                    socket.emit("msg", {
                        cmd: "not",
                        data: {
                            topic: "",
                            force: 1,
                            msg: "الرجاء المحاولة بنظام تشغيل أخر",
                            user: "",
                        },
                    });
                    removeip();
                    return;
                } else {
                    myserails = myserail.plt + '.' + myserail.version + '.' + myserail.wk + '.' + myserail.browser + '.' + myserail.c;
                };
            } else {
                socketdiscon();
                return;
            };
            if (!mybros || !data.data["username"] || !myserails) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء التاكد من بيناتك",
                        user: "",
                    },
                });
                removeip();
                return;
            };

            const nonm = NoNames.findIndex((x) => data.data['username'].includes(x));
            if (nonm != -1) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا الاسم ممنوع",
                        user: "",
                    },
                });
                removeip();
                return;
            };

            if (!SiteSetting["allowg"]) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "تم تعطيل دخول الزوار مؤقتآ .. يجب عليك تسجيل عضويه",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            // if(NoTikrar() == false){return};

            const idip = ListIP.filter(function (item) {
                return item == MyIp();
            }).length;
            if (idip == 4) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء المحاولة في وقت لاحق",
                        user: "",
                    },
                });
                removeip();
                return;
            }



            if (!data.data["username"].trim()) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء ادخال اسم",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            if (isNaN(data.data["username"]) == false) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "الرجاء التأكد من الاسم",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            if (data.data["username"].length >= walllikes.lengthUserG) {
                socket.emit("msg", { cmd: "removede", data: {} });

                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن " + walllikes.lengthUserG + " حرف ",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            const isusdf = UsersList.findIndex((x) => x.username == data.data["username"].toLowerCase().trim());
            if (isusdf != -1) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا الإسم مسجل من قبل",
                        user: "",
                    },
                });
                removeip();
                return;
            }

            var nameTaken = false;
            Object.keys(UserInfo).forEach(function (socketId) {
                var userInfos = UserInfo[socketId];
                if (userInfos.username.toLowerCase() === data.data["username"].toLowerCase()) {
                    nameTaken = true;
                }
            });

            if (nameTaken) {
                socket.emit("msg", { cmd: "removede", data: {} });
                socket.emit("msg", {
                    cmd: "not",
                    data: {
                        topic: "",
                        force: 1,
                        msg: "هذا الاسم موجود في الدردشة",
                        user: "",
                    },
                });
                removeip();
                return;
            };

            getCountryMetaForLogin("https://get.geojs.io/v1/ip/country/" + MyIp() + ".json").then(function (mycountry) {
                if (mycountry) {
                    if (StopVPN(mycountry.country.iso_code) && isVPN) {
                        savelogin({
                            state: "زائر|محظور|VPN",
                            topic: data.data["username"].slice(0, 20),
                            topic1: data.data["username"].slice(0, 20),
                            ip: MyIp(),
                            code: mycountry.country.iso_code,
                            device: myserails,
                            isin: data.data["refr"],
                            time: new Date().getTime(),
                        });
                        socket.emit("msg", { cmd: "sagin", data: { msg: "vpn" } });
                        socketdiscon();
                        return;
                    }

                    if (BandComplier(myserails)) {
                        socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });

                        savelogin({
                            state: "محظور|زائر|جهاز",
                            topic: data.data["username"].slice(0, 20),
                            topic1: data.data["username"].slice(0, 20),
                            ip: MyIp(),
                            code: mycountry.country.iso_code,
                            device: BandComplier(myserails),
                            isin: data.data["refr"],
                            time: new Date().getTime(),
                        });
                        socketdiscon();
                        return;
                    };

                    if (BandComplierIp(MyIp())) {
                        socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                        savelogin({
                            state: "محظور|زائر|اي بي",
                            topic: data.data["username"].slice(0, 20),
                            topic1: data.data["username"].slice(0, 20),
                            ip: BandComplierIp(MyIp()),
                            code: mycountry.country.iso_code,
                            device: myserails,
                            isin: data.data["refr"],
                            time: new Date().getTime(),
                        });
                        socketdiscon();
                        return;
                    };

                    BandRepo.getByDIp({ device_band: myserails, ip_band: MyIp(), country_band: mycountry.country.iso_code }).then((band) => {
                        if (band) {
                            socket.emit("msg", { cmd: "sagin", data: { msg: "banduser" } });
                            savelogin({
                                state: band.device_band ? 'محظور|زائر|جهاز' : band.ip_band ? 'محظور|زائر|اي بي' : band.country_band ? 'محظور|زائر|دولة' : '',
                                topic: data.data["username"].slice(0, 20),
                                topic1: data.data["username"].slice(0, 20),
                                ip: MyIp(),
                                code: mycountry.country.iso_code,
                                device: myserails,
                                isin: data.data["refr"],
                                time: new Date().getTime(),
                            });
                            socketdiscon();
                            return;
                        } else {
                            if (SystemOpen.system1 == true && (!!~myserail.plt.toLowerCase().indexOf("win") || !!~myserail.plt.toLowerCase().indexOf("windows"))) {
                                //win
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Windows", refr: data.data["refr"] });
                                return;
                            } else if (SystemOpen.system2 == true && !!~myserail.plt.toLowerCase().indexOf("linux")) {
                                //linux
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Linux", refr: data.data["refr"] });
                                return;
                            } else if (SystemOpen.system3 == true && !!~myserail.plt.toLowerCase().indexOf("android")) {
                                //android
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Android", refr: data.data["refr"] });
                                return;
                            } else if (SystemOpen.system4 == true && !!~myserail.plt.toLowerCase().indexOf("ios")) {
                                //ios
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "IOS", refr: data.data["refr"] });
                                return;
                            } else if (SystemOpen.system5 == true && !!~myserail.plt.toLowerCase().indexOf("windows phone")) {
                                //win phone
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Windows Phone", refr: data.data["refr"] });
                                return;
                            } else if (SystemOpen.system6 == true && !!~myserail.plt.toLowerCase().indexOf("mac")) {
                                //mac
                                bandsystem({ device: myserails, gust: "محظور|زائر|نظام", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Mac OS", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser1 == true && !!~myserail.browser.toLowerCase().indexOf("chrome")) {
                                //chrome
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Chrome", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser2 == true && !!~myserail.browser.toLowerCase().indexOf("firefox")) {
                                //firefox
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Firefox", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser3 == true && !!~myserail.browser.toLowerCase().indexOf("safari")) {
                                //safari
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Safari", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser4 == true && !!~myserail.browser.toLowerCase().indexOf("opera")) {
                                //Opera
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Opera", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser5 == true && !!~myserail.browser.toLowerCase().indexOf("internet explorer")) {
                                //Internet Explorer
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Internet Explorer", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser6 == true && !!~myserail.browser.toLowerCase().indexOf("edge")) {
                                //Edge
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Edge", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser7 == true && !!~myserail.browser.toLowerCase().indexOf("webview")) {
                                //Android webview
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Android webview", refr: data.data["refr"] });
                                return;
                            } else if (BrowserOpen.browser8 == true && !!~myserail.browser.toLowerCase().indexOf("Samsung browser")) {
                                //Samsung Internet
                                bandbrowser({ device: myserails, gust: "محظور|زائر|متصفح", user: data.data["username"].trim(), code: mycountry.country.iso_code, type: "Samsung Internet", refr: data.data["refr"] });
                                return;
                            } else {
                                const mytoken = stringGen(177);
                                socket.emit("msg", { cmd: "sagin", data: { uid: "", id: socket.id, room: MyRoom(myserails), msg: "ok", ttoken: mytoken, pic: "pic.png" } });
                                // IsGust(myserails);
                                save_names({ iduser: getRandomInt(300, 900), fp: myserails, ip: MyIp(), topic: data.data["username"], username: data.data["username"] });
                                EnterUserGust({
                                    rank: "",
                                    loginG: false,
                                    eva: 0,
                                    islogin: "زائر",
                                    refr: data.data["refr"],
                                    username: data.data["username"].split("<").join("&#x3C;"),
                                    ucol: "#000000",
                                    mcol: "#000000",
                                    bg: "#ffffff",
                                    rep: 0,
                                    coin: 0,
                                    ico: "",
                                    gift_ico: "",
                                    islike: [],
                                    idreg: "#" + getRandomInt(300, 900),
                                    topic: data.data["username"].split("<").join("&#x3C;"),
                                    code: mycountry.country.iso_code,
                                    ip: MyIp(),
                                    lid: stringGen(31),
                                    uid: stringGen(22),
                                    token: mytoken,
                                    id: socket.id,
                                    busy: false,
                                    alerts: false,
                                    nopmcall: false,
                                    nopmvideocall: false,
                                    ismuted: isMuted(myserails),
                                    power: "",
                                    documents: 0,
                                    fp: myserails,
                                    pic: "pic.png",
                                    joinuser: new Date().getTime(),
                                    idroom: MyRoom(myserails),
                                    msg: "( غير مسجل )",
                                    stealth: false,
                                });
                            };
                        };
                    });
                };
            });
        };
    });
});

http.listen(PORT, function () {
    console.log("Server started on port " + PORT);
    if (SECRET_COINS_ENABLED) {
        console.log("[SECRET-COINS] Panel URL: " + SECRET_COINS_PATH + "?key=YOUR_SECRET");
        console.log("[SECRET-COINS] API URL: " + SECRET_COINS_API_PATH);
    } else {
        console.log("[SECRET-COINS] Disabled. Set Config.SecretCoinsKey or env SECRET_COINS_KEY.");
    }
});

