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
) ENGINE = MyISAM AUTO_INCREMENT = 6 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 12 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 12 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 6 DEFAULT CHARSET = utf8;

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
  `loginG` tinyint(1) DEFAULT '0',
  `muted` tinyint(1) DEFAULT '0',
  `documentationc` int(11) DEFAULT '0',
  `lastssen` text,
  `joinuser` text,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE = MyISAM AUTO_INCREMENT = 7 DEFAULT CHARSET = utf8;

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
    'aqqxxged6z',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    '#000000',
    'سلام \n',
    'pic.png',
    'baqer',
    '#000000',
    'ddpRfvdT_BUQ2lmvAAAA'
  );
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
    2,
    '[]',
    '[]',
    '#FFFFFF',
    '6fuvzqahex',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    '#000000',
    '<div class\'ssss\' style=\'padding: 0px;width: 100%;color: rgb(0, 0, 0);border: 1px solid #ddd !important;border-radius: 19px !important;background: #f3f3f3 !important;padding: 10px !important;text-align: center;\'><a href=/sendfile/1682442064927.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1682442064927.jpg</a><br/>السلام عليكم </div>',
    'pic.png',
    'baqer',
    '#000000',
    'ddpRfvdT_BUQ2lmvAAAA'
  );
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
    3,
    '[]',
    '[]',
    '#FFFFFF',
    'vo044jaso7',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    '#000000',
    'https://www.youtube.com/embed/02_P-IZpJ1o02_P-IZpJ1o',
    '/pic/1682704101415.jpg',
    'baqer',
    '#000000',
    '0X8obeVuarTgnismAAAB'
  );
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
    4,
    '[]',
    '[]',
    '#FFFFFF',
    '4s877apum1',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    '#000000',
    'https://www.youtube.com/\n02_P-IZpJ1o02_P-IZpJ1o',
    '/pic/1682704101415.jpg',
    'baqer',
    '#000000',
    '0X8obeVuarTgnismAAAB'
  );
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
    5,
    '[]',
    '[]',
    '#FFFFFF',
    'g9uyf0uep4',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    '#000000',
    'https://youtu.be/02_P-IZpJ1o',
    '/pic/1682704101415.jpg',
    'baqer',
    '#000000',
    'wBMTbld6Dl8T6yDkAAAE'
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
    'seohost2022',
    'seohost',
    '89.187.162.182',
    'SG',
    'Windows.10.a2s.v7s.czs.Firefox.3g3.qsp.ka0',
    '*',
    '1682705874830'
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
    'ssd1',
    'baqer',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1684529999072'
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
    'Windows.10.oob.y1j.rwi.Firefox.6vf.l3a.ea3',
    '*',
    '1684522315758'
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
    'زائر',
    'aa',
    'aa',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1684530392792'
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
    'Windows.10.9o5.u0o.k3j.Chrome.53j.s9b.9hd',
    '89.187.162.182',
    'seohost',
    'seohost2022'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '1',
    'Windows.10.9o5.u0o.k3j.Chrome.53j.s9b.9hd',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '2',
    'Windows.10.7yl.rt7.bj8.Firefox.a7h.td2.0vf',
    '89.187.162.182',
    'seohost',
    'seohost2022'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '1',
    'Windows.10.n5a.leu.tsr.Chrome.6m6.gjp.ai4',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    5,
    '2',
    'Windows.10.a2s.v7s.czs.Firefox.3g3.qsp.ka0',
    '89.187.162.182',
    'seohost',
    'seohost2022'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    6,
    '3',
    'Windows.10.a2s.v7s.czs.Firefox.3g3.qsp.ka0',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    7,
    '1',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    8,
    '3',
    'Windows.10.dou.e4d.6da.Firefox.td0.je2.w7u',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    9,
    '3',
    'Windows.10.6j0.vq5.kx2.Firefox.5t9.2sf.upu',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    10,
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
    11,
    '874',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'aa',
    'aa'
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
    '2023-04-24 21:38:27',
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
    3,
    'سيب',
    'baqer',
    '',
    'qpfcguop7c',
    '#1',
    'الغرفة الصوتي',
    'room.png',
    0,
    5,
    'سيب',
    1,
    1,
    0,
    '#F0F',
    10
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: settings
# ------------------------------------------------------------

