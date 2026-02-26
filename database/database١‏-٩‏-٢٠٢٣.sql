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
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
  `msg` text,
  `pic` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `ucol` varchar(255) DEFAULT NULL,
  `uid` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) DEFAULT '',
  `browsers` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: cuts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) DEFAULT NULL,
  `text2` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: hosts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `hosts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) DEFAULT NULL,
  `setting` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: powers
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `powers` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: settings
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `site` text,
  `dro3` text,
  `them` text,
  `cover` text,
  `emo` text,
  `sico` text,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 36 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 14 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: top10wall
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `top10wall` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) DEFAULT '',
  `otype` varchar(255) DEFAULT '',
  `pic` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8;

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
  `pich` varchar(255) DEFAULT 'pich.png',
  `power` varchar(255) DEFAULT '',
  `rep` bigint(20) DEFAULT '0',
  `topic` varchar(255) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `youtub` varchar(255) DEFAULT '',
  `them` varchar(255) DEFAULT '',
  `cover` varchar(255) DEFAULT '',
  `loginG` tinyint(1) DEFAULT '0',
  `muted` tinyint(1) DEFAULT '0',
  `documentationc` int(11) DEFAULT '0',
  `lastssen` text,
  `joinuser` text,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8;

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
    'mohammed',
    'mohammed',
    '89.187.162.182',
    'SG',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '*',
    '1688585810454'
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
    'عضو',
    'mohammed',
    'shm',
    '89.187.162.182',
    'SG',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '*',
    '1688600492119'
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
    'chatmaster11',
    'chatmaster11',
    '89.187.162.182',
    'SG',
    'Windows.10.xts.am9.ana.Firefox.ekr.38l.udk',
    '*',
    '1688599468723'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: names
# ------------------------------------------------------------

INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    1,
    '1',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '89.187.162.182',
    'mohammed',
    'mohammed'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '1',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '89.187.162.182',
    'shm',
    'mohammed'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '3',
    'Windows.10.xts.am9.ana.Firefox.ekr.38l.udk',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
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
    '2023-07-05 22:33:29',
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
  `settings` (`id`, `site`, `dro3`, `them`, `cover`, `emo`, `sico`)
VALUES
  (
    1,
    '{\"allowg\":true,\"allowreg\":true,\"background\":\"FFFFFF\",\"bg\":\"FFFFFF\",\"buttons\":\"8f8589\",\"code\":8747,\"fileslikes\":90000,\"id\":1,\"msgst\":5,\"notlikes\":7000,\"pmlikes\":2000,\"miclikes\":5000,\"name\":\"\",\"siteScript\":\"script.txt\",\"siteHead\":\"script.txt\",\"title\":\"\",\"sitedescription\":\"\",\"sitekeywords\":\"\",\"bclikes\":10,\"walllikes\":\"{\\\"lengthMsgBc\\\":250,\\\"lengthMsgPm\\\":250,\\\"lengthMsgRoom\\\":250,\\\"lengthUserG\\\":100,\\\"lengthUserReg\\\":100,\\\"likeMsgRoom\\\":8,\\\"likeTopicEdit\\\":100,\\\"likeUpImgBc\\\":500,\\\"likeUpPic\\\":10}\",\"wallminutes\":0}',
    '[\"1604251747557.gif\",\"1604251846871.gif\"]',
    '[\"1604251846871.gif\"]',
    '[\"1604251846871.gif\"]',
    '[\"1604249548786.gif\"]',
    '[\"1604252172995.gif\"]'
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
    'حذف سجل الدخول',
    'mohammed',
    'mohammed',
    '',
    '89.187.162.182',
    '1688585798547'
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
    'mohammed',
    'mohammed',
    'الغرفة العامة',
    '89.187.162.182',
    '1688585830018'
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
    33,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"fk2o9ip57xc5xdnmex0c\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1688600177201.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1688600143.089,\"seen\":false}]',
    0,
    '1688600143.09'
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
    32,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"l3xyhq6xz0jd4p0zd2hm\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1688599727238.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1688599692.549,\"seen\":false}]',
    0,
    '1688599692.549'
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
    28,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"evkqja9u6tdnammoruxh\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1688599434523.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1688599400.17,\"seen\":false}]',
    0,
    '1688599400.17'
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
    35,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"6gq9tdzkwft5l8s1wxky\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1688600263125.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1688600228.692,\"seen\":false}]',
    0,
    '1688600228.692'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    0,
    '1688585855775'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    1,
    '1688587456077'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    3,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    2,
    '1688587535676'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    4,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'ramon',
    1,
    '1688591953102'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    5,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'ramon',
    2,
    '1688591953806'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    6,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'chatmaster11',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    1,
    '1688598014805'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    7,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'chatmaster11',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    0,
    '1688599473867'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    8,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'chatmaster11',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    2,
    '1688599709569'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    9,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    3,
    '1688599730464'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    10,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'chatmaster11',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    3,
    '1688599748384'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    11,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    4,
    '1688600181868'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    12,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    5,
    '1688600243059'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    13,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'mohammed',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    6,
    '1688600266579'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: sub
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: top10wall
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
    `pich`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `youtub`,
    `them`,
    `cover`,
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
    '89.187.162.182',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    'CTqiAEq3TpiN7K9uAAAO',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'siyew60c633hlnj2o1bbge',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'ispower',
    100000,
    'shm',
    'mohammed',
    'sha1$a14062cc$1$e2130fb14a04b537c1804a3c8dd6d50bded8a553',
    'ixwrl0kyv3uy6gdim0gjwubh9lv35x6ls15vouf0kmcj7mmyxz7kna74ghfq6tblost4bjcl7jsh40v8vzk1rmja7igywhgxjmcj7qp94xa0fj0wpzp4zgcqhi1zl8bdf28kz4l969hb26wdzno5w9mul18cd25c161a52q4su5vtcky0',
    '',
    '',
    '',
    0,
    0,
    1,
    '1688600973737',
    '1688585609397'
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
    `pich`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `youtub`,
    `them`,
    `cover`,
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
    '192.168.1.1',
    '',
    '',
    '97wfckj9g01mx9xz5mktgcl1wh0zhrl',
    '8h34wd9123jcnz9b5h11xy',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    0,
    'seohost',
    'safari2023',
    'sha1$ffef1088$1$e37c27098d6af6049a9788c71593f8153afa1724',
    'echj91e0oihv0k9vo0styexsstg6q3q2bhlhd7slvj39pfzftjqjfn7dxcqe4kr9s9r24sdv8ytn6mgr1h6u6b3tuu14i7spbb52k42db4r23h1obk5jtz7xfux7wo6gfnb6xw4ih8z9aiix6l8a043szvnotn9rl6lsx90miij9veu86',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1688585609397'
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
    `pich`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `youtub`,
    `them`,
    `cover`,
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
    '89.187.162.182',
    'Windows.10.xts.am9.ana.Firefox.ekr.38l.udk',
    'Sf1Z51RmUmg_432uAAAG',
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'aoh5w5iqjembph5vepikka',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster11',
    'chatmaster11',
    'sha1$c457ba3e$1$90737df9cedb48a7be1ed0fecc84f20cb4ce41c4',
    'l09d8xs88m69hc1wy70uandh2akobhnjtrs5ftasju5hjh3hkghxi9rmkwxwhykadu8tj6o7lp709kcskln50vqjkgr57zrz69k1tz6ffouyt8mwkslhw9fyenme3swm8xc1w46kasy3cryyj1fm72l91362p9517539vo3qklrkvz6if',
    '',
    '',
    '',
    0,
    0,
    1,
    '1688599465363',
    '1688585609397'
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
    `pich`,
    `power`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `youtub`,
    `them`,
    `cover`,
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
    '0sd36lz2v381z9ryxpry94f9rgafx7g',
    'ioheb7gbqg7f2adohlgsrj',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$a41df5a6$1$410450a2805cd678fd7f7594ffeff7ba74f756a7',
    '3jm4nxz772fwcskincbo5d6zzww8c3zkosdjw0ccn07y08d3gg3dhqvk00icx59v8tv87w61vcvqa5wzsylu170ercs34il0if6z6hspuvkg7hs63tqg7w7dp7r29lexdfhpzdcs12u1p2rzlo1qyour4xczfs2097h1zefy9nr4j7v1p',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1688585609397'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
