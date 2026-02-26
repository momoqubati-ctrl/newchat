/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: band
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `band` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name_band` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `deccode` varchar(255) DEFAULT NULL,
  `decoderDans` varchar(255) DEFAULT NULL,
  `device_band` varchar(255) DEFAULT NULL,
  `ip_band` varchar(255) DEFAULT NULL,
  `country_band` varchar(2) DEFAULT NULL,
  `date` varchar(255) DEFAULT 'دائم',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bars
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bars` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bcc` varchar(2000) DEFAULT '[]',
  `likes` varchar(2000) DEFAULT '[]',
  `bg` varchar(255) DEFAULT NULL,
  `bid` varchar(255) DEFAULT NULL,
  `lid` varchar(255) DEFAULT NULL,
  `mcol` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `ucol` varchar(255) DEFAULT NULL,
  `uid` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bots
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bots` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `msg` varchar(255) DEFAULT '(عضو جديد)',
  `pic` varchar(255) DEFAULT 'pic.png',
  `power` varchar(255) DEFAULT '',
  `country` varchar(255) DEFAULT '',
  `room` varchar(255) DEFAULT '',
  `ip` varchar(255) DEFAULT '',
  `id` varchar(255) DEFAULT '',
  `stat` int(11) DEFAULT '0',
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`idreg`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) DEFAULT '',
  `browsers` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: cuts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) DEFAULT NULL,
  `text2` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: histletter
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `histletter` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ip` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: hosts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `hosts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) DEFAULT NULL,
  `setting` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: logs
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `code` varchar(255) DEFAULT NULL,
  `device` varchar(255) DEFAULT 'en',
  `isin` varchar(255) DEFAULT NULL,
  `time` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 7 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: names
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `names` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) DEFAULT NULL,
  `fp` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: owner
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `owner` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bars` tinyint(1) DEFAULT '1',
  `Vpn` tinyint(1) DEFAULT '0',
  `Gust` text,
  `datafinish` datetime DEFAULT CURRENT_TIMESTAMP,
  `MaxRep` int(11) DEFAULT '3',
  `Tv` text,
  `Vistor` text,
  `room` varchar(255) DEFAULT NULL,
  `isbanner` tinyint(1) DEFAULT '0',
  `rc` tinyint(1) DEFAULT '0',
  `cooment` tinyint(1) DEFAULT '0',
  `offline` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: powers
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `powers` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: rooms
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `rooms` (
  `idroom` int(11) NOT NULL AUTO_INCREMENT,
  `about` varchar(255) DEFAULT NULL,
  `user` varchar(255) DEFAULT NULL,
  `pass` varchar(255) DEFAULT NULL,
  `id` varchar(255) DEFAULT NULL,
  `owner` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `rmli` int(11) DEFAULT '0',
  `mic` int(11) DEFAULT '0',
  `welcome` varchar(255) DEFAULT NULL,
  `broadcast` tinyint(1) DEFAULT '0',
  `deleted` tinyint(1) DEFAULT '0',
  `needpass` tinyint(1) DEFAULT '0',
  `color` varchar(255) DEFAULT '#000000',
  `max` int(11) DEFAULT '0',
  PRIMARY KEY (`idroom`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: settings
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `site` text,
  `dro3` text,
  `emo` text,
  `sico` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: site
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `site` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `banner` varchar(255) DEFAULT NULL,
  `host` varchar(255) DEFAULT NULL,
  `ids` int(11) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: stats
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `room` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `time` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: storie
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `storie` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) DEFAULT '',
  `photo` varchar(255) DEFAULT '',
  `name` varchar(255) DEFAULT '',
  `link` varchar(255) DEFAULT '',
  `lastUpdated` varchar(255) DEFAULT '',
  `item` varchar(2000) DEFAULT '[]',
  `seen` tinyint(1) DEFAULT '0',
  `currentPreview` varchar(2000) DEFAULT '[]',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 23 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `storieview` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  `photo` varchar(255) DEFAULT '',
  `idsto` varchar(255) DEFAULT '',
  `item` int(11) DEFAULT '0',
  `time` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 218 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: sub
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `sub` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) DEFAULT NULL,
  `sub` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `topic1` varchar(255) DEFAULT NULL,
  `timestart` varchar(255) DEFAULT NULL,
  `timefinish` varchar(255) DEFAULT NULL,
  `timeis` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: users
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `users` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `bg` varchar(255) DEFAULT '#FFFFFF',
  `mcol` varchar(255) DEFAULT '#000000',
  `ucol` varchar(255) DEFAULT '#000000',
  `evaluation` int(11) DEFAULT '0',
  `ico` varchar(255) DEFAULT '',
  `ip` varchar(255) DEFAULT '',
  `fp` varchar(255) DEFAULT '',
  `id` varchar(255) DEFAULT NULL,
  `lid` varchar(255) DEFAULT NULL,
  `uid` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT '(عضو جديد)',
  `pic` varchar(255) DEFAULT 'pic.png',
  `power` varchar(255) DEFAULT '',
  `rep` bigint(20) DEFAULT '0',
  `topic` varchar(255) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `loginG` tinyint(1) DEFAULT '0',
  `muted` tinyint(1) DEFAULT '0',
  `documentationc` int(11) DEFAULT '0',
  `lastssen` text,
  `joinuser` text,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE = MyISAM AUTO_INCREMENT = 7 DEFAULT CHARSET = utf8mb4;

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: band
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bars
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bots
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

INSERT INTO
  `bsb` (`id`, `systems`, `browsers`)
VALUES
  (
    1,
    '{\"system1\":false,\"system2\":false,\"system3\":false,\"system4\":false,\"system5\":false,\"system6\":false,\"system7\":true}',
    '{\"browser1\":false,\"browser2\":false,\"browser3\":false,\"browser4\":false,\"browser5\":false,\"browser6\":false,\"browser7\":false,\"browser8\":false,\"browser9\":true}'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: cuts
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: histletter
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: hosts
# ------------------------------------------------------------

INSERT INTO
  `hosts` (`id`, `hostname`, `setting`)
VALUES
  (1, 'localhost', 1);

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: logs
# ------------------------------------------------------------

INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    1,
    'عضو',
    'seohost2022',
    'seohost',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671391724988'
  );
INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    2,
    'تسجيل|عضوية',
    'ff',
    'ff',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671288875878'
  );
INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    3,
    'عضو',
    'ff',
    'ff',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671295920877'
  );
INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    4,
    'محاوله تخمين رقم سري',
    'ff',
    'ff',
    '89.187.162.182',
    'SG',
    'Windows.10.zmv.354.pv9.Firefox.nqx.cbw.lzy',
    '*',
    '1671379749064'
  );
INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    5,
    'تسجيل|عضوية',
    'fff',
    'fff',
    '89.187.162.182',
    'SG',
    'Windows.10.zmv.354.pv9.Firefox.nqx.cbw.lzy',
    '*',
    '1671379758175'
  );
INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `code`,
    `device`,
    `isin`,
    `time`
  )
VALUES
  (
    6,
    'عضو',
    'fff',
    'fff',
    '89.187.162.182',
    'SG',
    'Windows.10.zmv.354.pv9.Firefox.nqx.cbw.lzy',
    '*',
    '1671391785176'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: names
# ------------------------------------------------------------

INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    1,
    '2',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'seohost',
    'seohost2022'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '5',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'ff',
    'ff'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '6',
    'Windows.10.zmv.354.pv9.Firefox.nqx.cbw.lzy',
    '89.187.162.182',
    'fff',
    'fff'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: notext
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: owner
# ------------------------------------------------------------

INSERT INTO
  `owner` (
    `id`,
    `bars`,
    `Vpn`,
    `Gust`,
    `datafinish`,
    `MaxRep`,
    `Tv`,
    `Vistor`,
    `room`,
    `isbanner`,
    `rc`,
    `cooment`,
    `offline`
  )
VALUES
  (
    1,
    1,
    0,
    '',
    '2022-12-16 20:11:06',
    3,
    '',
    '',
    'D8D8A9A9C0',
    0,
    1,
    NULL,
    0
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: powers
# ------------------------------------------------------------

INSERT INTO
  `powers` (`id`, `powers`)
VALUES
  (
    1,
    '[{\"rank\":100000,\"name\":\"ispower\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"publicmsghide\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":10000,\"name\":\"Hide\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"publicmsghide\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":9999,\"name\":\"chatmaster\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":9000,\"name\":\"admin\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1}]'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: rooms
# ------------------------------------------------------------

INSERT INTO
  `rooms` (
    `idroom`,
    `about`,
    `user`,
    `pass`,
    `id`,
    `owner`,
    `topic`,
    `pic`,
    `rmli`,
    `mic`,
    `welcome`,
    `broadcast`,
    `deleted`,
    `needpass`,
    `color`,
    `max`
  )
VALUES
  (
    1,
    'غرفه عامة',
    'chatmaster',
    '',
    'D8D8A9A9C0',
    '#1',
    'الغرفة العامة',
    'room.png',
    0,
    5,
    'مرحبا بيكم و حياكم في الغرفة العامة',
    0,
    1,
    0,
    '#0000',
    40
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: settings
# ------------------------------------------------------------

INSERT INTO
  `settings` (`id`, `site`, `dro3`, `emo`, `sico`)
VALUES
  (
    1,
    '{\"siteScript\":\"1671284744180.undefined\",\"bg\":\"2A2E42\",\"buttons\":\"565699\",\"background\":\"FFFFFF\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
    '[\"1604251747557.gif\",\"1604251758520.gif\",\"1604251760700.gif\",\"1604251763307.gif\",\"1604251765529.gif\",\"1604251767731.gif\",\"1604251769909.gif\",\"1604251774614.gif\",\"1604251779064.gif\",\"1604251782799.gif\",\"1604251786594.gif\",\"1604251790351.gif\",\"1604251794339.gif\",\"1604251798073.gif\",\"1604251802309.gif\",\"1604251806907.gif\",\"1604251810741.gif\",\"1604251814784.gif\",\"1604251819379.gif\",\"1604251823185.gif\",\"1604251827989.gif\",\"1604251831990.gif\",\"1604251838469.gif\",\"1604251842627.gif\",\"1604251846871.gif\"]',
    '[\"1604249548786.gif\",\"1604249552249.gif\",\"1604249557389.gif\",\"1604249559586.gif\",\"1604249562578.gif\",\"1604249565103.gif\",\"1604249567441.gif\",\"1604249569890.gif\",\"1604249571683.gif\",\"1604250112044.gif\",\"1604250114824.gif\",\"1604250117129.gif\",\"1604250119159.gif\",\"1604250121260.gif\",\"1604250123684.gif\",\"1604250127012.gif\",\"1604250130267.gif\",\"1604250132979.gif\",\"1604250135135.gif\",\"1604250137078.gif\",\"1604250139418.gif\",\"1604250141554.gif\",\"1604250143949.gif\",\"1604250148416.gif\",\"1604250151626.gif\",\"1604250157583.gif\",\"1604250161010.gif\",\"1604250164058.gif\",\"1604250167093.gif\",\"1604250301035.gif\",\"1604250303382.gif\",\"1604250305101.gif\",\"1604250307243.gif\",\"1604250309516.gif\",\"1604250311419.gif\",\"1604250313565.gif\",\"1604250315773.gif\",\"1604250323110.gif\",\"1604250325576.gif\",\"1604250327685.gif\",\"1604250329596.gif\",\"1604250331537.gif\",\"1604250333377.gif\",\"1604250334834.gif\",\"1604250336616.gif\",\"1604250340845.gif\",\"1604250346903.gif\",\"1604250349821.gif\",\"1604250354191.gif\",\"1604250358585.jpg\",\"1604250362533.gif\",\"1604250367896.gif\",\"1604250371828.gif\",\"1604250375168.gif\",\"1604250377594.gif\",\"1604250380972.gif\",\"1604250384257.gif\",\"1604250390033.gif\",\"1604250393546.gif\",\"1604250397003.gif\",\"1604250400613.gif\",\"1604250409783.gif\",\"1604250413521.gif\",\"1604250418953.gif\",\"1604250428173.gif\",\"1604250431155.gif\",\"1604250435106.gif\",\"1604250439658.gif\",\"1604250442352.gif\",\"1604250551879.gif\",\"1604250555824.gif\",\"1604250559464.gif\",\"1604250563413.gif\",\"1604250566534.gif\",\"1604250568887.gif\",\"1604250572365.gif\",\"1604250579238.gif\",\"1604250592362.gif\",\"1604250597399.gif\",\"1604250603151.gif\",\"1604250613781.gif\",\"1604250620547.gif\",\"1604266996909.gif\",\"1604267106601.gif\",\"1604267183015.gif\",\"1604268709762.gif\",\"1604268716314.gif\",\"1604268722266.gif\",\"1604268727700.gif\",\"1604268733058.gif\",\"1604270678107.gif\",\"1604270684014.gif\",\"1604270690418.gif\",\"1604270696386.gif\",\"1604270702962.gif\",\"1604270708211.gif\",\"1604270713261.gif\",\"1604270718635.gif\",\"1604270725155.gif\",\"1604270729648.gif\",\"1604271739357.gif\",\"1604271750817.gif\",\"1604271756616.gif\",\"1604271761902.gif\",\"1604280039934.png\",\"1604280206207.gif\",\"1604287427389.gif\",\"1604481943094.gif\",\"1604483666879.gif\",\"1605830633143.gif\",\"1605830635667.gif\",\"1605830637741.gif\",\"1605830640364.gif\",\"1605830646183.gif\",\"1605830648792.gif\",\"1605830651332.gif\",\"1605830653983.gif\",\"1605830656198.gif\",\"1605830671170.gif\",\"1605830683417.png\",\"1605830695027.gif\",\"1605830951762.gif\",\"1605830953762.gif\",\"1605830955927.gif\",\"1605830958729.gif\",\"1605830960670.gif\",\"1605830962609.gif\",\"1605830964865.gif\",\"1605830967037.gif\",\"1605830968785.gif\",\"1605830971041.gif\",\"1605830973374.gif\",\"1605830975384.gif\",\"1605830977358.gif\",\"1605830981248.gif\",\"1605830985392.jpg\",\"1605830988749.gif\",\"1605830995027.gif\"]',
    '[\"1604252172995.gif\",\"1604252176284.gif\",\"1604252184298.gif\",\"1604252186337.gif\",\"1604252189266.gif\",\"1604252190912.gif\",\"1604252193896.gif\",\"1604252195837.gif\",\"1604252198211.gif\",\"1604252200570.gif\",\"1604252202543.gif\",\"1604252206680.gif\",\"1604252209740.gif\",\"1604252220270.gif\",\"1604252225797.gif\",\"1604252235687.png\",\"1604252245119.png\",\"1604252250114.gif\",\"1604252254204.gif\",\"1604252257907.gif\",\"1604252260131.gif\",\"1604252264678.gif\",\"1604252268079.gif\",\"1604252274470.gif\",\"1604252284576.gif\",\"1604252287259.gif\",\"1604252290261.gif\",\"1604252292834.gif\",\"1604252295129.gif\",\"1604252297722.gif\",\"1604252299533.gif\",\"1604252301551.gif\",\"1604252303892.gif\",\"1604252308631.gif\",\"1604252318054.gif\",\"1604252324629.gif\",\"1604252327278.gif\",\"1604252330524.gif\",\"1604252333375.gif\",\"1604252335817.gif\",\"1604252340230.gif\",\"1604252342353.gif\",\"1604252344604.gif\",\"1604252363748.gif\",\"1604252368063.gif\",\"1604252370700.gif\",\"1604252378615.jpg\"]'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: site
# ------------------------------------------------------------

INSERT INTO
  `site` (`id`, `banner`, `host`, `ids`, `logo`)
VALUES
  (1, 'banner.png', 'localhost', 1, 'logo.png');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: stats
# ------------------------------------------------------------

INSERT INTO
  `stats` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `room`,
    `ip`,
    `time`
  )
VALUES
  (
    1,
    'إعدادت الموقع',
    'seohost2022',
    'حفظ',
    '',
    '89.187.162.182',
    '1671210958111'
  );
INSERT INTO
  `stats` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `room`,
    `ip`,
    `time`
  )
VALUES
  (
    2,
    'تعديل اعجابات',
    'seohost',
    'seohost',
    'الغرفة العامة',
    '89.187.162.182',
    '1671214392873'
  );
INSERT INTO
  `stats` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `room`,
    `ip`,
    `time`
  )
VALUES
  (
    3,
    'إعدادت الموقع',
    'seohost2022',
    'حفظ',
    '',
    '89.187.162.182',
    '1671284744207'
  );
INSERT INTO
  `stats` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `room`,
    `ip`,
    `time`
  )
VALUES
  (
    4,
    'تعديل اعجابات',
    'seohost',
    'ff',
    'الغرفة العامة',
    '89.187.162.182',
    '1671288888850'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storie
# ------------------------------------------------------------

INSERT INTO
  `storie` (
    `id`,
    `sid`,
    `photo`,
    `name`,
    `link`,
    `lastUpdated`,
    `item`,
    `seen`,
    `currentPreview`
  )
VALUES
  (
    21,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '/pic/1671215674348.jpg',
    'seohost2022',
    ' ',
    '',
    '[{\"itid\":\"qLlzMmTYAQAuVs5kAAAA\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1671380062768.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671380028.635,\"seen\":false}]',
    0,
    '1671380028.635'
  );
INSERT INTO
  `storie` (
    `id`,
    `sid`,
    `photo`,
    `name`,
    `link`,
    `lastUpdated`,
    `item`,
    `seen`,
    `currentPreview`
  )
VALUES
  (
    22,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '/pic/1671215674348.jpg',
    'seohost2022',
    ' ',
    '',
    '[{\"itid\":\"qLlzMmTYAQAuVs5kAAAA\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1671380288043.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671380253.972,\"seen\":false}]',
    0,
    '1671380253.972'
  );
INSERT INTO
  `storie` (
    `id`,
    `sid`,
    `photo`,
    `name`,
    `link`,
    `lastUpdated`,
    `item`,
    `seen`,
    `currentPreview`
  )
VALUES
  (
    20,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '/pic/1671215674348.jpg',
    'seohost2022',
    ' ',
    '',
    '[{\"itid\":\"7xsGRrv9QQUZN69hAAAC\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1671377127303.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671377093.405,\"seen\":false}]',
    0,
    '1671377093.405'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671379639895'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671379784237'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    3,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380074993'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    4,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380093818'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    5,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380121963'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    6,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380128242'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    7,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380173936'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    8,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380178697'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    9,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380250274'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    10,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380257138'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    11,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380291573'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    12,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671380293953'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    13,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380332762'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    14,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671380337831'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    15,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380340199'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    16,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671380343295'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    17,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380462168'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    18,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380463017'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    19,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671380522309'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    20,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380666925'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    21,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380668502'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    22,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671380727798'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    23,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380814581'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    24,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380815213'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    25,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671380839666'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    26,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380842691'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    27,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671380842845'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    28,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380845986'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    29,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671380857813'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    30,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671380967038'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    31,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381027285'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    32,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381053224'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    33,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381065298'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    34,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671381067747'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    35,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381069003'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    36,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381070531'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    37,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381073178'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    38,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671381077618'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    39,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381194263'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    40,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381194307'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    41,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381255338'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    42,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671381257881'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    43,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381447454'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    44,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381456936'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    45,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381460544'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    46,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381531269'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    47,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381536520'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    48,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381539408'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    49,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381589656'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    50,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381596871'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    51,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381600502'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    52,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381661232'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    53,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381663879'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    54,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381744919'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    55,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671381746283'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    56,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381780919'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    57,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381842078'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    58,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381843974'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    59,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381904646'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    60,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381906668'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    61,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671381967484'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    62,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671381969252'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    63,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382031284'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    64,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671382032675'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    65,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382034188'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    66,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382035788'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    67,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382103246'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    68,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671382104467'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    69,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382181693'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    70,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382186371'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    71,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382188147'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    72,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382348581'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    73,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382409610'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    74,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382412465'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    75,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382458627'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    76,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382519242'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    77,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382520905'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    78,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382581601'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    79,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382583432'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    80,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382652031'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    81,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671382654000'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    82,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382677786'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    83,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382682642'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    84,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382684713'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    85,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671382685952'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    86,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382839016'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    87,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671382840589'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    88,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671382864953'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    89,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383047047'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    90,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383130928'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    91,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671383132509'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    92,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383149612'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    93,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383181622'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    94,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383226272'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    95,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383288097'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    96,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671383290628'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    97,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383292123'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    98,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671383293427'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    99,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383497582'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    100,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383541450'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    101,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671383543546'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    102,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383568642'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    103,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383571178'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    104,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671383573666'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    105,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671383634849'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    106,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671383637929'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    107,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384531585'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    108,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384642357'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    109,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384650156'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    110,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671384652187'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    111,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384703584'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    112,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384707763'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    113,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671384710666'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    114,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384802267'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    115,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671384803794'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    116,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384827038'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    117,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384893897'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    118,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671384894897'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    119,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384923140'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    120,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384936925'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    121,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671384939338'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    122,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671384984711'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    123,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385206019'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    124,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385322424'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    125,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671385325315'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    126,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385346141'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    127,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385420607'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    128,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671385421830'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    129,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385423357'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    130,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671385424822'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    131,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385612996'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    132,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385635726'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    133,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385698518'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    134,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385790437'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    135,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671385791595'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    136,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671385811844'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    137,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386102001'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    138,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386107321'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    139,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671386122097'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    140,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386152449'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    141,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386178976'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    142,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386185280'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    143,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671386189448'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    144,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386192113'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    145,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671386193488'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    146,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386248306'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    147,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386336134'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    148,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671386336853'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    149,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386343008'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    150,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386467831'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    151,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386594992'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    152,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671386598398'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    153,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386615345'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    154,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386723509'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    155,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386790487'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    156,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386845088'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    157,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386891256'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    158,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671386985765'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    159,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387078661'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    160,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387094887'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    161,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387107841'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    162,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387156112'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    163,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671387158818'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    164,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387188581'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    165,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671387191370'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    166,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387214844'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    167,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387839397'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    168,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387886535'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    169,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387926457'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    170,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387990447'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    171,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671387991868'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    172,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671387993276'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    173,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671387994556'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    174,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671388249251'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    175,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671388394813'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    176,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671388422134'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    177,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671388428202'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    178,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671388432521'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    179,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671388813000'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    180,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671389349085'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    181,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671389977803'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    182,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390183654'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    183,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390301024'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    184,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390348241'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    185,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390398501'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    186,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390419871'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    187,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390450882'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    188,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390471962'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    189,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390532932'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    190,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671390534381'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    191,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390595227'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    192,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671390596755'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    193,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390657899'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    194,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671390659682'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    195,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390670650'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    196,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671390673114'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    197,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390732683'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    198,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671390734041'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    199,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390929037'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    200,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671390984605'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    201,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391141282'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    202,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391154671'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    203,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671391177903'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    204,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391292421'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    205,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391295227'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    206,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    0,
    '1671391297043'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    207,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391382641'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    208,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391442857'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    209,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391730015'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    210,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391754187'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    211,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671391764563'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    212,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391769581'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    213,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391772115'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    214,
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'seohost2022',
    '/pic/1671215674348.jpg',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671391776451'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    215,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391788054'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    216,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    2,
    '1671391815625'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    217,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    1,
    '1671391815642'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: sub
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: users
# ------------------------------------------------------------

INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    1,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '192.168.1.1',
    '',
    '',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '9x9n17n0jzlios22ldckyx',
    '(عضو جديد)',
    'pic.png',
    'ispower',
    0,
    'baqer',
    'ssd1',
    'sha1$c2446b63$1$0d1212274491c75c7707b8ef20e5fb87a963da73',
    'lf9dzma2glmwtsvmczz91ctc2s6ndve2he29q4u67l4dp8cevbal4r4ocfw7jehrtk4tgt2esuc3f8acrhjeekl4g2grtzgctlyl5fpg2e8wx3vj0c9b40dbuo3ovnd34vw72nnuzhhi8q054wo6lu6t3uenbgs9nzhdnq23yjzlr9ee1',
    0,
    0,
    1,
    NULL,
    '1671210665688'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    2,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '89.187.162.182',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    'kcRWmwrBeiXuCyC6AAAq',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'wackeidz566wh418nxleev',
    '(عضو جديد)',
    '/pic/1671215674348.jpg',
    'Hide',
    10001,
    'seohost',
    'seohost2022',
    'sha1$e88c19ef$1$44d856cce29c1d7edb49a9d6aa50921cf7b4bb6f',
    'qydzicpes0criylzyp69abyht29e863faaxl4e4bkxtod11fwn7hgovds80eymjpq6g5onhywuvibw259u2q9o63lcva8ccjkx8l5ruk828zhf540ihnm9m1nuz6a8hs4i7dxrm0g2axk4036noo0rs6ayki23o1r1fo4q3oxp2nbzlfi',
    0,
    0,
    1,
    '1671391924890',
    '1671210665689'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    3,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '192.168.1.1',
    '',
    '',
    '4whdpru0qg8603up8yf7glw9z3xhs8f',
    'guog5dfqeir3gqltlarpgc',
    '(عضو جديد)',
    'pic.png',
    'chatmaster',
    0,
    'chatmaster11',
    'chatmaster11',
    'sha1$50fcc1ec$1$e32fae6bb0bb59d7b5adb53ed9372ac0f172a945',
    '7c9bvpq77js9gk9avojn2zudxs0imp5wrdjeof487irbmu89d4vxkgko9qkwak2m2hgclxyfyfek2a52ugfpnyy7kacniue1ln174qz87fbljvysn8xrsv9kx8sq2ies5sur82jili0qrp93kddk50t9pixboh575n68rc2ib7p8n6caf',
    0,
    0,
    1,
    NULL,
    '1671210665689'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    4,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '192.168.1.1',
    '',
    '',
    'ufb7uo817xd29nugcbvxcteda6dh9jg',
    'c17b8f5nsaxfxtgmsfuzua',
    '(عضو جديد)',
    'pic.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$ef06b38a$1$0fc39d0c131608495bb2d5dc432225fe2997d3ae',
    'iyued5aydfsn1tg1whnqoxsg732s8d59m88w06zb49p1w7petdt1dmz8aq6jfcpsf18l0jgjyf2eqo7365yditxnuoxw25xvxpzmi4bo5q7r6hzq85r1losorcxtjypm1j6uaygtzj8ua5qn7r11314c1ply5n8f3gbm0wis6d4v1zrbr',
    0,
    0,
    1,
    NULL,
    '1671210665689'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    5,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '89.187.162.182',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    'RsLhqhn0niXMfvwTAAAm',
    'qvevxghkmo14gblm3w5pkn1bhb7a3iu',
    'k829812ox7elut8k355wci',
    '(عضو جديد)',
    'pic.png',
    '',
    10000,
    'ff',
    'ff',
    'sha1$40af78ae$1$7b9e20bb599cc3047e36ae8a2343a83f53c39eb1',
    'ejmonmxboi4xzr39zolb69fhqac7cpirnckuugjic70842d6b7m6ik9mtt0r63y6i0fprguvcihcwm41joj3wy1li6zgd1s1hym0yoc2d1twto30wnlrmpsswez3hluh1d7hcfrib82skemuhr4b9btf0evl078125e2i8cz7r7ii6pz4',
    0,
    0,
    0,
    '1671296670159',
    '1671288875877'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `fp`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `pic`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `muted`,
    `documentationc`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    6,
    '#FFFFFF',
    '#000000',
    '#000000',
    0,
    '',
    '89.187.162.182',
    'Windows.10.zmv.354.pv9.Firefox.nqx.cbw.lzy',
    'sPEwBHk2j6MUG7zQAAAr',
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'yfdtmg9c56pyxtdd94lnph',
    '(عضو جديد)',
    'pic.png',
    '',
    0,
    'fff',
    'fff',
    'sha1$5ab50fe2$1$65651dd73a2955291c4717ed7d7d6be2ac673c73',
    '5nmej2u67jgxa7m22ve4gswgdnexdqpyc75uuny2k53fmurs1dqvboy2ua32lveeh955jr5f6w3rtdo0gsvtpvhhowlr9qg3t85uk7svy76n83aetimlbp7sthn9bgzl6y67n1sx2nwvauao3kxou8mx5ol0bvxm2awn501qiijcl2rwz',
    0,
    0,
    0,
    '1671391493903',
    '1671379758173'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