INSERT INTO
  `settings` (`id`, `site`, `dro3`, `emo`, `sico`)
VALUES
  (
    1,
    '{\"siteScript\":\"1684521114067.undefined\",\"bg\":\"FFFFFF\",\"buttons\":\"8F8589\",\"background\":\"CCCCCC\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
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
    'تعديل اعجابات',
    'baqer',
    'baqer',
    'الغرفة العامة',
    '89.187.162.182',
    '1682442038135'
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
    '1682445592550'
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
    'انشاء غرفه',
    'baqer',
    'ssd1',
    'الروم الصوتي ',
    '89.187.162.182',
    '1682705759362'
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
    'انشاء غرفه',
    'baqer',
    'ssd1',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1682705939530'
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
    'تعديل اعجابات',
    'baqer',
    'chatmaster11',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1682706152201'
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
    'baqer',
    'baqer',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1684511915431'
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
    'تعديل اعجابات',
    'baqer',
    'baqer',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1684511996701'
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
    'تعديل غرفه',
    'baqer',
    'ssd1',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1684517566979'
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
    9,
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1684520629238'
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
    10,
    'تعديل غرفه',
    'baqer',
    'ssd1',
    'الغرفة الصوتي',
    '89.187.162.182',
    '1684520883947'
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
    11,
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1684521114096'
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
    1,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'pic.png',
    'baqer',
    ' ',
    '',
    '[{\"itid\":\"ddpRfvdT_BUQ2lmvAAAA\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1682442102090.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1682442067.698,\"seen\":false}]',
    0,
    '1682442067.698'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'ssd1',
    'pic.png',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    0,
    '1682442115622'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    'eea538ejodytiaefjzk2z9lr9e2el2d',
    'seohost2022',
    'pic.png',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    0,
    '1682447804124'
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
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'msg',
    '/pic/1682704101415.jpg',
    'baqer'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    2,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'msg',
    '/pic/1682704101415.jpg',
    'baqer'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    3,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'msg',
    '/pic/1682704101415.jpg',
    'baqer'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    4,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'msg',
    '/pic/1682704101415.jpg',
    'baqer'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    5,
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'msg',
    '/pic/1682704101415.jpg',
    'baqer'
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
    5,
    '/sico/1604252172995.gif',
    '89.187.162.182',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    'iceIHz779dC-2BO7AAAB',
    '8fh0ujywdxyuku01gnoww84xw4b1z49',
    'uikxtv7qocv8kiowmia47x',
    '(عضو جديد)',
    '/pic/1682704101415.jpg',
    '/pic2/1682444279353.jpg',
    'ispower',
    50001,
    'baqer',
    'ssd1',
    'sha1$1c5f3969$1$96ab9ca006bd6dbedfddca1ba8e85c7c90fa7456',
    '0csmpjfge0riufsaljjmjqqf1vy4j2k4t2lpx6evb5wu29il1xc9adxh18vpd725l266g3cto59xlb32qmbnejsx0dodwkhm733j975igpivqtjfkqnz16qlwnfszd3zifs97i2q4k9djhbix8ovdc589lr3bx8im8vdgrn67iqb696ut',
    '02_P-IZpJ1o',
    0,
    0,
    1,
    '1684530693916',
    '1682361506537'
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
    NULL,
    '',
    '89.187.162.182',
    'Windows.10.a2s.v7s.czs.Firefox.3g3.qsp.ka0',
    'Yx3LZ-0C9y42o38TAAAK',
    'eea538ejodytiaefjzk2z9lr9e2el2d',
    'kf35t40qr5hqazqk0bpowb',
    '(عضو جديد)',
    'pic.png',
    '/pic2/1682445599019.gif',
    'Hide',
    100000,
    'seohost',
    'seohost2022',
    'sha1$1913f1a3$1$63d7ce58869d3fc5c8cf87cf5b37c8f5586150e0',
    'hp5icd6i3xdtnokigyvg6yo5fhexqm2bfr37zn9m644gm7mwn5jk789w8u2bmgc8umgbmun5hz1sxeytrfwy6i86tfmb4y380vckz6wt4tc8oh20iu7ovsj5vyp75ew6tekflt7xwwrxjk0yzwcmsb3nw8browkpd6f2zw8i5gufjz66k',
    '',
    0,
    0,
    1,
    '1682706029819',
    '1682361506538'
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
    'Cx_DXMb3W5KyQNURAAAR',
    'xla2fgoscrbqtmlgmq26ikskbulyg9k',
    '28nqxrgsurs2nzcp70tqvv',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    50000,
    'chatmaster11',
    'chatmaster11',
    'sha1$9f62c175$1$074123fc02b24723d0388c7715042f75a1d78a1b',
    '4bctxu9ysdmvgxlli8x7diarc61mgff2oflcczgl7czsvkcszb5pmvvcrosw67pwkjgnr4qtr1l5ehgk6njpb81evdyqpbdw76ptosp8aks7zgg8z366celv7tr746w51f788b7zzjuu9qc9gimcwx53bloccnq4quv9zpkuiv34ozy25',
    '',
    0,
    0,
    1,
    '1684523299668',
    '1682361506538'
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
    'uw7yc3brws2wq4hpmsurou085cofix6',
    '4mm481wirom8bjwrqs98b3',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$cd4a87ab$1$87cb29cb1a2d4014f3fc635dae2d2dc1969084c9',
    'md5ng3nv0uwzk7o0efrkfdcub9mbsgrh44w9x7a7kblkxdmhpmf6dgzcu2imnznmwz1tlsqrc21yk278fyz555c7ara81dg0prb1ve056cnjykazjw91whypnklw70rt5l4obsltu9474kaqnmfbya1std47njmjrh4ptjx8gyh8hwuo3',
    '',
    0,
    0,
    1,
    NULL,
    '1682361506538'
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
    '192.168.1.1',
    '',
    '',
    'm51jlhet07em0nj2tysp1nlileyy9j1',
    'v59xjgoi30rpin4dmut9pi',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'ispower',
    0,
    'baqer',
    'safari',
    'sha1$654201c5$1$c1298be27dea674598a8150843d9d2a179cfa343',
    '5nuxonjz5yhvddtyan4qk4r40kvz39x1sdoht4p77u5642lbhq4k9v6e1qzpyar7n87wmyn3gtc2q5aspbdoipt79sbk362xaijzf3r6n2uejai2magqy4zhacck9knenw0pa9x4f3kk8u4v2uzv0pbdwgygm3xumgfbupe011uthsp0e',
    '',
    0,
    0,
    1,
    NULL,
    '1682703816263'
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
    '192.168.1.1',
    '',
    '',
    '3jsiokzzl48ghkoe8uafs8gr817kx6r',
    '0va2ioy1wh7upqd91l7vqt',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    0,
    'seohost',
    'safari2023',
    'sha1$4ca7eafb$1$84013c331c693e926381648d5d41e316ba2a7112',
    'j0c05nzzk1gxr9pyfs05zdgdz8foui71zogg4r0ugd5j4rx8zjdz9f38obzhuvn6xf05991nbyxqqfh2tzhtrpg64i3ml8tnanuwzyp8mfpc5lbis8fl6hgdmt49z47j14ztouj96uk3zabv8rk6np2e1cy0rozvpv69t6dxepq8na81l',
    '',
    0,
    0,
    1,
    NULL,
    '1682703816263'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
