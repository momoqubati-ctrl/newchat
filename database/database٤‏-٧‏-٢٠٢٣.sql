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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 9 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 7 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 10 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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

INSERT INTO
  `bars` (
    `id`,
    `bcc`,
    `likes`,
    `bg`,
    `bid`,
    `lid`,
    `mcol`,
    `msg`,
    `pic`,
    `topic`,
    `ucol`,
    `uid`
  )
VALUES
  (
    1,
    '[]',
    '[]',
    '#FFFFFF',
    '0wc6897pf0',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    '#000000',
    's1\n',
    '/pic/1685209567534.jpg',
    'mohammed',
    '#000000',
    'GCbGP0KEKh98Ptx3AAAD'
  );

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
    'ssd1',
    'mohammed',
    '89.187.162.182',
    'SG',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '*',
    '1688417532545'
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
    'chatmaster11',
    'chatmaster11',
    '89.187.162.182',
    'SG',
    'Windows.10.oob.y1j.rwi.Firefox.6vf.l3a.ea3',
    '*',
    '1685129733878'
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
    'زائر',
    'aa',
    'aa',
    '89.187.162.182',
    NULL,
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1685129948973'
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
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'mohammed',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '3',
    'Windows.10.oob.y1j.rwi.Firefox.6vf.l3a.ea3',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '327',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'aa',
    'aa'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '1',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    '89.187.162.182',
    'mohammed',
    'ssd1'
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
    '2023-05-21 22:46:24',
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
    '[\"1604251846871.gif\",\"1684698424611.jpg\",\"1685204779598.gif\",\"1685205634262.jpg\"]',
    '[\"1604251846871.gif\",\"1684698428295.jpg\",\"1685204785533.gif\"]',
    '[\"1604249548786.gif\"]',
    '[\"1604252172995.gif\",\"1685211963639.gif\",\"1685212655611.gif\"]'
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
    'إظافة ثيم',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1684698425807'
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
    'إظافة  اطار للصورة',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1684698428902'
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
    'إظافة ثيم',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1685204780370'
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
    'إظافة  اطار للصورة',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1685204785880'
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
    5,
    'إظافة ثيم',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1685205635104'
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
    6,
    'تعديل اعجابات',
    'mohammed',
    'mohammed',
    'الغرفة العامة',
    '89.187.162.182',
    '1685209561786'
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
    7,
    'إظافة بنر',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1685211964372'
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
    8,
    'إظافة بنر',
    'mohammed',
    'ssd1',
    '',
    '89.187.162.182',
    '1685212656168'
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
    6,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    '/pic/1688408194785.jpg',
    'mohammed',
    ' ',
    '',
    '[{\"itid\":\"cn2HhkFeEDyQ46KqAAAi\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1688417544598.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1688417512.145,\"seen\":false}]',
    0,
    '1688417512.145'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'ssd1',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    0,
    '1685129560498'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    '5izwleq6afn90d7qw72mv0u1y7hjzbw',
    'chatmaster11',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    0,
    '1685129756103'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    3,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'ssd1',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    1,
    '1685129858733'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    4,
    '5izwleq6afn90d7qw72mv0u1y7hjzbw',
    'chatmaster11',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    1,
    '1685129872804'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    5,
    'ojfkwgzpustuhgu4rdtawkjab1jfth6',
    'aa',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    1,
    '1685129957845'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    6,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'ssd1',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    2,
    '1685130112052'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    7,
    '5izwleq6afn90d7qw72mv0u1y7hjzbw',
    'chatmaster11',
    'pic.png',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    2,
    '1685130288497'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    8,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'ssd1',
    '/pic/1688408194785.jpg',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    3,
    '1688408391933'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    9,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'ssd1',
    '/pic/1688408194785.jpg',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    4,
    '1688409074472'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: sub
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: top10wall
# ------------------------------------------------------------

INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    1,
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    'msg',
    '/pic/1685209567534.jpg',
    'mohammed'
  );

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
    1,
    '/sico/1685212655611.gif',
    '89.187.162.182',
    'Windows.10.uuw.6bc.slx.Chrome.stg.u4k.p3g',
    'cn2HhkFeEDyQ46KqAAAi',
    'ylb0xfgxvtbp3yq4yga60e29l9zaw9j',
    '8knmcp1pd8q62fkuuyx1bu',
    '(عضو جديد)',
    '/pic/1688408194785.jpg',
    '/pic2/1688408175116.jpg',
    'ispower',
    10001,
    'mohammed',
    'ssd1',
    'sha1$11170fa5$1$92d6c2a26175a50f244e118e3c71253a52d13b50',
    '8klf75nmnq55xmtjpad4w9eu1b630ql312qylmysw08gizijohsthi8gwdod4elnw9l8ledh5gyewjxp05n2h6mdd8i5eeqesaejbb6nniuj5hplmz1dmlqrb32dipl6p79yrm6rm5w6j3l85dyko0bgahqslbqjqwfhuhau79igcjbao',
    '',
    '/them/1685205634262.jpg',
    '/cover/1685204785533.gif',
    0,
    0,
    1,
    '1688417918677',
    '1684698383534'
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
    '4h9tfcm126ea8kmxsobwkfpc9npw7w6',
    'ymwjzzuxucydjxwrqh85kr',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    0,
    'seohost',
    'seohost2022',
    'sha1$048731fc$1$56e981bbbe42ca46673fe8a6099138f28e04de8b',
    'uhy2t97xnx5ygacj6azk25qjvn5hoh7kw6m1g0u9fll8bxz738um8z4sz0inbphmhs4jpdgyr16eh0b6mhdzinb3fjxolilyw8vkuhq2nzem4oy8lvk34ayueutfm84frww9rtkve1nr127ps44u8ith911mqklqxkwvxrij13eemkona',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1684698383535'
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
    'Windows.10.oob.y1j.rwi.Firefox.6vf.l3a.ea3',
    'B6dBKHZCk6VlFnS3AAAE',
    '5izwleq6afn90d7qw72mv0u1y7hjzbw',
    'q5q6x5v8v7rlaxpjbqck3j',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster11',
    'chatmaster11',
    'sha1$052fb0fb$1$bb17e1c83d071996ddee87c15230dcde976427a9',
    'wqi6etnotf5p09mmybvuqku4iyls66vwbz39xclkj76tw633mmfdk6fcjyfaxbixb6yooiyoi9lvrcpsm0vrrnrch1lehqctodq1oh2b8oxz813ydzs893v4ukf0bujl06wcrwufvme6gs0hgh4tv79u82zjrw3n4mfau458nbmaxjg2h',
    '',
    '/them/1684698424611.jpg',
    '/cover/1684698428295.jpg',
    0,
    0,
    1,
    '1685138232753',
    '1684698383535'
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
    'i5x7j0ii73ukmmyniwmoayue4nx87sg',
    'fqjhiezqhk07aok08w9u76',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$5e330b96$1$eb406a51bd662416434dd8d86831364da67a5854',
    'jo30z6mrwxphndzzgh2vllkvf5eh28m5tj6uozttkevtpuoxczm2r71go8zsyqufwdwuitdo53xw75ysvmf2oj7j6c04rlqpke17j4alc5w2d4h8txp45zcka8typsn2dsg73umuelnqpuzoqyg437potwvcrj06v664xysweunguj44k',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1684698383535'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
