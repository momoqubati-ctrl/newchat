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
const InternalMailRepoClass = require("./router/internal_mail_list");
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
const TopupSettlementLedgerRepoClass = require("./router/topup_settlement_ledger_list");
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
const InternalMailRepo = new InternalMailRepoClass(db);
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
const TopupSettlementLedgerRepo = new TopupSettlementLedgerRepoClass(db);

const myDate = new Date();
const PORT = process.env.PORT || Config.Port;
const SECRET_COINS_KEY = String(process.env.SECRET_COINS_KEY || Config.SecretCoinsKey || "").trim();
const YOUTUBE_DATA_API_KEY = String(process.env.YOUTUBE_API_KEY || "AIzaSyDBN2P89MezVQl0obwyCbYDk2FECJ7qBDU").trim();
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
const GIFT_PLATFORM_FEE_PERCENT = 40;
const GiftRateBuckets = new Map();
const GiftIdempotencyStore = new Map();
const TOPUP_CREATE_RATE_LIMIT_WINDOW_MS = 20 * 1000;
const TOPUP_CREATE_RATE_LIMIT_MAX = 4;
const TOPUP_CREATE_IDEMPOTENCY_TTL_MS = 60 * 1000;
const TopupCreateRateBuckets = new Map();
const TopupCreateIdempotencyStore = new Map();
const TOPUP_PENDING_EXPIRY_MS = 30 * 60 * 1000;
const TOPUP_PENDING_EXPIRY_SWEEP_MS = 60 * 1000;
const SITE_RUNTIME_SHARED_ID = "site:1";
const SITE_RUNTIME_SYNC_INTERVAL_MS = 2000;
const AUTO_CACHE_MAINTENANCE_ENABLED = !/^(0|false|no)$/i.test(String(process.env.AUTO_CACHE_MAINTENANCE_ENABLED || "1"));
const AUTO_CACHE_PRUNE_INTERVAL_MS = Math.max(30000, parseInt(process.env.AUTO_CACHE_PRUNE_INTERVAL_MS || "120000", 10) || 120000);
const AUTO_CACHE_WARMUP_INTERVAL_MS = Math.max(120000, parseInt(process.env.AUTO_CACHE_WARMUP_INTERVAL_MS || "900000", 10) || 900000);
const AUTO_CACHE_WARMUP_STARTUP_DELAY_MS = Math.max(5000, parseInt(process.env.AUTO_CACHE_WARMUP_STARTUP_DELAY_MS || "20000", 10) || 20000);
const AUTO_CACHE_TIMER_JITTER_MS = Math.max(0, parseInt(process.env.AUTO_CACHE_TIMER_JITTER_MS || "15000", 10) || 15000);
const AUTO_CACHE_WARMUP_MAX_HOSTS = Math.max(1, parseInt(process.env.AUTO_CACHE_WARMUP_MAX_HOSTS || "3", 10) || 3);
const AUTO_CACHE_WARMUP_PRIMARY_ONLY = !/^(0|false|no)$/i.test(String(process.env.AUTO_CACHE_WARMUP_PRIMARY_ONLY || "1"));
const AccountUserName = String(process.env.SYSTEM_ACCOUNT_USERNAME || Config.SystemAccountUserName || "").trim();
const AccountPassword = String(process.env.SYSTEM_ACCOUNT_PASSWORD || Config.SystemAccountPassword || "").trim();
const AccountUserName1 = String(process.env.SYSTEM_ACCOUNT2_USERNAME || Config.SystemAccountUserName1 || "").trim();
const AccountPassword1 = String(process.env.SYSTEM_ACCOUNT2_PASSWORD || Config.SystemAccountPassword1 || "").trim();
const EVENT_LOOP_BLOCK_LOG_FILE = path.join(__dirname, "tmp", "event-loop-blocks.log");
const EVENT_LOOP_BLOCK_LOG_THRESHOLD_MS = Math.max(100, parseInt(process.env.EVENT_LOOP_BLOCK_LOG_THRESHOLD_MS || "100", 10) || 100);
const EVENT_LOOP_BLOCK_SCOPE_SNAPSHOT_LIMIT = Math.max(1, parseInt(process.env.EVENT_LOOP_BLOCK_SCOPE_SNAPSHOT_LIMIT || "6", 10) || 6);
const ROOM_MESSAGE_TRACE_ENABLED = /^(1|true|yes)$/i.test(String(process.env.ROOM_MESSAGE_TRACE_ENABLED || "0"));
const ROOM_MESSAGE_LATENCY_LOG_FILE = path.join(__dirname, "tmp", "room-message-latency.log");
const ROOM_LATENCY_EVENT_LOOP_SAMPLE_INTERVAL_MS = 250;
const ROOM_LATENCY_EVENT_LOOP_RESOLUTION_MS = 20;
let eventLoopBlockLogInitError = false;
let eventLoopBlockLogWriteError = false;
let roomMessageLatencyLogInitError = false;
let roomMessageLatencyLogWriteError = false;
let roomLatencyEventLoopInitError = false;
try {
    fs.mkdirSync(path.dirname(ROOM_MESSAGE_LATENCY_LOG_FILE), {
        recursive: true
    });
} catch (error) {
    roomMessageLatencyLogInitError = true;
    console.error("[room-message-latency] failed to prepare log directory", error);
    eventLoopBlockLogInitError = true;
    console.error("[event-loop-blocks] failed to prepare log directory", error);
}

