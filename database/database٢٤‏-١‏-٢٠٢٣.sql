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
) ENGINE = MyISAM AUTO_INCREMENT = 30 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 12 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 19 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 33 DEFAULT CHARSET = utf8mb4;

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
) ENGINE = MyISAM AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4;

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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#ffffff',
    '2hnj9jlxqf',
    'm6z00iqxg3fi109o1tr9bjivhi80i80',
    '#000000',
    'dfas',
    'pic.png',
    'SAM',
    '#000000',
    'qnuzOIz-ppcYVb8JAAAN'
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
    '5cz7xfq965',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'sdf',
    '/pic/1674143657259.jpg',
    'مستر سهم',
    '#000000',
    'JWJ7WfCOXosuX3vFAAAH'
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
    '#ffffff',
    '4ihqqhlfiv',
    'neur0ac7iqk8ik35t2a941m045c8x3m',
    '#000000',
    'dads\n',
    'pic.png',
    'SAM',
    '#000000',
    'OCvi9hmDh1HzDSKkAAAG'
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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    'q6ea7ymqxv',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'ad',
    '/pic/1674143657259.jpg',
    'مستر سهم',
    '#000000',
    'UJxyrhlrWzlOEbkKAAAG'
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
    'xsujes2le4',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'xxv',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'pKr2bhrhhP_5dczlAAAO'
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
    '[]',
    '[]',
    '#FFFFFF',
    'ws6jgva1ki',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'fdsf\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'aj4wOJQUZKjwGrLnAAAE'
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
    '[]',
    '[]',
    '#FFFFFF',
    'hs9qox0loc',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'asds\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'aj4wOJQUZKjwGrLnAAAE'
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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    '6kty5546ms',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'sfsf\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    '_OMKT_LxJTlfE8iHAAAF'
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
    'j2vrsdl63a',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'af\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'f5BaXlHcCPnHxkQUAAAG'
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
    '[]',
    '[]',
    '#FFFFFF',
    'io1apgyq94',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'df\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'OFQLIINt9Ac9U2eTAAAH'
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
    '[]',
    '[]',
    '#FFFFFF',
    'af2cii6pk3',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'sdf\n',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'b494XH49rauD1sxnAAAI'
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
    '7zmmug596g',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'afafa',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'b494XH49rauD1sxnAAAI'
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
    '6mc6z7mrcd',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    ' <a href=/sendfile/1674407263658.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1674407263658.jpg</a>',
    '/pic/1674234564067.jpg',
    'مستر سهم',
    '#000000',
    'b494XH49rauD1sxnAAAI'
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
    'y1xybssswx',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'asdasd',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    '0Wt7kc2UMxs8St_yAAAO'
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
    '[]',
    '[]',
    '#FFFFFF',
    'rg7xgldwlx',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'daa',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    '0Wt7kc2UMxs8St_yAAAO'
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
    'dwk52bfuyu',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'dadsd',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'eUpg7AXhHxLfwS_9AAAP'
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
    'eswzp2k1zj',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'dsfsdf',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'czKiENBCUG8LDqP2AAAB'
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
    '[]',
    '[]',
    '#FFFFFF',
    '4zjas9yhwb',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    ' <a href=/sendfile/1674499833689.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1674499833689.jpg</a>',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'czKiENBCUG8LDqP2AAAB'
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
    '[]',
    '#FFFFFF',
    '5z9dv7j3bf',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'a',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'czKiENBCUG8LDqP2AAAB'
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
    '[]',
    '#FFFFFF',
    'v1ibp19826',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'g',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'SsT2u6SSKgqUv-awAAAB'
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
    '[]',
    '#FFFFFF',
    '79rpc1eg8z',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'add',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'SsT2u6SSKgqUv-awAAAB'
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
    '[]',
    '#FFFFFF',
    'dk3huilwpl',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'adas',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'SsT2u6SSKgqUv-awAAAB'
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
    '7hb0hkwc2a',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'd',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'SsT2u6SSKgqUv-awAAAB'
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
    24,
    '[]',
    '[]',
    '#FFFFFF',
    'vffyty5ezg',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    ' <a href=/sendfile/1674500306852.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1674500306852.jpg</a>',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    '1ayb-fAh6xfCJSFUAAAB'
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
    25,
    '[]',
    '[]',
    '#FFFFFF',
    '4zcas6feq4',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'aasd<br/> <a href=/sendfile/1674500315608.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1674500315608.jpg</a>',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    '1ayb-fAh6xfCJSFUAAAB'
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
    26,
    '[]',
    '[]',
    '#FFFFFF',
    'tpqeqqsksy',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'adasd',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    '1ayb-fAh6xfCJSFUAAAB'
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
    27,
    '[]',
    '[]',
    '#FFFFFF',
    'ntklpefhnv',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    ' <a href=/sendfile/1674500477446.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1674500477446.jpg</a><br/>asdad',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'D7r32dNvuXWCTOfTAAAB'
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
    28,
    '[]',
    '[]',
    '#FFFFFF',
    '13xcsz3l9m',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'asd\n',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'D7r32dNvuXWCTOfTAAAB'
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
    29,
    '[]',
    '[]',
    '#FFFFFF',
    'ozyqx21k2e',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '#000000',
    'asd\n',
    '/pic/1674499349843.jpg',
    'مستر سهم',
    '#000000',
    'KtijuYZ977Wbz5yFAAAC'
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
    '*',
    '1674064044904'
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
    'مستر سهم',
    '89.187.162.182',
    'SG',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '*',
    '1674501368854'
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
    'SAM',
    'SAM',
    '89.187.162.182',
    'SG',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '*',
    '1674330114831'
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
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'baqer',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '1',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'مستر سهم',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    3,
    '1',
    'Android.6.0.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'مستر سهم',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '594',
    'Windows.10.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    5,
    '417',
    'Android.6.0.n18.tu1.gku.Chrome.vny.6p1.ily',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    6,
    '1',
    'Windows.10.b96.itk.s3k.Chrome.gpt.3dj.6my',
    '89.187.162.182',
    'مستر سهم',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    7,
    '443',
    'Windows.10.b96.itk.s3k.Chrome.gpt.3dj.6my',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    8,
    '532',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    9,
    '1',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '89.187.162.182',
    'مستر سهم',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    10,
    '1',
    'Android.8.0.0.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '89.187.162.182',
    'مستر سهم',
    'ssd1'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    11,
    '1',
    'iOS.13.2.3.ffw.03h.f6e.Mobile Safari.nlq.onl.s12',
    '89.187.162.182',
    'مستر سهم',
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
    '2023-01-17 22:33:29',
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

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: settings
# ------------------------------------------------------------

