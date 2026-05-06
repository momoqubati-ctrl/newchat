const fs = require("fs");
const path = require("path");

function loadEnvFile() {
	const envPath = path.join(__dirname, ".env");
	if (!fs.existsSync(envPath)) {
		return;
	}
	const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
	for (const raw of lines) {
		if (!raw || /^\s*#/.test(raw)) {
			continue;
		}
		const idx = raw.indexOf("=");
		if (idx <= 0) {
			continue;
		}
		const key = raw.slice(0, idx).trim();
		let val = raw.slice(idx + 1).trim();
		if (!key || process.env[key] !== undefined) {
			continue;
		}
		if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
			val = val.slice(1, -1);
		}
		process.env[key] = val;
	}
}

function envStr(name, fallback) {   
	const value = process.env[name];
	if (value === undefined || value === null || value === "") {
		return fallback;
	}
	return String(value);
}

function envNum(name, fallback) {
	const value = parseInt(process.env[name], 10);
	return Number.isFinite(value) ? value : fallback;
}

loadEnvFile();

const defaultRtcIceServers = [
	{ urls: "stun:stun.l.google.com:19302" },
	{ urls: "stun:stun1.l.google.com:19302" }
];

let rtcIceServers = defaultRtcIceServers;
try {
	const parsed = JSON.parse(envStr("RTC_ICE_SERVERS", ""));
	if (Array.isArray(parsed) && parsed.length > 0) {
		rtcIceServers = parsed;
	}
} catch (e) {}