const EventLoopBlockScopes = new Map();
let eventLoopBlockScopeSeq = 0;

function normalizeEventLoopBlockMeta(meta) {
    if (!meta || typeof meta !== "object") {
        return {};
    }
    const normalized = {};
    Object.keys(meta).forEach((key) => {
        const value = meta[key];
        if (value === undefined || value === null || value === "") {
            return;
        }
        normalized[key] = String(value);
    });
    return normalized;
}

function beginEventLoopBlockScope(label, meta) {
    const scopeId = "evtloop:" + (++eventLoopBlockScopeSeq);
    EventLoopBlockScopes.set(scopeId, {
        id: scopeId,
        label: String(label || "unknown"),
        meta: normalizeEventLoopBlockMeta(meta),
        startedAt: Date.now()
    });
    return scopeId;
}

function endEventLoopBlockScope(scopeId) {
    if (!scopeId) {
        return;
    }
    EventLoopBlockScopes.delete(scopeId);
}

function snapshotEventLoopBlockScopes(now) {
    return Array.from(EventLoopBlockScopes.values())
        .sort((a, b) => a.startedAt - b.startedAt)
        .slice(0, EVENT_LOOP_BLOCK_SCOPE_SNAPSHOT_LIMIT)
        .map((scope) => ({
            label: scope.label,
            durationMs: Math.max(0, Number(now || Date.now()) - Number(scope.startedAt || 0)),
            meta: scope.meta || {}
        }));
}

function appendEventLoopBlockLog(entry) {
    if (eventLoopBlockLogInitError || !entry || entry.lagMs == null) {
        return;
    }
    const line = JSON.stringify(Object.assign({
        loggedAtIso: new Date().toISOString()
    }, entry)) + "\n";
    fs.appendFile(EVENT_LOOP_BLOCK_LOG_FILE, line, "utf8", function (error) {
        if (error && !eventLoopBlockLogWriteError) {
            eventLoopBlockLogWriteError = true;
            console.error("[event-loop-blocks] failed to append log", error);
        }
    });
}

function trackEventLoopBlockScope(label, meta, runner) {
    const scopeId = beginEventLoopBlockScope(label, meta);
    let result;
    try {
        result = runner();
    } catch (error) {
        endEventLoopBlockScope(scopeId);
        throw error;
    }
    if (result && typeof result.then === "function") {
        return Promise.resolve(result).finally(function () {
            endEventLoopBlockScope(scopeId);
        });
    }
    endEventLoopBlockScope(scopeId);
    return result;
}

function appendRoomMessageLatencyLog(entry) {
    if (!ROOM_MESSAGE_TRACE_ENABLED || roomMessageLatencyLogInitError || !entry || !entry.cid) {
        return;
    }
    const line = JSON.stringify(Object.assign({
        loggedAtIso: new Date().toISOString()
    }, entry)) + "\n";
    fs.appendFile(ROOM_MESSAGE_LATENCY_LOG_FILE, line, "utf8", function (error) {
        if (error && !roomMessageLatencyLogWriteError) {
            roomMessageLatencyLogWriteError = true;
            console.error("[room-message-latency] failed to append log", error);
        }
    });
}

const RoomLatencyEventLoopState = {
    histogram: null,
    timer: null,
    lastLagMs: 0,
    avgLagMs: 0,
    maxLagMs: 0,
    sampleCount: 0,
    lastLoggedAt: 0
};

