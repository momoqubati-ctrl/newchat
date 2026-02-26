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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 24 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 17 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 16 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 29 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 29 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 448 DEFAULT CHARSET = utf8mb4;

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
# SCHEMA DUMP FOR TABLE: top10wall
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `top10wall` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) DEFAULT '',
  `otype` varchar(255) DEFAULT '',
  `pic` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 28 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 9 DEFAULT CHARSET = utf8mb4;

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
    '[{\"state\":2,\"id\":\"#1\"},{\"state\":2,\"id\":\"#6\"}]',
    '#FFFFFF',
    '0hxggfgdaj',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '#000000',
    ',,\n',
    '/pic/1671215674348.jpg',
    'seohost',
    '#000000',
    'XMebYnMstUdnkPnFAAAB'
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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    't4ine67w5o',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '#000000',
    'k,vj\n',
    '/pic/1671215674348.jpg',
    'seohost',
    '#000000',
    'XMebYnMstUdnkPnFAAAB'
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
    '[{\"state\":2,\"id\":\"#2\"}]',
    '#FFFFFF',
    '1xrfg4iot8',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '#000000',
    'ارحب\n',
    '/pic/1671215674348.jpg',
    'seohost',
    '#000000',
    'XMebYnMstUdnkPnFAAAB'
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
    '[{\"state\":2,\"id\":\"#2\"},{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    'frq6as7tt2',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    '#000000',
    'كيفك\n',
    '/pic/1671215674348.jpg',
    'seohost',
    '#000000',
    'XMebYnMstUdnkPnFAAAB'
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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    'hd70ss3yb7',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'https://www.youtube.com/watch?v=enFeM1NXonA',
    'pic.png',
    'baqer',
    '#000000',
    'qbnmNVLfSm2QN_63AAAR'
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
    6,
    '[{\"bid\":\"s7jzbxntrj\",\"pic\":\"/pic/1671557927711.jpg\",\"topic\":\"baqer\",\"pccus\":\"xzxc\"}]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    's7jzbxntrj',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'adasd\n',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'cp1SJTfCMo0yT80DAAAB'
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
    7,
    '[{\"bid\":\"m1fu64mc5z\",\"pic\":\"/pic/1671557927711.jpg\",\"topic\":\"baqer\",\"pccus\":\"sdfdf\"}]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    'm1fu64mc5z',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'asdasd\n',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'cp1SJTfCMo0yT80DAAAB'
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
    8,
    '[]',
    '[]',
    '#FFFFFF',
    'vvadzsnau4',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'adad',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'B9LnC1n2M5KK8u6WAAAB'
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
    9,
    '[]',
    '[]',
    '#FFFFFF',
    'zn7zb5244u',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'czxc',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'RcmRfpAbLFxiyl2rAAAA'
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
    10,
    '[{\"bid\":\"9611fwu4jr\",\"pic\":\"/pic/1671557927711.jpg\",\"topic\":\"baqer\",\"pccus\":\"asdasd\"}]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    '9611fwu4jr',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'ccc',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'ykEqb2yWOJI94-DLAAAB'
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
    11,
    '[{\"bid\":\"curf6099zs\",\"pic\":\"pic.png\",\"topic\":\"fff\",\"pccus\":\"asd\"}]',
    '[{\"state\":2,\"id\":\"#6\"}]',
    '#FFFFFF',
    'curf6099zs',
    'u9ofduwndesezu4qasv13uh0vboyflh',
    '#000000',
    'dfdsf',
    'pic.png',
    'fff',
    '#000000',
    'alwU5xbny4QJhfzrAAAC'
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
    12,
    '[]',
    '[]',
    '#FFFFFF',
    'u0kghvmd5z',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'dsfdsf',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'ykEqb2yWOJI94-DLAAAB'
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
    13,
    '[]',
    '[]',
    '#FFFFFF',
    '9agfv7erqa',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    ' <a href=/sendfile/1671813661793.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1671813661793.jpg</a>',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'ykEqb2yWOJI94-DLAAAB'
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
    14,
    '[]',
    '[]',
    '#FFFFFF',
    'pm0c3w1a8w',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'ffff',
    '/pic/1671557927711.jpg',
    'baqer',
    '#000000',
    'ykEqb2yWOJI94-DLAAAB'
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
    15,
    '[{\"bid\":\"grhqvc31l9\",\"pic\":\"pic.png\",\"topic\":\"aa\",\"pccus\":\"dsf\"}]',
    '[{\"state\":2,\"id\":\"#313\"}]',
    '#ffffff',
    'grhqvc31l9',
    'yes22cf67drx0284ftpknrea7jx20dp',
    '#000000',
    'sdfdsf',
    'pic.png',
    'aa',
    '#000000',
    '0p87ezjh-KBon29BAAAD'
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
    16,
    '[]',
    '[]',
    '#FFFFFF',
    'm9uym493ys',
    'u9ofduwndesezu4qasv13uh0vboyflh',
    '#000000',
    'ddf\n',
    'pic.png',
    'fff',
    '#000000',
    'alwU5xbny4QJhfzrAAAC'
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
    17,
    '[]',
    '[]',
    '#FFFFFF',
    '0lpw6mo1ep',
    'u9ofduwndesezu4qasv13uh0vboyflh',
    '#000000',
    'asd',
    'pic.png',
    'fff2',
    '#000000',
    'alwU5xbny4QJhfzrAAAC'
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
    18,
    '[{\"bid\":\"rqpi983o5i\",\"pic\":\"pic.png\",\"topic\":\"vvv\",\"pccus\":\"asd\"}]',
    '[{\"state\":2,\"id\":\"#7\"}]',
    '#FFFFFF',
    'rqpi983o5i',
    'a1plvhk4noge6qk8tslcn0rz60uz4rj',
    '#000000',
    'vv',
    'pic.png',
    'vvv',
    '#000000',
    'EsAsZM5IAlC6P71mAAAD'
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
    19,
    '[]',
    '[{\"state\":2,\"id\":\"#8\"}]',
    '#FFFFFF',
    'fnc6a8iaqw',
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    '#000000',
    'zzz',
    'pic.png',
    'zzz',
    '#000000',
    'jOeY3Z2nyzGmG9L6AAAB'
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
    20,
    '[]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    '37s61j2xtr',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'bb',
    '/pic/1671557927711.jpg',
    'baqer2',
    '#000000',
    'mkj49kHHg2d8gzf9AAAC'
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
    21,
    '[]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    '148ikehcys',
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    '#000000',
    'xx',
    'pic.png',
    'zzz',
    '#000000',
    'W2jtGg0NKZlkUvh3AAAD'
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
    22,
    '[]',
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    '54usumcnoc',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'https://www.youtube.com/watch?v=7Qlm24ekm9Y',
    '/pic/1671557927711.jpg',
    'baqer2',
    '#000000',
    'RPRRpSNGbgggXG1aAAAV'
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
    23,
    '[]',
    '[]',
    '#FFFFFF',
    'bq38l6074t',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '#000000',
    'https://www.youtube.com/watch?v=F7K5xF7pt9k',
    '/pic/1671557927711.jpg',
    'baqer2',
    '#000000',
    'G5vt0qzYIteQbq7IAAAZ'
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
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671556972674'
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
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '*',
    '1671813495662'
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
    'زائر',
    'aa',
    'aa',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1672165707912'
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
    8,
    'عضو',
    'ssd1',
    'baqer',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671815000031'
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
    9,
    'محظور|زائر|جهاز',
    'aa',
    'aa',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1671563307901'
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
    10,
    'محظور|تسجيل|اي بي',
    'fff',
    'fff',
    '89.187.162.182',
    'SG',
    'Windows.10.cwm.aev.0w5.Firefox.bz6.hhk.7td',
    '*',
    '1671731078978'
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
    11,
    'عضو',
    'ssd1',
    'baqer2',
    '89.187.162.182',
    'SG',
    'Windows.10.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    '*',
    '1672341410042'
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
    12,
    'تسجيل|عضوية',
    'vvv',
    'vvv',
    '89.187.162.182',
    'SG',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '*',
    '1671818746997'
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
    13,
    'عضو',
    'vvv',
    'vvv',
    '89.187.162.182',
    'SG',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '*',
    '1671818755748'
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
    14,
    'تسجيل|عضوية',
    'zzz',
    'zzz',
    '89.187.162.182',
    'SG',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '*',
    '1671820612908'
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
    15,
    'عضو',
    'zzz',
    'zzz',
    '89.187.162.182',
    'SG',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '*',
    '1671824426328'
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
    16,
    'زائر',
    'SAM',
    'SAM',
    '89.187.162.182',
    'SG',
    'Windows.10.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    '*',
    '1672332763859'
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
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '830',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'aa',
    'aa'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    5,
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
    6,
    '6',
    'Windows.10.cwm.aev.0w5.Firefox.bz6.hhk.7td',
    '89.187.162.182',
    'fff',
    'fff'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    7,
    '6',
    'Windows.10.qg0.6jh.djl.Firefox.n8q.nsy.niv',
    '89.187.162.182',
    'fff',
    'fff'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    8,
    '6',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '89.187.162.182',
    'fff',
    'fff'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    9,
    '691',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '89.187.162.182',
    'aa',
    'aa'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    10,
    '1',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'baqer2',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    11,
    '7',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '89.187.162.182',
    'vvv',
    'vvv'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    12,
    '8',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    '89.187.162.182',
    'zzz',
    'zzz'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    13,
    '721',
    'Windows.10.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    14,
    '1',
    'Windows.10.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    '89.187.162.182',
    'baqer2',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    15,
    '1',
    'Android.6.0.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    '89.187.162.182',
    'baqer2',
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
    '2022-12-16 20:11:06',
    3,
    '',
    '',
    'D8D8A9A9C0',
    0,
    1,
    1,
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
    2,
    'تتت',
    'seohost',
    '',
    'qfi1d5gohm',
    '#2',
    'تتت',
    'room.png',
    10000000,
    5,
    'تتت',
    1,
    1,
    0,
    '',
    10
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
    'منم',
    'seohost',
    '',
    'k1h1nghdjy',
    '#2',
    'منم',
    'room.png',
    0,
    5,
    'من',
    1,
    1,
    0,
    '',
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
    '{\"siteScript\":\"1671731136384.undefined\",\"bg\":\"2A2E42\",\"buttons\":\"565699\",\"background\":\"FFFFFF\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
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
    'انشاء غرفه',
    'seohost',
    'seohost2022',
    'تتت',
    '89.187.162.182',
    '1671556489927'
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
    'seohost',
    'seohost',
    'الغرفة العامة',
    '89.187.162.182',
    '1671556513474'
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
    'انشاء غرفه',
    'seohost',
    'seohost2022',
    'منم',
    '89.187.162.182',
    '1671556958493'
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
    'باند',
    'النظام',
    'seohost2022',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    '1671556967134'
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
    'تعديل اعجابات',
    'baqer',
    'baqer',
    'منم',
    '89.187.162.182',
    '1671557089612'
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
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1671731136453'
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
    'فك حظر',
    'ssd1',
    'seohost2022',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    '1671731168448'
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
    12,
    'تفعيل تعليقات الجدار',
    'ssd1',
    'baqer',
    '',
    '89.187.162.182',
    '1671812571917'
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
    13,
    'الغاء تفعيل تعليقات الجدار',
    'ssd1',
    'baqer',
    '',
    '89.187.162.182',
    '1671812610299'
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
    14,
    'تفعيل تعليقات الجدار',
    'ssd1',
    'baqer',
    '',
    '89.187.162.182',
    '1671812610950'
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
    15,
    'تعديل اعجابات',
    'baqer',
    'fff',
    'الغرفة العامة',
    '89.187.162.182',
    '1671813538872'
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
    16,
    'تعديل اعجابات',
    'baqer',
    'aa',
    'الغرفة العامة',
    '89.187.162.182',
    '1671813887166'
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
    17,
    'تعديل اعجابات',
    'baqer2',
    'vvv',
    'الغرفة العامة',
    '89.187.162.182',
    '1671818772469'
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
    18,
    'تعديل اعجابات',
    'baqer2',
    'zzz',
    'الغرفة العامة',
    '89.187.162.182',
    '1671820637401'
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
    19,
    'تعديل اعجابات',
    'baqer2',
    'baqer2',
    'منم',
    '89.187.162.182',
    '1671984504785'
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
    20,
    'تعديل اعجابات',
    'baqer2',
    'baqer2',
    'منم',
    '89.187.162.182',
    '1671984645728'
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
    21,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1671984787823'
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
    22,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1671986947727'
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
    23,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1671991321820'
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
    24,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1672158611603'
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
    25,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1672158985084'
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
    26,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1672159168032'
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
    27,
    'تعديل اعجابات',
    'baqer2',
    'aa',
    'منم',
    '89.187.162.182',
    '1672165975695'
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
    28,
    'تعديل اعجابات',
    'baqer2',
    'SAM',
    'الغرفة العامة',
    '89.187.162.182',
    '1672332435120'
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
    25,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '/pic/1671557927711.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"TcoRh8girP3Vo45kAAAG\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1671807035213.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671807002.657,\"seen\":false}]',
    0,
    '1671807002.658'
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
    26,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '/pic/1671557927711.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"CmMaipBWxxz3hAuCAAAH\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1671808248048.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671808215.092,\"seen\":false}]',
    0,
    '1671808215.092'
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
    27,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '/pic/1671557927711.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"PM5uxtAYpf5ayGagAAAT\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1671809649344.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671809616.742,\"seen\":false}]',
    0,
    '1671809616.742'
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
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '/pic/1671557927711.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"PM5uxtAYpf5ayGagAAAT\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1671809801166.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1671809768.025,\"seen\":false}]',
    0,
    '1671809768.025'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    442,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'ssd1',
    '/pic/1671557927711.jpg',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    0,
    '1671807045273'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    443,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'ssd1',
    '/pic/1671557927711.jpg',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    2,
    '1671808256933'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    444,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'ssd1',
    '/pic/1671557927711.jpg',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    1,
    '1671808259943'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    445,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    1,
    '1671808446780'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    446,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'fff',
    'pic.png',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    0,
    '1671808526804'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    447,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'ssd1',
    '/pic/1671557927711.jpg',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    3,
    '1671809806706'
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
    4,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    5,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'like',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    6,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'comment',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    7,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'msg',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    8,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'like',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    9,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'comment',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    10,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    11,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    12,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    13,
    'yes22cf67drx0284ftpknrea7jx20dp',
    'msg',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    14,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'msg',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    15,
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'msg',
    'pic.png',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    16,
    'a1plvhk4noge6qk8tslcn0rz60uz4rj',
    'msg',
    'pic.png',
    'vvv'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    17,
    'a1plvhk4noge6qk8tslcn0rz60uz4rj',
    'like',
    'pic.png',
    'vvv'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    18,
    'a1plvhk4noge6qk8tslcn0rz60uz4rj',
    'comment',
    'pic.png',
    'vvv'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    19,
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    'msg',
    'pic.png',
    'zzz'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    20,
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    'like',
    'pic.png',
    'zzz'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    21,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    22,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'like',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    23,
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    'msg',
    'pic.png',
    'zzz'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    24,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    25,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'like',
    '/pic/1671557927711.jpg',
    'baqer2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    26,
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    'like',
    'pic.png',
    'zzz'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    27,
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    'msg',
    '/pic/1671557927711.jpg',
    'baqer2'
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
    8,
    '',
    '89.187.162.182',
    'Windows.10.j2g.roc.zp9.Chrome.nev.x5b.xc0',
    'kJEdG3z4pXFUyoNIAAAJ',
    'r3c0wly1sj7htdo35r4rzf8f60130re',
    '9x9n17n0jzlios22ldckyx',
    '(عضو جديد)',
    '/pic/1671557927711.jpg',
    'ispower',
    500002,
    'baqer2',
    'ssd1',
    'sha1$c2446b63$1$0d1212274491c75c7707b8ef20e5fb87a963da73',
    '6wstw17ogha2j0rclwksbzemf31jvfk2gn3hasrc0zx10pk7d88coepe76hfmwue77gvkpqyp7nocq2wh7bvmdeivn675fnskporetbi34spb8xiujsr9ugp7yx8ku0qdhcmtn7x8vlrsnx09e2k8xh85rjgsb0h9tgkp1br68pafd1el',
    0,
    0,
    1,
    '1672341437689',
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
    4,
    '',
    '89.187.162.182',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '_gb-a3V7EAApkSpsAAAM',
    '61vapfhq29vost011d2clkjfy6x3hnk',
    'wackeidz566wh418nxleev',
    '(عضو جديد)',
    '/pic/1671215674348.jpg',
    'Hide',
    10002000000,
    'seohost',
    'seohost2022',
    'sha1$e88c19ef$1$44d856cce29c1d7edb49a9d6aa50921cf7b4bb6f',
    '6ypomggcs5rvzbq0a24fxis00vp1d7rmzpc7vzpvqs9tbepa9xhs3cvt8zuikf8v4eusyzk1dfex5m6opdxobsg4ao67patvbrczjjrf8ivfxtcnyipuwhyip2ahmgvti0cw88n2k8ca83d047mzj8nu0qg2trlu3p2yqlnndqizv7kot',
    0,
    0,
    1,
    '1671557008908',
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
    NULL,
    '',
    '89.187.162.182',
    'Windows.10.qg0.6jh.djl.Firefox.n8q.nsy.niv',
    'alwU5xbny4QJhfzrAAAC',
    'u9ofduwndesezu4qasv13uh0vboyflh',
    'yfdtmg9c56pyxtdd94lnph',
    '(عضو جديد)',
    'pic.png',
    '',
    100000,
    'fff2',
    'fff',
    'sha1$5ab50fe2$1$65651dd73a2955291c4717ed7d7d6be2ac673c73',
    'noiwmukyprjdby3jl5cxkc38fi0pz5n09dwbbyxp8sype124bcwfvuc59z6snyifwcfekuucilgf427wiefmbdg7kqh6wyvz3mud9uoqw4zvew6jttxlvoiops55221xd8cha3kh1ee3pboucy7v00gp3b6ixzmpl2nt9ajfhaa7dz4kb',
    0,
    0,
    0,
    '1671808873884',
    '1671379758173'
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
    7,
    '#FFFFFF',
    '#000000',
    '#000000',
    NULL,
    '',
    '89.187.162.182',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    'EsAsZM5IAlC6P71mAAAD',
    'a1plvhk4noge6qk8tslcn0rz60uz4rj',
    'q6304hromqnmiv2d0jzwol',
    '(عضو جديد)',
    'pic.png',
    '',
    1000,
    'vvv',
    'vvv',
    'sha1$119c24ce$1$032800fe88f412a1460df27baf426bae6c8f9f8a',
    'fjz6l3r7ijppijc9xlm97uu49nvg4my7bnax1xb6pruj4qdjw678fnjwp4247ed0wenegazd1xk0emx4fso8h9p6lg7yusleyq2vg2nonitmd8gxfw2cztcao8w0n3ai79wtj0x8rv7f7aqsyccw57bahck5dkermr3surga9ex9hidrp',
    0,
    0,
    0,
    NULL,
    '1671818746930'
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
    8,
    '#FFFFFF',
    '#000000',
    '#000000',
    1,
    '',
    '89.187.162.182',
    'Windows.10.3im.j88.slh.Firefox.8xo.eji.ex0',
    'W2jtGg0NKZlkUvh3AAAD',
    '62yt6pvobmn5qadv6z8g9dbii73yp2b',
    'rthd5mlekmksy39r3pesb3',
    '(عضو جديد)',
    'pic.png',
    '',
    1000,
    'zzz',
    'zzz',
    'sha1$ea0515ff$1$e1d1037964d6779c9dbc4ce1704384f0597fe22d',
    'wfoa2wo2pemcfwxuenf9vkuqqkxxxtw02iwjswfu7qxyt8v6pzezmhwno7vofin3qrl0jvylnjfi61mav63ren58667v0c8jsd2m7ipr4kuvk0ep5fsa53ksahskig3rmuyi1f57yo82xc6f3x678p7tenol556zdxjzr156ryxcpwi7y',
    0,
    0,
    0,
    '1671826647486',
    '1671820612800'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
