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
) ENGINE = MyISAM AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 22 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 13 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 17 DEFAULT CHARSET = utf8;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = MyISAM AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 47 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 40 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 18 DEFAULT CHARSET = utf8;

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
) ENGINE = MyISAM AUTO_INCREMENT = 30 DEFAULT CHARSET = utf8;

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
    'bjt6l1zbgp',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    's1\n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    '2sgJ9pm1WQ_IsheBAAAI'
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
    'hub6mc575i',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'كيف الحال \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    '2sgJ9pm1WQ_IsheBAAAI'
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
    '[{\"state\":2,\"id\":\"#1\"}]',
    '#FFFFFF',
    'k5g8t8yeio',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'منورين \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    '2sgJ9pm1WQ_IsheBAAAI'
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
    'mh5e1s3gp9',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    ' <a href=/sendfile/1702667255259.MOV target=\"_blank\"  class=\"uplink\">/sendfile/1702667255259.MOV</a>',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    '2sgJ9pm1WQ_IsheBAAAI'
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
    '[{\"state\":2,\"id\":\"#467\"}]',
    '#FFFFFF',
    'p48brp36n4',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    '<div class\'ssss\' style=\'padding: 0px;width: 100%;color: rgb(0, 0, 0);border: 1px solid #ddd !important;border-radius: 19px !important;background: #f3f3f3 !important;padding: 10px !important;text-align: center;\'><a href=/sendfile/1702667268914.mp4 target=\"_blank\"  class=\"uplink\">/sendfile/1702667268914.mp4</a><br/>يارمحبا بكم </div>',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    '2sgJ9pm1WQ_IsheBAAAI'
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
    'borabj84hi',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'https://youtu.be/b3unvqHR9m8?si=SL0qdWCCekgG6MqO\n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'BTEFMvgQpAu8azaJAAAJ'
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
    '8bbohtyx3x',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'https://youtu.be/b3unvqHR9m8?si=ZvXopZ5khjSjiaYG\n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'BTEFMvgQpAu8azaJAAAJ'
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
    'fgsy8mvzgi',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'b3unvqHR9m8?si=SL0qdWCCekgG6MqO\n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'BTEFMvgQpAu8azaJAAAJ'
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
    '[{\"state\":2,\"id\":\"#467\"}]',
    '#FFFFFF',
    'vdua4y4hye',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'https://www.youtube.com/watch?v=b3unvqHR9m8',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'BTEFMvgQpAu8azaJAAAJ'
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
    '#ffffff',
    'dq67312guc',
    'l2wrl16x634miqt9d23n4j5oxidx46f',
    '#000000',
    'igh f; \\\n',
    'pic.png',
    'SAM2',
    '#000000',
    'o8L6xC302PsiXm3DAAAE'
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
    '1aq6w3iu0e',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'igh f; \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    'h3t576jcr2',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'هلا بك \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    'xdepvnn85w',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'شخبار \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    'ocrmmzktm4',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'شخبار \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    'j7rz9wbw7t',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'شخبارك \n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    '21w97yop67',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    '#000000',
    'ه1\n',
    '/pic/1702666938342.jpg',
    'shm',
    '#000000',
    'va_uVZOsBkyRIW7WAAAC'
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
    '[{\"state\":2,\"id\":\"#482\"}]',
    '#ffffff',
    'xl08gfzvfx',
    'ad8ymv67hn0ksug4un34gaijhl95t5n',
    '#000000',
    'هلا بكم \n',
    'pic.png',
    'SAM3',
    '#000000',
    'M2kbxjy3aIgvG83EAAAH'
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
    '[{\"state\":2,\"id\":\"#600\"}]',
    '#ffffff',
    'whe7i5lvz6',
    'fskv47drxoys7bm5h11f75pv32ji9o4',
    '#000000',
    'مرحبا بكم \n',
    'pic.png',
    'SAM4',
    '#000000',
    'ecGDF5CkqScOa9QOAAAI'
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
    '#ffffff',
    '63oh2jorz9',
    'fskv47drxoys7bm5h11f75pv32ji9o4',
    '#000000',
    'https://www.youtube.com/watch?v=g25BlxQr9Vk',
    'pic.png',
    'SAM4',
    '#000000',
    'ecGDF5CkqScOa9QOAAAI'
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
    '[{\"bid\":\"b4352bt2oj\",\"pic\":\"pic.png\",\"topic\":\"chatmaster11\",\"pccus\":\"كلام حلو\"}]',
    '[{\"state\":2,\"id\":\"#3\"}]',
    '#FFFFFF',
    'b4352bt2oj',
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    '#000000',
    'اشعار \n',
    'pic.png',
    'chatmaster11',
    '#000000',
    '4tCBsl1i4XhZW-fxAAAB'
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
    '[{\"state\":2,\"id\":\"#3\"}]',
    '#FFFFFF',
    'arkayczs7w',
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    '#000000',
    'https://www.youtube.com/watch?v=enFeM1NXonA',
    'pic.png',
    'chatmaster11',
    '#000000',
    '4tCBsl1i4XhZW-fxAAAB'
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

