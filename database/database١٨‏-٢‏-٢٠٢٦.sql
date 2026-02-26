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
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
  `msg` text DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `ucol` varchar(255) DEFAULT NULL,
  `uid` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 22 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
  `stat` int(11) DEFAULT 0,
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`idreg`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) DEFAULT '',
  `browsers` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: cuts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) DEFAULT NULL,
  `text2` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: hosts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `hosts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) DEFAULT NULL,
  `setting` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
  `time` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: owner
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `owner` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bars` tinyint(1) DEFAULT 1,
  `Vpn` tinyint(1) DEFAULT 0,
  `Gust` text DEFAULT NULL,
  `datafinish` datetime DEFAULT current_timestamp(),
  `MaxRep` int(11) DEFAULT 3,
  `Tv` text DEFAULT NULL,
  `Vistor` text DEFAULT NULL,
  `room` varchar(255) DEFAULT NULL,
  `isbanner` tinyint(1) DEFAULT 0,
  `rc` tinyint(1) DEFAULT 0,
  `cooment` tinyint(1) DEFAULT 0,
  `offline` tinyint(1) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: powers
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `powers` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
  `rmli` int(11) DEFAULT 0,
  `mic` int(11) DEFAULT 0,
  `welcome` varchar(255) DEFAULT NULL,
  `broadcast` tinyint(1) DEFAULT 0,
  `deleted` tinyint(1) DEFAULT 0,
  `needpass` tinyint(1) DEFAULT 0,
  `color` varchar(255) DEFAULT '#000000',
  `max` int(11) DEFAULT 0,
  PRIMARY KEY (`idroom`)
) ENGINE = InnoDB AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: settings
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `site` text DEFAULT NULL,
  `dro3` text DEFAULT NULL,
  `them` text DEFAULT NULL,
  `cover` text DEFAULT NULL,
  `emo` text DEFAULT NULL,
  `sico` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB AUTO_INCREMENT = 8 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
  `seen` tinyint(1) DEFAULT 0,
  `currentPreview` varchar(2000) DEFAULT '[]',
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: storieview
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `storieview` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  `photo` varchar(255) DEFAULT '',
  `idsto` varchar(255) DEFAULT '',
  `item` int(11) DEFAULT 0,
  `time` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: users
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `users` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `bg` varchar(255) DEFAULT '#FFFFFF',
  `mcol` varchar(255) DEFAULT '#000000',
  `ucol` varchar(255) DEFAULT '#000000',
  `evaluation` int(11) DEFAULT 0,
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
  `rep` bigint(20) DEFAULT 0,
  `topic` varchar(255) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `youtub` varchar(255) DEFAULT '',
  `them` varchar(255) DEFAULT '',
  `cover` varchar(255) DEFAULT '',
  `loginG` tinyint(1) DEFAULT 0,
  `muted` tinyint(1) DEFAULT 0,
  `documentationc` int(11) DEFAULT 0,
  `lastssen` text DEFAULT NULL,
  `joinuser` text DEFAULT NULL,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE = InnoDB AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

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
    'chatmaster11',
    'chatmaster11',
    '89.187.162.182',
    'SG',
    'Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn',
    '*',
    '1770937745993'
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
    'ffff',
    'ffff',
    '89.187.162.182',
    NULL,
    'Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn',
    '*',
    '1770925968805'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: names
# ------------------------------------------------------------

INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    1,
    '3',
    'Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn',
    '89.187.162.182',
    'chatmaster11',
    'chatmaster11'
  );
INSERT INTO
  `names` (`id`, `iduser`, `fp`, `ip`, `topic`, `username`)
