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
  `name_band` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `type` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `deccode` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `decoderDans` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `device_band` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ip_band` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `country_band` varchar(2) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `date` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT 'دائم',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bars
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bars` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bcc` varchar(2000) COLLATE utf8mb4_german2_ci DEFAULT '[]',
  `likes` varchar(2000) COLLATE utf8mb4_german2_ci DEFAULT '[]',
  `bg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `bid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `lid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `mcol` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `pic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ucol` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `uid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bots
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bots` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `msg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '(عضو جديد)',
  `pic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT 'pic.png',
  `power` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `country` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `room` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `id` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `stat` int(11) DEFAULT '0',
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  PRIMARY KEY (`idreg`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `browsers` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: cuts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `text2` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: histletter
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `histletter` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `v` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: hosts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `hosts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `setting` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `adresse` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: logs
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `code` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `device` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT 'en',
  `isin` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `time` text COLLATE utf8mb4_german2_ci,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 8 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: names
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `names` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `fp` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 13 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `path` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `v` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: owner
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `owner` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bars` tinyint(1) DEFAULT '1',
  `Vpn` tinyint(1) DEFAULT '0',
  `Gust` text COLLATE utf8mb4_german2_ci,
  `datafinish` datetime DEFAULT CURRENT_TIMESTAMP,
  `MaxRep` int(11) DEFAULT '3',
  `Tv` text COLLATE utf8mb4_german2_ci,
  `Vistor` text COLLATE utf8mb4_german2_ci,
  `room` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `isbanner` tinyint(1) DEFAULT '0',
  `rc` tinyint(1) DEFAULT '0',
  `cooment` tinyint(1) DEFAULT '0',
  `offline` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: powers
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `powers` text COLLATE utf8mb4_german2_ci,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: rooms
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `rooms` (
  `idroom` int(11) NOT NULL AUTO_INCREMENT,
  `about` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `user` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `pass` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `id` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `owner` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `pic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `rmli` int(11) DEFAULT '0',
  `mic` int(11) DEFAULT '0',
  `welcome` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `broadcast` tinyint(1) DEFAULT '0',
  `deleted` tinyint(1) DEFAULT '0',
  `needpass` tinyint(1) DEFAULT '0',
  `color` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '#000000',
  `max` int(11) DEFAULT '0',
  PRIMARY KEY (`idroom`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: settings
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `site` text COLLATE utf8mb4_german2_ci,
  `dro3` text COLLATE utf8mb4_german2_ci,
  `emo` text COLLATE utf8mb4_german2_ci,
  `sico` text COLLATE utf8mb4_german2_ci,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: site
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `site` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `banner` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `host` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ids` int(11) DEFAULT NULL,
  `logo` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: stats
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `room` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `time` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 9 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: storie
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `storie` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `photo` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `name` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `link` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `lastUpdated` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `item` varchar(2000) COLLATE utf8mb4_german2_ci DEFAULT '[]',
  `seen` tinyint(1) DEFAULT '0',
  `currentPreview` varchar(2000) COLLATE utf8mb4_german2_ci DEFAULT '[]',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 12 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `storieview` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `photo` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `idsto` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `item` int(11) DEFAULT '0',
  `time` text COLLATE utf8mb4_german2_ci,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 8 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: sub
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `sub` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `sub` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `topic1` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `timestart` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `timefinish` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `timeis` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: top10wall
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `top10wall` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `otype` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `pic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `topic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: users
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `users` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `bg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '#FFFFFF',
  `mcol` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '#000000',
  `ucol` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '#000000',
  `evaluation` int(11) DEFAULT '0',
  `ico` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `ip` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `fp` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `id` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `lid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `uid` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '(عضو جديد)',
  `pic` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT 'pic.png',
  `pich` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT 'pich.png',
  `power` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `rep` bigint(20) DEFAULT '0',
  `topic` varchar(255) COLLATE utf8mb4_german2_ci NOT NULL,
  `username` varchar(50) COLLATE utf8mb4_german2_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_german2_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_german2_ci NOT NULL,
  `youtub` varchar(255) COLLATE utf8mb4_german2_ci DEFAULT '',
  `loginG` tinyint(1) DEFAULT '0',
  `muted` tinyint(1) DEFAULT '0',
  `documentationc` int(11) DEFAULT '0',
  `lastssen` text COLLATE utf8mb4_german2_ci,
  `joinuser` text COLLATE utf8mb4_german2_ci,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_german2_ci;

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
    3,
    '[]',
    '[]',
    '#FFFFFF',
    'n9vluh4cls',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    '#000000',
    'mm\n',
    '/pic/1672945510134.jpg',
    'shm',
    '#000000',
    'OMd3eNJ2Dhna3zhfAAAD'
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
    'baqer',
    '89.187.162.182',
    'SG',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    'getv',
    '1672944647491'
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
    'زائر',
    'SAM',
    'SAM',
    '89.187.162.182',
    'SG',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '*',
    '1672942190526'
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
    'gg',
    'gg',
    '89.187.162.182',
    'SG',
    'Windows.10.nqo.32b.7nj.Firefox.aqn.muo.jt9',
    '*',
    '1672424956097'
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
    'عضو',
    'seohost2022',
    'seohost',
    '89.187.162.182',
    'SG',
    'Windows.10.pf9.6wj.q3d.Chrome.hou.t6b.213',
    '*',
    '1672428347070'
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
    'محاوله تخمين رقم سري',
    'ssd1',
    'ssd1',
    '89.187.162.182',
    'SG',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '*',
    '1672944623731'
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
    'ssd1',
    'shm',
    '89.187.162.182',
    'SG',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '*',
    '1672945463619'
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
    7,
    'عضو',
    'shm',
    'shm',
    '89.187.162.182',
    'SG',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '*',
    '1672945839450'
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
    'Windows.10.f7z.v1u.qk6.Chrome.ewe.ksz.z3u',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '717',
    'Windows.10.e5s.x82.bre.Chrome.t0i.0zv.po5',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '508',
    'Windows.10.pf9.6wj.q3d.Chrome.hou.t6b.213',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '428',
    'Windows.10.nqo.32b.7nj.Firefox.aqn.muo.jt9',
    '89.187.162.182',
    'gg',
    'gg'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    5,
    '1',
    'Windows.10.pf9.6wj.q3d.Chrome.hou.t6b.213',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    6,
    '2',
    'Windows.10.pf9.6wj.q3d.Chrome.hou.t6b.213',
    '89.187.162.182',
    'seohost',
    'seohost2022'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    7,
    '345',
    'Windows.10.j9p.238.p9s.Chrome.p6d.qt1.3ks',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    8,
    '1',
    'Windows.10.j9p.238.p9s.Chrome.p6d.qt1.3ks',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    9,
    '586',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    10,
    '1',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    11,
    '1',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'shm',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    12,
    '1',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'shm',
    'shm'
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
    '2022-12-30 19:43:38',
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
    '{\"siteScript\":\"1672945689443.undefined\",\"bg\":\"CFCDCA\",\"buttons\":\"0E2961\",\"background\":\"FFFFFF\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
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
    '1672418707986'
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
    'baqer',
    'baqer',
    'الغرفة العامة',
    '89.187.162.182',
    '1672418711569'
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
    'تعديل اعجابات',
    'seohost',
    'seohost',
    'الغرفة العامة',
    '89.187.162.182',
    '1672427992670'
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
    'حذف منشور',
    'shm',
    'baqer',
    '',
    '89.187.162.182',
    '1672945068865'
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
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1672945225679'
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
    'إعدادت الموقع',
    'shm',
    'حفظ',
    '',
    '89.187.162.182',
    '1672945641359'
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
    'إعدادت الموقع',
    'shm',
    'حفظ',
    '',
    '89.187.162.182',
    '1672945689459'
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
    'حذف منشور',
    'shm',
    'shm',
    '',
    '89.187.162.182',
    '1672945852962'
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
    11,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    '/pic/1672945510134.jpg',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"OMd3eNJ2Dhna3zhfAAAD\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1672946295890.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1672946261.463,\"seen\":false}]',
    0,
    '1672946261.464'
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
    10,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    '/pic/1672945510134.jpg',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"OMd3eNJ2Dhna3zhfAAAD\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1672945874089.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1672945839.676,\"seen\":false}]',
    0,
    '1672945839.676'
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
    9,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    '/pic/1672945510134.jpg',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"OMd3eNJ2Dhna3zhfAAAD\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1672945867489.MOV\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1672945832.531,\"seen\":false}]',
    0,
    '1672945832.531'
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
    8,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    '/pic/1672945510134.jpg',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"OMd3eNJ2Dhna3zhfAAAD\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1672945862165.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1672945827.674,\"seen\":false}]',
    0,
    '1672945827.675'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'ssd1',
    'pic.png',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    0,
    '1672418683765'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    'l8x2l7x0j1nlf3jou6pm5g6v7t8npil',
    'SAM',
    'pic.png',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    0,
    '1672942213048'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    3,
    'l8x2l7x0j1nlf3jou6pm5g6v7t8npil',
    'SAM',
    'pic.png',
    'l8x2l7x0j1nlf3jou6pm5g6v7t8npil',
    0,
    '1672942231719'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    4,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'ssd1',
    '/pic/1672944758917.jpg',
    'l8x2l7x0j1nlf3jou6pm5g6v7t8npil',
    0,
    '1672944798171'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    5,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'shm',
    '/pic/1672945510134.jpg',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    2,
    '1672945973708'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    6,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'shm',
    '/pic/1672945510134.jpg',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    1,
    '1672945976738'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    7,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'shm',
    '/pic/1672945510134.jpg',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    3,
    '1672946303308'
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
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'msg',
    'pic.png',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    2,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'like',
    'pic.png',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    3,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'msg',
    '/pic/1672944758917.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    4,
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'msg',
    '/pic/1672945510134.jpg',
    'shm'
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
    3,
    '',
    '89.187.162.182',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    'OMd3eNJ2Dhna3zhfAAAD',
    'w2hck9cor3w73xsr0vqc20mvnvg7fke',
    'fp3yh9lrtq6y7g8sxzjatn',
    '(عضو جديد)',
    '/pic/1672945510134.jpg',
    'pich.png',
    'ispower',
    10000,
    'shm',
    'shm',
    'sha1$4bd995b3$1$32dd75079da61dda381e5f5f50282accfd45809d',
    'hah0nuk96xtr19ogg868kj2bu84e9enwz2ra5mpbn9bzwgprqgah0wwxvvbxaugi2fa044kz1od3d1p6v1bbmcvyp1gufbmf65dq2qsmzi1cfct8shwcb70r6mjctrg4z6ljtskc2qf0u38qq4ou1sxfue1cqp5dd0me5kft80awmnjex',
    'https://youtu.be/1ExUv9x9H4g',
    0,
    0,
    1,
    '1672947001416',
    '1672418617588'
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
    0,
    '',
    '89.187.162.182',
    'Windows.10.pf9.6wj.q3d.Chrome.hou.t6b.213',
    'ffVum2WJoxKy3NZUAAAA',
    '7f1jviyeezyrhsocs0eiy5tnmvexwc7',
    'ij5l6ctvcepddgi27hs5ha',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    10000,
    'seohost',
    'seohost2022',
    'sha1$6cb7ad4d$1$6b2dd0669eec0855641f635db5d93cc0c4b2a384',
    'jsb0leqjtxkofpdq76t2d9ev33py7ejfr9jfiir4qccf3qhtg6zr2n1zb0f99fc5qzvh7x9i3d7ejryf9yl8p0x0wkna0ctywvisnlkvl5erdcyw49dtyyw6sp8t845bt9153ztmy4sot5p1deanydsbwoml0q6xxb1lqtqxyu73h7up4',
    'xxx',
    0,
    0,
    1,
    '1672428495547',
    '1672418617588'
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
    '192.168.1.1',
    '',
    '',
    'yqa6px20qfwvi1fo1ut2q3y36w0qrks',
    '3pjha0tn3nco1ulqvagb9l',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster11',
    'chatmaster11',
    'sha1$b3781016$1$b96210c291fa9d1f6bd51570dbaad601c5fff452',
    'b0r8g48p5f4oj8jpgdc55scyhq380n82ay5dludi7vs4p6ah0074oc3a9226h7rqjx9yl6f571gssaqdu5bt4jlrw98h6k2zcl1q5u8g6jg2a6392duybfvkzgrl6pul8omuo7u9ue7u9daeq4rrhph3ip4ft9e1laen1de1ynvzvq9jn',
    '',
    0,
    0,
    1,
    NULL,
    '1672418617588'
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
    '2i5zm049dg5ni4hccwfcvevojr8kqcg',
    'ejb4otu3vbhbvp7mos6ehu',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$05d48b46$1$963140faaa84b5440638662b6cbdfae3244bcebd',
    '0rfgjw57dvrqfuvc4eeqx9acmm1pm1yhs81y9ymn4jq6d7g491h4a0lhsiik78h5jrrzgv94po7fokhv39e77f9z1975bhod9akjrm6u4gei4vp6ohx05ucs82eelzyw22wcmgv6efouuqui9m7l3g8riu1e0bej8hrtu03vuitoq3gal',
    '',
    0,
    0,
    1,
    NULL,
    '1672418617589'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