function startRoomLatencyEventLoopTracking() {
    try {
        RoomLatencyEventLoopState.histogram = monitorEventLoopDelay({
            resolution: ROOM_LATENCY_EVENT_LOOP_RESOLUTION_MS
        });
        RoomLatencyEventLoopState.histogram.enable();
    } catch (error) {
        roomLatencyEventLoopInitError = true;
        console.error("[room-message-latency] failed to enable event loop histogram", error);
    }
    let lastTickAt = Date.now();
    RoomLatencyEventLoopState.timer = setInterval(function () {
        const now = Date.now();
        const expectedAt = lastTickAt + ROOM_LATENCY_EVENT_LOOP_SAMPLE_INTERVAL_MS;
        let lagMs = Math.max(0, now - expectedAt);
        if (lagMs > ROOM_LATENCY_EVENT_LOOP_SAMPLE_INTERVAL_MS * 8) {
            lagMs = ROOM_LATENCY_EVENT_LOOP_SAMPLE_INTERVAL_MS * 8;
        }
        RoomLatencyEventLoopState.lastLagMs = lagMs;
        RoomLatencyEventLoopState.sampleCount += 1;
        RoomLatencyEventLoopState.avgLagMs += (lagMs - RoomLatencyEventLoopState.avgLagMs) / RoomLatencyEventLoopState.sampleCount;
        if (lagMs > RoomLatencyEventLoopState.maxLagMs) {
            RoomLatencyEventLoopState.maxLagMs = lagMs;
        }
        if (lagMs >= EVENT_LOOP_BLOCK_LOG_THRESHOLD_MS) {
            const scopeSnapshot = snapshotEventLoopBlockScopes(now);
            const loopSnapshot = getRoomLatencyEventLoopSnapshot();
            appendEventLoopBlockLog({
                lagMs: Math.max(0, Math.round(lagMs)),
                thresholdMs: EVENT_LOOP_BLOCK_LOG_THRESHOLD_MS,
                activeScopeCount: EventLoopBlockScopes.size,
                activeScopes: scopeSnapshot,
                loopLastLagMs: loopSnapshot.lastLagMs,
                loopAvgLagMs: loopSnapshot.avgLagMs,
                loopMaxLagMs: loopSnapshot.maxLagMs,
                loopP95LagMs: loopSnapshot.p95LagMs
            });
            if (now - RoomLatencyEventLoopState.lastLoggedAt > 800) {
                const leadScope = scopeSnapshot.length ? scopeSnapshot[0].label : "none";
                console.warn(
                    "[event-loop-block] lag=" + Math.round(lagMs) + "ms scopes=" + EventLoopBlockScopes.size + " lead=" + leadScope
                );
                RoomLatencyEventLoopState.lastLoggedAt = now;
            }
        }
        lastTickAt = now;
    }, ROOM_LATENCY_EVENT_LOOP_SAMPLE_INTERVAL_MS);
    if (RoomLatencyEventLoopState.timer && RoomLatencyEventLoopState.timer.unref) {
        RoomLatencyEventLoopState.timer.unref();
    }
}

function getRoomLatencyEventLoopSnapshot() {
    if (!ROOM_MESSAGE_TRACE_ENABLED) {
        return {
            lastLagMs: 0,
            avgLagMs: 0,
            maxLagMs: 0,
            p95LagMs: 0
        };
    }
    const histogram = RoomLatencyEventLoopState.histogram;
    const histogramP95Ms = histogram ? (histogram.percentile(95) / 1000000) : null;
    const histogramMaxMs = histogram ? (histogram.max / 1000000) : null;
    const maxLagMs = Math.max(
        Number(RoomLatencyEventLoopState.maxLagMs || 0),
        Number(histogramMaxMs || 0)
    );
    return {
        lastLagMs: Math.max(0, Math.round(RoomLatencyEventLoopState.lastLagMs || 0)),
        avgLagMs: Math.max(0, Math.round(RoomLatencyEventLoopState.avgLagMs || 0)),
        maxLagMs: Math.max(0, Math.round(maxLagMs || 0)),
        p95LagMs: histogramP95Ms == null ? null : Math.max(0, Math.round(histogramP95Ms))
    };
}

if (ROOM_MESSAGE_TRACE_ENABLED && !roomLatencyEventLoopInitError) {
    startRoomLatencyEventLoopTracking();
}
app.use(function trackEventLoopBlockHttpScope(req, res, next) {
    const requestLabel = "http:" + String(req.method || "GET") + " " + String(req.path || req.originalUrl || "/");
    const scopeId = beginEventLoopBlockScope(requestLabel, {
        method: req.method || "GET",
        path: req.path || req.originalUrl || "/",
        ip: req.ip || req.headers["x-forwarded-for"] || req.connection && req.connection.remoteAddress || ""
    });
    const clearScope = function () {
        endEventLoopBlockScope(scopeId);
    };
    res.on("finish", clearScope);
    res.on("close", clearScope);
    next();
});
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