INSERT INTO
  `cuts` (`id`, `text1`, `text2`)
VALUES
  (1, 'س1', 'السلام عليكم ورحمة الله وبركاتة ');
INSERT INTO
  `cuts` (`id`, `text1`, `text2`)
VALUES
  (2, 'س2', 'وعليكم السلام ورحمة الله وبركاتة ');
INSERT INTO
  `cuts` (`id`, `text1`, `text2`)
VALUES
  (3, 'ه1', 'هههههههههههههههههههههخحححح');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: histletter
# ------------------------------------------------------------

INSERT INTO
  `histletter` (`id`, `ip`, `msg`, `topic`, `v`)
VALUES
  (1, '89.187.162.182', 'هاتي صورة ', 'ياسمين', 'صورة');
INSERT INTO
  `histletter` (`id`, `ip`, `msg`, `topic`, `v`)
VALUES
  (2, '89.187.162.182', 'زب', 'ياسمين', 'زب');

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
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '*',
    '1703271984533'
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
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '*',
    '1715803881498'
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
    NULL,
    'Windows.10.5yr.w4t.5ag.Firefox.b0x.v31.pfq',
    '*',
    '1702671788081'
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
    'mohammed',
    'mohammed',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1702666016247'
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
    'chatmaster',
    'chatmaster',
    '89.187.162.182',
    'SG',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '*',
    '1702666269952'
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
    'SAM',
    'SAM',
    '89.187.162.182',
    NULL,
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '*',
    '1703276382710'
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
    'زائر',
    'SAM2',
    'SAM2',
    '89.187.162.182',
    NULL,
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '*',
    '1703272089829'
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
    'زائر',
    'SAM3',
    'SAM3',
    '89.187.162.182',
    NULL,
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '*',
    '1703272520797'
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
    'زائر',
    'SAM4',
    'SAM4',
    '89.187.162.182',
    NULL,
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '*',
    '1703272861046'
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
    'محظور|زائر|جهاز',
    'ياسمين',
    'ياسمين',
    '89.187.162.182',
    NULL,
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '*',
    '1715803912945'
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
    'زائر',
    'ياسمين',
    'ياسمين',
    '89.187.162.182',
    NULL,
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '*',
    '1715804193643'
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
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    4,
    '820',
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
    '4',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'chatmaster',
    'chatmaster'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    6,
    '1',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '89.187.162.182',
    'shm',
    'mohammed'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    7,
    '678',
    'Windows.10.5yr.w4t.5ag.Firefox.b0x.v31.pfq',
    '89.187.162.182',
    'aa',
    'aa'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    8,
    '3',
    'Windows.10.5yr.w4t.5ag.Firefox.b0x.v31.pfq',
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
    'Windows.10.bzy.77o.zw5.Firefox.czs.xnb.gn0',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    10,
    '711',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '89.187.162.182',
    'SAM',
    'SAM'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    11,
    '508',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '89.187.162.182',
    'SAM2',
    'SAM2'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    12,
    '1',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '89.187.162.182',
    'shm',
    'mohammed'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    13,
    '878',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '89.187.162.182',
    'SAM3',
    'SAM3'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    14,
    '510',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    '89.187.162.182',
    'SAM4',
    'SAM4'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    15,
    '3',
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    16,
    '427',
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '89.187.162.182',
    'ياسمين',
    'ياسمين'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: notext
# ------------------------------------------------------------

INSERT INTO
  `notext` (`id`, `type`, `path`, `v`)
VALUES
  (2, 'إضافة كلمة مراقبه الى الفلتر', 'wmsgs', 'صورة');