INSERT INTO
  `settings` (`id`, `site`, `dro3`, `emo`, `sico`)
VALUES
  (
    1,
    '{\"siteScript\":\"1674327641509.undefined\",\"bg\":\"10395C\",\"buttons\":\"13426A\",\"background\":\"FCFCFC\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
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
    '1673984071160'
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
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1674066347593'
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
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1674066380374'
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
    'إعدادت الموقع',
    'ssd1',
    'حفظ',
    '',
    '89.187.162.182',
    '1674148663272'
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
    'مستر سهم',
    'SAM',
    'الغرفة العامة',
    '89.187.162.182',
    '1674150604494'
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
    'مستر سهم',
    'SAM',
    'الغرفة العامة',
    '89.187.162.182',
    '1674155104761'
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
    'مستر سهم',
    'مستر سهم',
    'الغرفة العامة',
    '89.187.162.182',
    '1674161251254'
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
    'تعديل اعجابات',
    'مستر سهم',
    'مستر سهم',
    'الغرفة العامة',
    '89.187.162.182',
    '1674161965795'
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
    'مستر سهم',
    'SAM',
    'الغرفة العامة',
    '89.187.162.182',
    '1674228010877'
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
    'مستر سهم',
    'ssd1',
    'الغرفة العامة',
    '89.187.162.182',
    '1674325754457'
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
    '1674327641569'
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
    'تعديل اعجابات',
    'مستر سهم',
    'SAM',
    'الغرفة العامة',
    '89.187.162.182',
    '1674329650958'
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
    'باند',
    'النظام',
    'SAM',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '89.187.162.182',
    '1674329722148'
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
    'فك حظر',
    'ssd1',
    'SAM',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    '89.187.162.182',
    '1674329732938'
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
    'تعديل غرفه',
    'مستر سهم',
    'ssd1',
    'الغرفة العامة',
    '89.187.162.182',
    '1674403800011'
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
    'تفعيل تعليقات الجدار',
    'ssd1',
    'مستر سهم',
    '',
    '89.187.162.182',
    '1674406355221'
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
    'تعديل غرفه',
    'مستر سهم',
    'ssd1',
    'الغرفة العامة',
    '89.187.162.182',
    '1674407370247'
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
    'تعديل غرفه',
    'مستر سهم',
    'ssd1',
    'الغرفة العامة',
    '89.187.162.182',
    '1674407576890'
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
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '/pic/1674143657259.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"BnrQNtZO0eH80QbdAAAF\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1674162716727.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1674162683.01,\"seen\":false}]',
    0,
    '1674162683.01'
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
    2,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    '/pic/1674143657259.jpg',
    'ssd1',
    ' ',
    '',
    '[{\"itid\":\"BnrQNtZO0eH80QbdAAAF\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1674162740437.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1674162705.705,\"seen\":false}]',
    0,
    '1674162705.705'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    1,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'ssd1',
    '/pic/1674143657259.jpg',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    0,
    '1674162721450'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    2,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'ssd1',
    '/pic/1674143657259.jpg',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    1,
    '1674162743290'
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
    'm6z00iqxg3fi109o1tr9bjivhi80i80',
    'msg',
    'pic.png',
    'SAM'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    2,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    3,
    'neur0ac7iqk8ik35t2a941m045c8x3m',
    'msg',
    'pic.png',
    'SAM'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    4,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    5,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'like',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    6,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    7,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'like',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    8,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    9,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    10,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    11,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'like',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    12,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    13,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    14,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    15,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    16,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    17,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    18,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    19,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    20,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    21,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    22,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    23,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    24,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    25,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    26,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    27,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    28,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    29,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    30,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    31,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    32,
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'msg',
    '/pic/1674499349843.jpg',
    'مستر سهم'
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
    20,
    '',
    '89.187.162.182',
    'Windows.10.ffw.03h.f6e.Chrome.nlq.onl.s12',
    'Bregp2POcc8J0FPSAAAF',
    'hboylpobfphypaq3lfzb7ztvp6itttc',
    'dqkjzlhz165w1japo8ajiv',
    'ffff',
    '/pic/1674499349843.jpg',
    '/pic/1674234522942.jpg',
    'ispower',
    321323,
    'مستر سهم',
    'ssd1',
    'sha1$da55f3c6$1$baa84b8a836bc00367e7fdbe3bb8f548f4666db9',
    'pwwollskg5xul4cqbb4yf8eop991fhx4s3i227qu0bu7t7spz9sh05ix6yhcxxmwtjl5qdhy00gesegh585sz2mestl2ljcmopucc39t5vqsn928fvhc9smaid1b6tudwrq2lj50jmbyatby1k15laz3qitge5452ftgr9zfrwdgcwezx',
    'eHGrIrfNYmI',
    0,
    0,
    1,
    '1674501377575',
    '1673984009020'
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
    '192.168.1.1',
    '',
    '',
    'wec5k5z5a4cecxjv340m1l83792iism',
    '9t3vgkvt672dcp619s20yf',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    0,
    'seohost',
    'seohost2022',
    'sha1$95499208$1$a075a653eec6fad8768da1cac3bb2bbd78756402',
    'bs47yvycquojxg3vng5j1gfrcz1smubzbrnv4b4o3qb4af1qdjwxox9nptk1gp67knnpnbrreuxbnx7qx48lqneqwq1vytgml3589quck7jy2tz6enpq2kvir29mno5celf0pumfqzes9v0ilkeeish39rukeyf22ayu5nmryvya5lf2t',
    '',
    0,
    0,
    1,
    NULL,
    '1673984009020'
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
    '0ow8ltxujxvdj95n518fitk6fi23n0o',
    'rxheaf4m36lntqzsedrtby',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster11',
    'chatmaster11',
    'sha1$91fb0357$1$f137c338d5fcfedda9f3f9f714530849aa0ed845',
    'jw9xgyxvgitjv9oxrkzezib2604mtrlz8y1q8no92g8cazv2b4famw1oenrz5qpwegbbrtmh9izhsaybhaaba6ft1qxzlji2w9k0txvspz08bqaxmjfefcd00ngiwym7ut3x2w24557anydjccui9hy1nux6lrbwobwf3gst5wst001gn',
    '',
    0,
    0,
    1,
    NULL,
    '1673984009020'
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
    'nxt3i0rgqecdxh6xn0d4glvwepqqqp4',
    'dq4e611hvb0g8lwk8ibpx4',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$52d55094$1$5a7650f140d1d5815fd95d1902193c3b9b654371',
    'd1pri9wh2q8gnp51ki7tn5dmbawnwwj8bql79ck3ez14ugntcox9k6wi09c01ngnse9n9xq0r59d4fzkjj0xom7aqqxo6x808f6z7jp4h5feqc7sl304z0kbzj7qtu6ahrg0pyj5q8jb90je8rk9bv0esvtz8hi8l0b1tkgylng12wxhg',
    '',
    0,
    0,
    1,
    NULL,
    '1673984009020'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