var Config = {
	AccountOwner: envStr("APP_OWNER_USERNAME", ""),
	PassowrdOwner: envStr("APP_OWNER_PASSWORD", ""),
    AccountOwner1: envStr("APP_OWNER2_USERNAME", ""),
	PassowrdOwner1: envStr("APP_OWNER2_PASSWORD", ""),
	SystemAccountUserName: envStr("SYSTEM_ACCOUNT_USERNAME", ""),
	SystemAccountPassword: envStr("SYSTEM_ACCOUNT_PASSWORD", ""),
	SystemAccountUserName1: envStr("SYSTEM_ACCOUNT2_USERNAME", ""),
	SystemAccountPassword1: envStr("SYSTEM_ACCOUNT2_PASSWORD", ""),
	Port: envNum("PORT", 3002),
	Finished:false,
	Pallbool:false,
	Love:false,
	Reply:false,
	ColorButton:'8f8589',
	Title:'',
	Description:'',
	maxRooms:150,
	maxPower:1000,
	NameSite:"",
	Keywords:'',
	ColorBG:'FFFFFF',
	ColorBackground:'FFFFFF',
	LikeBc:10,
	HostDB: envStr("DB_HOST", "localhost"),
	UserDB: envStr("DB_USER", "root"),
	PassDB: envStr("DB_PASS", ""),
	DBDB: envStr("DB_NAME", "safarihost"),
	SecretCoinsKey: envStr("SECRET_COINS_KEY", ""),
	DailyRoomUrl: envStr("DAILY_ROOM_URL", ""),
	JitsiMeetingUrl: envStr("JITSI_MEETING_URL", ""),
	LiveKitWsUrl: envStr("LIVEKIT_WS_URL", ""),
	LiveKitApiKey: envStr("LIVEKIT_API_KEY", ""),
	LiveKitApiSecret: envStr("LIVEKIT_API_SECRET", ""),
	LiveKitToken: envStr("LIVEKIT_TOKEN", ""),
	LiveKitRoomName: envStr("LIVEKIT_ROOM_NAME", ""),
	HomePerfTrace: envStr("HOME_PERF_TRACE", "0") === "1",
	RtcIceServers: rtcIceServers,
	MaxUpload:50 * 1000 * 1000, // Max 20MB
	PowerNon : {
    rank: 0,
    name: "",
    ico: "",
    kick: 0,
    delbc: 0,
    alert: 0,
    mynick: 0,
    unick: 0,
    ban: 0,
    publicmsg: 0,
    forcepm: 0,
    roomowner: 0,
    createroom: 0,
    rooms: 0,
    edituser: 0,
    setpower: 0,
    upgrades: 0,
    history: 0,
    cp: 0,
    stealth: 0,
    owner: 0,
    meiut: 0,
    loveu: 0,
    ulike: 0,
    flter: 0,
    subs: 0,
    shrt: 0,
    msgs: 0,
    bootedit: 0,
    brbbot: 0,
    micprovideredit: 0,
    hostcleanup: 0,
    hostcontrols: 0,
    hostsettings: 0,
    hostdomains: 0,
    grupes: 0,
    delmsg: 0,
    delpic: 0,
    auto_enabled: 0,
    auto_promote: 0,
    auto_points: 0
	},
	CountryVPN : [
    "AS",
	"NL",
    "AF",
    "AL",
    "AD",
    "AO",
    "AQ",
    "AG",
    "AR",
    "AM",
    "AW",
    "AU",
    "AI",
    "AZ",
	"AT",
	"BB",
	"BJ",
	"BW",
    "BS",
    "BD",
    "BY",
    "BE",
    "US",
    "BZ",
    "BM",
    "BT",
	"BG",
	"BF",
	"BI",
	"KH",
    "A1",
    "BO",
    "BA",
    "BV",
    "BR",
    "CA",
	"CM",
	"ZA",
	"HR",
	"KR",
	"LV",
	"NO",
	"NZ",
	"SI",
    "TD",
    "CN",
    "CL",
    "CO",
    "KM",
    "CR",
    "CG",
    "CY",
    "CZ",
    "DK",
    "DJ",
    "DM",
    "DO",
    "SV",
    "EE",
    "ER",
    "FJ",
    "FI",
    "FR",
    "ET",
    "FJ",
    "GA",
    "GM",
    "DE",
    "KP",
    "GR",
    "GG",
    "GN",
    "HT",
    "HN",
    "HU",
    "IS",
    "IN",
    "ID",
    "IR",
    "IE",
    "IT",
    "JM",
    "JE",
    "KE",
    "KZ",
    "LA",
    "LA",
    "MY",
    "ES",
    "LU",
    "MD",
    "MG",
    "MV",
    "ML",
    "MT",
    "MR",
    "MX",
    "MC",
    "MZ",
    "NG",
    "PK",
    "PE",
    "PA",
    "PH",
    "PL",
    "PT",
    "RO",
    "RU",
    "SN",
    "SG",
    "SO",
    "SD",
    "ES",
    "JP",
    "RS",
    "CH",
    "TW",
    "TZ",
    "TH",
    "TG",
    "UG",
    "UA",
    "UAE",
    "GB",
    "UY",
    "VE",
    "VN",
    "ZM",
    "ZW",
],
	BrowserList : [
	"chrome",
	"firefox",
	"safari",
	"opera",
	"gsa",
	"internet explorer",
	"edge",
	"Samsung browser",
	"Samsung internet",
	"Chrome WebView",
	"android webview"
	],
	PlatformList : [
	"win",
	"windows",
	"linux",
	"android",
	"ios",
	"windows phone",
	"mac",
	"chromium os",
	"mac os"
	],
    TypeFile : {
    "video/mov":'mov',
    "video/mov":'MOV',
    "video/quicktime":'mov',
    "video/quicktime":'MOV',
    "audio/aac":'aac',
    "audio/m4a":'m4a',
    "audio/x-m4a":'m4a',
    "video/x-msvideo":'avi',
    "image/gif":'gif',
    "image/x-icon":'ico',
    "image/jpeg":'jpeg',
    "image/jpeg":'jpg',
    "audio/midi":'mid',
    "audio/midi":'midi',
    "audio/mpeg":'mp2',
    "audio/mpeg":'mp3',
    "video/mp4":'mp4',
    "video/mpeg":'mpa',
    "video/mpeg":'mpe',
    "video/mpeg":'mpeg',
    "audio/ogg":'oga',
    "video/ogg":'ogv',
    "image/png":'png',
    "image/webp":'webp',
    "image/bmp":'bmp',
    "image/x-ms-bmp":'bmp',
    "image/avif":'avif',
    "image/svg+xml":'svg',
    "image/tiff":'tif',
    "image/tiff":'tiff',
    "audio/x-wav":'wav',
    "audio/webm":'weba',
    "video/webm":'webm',
    "image/webp":'webp',
    "video/3gpp":'3gp',
    "video/3gpp2":'3gp2',
}
};
module.exports = Config;