INSERT INTO
  `notext` (`id`, `type`, `path`, `v`)
VALUES
  (3, 'إضافة كلمة ممنوعه الى الفلتر', 'bmsgs', 'زب');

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
    1,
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
    'picroom/1702667092940.jpg',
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
    'صوتي',
    'shm',
    '',
    'm4iw8c7o4g',
    '#1',
    'صوتي',
    'picroom/1702667808992.jpg',
    0,
    5,
    'مرحبا بكم في الروم الصوتي',
    1,
    1,
    0,
    '#D8D',
    20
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
    'روم العشاق بين شخصين ',
    'chatmaster11',
    '123',
    'qt5wtcl2bb',
    '#3',
    'شخصين ',
    'room.png',
    0,
    5,
    'اهلا وسهلا بك في بيت الحب',
    1,
    0,
    1,
    '',
    2
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: settings
# ------------------------------------------------------------

INSERT INTO
  `settings` (`id`, `site`, `dro3`, `them`, `cover`, `emo`, `sico`)
VALUES
  (
    1,
    '{\"siteScript\":\"1702667469808.undefined\",\"bg\":\"1E3078\",\"buttons\":\"0E35B3\",\"background\":\"FFFFFF\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}',
    '[\"1604251747557.gif\",\"1604251846871.gif\"]',
    '[\"1604251846871.gif\",\"1702667532486.jpg\",\"1702667540146.gif\"]',
    '[\"1604251846871.gif\",\"1702667547130.gif\"]',
    '[\"1604249548786.gif\"]',
    '[\"1604252172995.gif\"]'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: site
# ------------------------------------------------------------

INSERT INTO
  `site` (`id`, `banner`, `host`, `ids`, `logo`)
VALUES
  (
    1,
    '1715805328054.jpg',
    'localhost',
    1,
    '1702667520893.jpg'
  );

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
    'تعديل غرفه',
    'shm',
    'mohammed',
    'الغرفة العامة',
    '89.187.162.182',
    '1702667097626'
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
    'تفعيل تعليقات الجدار',
    'mohammed',
    'shm',
    '',
    '89.187.162.182',
    '1702667374720'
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
    'تفعيل البنر',
    'mohammed',
    'shm',
    '',
    '89.187.162.182',
    '1702667384713'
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
    'mohammed',
    'حفظ',
    '',
    '89.187.162.182',
    '1702667469844'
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
    'إظافة ثيم',
    'shm',
    'mohammed',
    '',
    '89.187.162.182',
    '1702667533036'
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
    'إظافة ثيم',
    'shm',
    'mohammed',
    '',
    '89.187.162.182',
    '1702667540600'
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
    'إظافة  اطار للصورة',
    'shm',
    'mohammed',
    '',
    '89.187.162.182',
    '1702667547252'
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
    'انشاء غرفه',
    'shm',
    'mohammed',
    'صوتي',
    '89.187.162.182',
    '1702667813567'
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
    'تعديل اعجابات',
    'shm',
    'aa',
    'صوتي',
    '89.187.162.182',
    '1702671171725'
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
    'chatmaster11',
    'aa',
    'الغرفة العامة',
    '89.187.162.182',
    '1702671990243'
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
    'تعديل اعجابات',
    'chatmaster11',
    'chatmaster11',
    'صوتي',
    '89.187.162.182',
    '1702672093316'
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
    'تعديل اعجابات',
    'chatmaster11',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1702673635225'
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
    'chatmaster11',
    'SAM2',
    'صوتي',
    '89.187.162.182',
    '1702673794627'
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
    'shm',
    'SAM2',
    'الغرفة العامة',
    '89.187.162.182',
    '1703272115546'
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
    'shm',
    'mohammed',
    'صوتي',
    '89.187.162.182',
    '1703272294188'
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
    'shm',
    'SAM3',
    'صوتي',
    '89.187.162.182',
    '1703272669821'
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
    'shm',
    'SAM4',
    'صوتي',
    '89.187.162.182',
    '1703272876702'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703274529690'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703275258214'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703275459446'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703275556963'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703275758181'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703275839059'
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
    'shm',
    'SAM',
    'صوتي',
    '89.187.162.182',
    '1703276393043'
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
    'تعديل غرفه',
    'chatmaster11',
    'chatmaster11',
    'صوتي',
    '89.187.162.182',
    '1715803604652'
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
    'باند',
    'النظام',
    'chatmaster11',
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '89.187.162.182',
    '1715803849591'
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
    29,
    'فك حظر',
    'chatmaster11',
    'chatmaster11',
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    '89.187.162.182',
    '1715803932252'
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
    30,
    'تعديل اعجابات',
    'chatmaster11',
    'ياسمين',
    'الغرفة العامة',
    '89.187.162.182',
    '1715804000789'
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
    31,
    'انشاء غرفه',
    'chatmaster11',
    'chatmaster11',
    'شخصين ',
    '89.187.162.182',
    '1715804145293'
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
    32,
    'طرد',
    'chatmaster11',
    'ياسمين',
    'الغرفة العامة',
    '89.187.162.182',
    '1715804186127'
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
    33,
    'اسكات',
    'chatmaster11',
    'ياسمين',
    '',
    '89.187.162.182',
    '1715804210251'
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
    34,
    'الغاء اسكات',
    'chatmaster11',
    'ياسمين',
    '',
    '89.187.162.182',
    '1715804240794'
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
    35,
    'تعديل اعجابات',
    'chatmaster11',
    'ياسمين',
    'الغرفة العامة',
    '89.187.162.182',
    '1715804259963'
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
    36,
    'تعديل حاله',
    'chatmaster11',
    'ياسمين',
    '',
    '89.187.162.182',
    '1715804271893'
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
    37,
    'تعديل غرفه',
    'chatmaster11',
    'chatmaster11',
    'شخصين ',
    '89.187.162.182',
    '1715804324904'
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
    38,
    'طرد من الغرفة',
    'chatmaster11',
    'ياسمين',
    'شخصين ',
    '89.187.162.182',
    '1715804501655'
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
    39,
    'نقل إلى غرفة',
    'chatmaster11',
    'ياسمين',
    'الغرفة العامة',
    '89.187.162.182',
    '1715804742019'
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
    40,
    'إظافة فلتر',
    'chatmaster11',
    'صورة',
    '',
    '89.187.162.182',
    '1715805056656'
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
    41,
    'مسح فلتر',
    'chatmaster11',
    'صورة',
    '',
    '89.187.162.182',
    '1715805065335'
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
    42,
    'إظافة فلتر',
    'chatmaster11',
    'صورة',
    '',
    '89.187.162.182',
    '1715805079431'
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
    43,
    'إظافة فلتر',
    'chatmaster11',
    'زب',
    '',
    '89.187.162.182',
    '1715805113354'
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
    44,
    'إظافة إختصار',
    'chatmaster11',
    'س1',
    '',
    '89.187.162.182',
    '1715805182021'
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
    45,
    'إظافة إختصار',
    'chatmaster11',
    'س2',
    '',
    '89.187.162.182',
    '1715805204814'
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
    46,
    'إظافة إختصار',
    'chatmaster11',
    'ه1',
    '',
    '89.187.162.182',
    '1715805232706'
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
    37,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"2pxw85a80v7hroe2pn63\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1702666536166.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1702666501.302,\"seen\":false}]',
    0,
    '1702666501.302'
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
    39,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'pic.png',
    'chatmaster11',
    ' ',
    '',
    '[{\"itid\":\"c4e23mofwej0kqbvqsws\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1715803766391.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1715803731.952,\"seen\":false}]',
    0,
    '1715803731.952'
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
    36,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'pic.png',
    'shm',
    ' ',
    '',
    '[{\"itid\":\"vakmkvw8cyot67kk6q5x\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1702666446350.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1702666412.54,\"seen\":false}]',
    0,
    '1702666412.54'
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
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    14,
    'fnb6s10gqtkj93v6xs82yrj0revycy5',
    'aa',
    'pic.png',
    'fnb6s10gqtkj93v6xs82yrj0revycy5',
    0,
    '1702669420016'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    15,
    '3j5f6dctgykhifbp2vem9it3a98z16b',
    'aa',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    1,
    '1702672181890'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    16,
    'l2wrl16x634miqt9d23n4j5oxidx46f',
    'SAM2',
    'pic.png',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    1,
    '1703272621690'
  );
