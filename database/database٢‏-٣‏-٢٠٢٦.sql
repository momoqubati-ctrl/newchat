-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: safarihost
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `safarihost`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `safarihost` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `safarihost`;

--
-- Table structure for table `band`
--

DROP TABLE IF EXISTS `band`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `band` (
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
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `band`
--

LOCK TABLES `band` WRITE;
/*!40000 ALTER TABLE `band` DISABLE KEYS */;
/*!40000 ALTER TABLE `band` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bars`
--

DROP TABLE IF EXISTS `bars`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `bars` (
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
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bars`
--

LOCK TABLES `bars` WRITE;
/*!40000 ALTER TABLE `bars` DISABLE KEYS */;
INSERT INTO `bars` VALUES (1,'[]','[]','#FFFFFF','9pihity3yv','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','سلام \n','/pic/1771634698757.jpg','.','#000000','KPCgwoNE7JfyKFckAAEp'),(2,'[]','[{\"state\":2,\"id\":\"#3\"}]','#FFFFFF','9i38w3uq07','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','كيف الحال\n','/pic/1771634698757.jpg','.','#000000','KPCgwoNE7JfyKFckAAEp'),(3,'[]','[]','#FFFFFF','aivd2lt0ob','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شسي\n','/pic/1771634698757.jpg','.','#000000','3qtL_7DB247jg-UrAAAR'),(4,'[{\"bid\":\"apniz8jroi\",\"pic\":\"/pic/1771634698757.jpg\",\"topic\":\".\",\"pccus\":\"شسي\"}]','[]','#FFFFFF','apniz8jroi','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شسي\n','/pic/1771634698757.jpg','.','#000000','8ryT30gg9CoTOTzrAAAT'),(5,'[]','[{\"state\":2,\"id\":\"#3\"}]','#FFFFFF','snzlvv5tdg','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','يي','/pic/1771634698757.jpg','admin','#000000','d2kUHXXBFiG69xZhAAAX'),(6,'[]','[]','#FFFFFF','xe5zhw2x7z','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شيشسي','/pic/1771634698757.jpg','admin','#000000','mN-4p4DUmR4t2_EuAAAx'),(7,'[]','[]','#FFFFFF','83zr1j4i8x','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شسيي\n','/pic/1771634698757.jpg','admin','#000000','BL1MNu4MGtUf_En0AAAB'),(8,'[]','[]','#FFFFFF','m6qtwfmswv','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','سيبسيب\n','/pic/1771634698757.jpg','admin','#000000','aIv1CEdzSdJ83l8uAAAD'),(9,'[]','[]','#FFFFFF','n3znrha4jd','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','asdsd\n','pic.png','medo','#000000','mo8hcX7Oq4OUk0l-AAAJ'),(10,'[]','[]','#FFFFFF','cw49rat0zz','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','شيشي\n','pic.png','medo','#000000','mo8hcX7Oq4OUk0l-AAAJ'),(11,'[]','[]','#FFFFFF','s40bmi0g57','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيشسي\n','pic.png','medo','#000000','mo8hcX7Oq4OUk0l-AAAJ'),(12,'[]','[]','#FFFFFF','rusg2php7b','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','شي\n','pic.png','medo','#000000','mo8hcX7Oq4OUk0l-AAAJ'),(13,'[]','[]','#FFFFFF','goydd0cb7z','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','شسي\n','pic.png','medo','#000000','mo8hcX7Oq4OUk0l-AAAJ'),(14,'[{\"bid\":\"vg9ogkd2oj\",\"pic\":\"/pic/1771634698757.jpg\",\"topic\":\"admin\",\"pccus\":\"شسيشسي\"},{\"bid\":\"vg9ogkd2oj\",\"pic\":\"pic.png\",\"topic\":\"medo\",\"pccus\":\"شسيشسي\"}]','[]','#FFFFFF','vg9ogkd2oj','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شسي\n','/pic/1771634698757.jpg','admin','#000000','7Hc5P9PHBuRfKReHAAAF'),(15,'[]','[]','#FFFFFF','hilbbpml35','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيبسيب\n','pic.png','medo','#000000','v1nyhVeiH-6x6dL4AAAH'),(16,'[]','[]','#FFFFFF','obzevgxu2r','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيب\n','pic.png','medo','#000000','v1nyhVeiH-6x6dL4AAAH'),(17,'[]','[]','#FFFFFF','vri0styafk','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيب\n','pic.png','medo','#000000','v1nyhVeiH-6x6dL4AAAH'),(18,'[]','[]','#FFFFFF','e8ol66gv5n','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','شسي\n','/pic/1771634698757.jpg','admin','#000000','7Hc5P9PHBuRfKReHAAAF'),(19,'[]','[]','#FFFFFF','5rxmi5pzr9','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيب\n','pic.png','medo','#000000','2DXIWjPmjYMt7E-zAAAJ'),(20,'[]','[]','#FFFFFF','yvrk9lt0t6','kli4vc4f25x10d0a3qs4y32sbz8vv5b','#000000','سيب\n','/pic/1771634698757.jpg','admin','#000000','7Hc5P9PHBuRfKReHAAAF'),(21,'[]','[{\"state\":2,\"id\":\"#3\"}]','#FFFFFF','baswre8uui','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','سيب\n','pic.png','medo','#000000','2DXIWjPmjYMt7E-zAAAJ'),(22,'[]','[]','#FFFFFF','vwpjqa9pvn','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','شسي\n','pic.png','medo','#000000','UXqNJ8oX_qjBnM-_AAAN'),(23,'[]','[]','#FFFFFF','pbjvoocxyr','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','يشسي\n','pic.png','medo','#000000','UXqNJ8oX_qjBnM-_AAAN'),(24,'[]','[]','#FFFFFF','nx9tgd8ah2','z7fwmux1g29vwcpjx77z35ffi10itdx','#000000','ييييي\n','pic.png','medo','#000000','UXqNJ8oX_qjBnM-_AAAN');
/*!40000 ALTER TABLE `bars` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bots`
--

DROP TABLE IF EXISTS `bots`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `bots` (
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
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bots`
--

LOCK TABLES `bots` WRITE;
/*!40000 ALTER TABLE `bots` DISABLE KEYS */;
INSERT INTO `bots` VALUES (1,'مرحبا بكم','/pic/1771712864630.jpg','Hide','kw','D8D8A9A9C0','20.214.391.73','8tyv5i71ck7f1y45k9',2,'سهم');
/*!40000 ALTER TABLE `bots` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bsb`
--

DROP TABLE IF EXISTS `bsb`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) DEFAULT '',
  `browsers` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bsb`
--

LOCK TABLES `bsb` WRITE;
/*!40000 ALTER TABLE `bsb` DISABLE KEYS */;
INSERT INTO `bsb` VALUES (1,'{\"system1\":false,\"system2\":false,\"system3\":false,\"system4\":false,\"system5\":false,\"system6\":false,\"system7\":true}','{\"browser1\":false,\"browser2\":false,\"browser3\":false,\"browser4\":false,\"browser5\":false,\"browser6\":false,\"browser7\":false,\"browser8\":false,\"browser9\":true}');
/*!40000 ALTER TABLE `bsb` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cuts`
--

DROP TABLE IF EXISTS `cuts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) DEFAULT NULL,
  `text2` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cuts`
--

LOCK TABLES `cuts` WRITE;
/*!40000 ALTER TABLE `cuts` DISABLE KEYS */;
/*!40000 ALTER TABLE `cuts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `histletter`
--

DROP TABLE IF EXISTS `histletter`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `histletter` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ip` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `histletter`
--

LOCK TABLES `histletter` WRITE;
/*!40000 ALTER TABLE `histletter` DISABLE KEYS */;
/*!40000 ALTER TABLE `histletter` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hosts`
--

DROP TABLE IF EXISTS `hosts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `hosts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) DEFAULT NULL,
  `setting` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hosts`
--

LOCK TABLES `hosts` WRITE;
/*!40000 ALTER TABLE `hosts` DISABLE KEYS */;
INSERT INTO `hosts` VALUES (1,'localhost',1);
/*!40000 ALTER TABLE `hosts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `intromsg`
--

DROP TABLE IF EXISTS `intromsg`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `intromsg`
--

LOCK TABLES `intromsg` WRITE;
/*!40000 ALTER TABLE `intromsg` DISABLE KEYS */;
/*!40000 ALTER TABLE `intromsg` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `logs`
--

DROP TABLE IF EXISTS `logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `logs` (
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
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `logs`
--

LOCK TABLES `logs` WRITE;
/*!40000 ALTER TABLE `logs` DISABLE KEYS */;
INSERT INTO `logs` VALUES (1,'عضو','chatmaster11','chatmaster11','89.187.162.182','SG','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','*','1771713497283'),(2,'زائر','ffff','ffff','89.187.162.182',NULL,'Windows.10.2vm.q53.pz6.Chrome.p4r.6dq.b1t','*','1771888818809'),(3,'محظور|زائر|اي بي','ffff','ffff','89.187.162.182',NULL,'Windows.10.2vm.q53.pz6.Chrome.p4r.6dq.b1t','*','1771634768156'),(4,'زائر','ffffي','ffffي','89.187.162.182',NULL,'Windows.10.2vm.q53.pz6.Chrome.p4r.6dq.b1t','*','1771637021684'),(5,'عضو','chatmaster11','c','89.187.162.182','SG','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','*','1771720172036'),(6,'عضو','chatmaster11','.','89.187.162.182','SG','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','*','1772244736728'),(7,'زائر','kjkl','kjkl','89.187.162.182','SG','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','*','1772397484721'),(8,'تسجيل|عضوية','medo','medo','89.187.162.182','SG','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','*','1772233912669'),(9,'عضو','medo','medo','89.187.162.182','SG','Windows.10.krf.hx4.lap.Chrome.gob.c0a.gpa','*','1772399114656'),(10,'عضو','chatmaster11','admin','89.187.162.182','SG','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','*','1772399678081');
/*!40000 ALTER TABLE `logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `names`
--

DROP TABLE IF EXISTS `names`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `names` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) DEFAULT NULL,
  `fp` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `names`
--

LOCK TABLES `names` WRITE;
/*!40000 ALTER TABLE `names` DISABLE KEYS */;
INSERT INTO `names` VALUES (1,'3','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','chatmaster11','chatmaster11'),(2,'344','Windows.10.2vm.q53.pz6.Chrome.p4r.6dq.b1t','89.187.162.182','ffff','ffff'),(3,'863','Windows.10.2vm.q53.pz6.Chrome.p4r.6dq.b1t','89.187.162.182','ffffي','ffffي'),(4,'3','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','c','chatmaster11'),(5,'3','Android.13.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','.','chatmaster11'),(6,'3','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','.','chatmaster11'),(7,'3','Android.8.0.0.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','.','chatmaster11'),(8,'641','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','89.187.162.182','kjkl','kjkl'),(9,'3','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','89.187.162.182','.','chatmaster11'),(10,'5','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','89.187.162.182','medo','medo'),(11,'5','Windows.10.pfo.0zh.t0a.Chrome.s6z.ncr.scq','89.187.162.182','medo','medo'),(12,'3','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','89.187.162.182','admin','chatmaster11'),(13,'5','Android.13.pfo.0zh.t0a.Chrome.s6z.ncr.scq','89.187.162.182','medo','medo'),(14,'5','Windows.10.krf.hx4.lap.Chrome.gob.c0a.gpa','89.187.162.182','medo','medo');
/*!40000 ALTER TABLE `names` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notext`
--

DROP TABLE IF EXISTS `notext`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notext`
--

LOCK TABLES `notext` WRITE;
/*!40000 ALTER TABLE `notext` DISABLE KEYS */;
/*!40000 ALTER TABLE `notext` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `owner`
--

DROP TABLE IF EXISTS `owner`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `owner` (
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
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `owner`
--

LOCK TABLES `owner` WRITE;
/*!40000 ALTER TABLE `owner` DISABLE KEYS */;
INSERT INTO `owner` VALUES (1,1,0,'','2026-02-21 03:40:24',3,'','','D8D8A9A9C0',1,1,1,1);
/*!40000 ALTER TABLE `owner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `powers`
--

DROP TABLE IF EXISTS `powers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `powers` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `powers`
--

LOCK TABLES `powers` WRITE;
/*!40000 ALTER TABLE `powers` DISABLE KEYS */;
INSERT INTO `powers` VALUES (1,'[{\"rank\":100000,\"name\":\"ispower\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"publicmsghide\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":10000,\"name\":\"Hide\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"publicmsghide\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":9999,\"name\":\"chatmaster\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1},{\"rank\":9000,\"name\":\"admin\",\"ico\":\"\",\"kick\":1000,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1000,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1000,\"edituser\":1,\"setpower\":1,\"upgrades\":1000,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"bootedit\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1}]');
/*!40000 ALTER TABLE `powers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rooms`
--

DROP TABLE IF EXISTS `rooms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `rooms` (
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
  `stage_count` int(11) DEFAULT 5,
  `stage_state` text DEFAULT NULL,
  `room_owner_meta` text DEFAULT NULL,
  PRIMARY KEY (`idroom`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms`
--

LOCK TABLES `rooms` WRITE;
/*!40000 ALTER TABLE `rooms` DISABLE KEYS */;
INSERT INTO `rooms` VALUES (1,'غرفه عامة','chatmaster','','D8D8A9A9C0','#3','الغرفة العامة','room.png',0,5,'مرحبا بيكم و حياكم في الغرفة العامة',1,1,0,'#F0F',40,5,'{\"1\":0,\"2\":0,\"3\":0,\"4\":0,\"5\":0}','{\"ownerId\":\"#3\",\"ownerUser\":\"chatmaster11\",\"ownerTopic\":\"admin\",\"badge_id\":\"rb_1772239218404\",\"badge\":{\"name\":\"مالك الغرفة\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #a600ff, #ffffff)\",\"icon\":\"/room_badges/1772243111563.gif\",\"bg_type\":\"animated\"},\"assignments\":[{\"userId\":\"#5\",\"userUser\":\"medo\",\"userTopic\":\"medo\",\"badge_id\":\"rb_1772243272470\",\"badge\":{\"name\":\"مشرف الغرفة\",\"bg\":\"linear-gradient(60deg, #c80909, #c80909, #c80909, #c80909)\",\"icon\":\"/room_badges/1772243270229.gif\",\"bg_type\":\"static\"}}]}'),(2,'صنعاء','chatmaster11','','2566st17zd','#3','صنعاء','room.png',5,5,'صنعاء',0,1,0,'#00F',5,5,'{}','{\"ownerId\":\"#1\",\"ownerUser\":\"system\",\"ownerTopic\":\"System\"}');
/*!40000 ALTER TABLE `rooms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `site` text DEFAULT NULL,
  `dro3` text DEFAULT NULL,
  `them` text DEFAULT NULL,
  `cover` text DEFAULT NULL,
  `emo` text DEFAULT NULL,
  `sico` text DEFAULT NULL,
  `room_badges` text DEFAULT NULL,
  `site_badges` text DEFAULT NULL,
  `gifts_git` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES (1,'{\"siteScript\":\"1772244486761.undefined\",\"bg\":\"0A6E8C\",\"buttons\":\"203D69\",\"background\":\"FFF6F0\",\"walllikes\":\"{\\\"likeMsgRoom\\\":\\\"8\\\",\\\"likeTopicEdit\\\":\\\"100\\\",\\\"likeUpPic\\\":\\\"10\\\",\\\"likeUpImgBc\\\":\\\"500\\\",\\\"lengthMsgRoom\\\":\\\"250\\\",\\\"lengthMsgPm\\\":\\\"250\\\",\\\"lengthMsgBc\\\":\\\"250\\\",\\\"lengthUserReg\\\":\\\"100\\\",\\\"lengthUserG\\\":\\\"100\\\",\\\"bclikes\\\":\\\"10\\\"}\",\"wallminutes\":\"0\",\"bclikes\":\"10\",\"msgst\":\"5\",\"pmlikes\":\"2000\",\"miclikes\":\"5000\",\"notlikes\":\"7000\",\"fileslikes\":\"90000\",\"allowg\":true,\"allowreg\":true}','[\"1604251747557.gif\",\"1604251846871.gif\",\"1771636115918.jpg\"]','[\"1604251846871.gif\",\"1771636084601.gif\"]','[\"1604251846871.gif\",\"1771636098677.gif\"]','[\"1604249548786.gif\"]','[\"1604252172995.gif\",\"1771635980871.jpg\",\"1771715317451.gif\"]','[{\"id\":\"rb_1772239218404\",\"name\":\"مالك الغرفة\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #a600ff, #ffffff)\",\"icon\":\"/room_badges/1772243111563.gif\",\"bg_type\":\"animated\"},{\"id\":\"rb_1772243272470\",\"name\":\"مشرف الغرفة\",\"bg\":\"linear-gradient(60deg, #c80909, #c80909, #c80909, #c80909)\",\"icon\":\"/room_badges/1772243270229.gif\",\"bg_type\":\"static\"}]','[{\"id\":\"sb_1772252966823\",\"name\":\"مالك الموقع\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #ff0000, #ffffff)\",\"icon\":\"/room_badges/1772252964797.gif\",\"bg_type\":\"animated\"}]','[{\"id\":\"daf0t21s1772325311297\",\"file\":\"1772325311284.jpg\",\"coin\":5}]');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `site`
--

DROP TABLE IF EXISTS `site`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `site` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `banner` varchar(255) DEFAULT NULL,
  `host` varchar(255) DEFAULT NULL,
  `ids` int(11) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site`
--

LOCK TABLES `site` WRITE;
/*!40000 ALTER TABLE `site` DISABLE KEYS */;
INSERT INTO `site` VALUES (1,'banner.png','localhost',1,'logo.png');
/*!40000 ALTER TABLE `site` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stats`
--

DROP TABLE IF EXISTS `stats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `room` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `time` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stats`
--

LOCK TABLES `stats` WRITE;
/*!40000 ALTER TABLE `stats` DISABLE KEYS */;
INSERT INTO `stats` VALUES (1,'تثبيت العضويات','chatmaster11','chatmaster11','','89.187.162.182','1771634486203'),(2,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1771634555275'),(3,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1771634596629'),(4,'تعديل اعجابات','chatmaster11','chatmaster11','الغرفة العامة','89.187.162.182','1771634685281'),(5,'باند','النظام','chatmaster11','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','1771634725635'),(6,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','89.187.162.182','1771634742276'),(7,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','89.187.162.182','1771634752095'),(8,'فك حظر','chatmaster11','chatmaster11','Windows.10.ot6.esb.agd.Chrome.yl3.4yc.wvn','89.187.162.182','1771634780299'),(9,'تعديل اعجابات','chatmaster11','ffff','الغرفة العامة','89.187.162.182','1771634893008'),(10,'تعديل اعجابات','chatmaster11','ffff','الغرفة العامة','89.187.162.182','1771635208830'),(11,'انشاء غرفه','chatmaster11','chatmaster11','صنعاء','89.187.162.182','1771635285541'),(12,'تعديل اعجابات','chatmaster11','ffff','الغرفة العامة','89.187.162.182','1771635686068'),(13,'إظافة بنر','chatmaster11','chatmaster11','','89.187.162.182','1771635980887'),(14,'إظافة ثيم','chatmaster11','chatmaster11','','89.187.162.182','1771636084671'),(15,'إظافة  اطار للصورة','chatmaster11','chatmaster11','','89.187.162.182','1771636098823'),(16,'إظافة هدية','chatmaster11','chatmaster11','','89.187.162.182','1771636116183'),(17,'عضويه مميزه','chatmaster11','chatmaster11','','89.187.162.182','1771712833995'),(18,'عضويه مميزه','chatmaster11','chatmaster','','89.187.162.182','1771712843771'),(19,'تعديل اعجابات','chatmaster11','ffff','الغرفة العامة','89.187.162.182','1771713314941'),(20,'مسح إعلان','chatmaster11','chatmaster11','الغرفة العامة','89.187.162.182','1771713589544'),(21,'إظافة بنر','chatmaster11','chatmaster11','','89.187.162.182','1771715317753'),(22,'تفعيل تعليقات الجدار','chatmaster11','.','','89.187.162.182','1771727533587'),(23,'تفعيل البنر','chatmaster11','.','','89.187.162.182','1771727536071'),(24,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1771980747227'),(25,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772231109461'),(26,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772232836062'),(27,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233007529'),(28,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233204353'),(29,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233447854'),(30,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1772233486677'),(31,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233581497'),(32,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233603549'),(33,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772233617304'),(34,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772234260821'),(35,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772235905967'),(36,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772236226615'),(37,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772236951242'),(38,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772236971309'),(39,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772238706576'),(40,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1772238754333'),(41,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772238772869'),(42,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772239249960'),(43,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772241674584'),(44,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772242113101'),(45,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772243399003'),(46,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772244076234'),(47,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1772244151551'),(48,'توثيق عضويه','.','medo','','89.187.162.182','1772244287685'),(49,'توثيق عضويه','.','medo','','89.187.162.182','1772244350369'),(50,'إعدادت الموقع','chatmaster11','حفظ','','89.187.162.182','1772244486782'),(51,'تعديل اعجابات','.','medo','الغرفة العامة','89.187.162.182','1772244827883'),(52,'تعديل غرفه','.','chatmaster11','الغرفة العامة','89.187.162.182','1772244893844'),(53,'تعديل غرفه','admin','chatmaster11','الغرفة العامة','89.187.162.182','1772245273410'),(54,'تعديل غرفه','admin','chatmaster11','الغرفة العامة','89.187.162.182','1772245633025'),(55,'إضافة هدية git','admin','chatmaster11','','89.187.162.182','1772325311298'),(56,'تعديل coin هدية git','admin','chatmaster11','','89.187.162.182','1772325318158'),(57,'إضافة coin سرية','admin','admin','amount=50 note=اضافة كوينز','89.187.162.182','1772326981800'),(58,'إضافة coin سرية','admin','admin','amount=50 note=اضافة كوينز','89.187.162.182','1772326989967'),(59,'إضافة coin سرية','admin','admin','amount=60 note=مقابل كوينز','89.187.162.182','1772328019446'),(60,'إضافة coin سرية','admin','admin','amount=20','89.187.162.182','1772393739019'),(61,'إضافة coin سرية','admin','admin','amount=50','89.187.162.182','1772396621583'),(62,'إضافة coin سرية','admin','admin','amount=50','89.187.162.182','1772396640312'),(63,'إضافة coin سرية','admin','admin','amount=50','89.187.162.182','1772396963215'),(64,'إعادة تشغيل','chatmaster11','admin','','89.187.162.182','1772397458692'),(65,'الغاء تفعيل تعليقات الجدار','chatmaster11','admin','','89.187.162.182','1772397675421'),(66,'تفعيل تعليقات الجدار','chatmaster11','admin','','89.187.162.182','1772397677141'),(67,'تعديل اعجابات','admin','medo','الغرفة العامة','89.187.162.182','1772397947513'),(68,'إضافة coin سرية','admin','admin','amount=60','89.187.162.182','1772398690038'),(69,'باند','النظام','medo','Windows.10.krf.hx4.lap.Chrome.gob.c0a.gpa','89.187.162.182','1772399004963'),(70,'فك حظر','chatmaster11','medo','Windows.10.krf.hx4.lap.Chrome.gob.c0a.gpa','89.187.162.182','1772399015941');
/*!40000 ALTER TABLE `stats` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storie`
--

DROP TABLE IF EXISTS `storie`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `storie` (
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
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storie`
--

LOCK TABLES `storie` WRITE;
/*!40000 ALTER TABLE `storie` DISABLE KEYS */;
INSERT INTO `storie` VALUES (1,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','/pic/1771634698757.jpg','.',' ','','[{\"itid\":\"9xy81ay4qkof8rqtlp8y\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1771977616016.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1771977581.042,\"seen\":false}]',0,'1771977581.042');
/*!40000 ALTER TABLE `storie` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storieview`
--

DROP TABLE IF EXISTS `storieview`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `storieview` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  `photo` varchar(255) DEFAULT '',
  `idsto` varchar(255) DEFAULT '',
  `item` int(11) DEFAULT 0,
  `time` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storieview`
--

LOCK TABLES `storieview` WRITE;
/*!40000 ALTER TABLE `storieview` DISABLE KEYS */;
INSERT INTO `storieview` VALUES (1,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','chatmaster11','/pic/1771634698757.jpg','kli4vc4f25x10d0a3qs4y32sbz8vv5b',0,'1771977623209');
/*!40000 ALTER TABLE `storieview` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sub`
--

DROP TABLE IF EXISTS `sub`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sub` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) DEFAULT NULL,
  `sub` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `topic1` varchar(255) DEFAULT NULL,
  `timestart` varchar(255) DEFAULT NULL,
  `timefinish` varchar(255) DEFAULT NULL,
  `timeis` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sub`
--

LOCK TABLES `sub` WRITE;
/*!40000 ALTER TABLE `sub` DISABLE KEYS */;
/*!40000 ALTER TABLE `sub` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `top10wall`
--

DROP TABLE IF EXISTS `top10wall`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `top10wall` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) DEFAULT '',
  `otype` varchar(255) DEFAULT '',
  `pic` varchar(255) DEFAULT '',
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `top10wall`
--

LOCK TABLES `top10wall` WRITE;
/*!40000 ALTER TABLE `top10wall` DISABLE KEYS */;
INSERT INTO `top10wall` VALUES (1,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(2,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(3,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','like','/pic/1771634698757.jpg','admin'),(4,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(5,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(6,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','comment','/pic/1771634698757.jpg','admin'),(7,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(8,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','like','/pic/1771634698757.jpg','admin'),(9,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(10,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(11,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(12,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(13,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(14,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(15,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(16,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(17,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(18,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','comment','/pic/1771634698757.jpg','admin'),(19,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','comment','/pic/1771634698757.jpg','admin'),(20,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(21,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(22,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(23,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(24,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(25,'kli4vc4f25x10d0a3qs4y32sbz8vv5b','msg','/pic/1771634698757.jpg','admin'),(26,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(27,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(28,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(29,'z7fwmux1g29vwcpjx77z35ffi10itdx','msg','pic.png','medo'),(30,'z7fwmux1g29vwcpjx77z35ffi10itdx','like','pic.png','medo');
/*!40000 ALTER TABLE `top10wall` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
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
  `site_badge_id` varchar(255) DEFAULT '',
  `site_badge` text DEFAULT NULL,
  `coins` bigint(20) DEFAULT 0,
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','5ogwo9ii4vqdubv10ovnx6g2fkta8j4','qp46tzm6fb0r4h1g0468za','(عضو جديد)','pic.png','pich.png','ispower',0,'mohammed','mohammed','sha1$b93f1d5c$1$0bbd5078ea2a506e2aad595bfe7b4fe3816f00c7','68j72odz1xqj21elsitdgi7b4769yum1bwpzqyiep4ib3gz3rfhlecbo2zvhmk5859khf8uj2scr4hfad6rxbgg99ypiok3zoyfmgthha92ypqan46q5dhayua5qcd79b4i6697zbj9sqad7gdypj4gwsjs9lor6tcpepx0crogwnbggd','','','',0,0,1,NULL,'1771634424509','','',0),(2,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','ormtckbsh8x0plk7e45tggph562lufc','tamxbgxn7ds9shhxgzz665','(عضو جديد)','pic.png','pich.png','Hide',0,'seohost','safari2023','sha1$4668158d$1$0a15536ca74d545a1274adb7c051738c48429468','8x24adblrgctv5l2wzmavhztmdmx830rbilh8ujykg3z55o6b8px3cfydtrntrvbkiwfcy71stvi7mpxztr04maf1rilvyphc47zwwmtx4dnq5tmz19fw4xsfr3m7xd0d3un6jwqe5epi8e9xi0ajw4gyhpmi30qwpx96zlbqnxpxd9y2','','','',0,0,1,NULL,'1771634424510','','',0),(3,'#FFFFFF','#000000','#000000',11,'/sico/1771715317451.gif','89.187.162.182','Windows.10.t7a.gvg.por.Chrome.e4r.pf2.l4x','kxnS27R9j-R9Ob7gAAAR','kli4vc4f25x10d0a3qs4y32sbz8vv5b','5i8j4dzvrmg6w7l3nw4rvy',' لست نصاً يمكن ازالتة انا الفكرة لست نصاً يمكن ازالتة انا الفكرة ','/pic/1771634698757.jpg','/pic2/1771634702184.jpg','chatmaster',45,'admin','chatmaster11','sha1$1a0cc4ec$1$1e81835d762585d6f166c655d2f775b6e518d6fe','197sixtkwtsqgcje116df5836f3x9azv28p4fbkay3imqo4rzjpdo27fzrs5ow1gh9jayvrtvumqmezd2352kqe41w1xmmufylngsyvqqzpzw0vc3cycdfo7xdgsoqzr8gon8vuek2x2zh4rjpepmxgyz2a4fkeo6cljv17fpt1rowdwk','','','',1,0,1,'1772399676581','1771634424510','sb_1772252966823','{\"id\":\"sb_1772252966823\",\"name\":\"مالك الموقع\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #ff0000, #ffffff)\",\"icon\":\"/room_badges/1772252964797.gif\",\"bg_type\":\"animated\"}',55),(4,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','c0oak2snfpgde03op0ad3x8y0ow66ka','oux7vcv2atpevurzua56w3','(عضو جديد)','pic.png','pich.png','chatmaster',0,'chatmaster','chatmaster','sha1$e705b2a9$1$e8682eb5bfa27e58455fad886b4c740df0583ad3','8y1c20brpibxiq2p2phj856acbpvsi521e1jkertq0mhwznkqibo8avcojpd6jyolbfxt6hw99kx89y20phj13nvzsuatp6zdffzotg7o3g9eoqtx0ld117dg4trd1itv3jpbte0en0jy5cuhboskak73bd9btrekrn9kznm0veazur03','','','',1,0,1,NULL,'1771634424510','','',0),(5,'#FFFFFF','#000000','#000000',10,'/gifts_git/1772325311284.jpg','89.187.162.182','Windows.10.krf.hx4.lap.Chrome.gob.c0a.gpa','UXqNJ8oX_qjBnM-_AAAN','z7fwmux1g29vwcpjx77z35ffi10itdx','pj1l22e51ih51bilghkyp0','(عضو جديد)','pic.png','pich.png','',5500555,'medo','medo','sha1$d636977e$1$99fb77bc3be261cda1ab1540fba361d6960c5a9c','ufm4ia3vb27hiqp150oftxm23gbo40j1zwltabogzlodqzre4qsjt2xsgq6okm4h2zqyg22ctgnklrzxr283wthegfd02vtn0wkkkvwiph3vfsauxdpi0pmaulftuj94su7inaijvy8wgaw0vb0r6udni185dypdajrohbgtpriu5ro8p','','','',0,0,1,'1772399101243','1772233912666','','',5);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-02  0:15:22