VALUES
  (
    2,
    '867',
    'Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn',
    '89.187.162.182',
    'ffff',
    'ffff'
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
    '2026-02-12 21:33:42',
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
    1,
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
    'انشاء غرفه',
    'chatmaster11',
    'chatmaster11',
    'الغرفة الصوتية ',
    '89.187.162.182',
    '1770921373462'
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
    'chatmaster11',
    'chatmaster11',
    'الغرفة الصوتية ',
    '89.187.162.182',
    '1770921454218'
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
    'chatmaster11',
    'ffff',
    'الغرفة الصوتية ',
    '89.187.162.182',
    '1770922417803'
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
    'chatmaster11',
    'ffff',
    'الغرفة الصوتية ',
    '89.187.162.182',
    '1770925336780'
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
    'chatmaster11',
    'ffff',
    'الغرفة الصوتية ',
    '89.187.162.182',
    '1770926009638'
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
    'مسح رسالة عامة',
    'chatmaster11',
    'chatmaster11',
    NULL,
    '89.187.162.182',
    '1770933274318'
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
    'تعديل غرفه',
    'chatmaster11',
    'chatmaster11',
    'الغرفة العامة',
    '89.187.162.182',
    '1770937771590'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storie
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: storieview
# ------------------------------------------------------------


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
    '192.168.1.1',
    '',
    '',
    '3uhvknmyc0e24ub1e1vx1jzydy1lx1o',
    'umiocrghb8j1ahoopsnup0',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'ispower',
    0,
    'mohammed',
    'mohammed',
    'sha1$8dbd9a6e$1$8792a5f15fab9a595b50df4a10df847e0f38193b',
    'rboi8miifqmhcofjt5ols41gtmj3j5nk4lbnwobwk8w4zo0co67ccxoevqa2i1fzyp9bkthvr1cv8q3zklsb74rrihinzh7ghwdq0frf08y65iggwb97exhl8wij8jvz2gjmvjlnme12dl5hb4tkcwtndnavne666b09luo7k50n7kyjc',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1770921222402'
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
    'cw1oiusstazbnxlducgkga2p0s9kaxx',
    'ieboh98zo2e30f28q5bbt9',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'Hide',
    0,
    'seohost',
    'safari2023',
    'sha1$09497716$1$c124e50198f47e2f083b500683719e09b5d50aa3',
    'flxtqle93u951u5vgjyg11di4acrfgidvmni92bvji1g3wmzqr1e2uld7k6eb0xl98cq5qj6mt5sli0v5g6aa6f4z2ryk2dkkh94wgurr6ew1v7cwzx2qcoslv1stjjwu29w6nbkwbrh764hltjvexv6gldvq64e33ifrcwtlwajqoxjj',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1770921222402'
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
    NULL,
    '',
    '89.187.162.182',
    'Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn',
    '4Z4kFO4X9CMoRtyKAAAE',
    '11pqe6uderniz6xea7gghvte5fgdeyl',
    'zpjd59z9l132jcdhl0m1bh',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    500002,
    'chatmaster11',
    'chatmaster11',
    'sha1$13b8c51a$1$0d5fc66f5fc99749a522996638e4a7d860e96509',
    'k2rxm0udgs5snw3ecmja4yqehvc6dw3p1thugvytda440anwbpkdul4ganc3dujqa15rsd6bgdxmn2plwvmk0vwi14tq16jq1amzfjzvfq0dquc1szudh9qzgwieengufo8r13o68qiacbt4fhzhuwiruxqpi2rgy7qjvgw4c3ro3f78s',
    '',
    '',
    '',
    0,
    0,
    1,
    '1770940114708',
    '1770921222403'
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
    'xyexgau5gupth3gj74veoibk2orp4f4',
    's65mhv7b8lcjhdkriz9lvo',
    '(عضو جديد)',
    'pic.png',
    'pich.png',
    'chatmaster',
    0,
    'chatmaster',
    'chatmaster',
    'sha1$fb2df1ce$1$e4dee1d92f4484b403a4fdbac99667d4e8d89e8a',
    'pu42fn3t5ee3hayujl1qifs9cdrlwaaavx9qp5e5wybj3nih52ut1vurfdzkyww0crfj9o53nmri1k7nts9eml05me6c962320ioaka8exstoxrv4mk7nna0f78176o2ppvkssjlvgl240jf0lz6nyvmtt5cx0ob5f7i8h6us7nxgful2',
    '',
    '',
    '',
    0,
    0,
    1,
    NULL,
    '1770921222403'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