INSERT INTO
  `storieview` (`id`, `sid`, `topic`, `photo`, `idsto`, `item`, `time`)
VALUES
  (
    17,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'chatmaster11',
    'pic.png',
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    0,
    '1715803786805'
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
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    2,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    3,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    4,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    5,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    6,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'like',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    7,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    8,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    9,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    10,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    11,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'like',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    12,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'like',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    13,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'like',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    14,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'like',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    15,
    'l2wrl16x634miqt9d23n4j5oxidx46f',
    'msg',
    'pic.png',
    'SAM2'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    16,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    17,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    18,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    19,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    20,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    21,
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'msg',
    '/pic/1702666938342.jpg',
    'shm'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    22,
    'ad8ymv67hn0ksug4un34gaijhl95t5n',
    'msg',
    'pic.png',
    'SAM3'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    23,
    'fskv47drxoys7bm5h11f75pv32ji9o4',
    'msg',
    'pic.png',
    'SAM4'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    24,
    'fskv47drxoys7bm5h11f75pv32ji9o4',
    'msg',
    'pic.png',
    'SAM4'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    25,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'msg',
    'pic.png',
    'chatmaster11'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    26,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'like',
    'pic.png',
    'chatmaster11'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    27,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'comment',
    'pic.png',
    'chatmaster11'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    28,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'msg',
    'pic.png',
    'chatmaster11'
  );
INSERT INTO
  `top10wall` (`id`, `uid`, `otype`, `pic`, `topic`)
VALUES
  (
    29,
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'like',
    'pic.png',
    'chatmaster11'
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
    15,
    '',
    '89.187.162.182',
    'Windows.10.21x.c22.fjq.Chrome.yct.1cf.46k',
    'va_uVZOsBkyRIW7WAAAC',
    'r7ood3gcdmqp9gz4u7mnf3brivg1nyn',
    'siyew60c633hlnj2o1bbge',
    '(عضو جديد)',
    '/pic/1702666938342.jpg',
    '/pic2/1702666945960.gif',
    'ispower',
    100002,
    'shm',
    'mohammed',
    'sha1$a14062cc$1$e2130fb14a04b537c1804a3c8dd6d50bded8a553',
    '541er6xybcphdepzydrobzg5ftq367v16s6uk97pcyrlr831p6rx4guj1sieo7urk42x69i8477zaqzfzh3t9es7gnt4wpzbvl4gbdkxu8gc1lkt36j219b70bz67sccj87h6dcdoevglkebsfn9icq5v6dowd7z9ugx1q5poe6mpuy0x',
    'b3unvqHR9m8?si=SL0qdWCCekgG6MqO',
    '/them/1702667532486.jpg',
    '/cover/1702667547130.gif',
    0,
    0,
    1,
    '1703276462329',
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
    2,
    '',
    '89.187.162.182',
    'Windows.10.q18.y8f.bua.Chrome.qs7.yqe.zpm',
    'kZajGJafWvYDK63ZAAAC',
    'rm9okv2dujghgx2yjgy2a7wckcmnrl5',
    'aoh5w5iqjembph5vepikka',
    '(عضو جديد)',
    '/pic/1715804616087.jpg',
    '/pic2/1715804639582.jpg',
    'chatmaster',
    100000,
    'chatmaster11',
    'chatmaster11',
    'sha1$c457ba3e$1$90737df9cedb48a7be1ed0fecc84f20cb4ce41c4',
    'ce2ljg5itpxqzlhuimcark6sh9w3xzbvzzb8pfeks6uhwhcsta65lruhy57f1j49b05bhs5qk2qipwhc1hs81l9cuur5upbm268zrpa22lhk6tr8guyibd5pvb3nrmugglvaw1ujnovb037bj14cp8vea7jaj0k8gw9uosbsxebwd96m2',
    '',
    '/them/1702667532486.jpg',
    '',
    0,
    0,
    1,
    '1715803849639',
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
    '89.187.162.182',
    'Windows.10.2rb.e0o.6sx.Chrome.wwu.1m0.w5e',
    '8_uoQGemSoqAfadgAAAC',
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
    'zs2572eftcahywtxbzma9mp88czmo9f2j2gqgvu4eiupwtzzsgmulk18lrmv4spl29m45vn8g360u33idrcee77i6xytn22ie6a190ztb8x8i7migzmq5iqmq0y181noba5xkbj6tmzbdcpd8108xmhr401fsjfsphq7n55tkfdr4sjgs',
    '',
    '',
    '',
    0,
    0,
    1,
    '1702666274090',
    '1688585609397'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
