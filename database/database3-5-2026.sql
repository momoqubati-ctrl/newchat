-- MySQL dump 10.13  Distrib 8.0.45, for Linux (x86_64)
--
-- Host: localhost    Database: safarihost
-- ------------------------------------------------------
-- Server version	8.0.45-0ubuntu0.22.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `safarihost`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `safarihost` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `safarihost`;

--
-- Table structure for table `StorieView`
--

DROP TABLE IF EXISTS `StorieView`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `StorieView` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `idsto` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `item` int DEFAULT '0',
  `time` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `StorieView`
--

LOCK TABLES `StorieView` WRITE;
/*!40000 ALTER TABLE `StorieView` DISABLE KEYS */;
INSERT INTO `StorieView` VALUES (1,'ro39wesujeaoarkprfv2hnvieignrek','chatmaster11','/pic/1771987262817.jpg','ro39wesujeaoarkprfv2hnvieignrek',0,'1771987937265'),(2,'gdfknygy84hqmme1omjvbjv27le5cvp','Zhsj','pic.png','ro39wesujeaoarkprfv2hnvieignrek',0,'1772219694038'),(3,'ro39wesujeaoarkprfv2hnvieignrek','chatmaster11','/pic/1772580814682.jpg','ro39wesujeaoarkprfv2hnvieignrek',1,'1772664675849');
/*!40000 ALTER TABLE `StorieView` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Top10wall`
--

DROP TABLE IF EXISTS `Top10wall`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Top10wall` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `otype` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=76 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Top10wall`
--

LOCK TABLES `Top10wall` WRITE;
/*!40000 ALTER TABLE `Top10wall` DISABLE KEYS */;
INSERT INTO `Top10wall` VALUES (1,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(2,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(3,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(4,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(5,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(6,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(7,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(8,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(9,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(10,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(11,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(12,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(13,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(14,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(15,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(16,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(17,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(18,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(19,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(20,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(21,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(22,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(23,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(24,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(25,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(26,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(27,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(28,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772253891410.jpg','medo'),(29,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772253891410.jpg','medo'),(30,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772253891410.jpg','medo'),(31,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772253891410.jpg','medo'),(32,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772253891410.jpg','medo'),(33,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(34,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(35,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(36,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(37,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(38,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(39,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(40,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(41,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(42,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(43,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(44,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(45,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(46,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772253891410.jpg','medo'),(47,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(48,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(49,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(50,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(51,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(52,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(53,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772161728846.jpg','admin'),(54,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772161728846.jpg','admin'),(55,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','pic.png','medo'),(56,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772581270339.jpg','medo'),(57,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772580814682.jpg','admin'),(58,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772580814682.jpg','admin'),(59,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772580814682.jpg','admin'),(60,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772581270339.jpg','medo'),(61,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772581270339.jpg','medo'),(62,'lsnzkw7khpq604x8giekkk2rg03hk30','like','/pic/1772581270339.jpg','medo'),(63,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772581270339.jpg','medo'),(64,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772581270339.jpg','medo'),(65,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772581270339.jpg','medo'),(66,'lsnzkw7khpq604x8giekkk2rg03hk30','msg','/pic/1772581270339.jpg','medo'),(67,'bz9x3juxaoqgoeuvhyl6dwpyl814m8j','msg','pic.png','Zhsj'),(68,'bz9x3juxaoqgoeuvhyl6dwpyl814m8j','msg','pic.png','Zhsj'),(69,'bz9x3juxaoqgoeuvhyl6dwpyl814m8j','msg','pic.png','Zhsj'),(70,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772580814682.jpg','admin'),(71,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772580814682.jpg','admin'),(72,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772580814682.jpg','admin'),(73,'ro39wesujeaoarkprfv2hnvieignrek','msg','/pic/1772580814682.jpg','admin'),(74,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772580814682.jpg','admin'),(75,'ro39wesujeaoarkprfv2hnvieignrek','like','/pic/1772580814682.jpg','admin');
/*!40000 ALTER TABLE `Top10wall` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `band`
--

DROP TABLE IF EXISTS `band`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `band` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name_band` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deccode` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `decoderDans` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `device_band` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip_band` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `country_band` varchar(2) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'دائم',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bars` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bcc` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT '[]',
  `likes` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT '[]',
  `bg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mcol` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `msg` text COLLATE utf8mb4_unicode_ci,
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ucol` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bars`
--

LOCK TABLES `bars` WRITE;
/*!40000 ALTER TABLE `bars` DISABLE KEYS */;
INSERT INTO `bars` VALUES (25,'[]','[]','#FFC3BA','0jiuwdmmd2','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','وينك\n','/pic/1772253891410.jpg','medo','#000000','XQH9XrwU9bRHt6ZIAAAF'),(26,'[]','[]','#FFC3BA','ly8fcup6f1','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','سلام\n','/pic/1772253891410.jpg','medo','#000000','XQH9XrwU9bRHt6ZIAAAF'),(27,'[]','[]','#FFFFFF','0tneafim83','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','زيزؤ\n','/pic/1772253891410.jpg','medo','#000000','80jdoFlkLo_59eewAAAF'),(28,'[]','[]','#FFFFFF','84awdh5ri2','ro39wesujeaoarkprfv2hnvieignrek','#000000','hvpf\n','/pic/1772161728846.jpg','admin','#000000','0xLwnhiMpgCHUPQ1AAAD'),(29,'[]','[]','#FFFFFF','w88b46d1rj','ro39wesujeaoarkprfv2hnvieignrek','#000000','كل-19-14\n','/pic/1772161728846.jpg','admin','#000000','hP8yQbLkhQ3IaBLRAAAH'),(30,'[]','[]','#FFFFFF','jut5xkvrx1','ro39wesujeaoarkprfv2hnvieignrek','#000000','-7ل-19م \n','/pic/1772161728846.jpg','admin','#000000','hP8yQbLkhQ3IaBLRAAAH'),(31,'[]','[]','#FFFFFF','r3rcuj8nh7','ro39wesujeaoarkprfv2hnvieignrek','#000000','-16-1-19ل\n','/pic/1772161728846.jpg','admin','#000000','pmcz_bblyK3_Q_DPAAAF'),(32,'[]','[]','#FFFFFF','ukz4qro5yt','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','سلا\n','/pic/1772253891410.jpg','medo','#000000','wxeb5SBkt8T3XrNwAAAN'),(33,'[]','[]','#FFFFFF','lugr7kynih','lsnzkw7khpq604x8giekkk2rg03hk30','#000000',' السلام عليكم ورحمة الله وبركاتة  ','/pic/1772253891410.jpg','medo','#000000','wxeb5SBkt8T3XrNwAAAN'),(34,'[]','[]','#FFFFFF','1dv2a646us','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','ززم\n','/pic/1772253891410.jpg','medo','#000000','wxeb5SBkt8T3XrNwAAAN'),(35,'[]','[]','#FFFFFF','k8ltjybc95','ro39wesujeaoarkprfv2hnvieignrek','#000000',' السلام عليكم ورحمة الله وبركاتة  ','/pic/1772161728846.jpg','admin','#000000','2Rkrv6g4Q5eS_1flAAA8'),(36,'[]','[]','#FFFFFF','5d03ohzi02','ro39wesujeaoarkprfv2hnvieignrek','#000000','منورين ياحبايب\n','/pic/1772161728846.jpg','admin','#000000','2Rkrv6g4Q5eS_1flAAA8'),(37,'[]','[]','#FFFFFF','6o7w4ti9n5','ro39wesujeaoarkprfv2hnvieignrek','#000000',' <a href=null target=\"_blank\"  class=\"uplink\">null</a>','/pic/1772161728846.jpg','admin','#000000','hozOnN_5PiFg8_gUAAAB'),(38,'[]','[{\"state\":2,\"id\":\"#5\"}]','#FFFFFF','pxa3e8ctep','ro39wesujeaoarkprfv2hnvieignrek','#000000',' <a href=null target=\"_blank\"  class=\"uplink\">null</a>','/pic/1772161728846.jpg','admin','#000000','hozOnN_5PiFg8_gUAAAB'),(39,'[]','[{\"state\":2,\"id\":\"#5\"}]','#FFFFFF','u9d1ihjffj','ro39wesujeaoarkprfv2hnvieignrek','#000000','شسي\n','/pic/1772161728846.jpg','admin','#000000','hozOnN_5PiFg8_gUAAAB'),(40,'[]','[{\"state\":2,\"id\":\"#5\"}]','#FFFFFF','q1flrb99wq','ro39wesujeaoarkprfv2hnvieignrek','#000000','شسي\n','/pic/1772161728846.jpg','admin','#000000','IRmQ2z0rYw_BTvQjAAAD'),(41,'[]','[{\"state\":2,\"id\":\"#5\"}]','#FFFFFF','ja7geigob7','ro39wesujeaoarkprfv2hnvieignrek','#000000',' <a href=/sendfile/1772501994176.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1772501994176.jpg</a>','/pic/1772161728846.jpg','admin','#000000','XbI3OGZcuhd4cUmiAAAJ'),(42,'[]','[{\"state\":2,\"id\":\"#5\"}]','#FFFFFF','zffzqfwmmp','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','رىرب','pic.png','medo','#000000','ZTZ_OhKTqW1EMzzmAAAb'),(43,'[]','[{\"state\":2,\"id\":\"#5\"},{\"state\":2,\"id\":\"#3\"}]','#FFFFFF','c9wt0c9elv','lsnzkw7khpq604x8giekkk2rg03hk30','#000000',' <a href=/sendfile/1772583402820.jpg target=\"_blank\"  class=\"uplink\">/sendfile/1772583402820.jpg</a>','/pic/1772581270339.jpg','medo','#000000','5k6bSInPQMK4tZUaAAAL'),(44,'[]','[]','#FFFFFF','2gyktw5niq','lsnzkw7khpq604x8giekkk2rg03hk30','#000000',' السلام عليكم ورحمة الله وبركاتة  ','/pic/1772581270339.jpg','medo','#000000','WAAKxVcvxczoSKBTAAAL'),(45,'[]','[]','#FFFFFF','d2drlqr3ve','lsnzkw7khpq604x8giekkk2rg03hk30','#000000',' السلام عليكم ورحمة الله وبركاتة  ','/pic/1772581270339.jpg','medo','#000000','WAAKxVcvxczoSKBTAAAL'),(46,'[]','[]','#FFFFFF','cp7kw6ft8a','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','كيفك\n','/pic/1772581270339.jpg','medo','#000000','WAAKxVcvxczoSKBTAAAL'),(47,'[]','[]','#FFFFFF','skje9k7gbd','lsnzkw7khpq604x8giekkk2rg03hk30','#000000','وينك\n','/pic/1772581270339.jpg','medo','#000000','WAAKxVcvxczoSKBTAAAL'),(48,'[]','[]','#ffffff','2g5jjmug47','bz9x3juxaoqgoeuvhyl6dwpyl814m8j','#000000','ينني\n','pic.png','Zhsj','#000000','v4gEK4E9FxGR_AGQAAAX'),(49,'[]','[{\"state\":2,\"id\":\"#773\"}]','#ffffff','d9qi2ybd0v','bz9x3juxaoqgoeuvhyl6dwpyl814m8j','#000000','ؤننس\n','pic.png','Zhsj','#000000','v4gEK4E9FxGR_AGQAAAX'),(50,'[]','[{\"state\":2,\"id\":\"#773\"},{\"state\":2,\"id\":\"#3\"}]','#ffffff','8s6ieldnhn','bz9x3juxaoqgoeuvhyl6dwpyl814m8j','#000000','ؤمي\n','pic.png','Zhsj','#000000','v4gEK4E9FxGR_AGQAAAX'),(51,'[]','[]','#FFFFFF','f13p1s2fs6','ro39wesujeaoarkprfv2hnvieignrek','#000000',' السلام عليكم ورحمة الله وبركاتة  ','/pic/1772580814682.jpg','admin','#000000','WwW_tMmJYCo5gOn2AAAN'),(52,'[]','[]','#FFFFFF','b7zpt180s4','ro39wesujeaoarkprfv2hnvieignrek','#000000','ارحب\n','/pic/1772580814682.jpg','admin','#000000','WwW_tMmJYCo5gOn2AAAN'),(53,'[]','[{\"state\":2,\"id\":\"#306\"}]','#FFFFFF','f3i1lz7odo','ro39wesujeaoarkprfv2hnvieignrek','#000000','كيفك\n','/pic/1772580814682.jpg','admin','#000000','WwW_tMmJYCo5gOn2AAAN'),(54,'[]','[{\"state\":2,\"id\":\"#306\"}]','#FFFFFF','9wyod9dkui','ro39wesujeaoarkprfv2hnvieignrek','#000000','وين\n','/pic/1772580814682.jpg','admin','#000000','WwW_tMmJYCo5gOn2AAAN');
/*!40000 ALTER TABLE `bars` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bots`
--

DROP TABLE IF EXISTS `bots`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bots` (
  `idreg` int NOT NULL AUTO_INCREMENT,
  `msg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '(عضو جديد)',
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'pic.png',
  `power` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `country` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `room` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `stat` int DEFAULT '0',
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  PRIMARY KEY (`idreg`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bots`
--

LOCK TABLES `bots` WRITE;
/*!40000 ALTER TABLE `bots` DISABLE KEYS */;
/*!40000 ALTER TABLE `bots` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bsb`
--

DROP TABLE IF EXISTS `bsb`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bsb` (
  `id` int NOT NULL AUTO_INCREMENT,
  `systems` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `browsers` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
-- Table structure for table `coin_ledger`
--

DROP TABLE IF EXISTS `coin_ledger`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `coin_ledger` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `txid` varchar(128) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `event_type` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `actor_uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `actor_idreg` int DEFAULT '0',
  `user_uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `user_idreg` int DEFAULT '0',
  `counterparty_uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `counterparty_idreg` int DEFAULT '0',
  `amount` bigint NOT NULL,
  `before_balance` bigint NOT NULL,
  `after_balance` bigint NOT NULL,
  `gift_file` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `note` text COLLATE utf8mb4_unicode_ci,
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `created_at` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_txid` (`txid`),
  KEY `idx_user_uid` (`user_uid`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `coin_ledger`
--

LOCK TABLES `coin_ledger` WRITE;
/*!40000 ALTER TABLE `coin_ledger` DISABLE KEYS */;
INSERT INTO `coin_ledger` VALUES (1,'secret_1772415202982_ac092dc083c0','secret_admin_add','',0,'dnkb9jk2njfdqt0rbglumr',5,'',0,10000000,0,10000000,'','','176.123.25.158',1772415202990),(2,'gift_1772421422487_5ca85df00cae','gift_send','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,-10,10000000,9999990,'1772414886653.jpg','gift to #5 rid=g1772421422624_bals6f','176.123.25.158',1772421422505),(3,'gift_1772421422487_5ca85df00cae','gift_receive','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,10,10000000,10000010,'1772414886653.jpg','gift from #5 rid=g1772421422624_bals6f','176.123.25.158',1772421422505),(4,'gift_1772421445112_7e7649087aaf','gift_send','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,-10,10000010,10000000,'1772414886653.jpg','gift to #5 rid=g1772421445259_nqy15i','176.123.25.158',1772421445121),(5,'gift_1772421445112_7e7649087aaf','gift_receive','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,10,10000010,10000020,'1772414886653.jpg','gift from #5 rid=g1772421445259_nqy15i','176.123.25.158',1772421445121),(6,'gift_1772421846862_d600e5394955','gift_send','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,-10,10000020,10000010,'1772414886653.jpg','gift to #5 rid=g1772421847009_tnt2hg','176.123.25.158',1772421846868),(7,'gift_1772421846862_d600e5394955','gift_receive','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,10,10000020,10000030,'1772414886653.jpg','gift from #5 rid=g1772421847009_tnt2hg','176.123.25.158',1772421846868),(8,'gift_1772583414550_4f4db0fd37da','gift_send','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,-10,10000030,10000020,'1772414886653.jpg','gift to #5 rid=g1772583414060_brmhrq','176.123.31.130',1772583414559),(9,'gift_1772583414550_4f4db0fd37da','gift_receive','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,10,10000030,10000040,'1772414886653.jpg','gift from #5 rid=g1772583414060_brmhrq','176.123.31.130',1772583414559);
/*!40000 ALTER TABLE `coin_ledger` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cuts`
--

DROP TABLE IF EXISTS `cuts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cuts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `text1` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `text2` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cuts`
--

LOCK TABLES `cuts` WRITE;
/*!40000 ALTER TABLE `cuts` DISABLE KEYS */;
INSERT INTO `cuts` VALUES (1,'س1','السلام عليكم ورحمة الله وبركاتة ');
/*!40000 ALTER TABLE `cuts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `gift_notifications`
--

DROP TABLE IF EXISTS `gift_notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `gift_notifications` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `txid` varchar(128) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `to_uid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `to_idreg` int DEFAULT '0',
  `from_uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `from_idreg` int DEFAULT '0',
  `from_topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `gift_file` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `coin` bigint DEFAULT '0',
  `note` text COLLATE utf8mb4_unicode_ci,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` bigint NOT NULL,
  `read_at` bigint DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_to_uid_read` (`to_uid`,`is_read`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_txid` (`txid`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gift_notifications`
--

LOCK TABLES `gift_notifications` WRITE;
/*!40000 ALTER TABLE `gift_notifications` DISABLE KEYS */;
INSERT INTO `gift_notifications` VALUES (1,'secret_1772415202982_ac092dc083c0','dnkb9jk2njfdqt0rbglumr',5,'',0,'admin','',10000000,'secret_add',1,1772415202990,1772415365577),(2,'gift_1772421422487_5ca85df00cae','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'medo','1772414886653.jpg',10,'',1,1772421422505,1772491451716),(3,'gift_1772421445112_7e7649087aaf','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'medo','1772414886653.jpg',10,'',1,1772421445121,1772491451716),(4,'gift_1772421846862_d600e5394955','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'medo','1772414886653.jpg',10,'',1,1772421846868,1772491451716),(5,'gift_1772583414550_4f4db0fd37da','dnkb9jk2njfdqt0rbglumr',5,'dnkb9jk2njfdqt0rbglumr',5,'medo','1772414886653.jpg',10,'',1,1772583414559,1772583564852);
/*!40000 ALTER TABLE `gift_notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `histletter`
--

DROP TABLE IF EXISTS `histletter`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `histletter` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `v` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hosts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `hostname` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `setting` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hosts`
--

LOCK TABLES `hosts` WRITE;
/*!40000 ALTER TABLE `hosts` DISABLE KEYS */;
INSERT INTO `hosts` VALUES (1,'127.0.0.1',1),(2,'alhawia.store',1),(3,'www.alhawia.store',1);
/*!40000 ALTER TABLE `hosts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `intromsg`
--

DROP TABLE IF EXISTS `intromsg`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `intromsg` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `adresse` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `state` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `device` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'en',
  `isin` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `time` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `logs`
--

LOCK TABLES `logs` WRITE;
/*!40000 ALTER TABLE `logs` DISABLE KEYS */;
INSERT INTO `logs` VALUES (1,'زائر','Zhsj','Zhsj','176.123.20.74',NULL,'Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1771985270456'),(2,'عضو','chatmaster11','chatmaster11','176.123.20.74','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1771988827087'),(3,'محاوله تخمين رقم سري','chatmaster','chatmaster','176.123.20.74','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1771986999225'),(4,'محاوله تخمين رقم سري','chatmaster11','chatmaster11','176.123.20.74','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1771987006976'),(5,'عضو','chatmaster11','chatmaster11','134.35.7.76','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772027728060'),(6,'عضو','chatmaster11','chatmaster11','175.110.21.89','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772032013657'),(7,'عضو','chatmaster11','chatmaster11','80.253.181.17','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772037181944'),(8,'عضو','chatmaster11','chatmaster11','134.35.172.223','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772038369021'),(9,'عضو','chatmaster11','chatmaster11','175.110.36.98','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772039777600'),(10,'زائر','ffff','ffff','176.123.27.123',NULL,'Windows.10.0nv.l97.py5.Chrome.w33.93d.nke','*','1772070452080'),(11,'عضو','chatmaster11','chatmaster11','176.123.27.123','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772071729041'),(12,'عضو','chatmaster11','chatmaster11','176.123.24.30','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772162478327'),(13,'زائر','Zhsj','Zhsj','176.123.24.30','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772161364801'),(14,'زائر','تتتت','تتتت','176.123.24.30','YE','Android.10.c3l.5qq.mdc.Chrome.5gv.zn8.gz2','*','1772143410254'),(15,'زائر','يديدسم','يديدسم','176.123.24.30','YE','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','alhawia.store','1772162228637'),(16,'عضو','chatmaster11','chatmaster11','134.35.22.71','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772216667062'),(17,'عضو','chatmaster11','chatmaster11','176.123.21.103','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772232136016'),(18,'زائر','Zhsj','Zhsj','176.123.21.103','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772221896846'),(19,'زائر','kjkl','kjkl','176.123.21.103','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772229860330'),(20,'عضو','chatmaster11','chatmaster11','176.123.29.143','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772251554055'),(21,'تسجيل|عضوية','medo','medo','176.123.29.143','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772246436816'),(22,'عضو','medo','medo','176.123.29.143','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772263681064'),(23,'عضو','chatmaster11','admin','176.123.29.143','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772253251069'),(24,'عضو','chatmaster11','admin','176.123.16.68','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772311614449'),(25,'عضو','medo','medo','176.123.16.68','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772330774952'),(26,'زائر','kjkl','kjkl','176.123.16.68','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772311627440'),(27,'زائر','يديدسم','يديدسم','176.123.16.68','YE','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','alhawia.store','1772330668236'),(28,'عضو','chatmaster11','admin','176.123.25.158','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772420753362'),(29,'عضو','medo','medo','176.123.25.158','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772421383668'),(30,'عضو','medo','medo','176.123.18.170','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772506347054'),(31,'عضو','chatmaster11','admin','176.123.18.170','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772501289841'),(32,'زائر','يديدسم','يديدسم','176.123.18.170','YE','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','alhawia.store','1772496447650'),(33,'زائر','Banss','Banss','176.123.18.170','YE','Android.11.iw6.uaj.l1x.Chrome.aha.a51.hlj','alhawia.store','1772497072792'),(34,'محظور|عضو|جهاز','medo','medo','176.123.18.170','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772502425570'),(35,'عضو','medo','medo','176.123.27.49','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772578284458'),(36,'عضو','chatmaster11','admin','176.123.27.49','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772578207375'),(37,'زائر','kjkl','kjkl','176.123.27.49','YE','Windows.10.cfy.7cz.i3x.Chrome.w80.5my.ieu','*','1772578452551'),(38,'عضو','chatmaster11','admin','176.123.31.130','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772589885581'),(39,'عضو','medo','medo','176.123.31.130','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772591829573'),(40,'زائر','kjkl','kjkl','176.123.31.130','YE','Windows.10.cfy.7cz.i3x.Chrome.w80.5my.ieu','*','1772583028956'),(41,'عضو','medo','medo','176.123.30.83','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772616852159'),(42,'عضو','medo','medo','213.246.11.161','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772620463639'),(43,'عضو','medo','medo','176.123.25.164','YE','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','*','1772664889595'),(44,'عضو','chatmaster11','admin','176.123.25.164','YE','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772669590680'),(45,'عضو','chatmaster11','admin','89.187.162.182','SG','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','*','1772663035850'),(46,'زائر','Zhsj','Zhsj','176.123.25.164','YE','Android.10.8eq.ak9.3p8.Chrome.hxf.xxk.98k','*','1772668561577');
/*!40000 ALTER TABLE `logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `names`
--

DROP TABLE IF EXISTS `names`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `names` (
  `id` int NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=50 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `names`
--

LOCK TABLES `names` WRITE;
/*!40000 ALTER TABLE `names` DISABLE KEYS */;
INSERT INTO `names` VALUES (1,'378','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.20.74','Zhsj','Zhsj'),(2,'3','Windows.10.bxb.9yn.ox7.Chrome.3dy.x68.79j','176.123.20.74','chatmaster11','chatmaster11'),(3,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.20.74','chatmaster11','chatmaster11'),(4,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','134.35.7.76','chatmaster11','chatmaster11'),(5,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','175.110.21.89','chatmaster11','chatmaster11'),(6,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','80.253.181.17','chatmaster11','chatmaster11'),(7,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','134.35.172.223','chatmaster11','chatmaster11'),(8,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','175.110.36.98','chatmaster11','chatmaster11'),(9,'563','Windows.10.0nv.l97.py5.Chrome.w33.93d.nke','176.123.27.123','ffff','ffff'),(10,'3','Windows.10.bxb.9yn.ox7.Chrome.3dy.x68.79j','176.123.27.123','chatmaster11','chatmaster11'),(11,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.27.123','chatmaster11','chatmaster11'),(12,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.24.30','chatmaster11','chatmaster11'),(13,'358','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.24.30','Zhsj','Zhsj'),(14,'474','Android.10.c3l.5qq.mdc.Chrome.5gv.zn8.gz2','176.123.24.30','تتتت','تتتت'),(15,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.24.30','chatmaster11','chatmaster11'),(16,'3','Android.13.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.24.30','chatmaster11','chatmaster11'),(17,'678','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','176.123.24.30','يديدسم','يديدسم'),(18,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','134.35.22.71','chatmaster11','chatmaster11'),(19,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.21.103','chatmaster11','chatmaster11'),(20,'788','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.21.103','Zhsj','Zhsj'),(21,'684','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.21.103','kjkl','kjkl'),(22,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.21.103','chatmaster11','chatmaster11'),(23,'3','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.29.143','chatmaster11','chatmaster11'),(24,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.29.143','chatmaster11','chatmaster11'),(25,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.29.143','medo','medo'),(26,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.29.143','admin','chatmaster11'),(27,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.16.68','admin','chatmaster11'),(28,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.16.68','medo','medo'),(29,'497','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.16.68','kjkl','kjkl'),(30,'861','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','176.123.16.68','يديدسم','يديدسم'),(31,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.25.158','admin','chatmaster11'),(32,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.25.158','medo','medo'),(33,'3','Android.13.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.25.158','admin','chatmaster11'),(34,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.18.170','medo','medo'),(35,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.18.170','admin','chatmaster11'),(36,'342','Android.10.l57.tdg.1s8.Chrome.vvr.ml8.95v','176.123.18.170','يديدسم','يديدسم'),(37,'798','Android.11.iw6.uaj.l1x.Chrome.aha.a51.hlj','176.123.18.170','Banss','Banss'),(38,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.27.49','medo','medo'),(39,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.27.49','admin','chatmaster11'),(40,'375','Windows.10.cfy.7cz.i3x.Chrome.w80.5my.ieu','176.123.27.49','kjkl','kjkl'),(41,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.31.130','admin','chatmaster11'),(42,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.31.130','medo','medo'),(43,'347','Windows.10.cfy.7cz.i3x.Chrome.w80.5my.ieu','176.123.31.130','kjkl','kjkl'),(44,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.30.83','medo','medo'),(45,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','213.246.11.161','medo','medo'),(46,'5','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.25.164','medo','medo'),(47,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','176.123.25.164','admin','chatmaster11'),(48,'3','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','89.187.162.182','admin','chatmaster11'),(49,'512','Android.10.8eq.ak9.3p8.Chrome.hxf.xxk.98k','176.123.25.164','Zhsj','Zhsj');
/*!40000 ALTER TABLE `names` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notext`
--

DROP TABLE IF EXISTS `notext`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notext` (
  `id` int NOT NULL AUTO_INCREMENT,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `v` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `owner` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bars` tinyint(1) DEFAULT '1',
  `Vpn` tinyint(1) DEFAULT '0',
  `Gust` text COLLATE utf8mb4_unicode_ci,
  `datafinish` datetime DEFAULT CURRENT_TIMESTAMP,
  `MaxRep` int DEFAULT '3',
  `Tv` text COLLATE utf8mb4_unicode_ci,
  `Vistor` text COLLATE utf8mb4_unicode_ci,
  `room` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isbanner` tinyint(1) DEFAULT '0',
  `rc` tinyint(1) DEFAULT '0',
  `cooment` tinyint(1) DEFAULT '0',
  `offline` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `owner`
--

LOCK TABLES `owner` WRITE;
/*!40000 ALTER TABLE `owner` DISABLE KEYS */;
INSERT INTO `owner` VALUES (1,1,0,'','2026-02-25 01:06:39',3,'','','D8D8A9A9C0',0,1,NULL,0);
/*!40000 ALTER TABLE `owner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `powers`
--

DROP TABLE IF EXISTS `powers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `powers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `powers` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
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
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rooms` (
  `idroom` int NOT NULL AUTO_INCREMENT,
  `about` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pass` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `rmli` int DEFAULT '0',
  `mic` int DEFAULT '0',
  `welcome` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `broadcast` tinyint(1) DEFAULT '0',
  `deleted` tinyint(1) DEFAULT '0',
  `needpass` tinyint(1) DEFAULT '0',
  `color` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '#000000',
  `max` int DEFAULT '0',
  `stage_count` int DEFAULT '5',
  `room_owner_meta` text COLLATE utf8mb4_unicode_ci,
  `stage_state` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`idroom`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms`
--

LOCK TABLES `rooms` WRITE;
/*!40000 ALTER TABLE `rooms` DISABLE KEYS */;
INSERT INTO `rooms` VALUES (1,'غرفه عامة','chatmaster','','D8D8A9A9C0','#1','الغرفة العامة','picroom/1772580900515.jpg',0,5,'مرحبا بيكم و حياكم في الغرفة العامة',1,1,0,'#0000',40,5,'{\"ownerId\":\"#1\",\"ownerUser\":\"system\",\"ownerTopic\":\"System\",\"badge_id\":\"\",\"badge\":{\"name\":\"\",\"bg\":\"\",\"icon\":\"\",\"bg_type\":\"static\"},\"assignments\":[{\"userId\":\"#3\",\"userUser\":\"chatmaster11\",\"userTopic\":\"admin\",\"badge_id\":\"rb_1772246173563\",\"badge\":{\"name\":\"مالك الغرفة\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #ff0000, #ffffff)\",\"icon\":\"/room_badges/1772246171505.gif\",\"bg_type\":\"animated\"}},{\"userId\":\"#5\",\"userUser\":\"medo\",\"userTopic\":\"medo\",\"badge_id\":\"\",\"badge\":{\"name\":\"\",\"bg\":\"\",\"icon\":\"\",\"bg_type\":\"static\"}}]}','{\"1\":0,\"2\":0,\"3\":0,\"4\":0,\"5\":0}'),(2,'وستسس','chatmaster11','','jmuz8zqc0w','#3','ءننسنس','picroom/1772162435189.jpg',0,5,'ستنسس',0,1,0,'#A05',20,5,'{\"ownerId\":\"#3\",\"ownerUser\":\"system\",\"ownerTopic\":\"System\",\"badge_id\":\"\",\"badge\":{\"name\":\"\",\"bg\":\"\",\"icon\":\"\",\"bg_type\":\"static\"},\"assignments\":[{\"userId\":\"#5\",\"userUser\":\"medo\",\"userTopic\":\"medo\",\"badge_id\":\"rb_1772246173563\",\"badge\":{\"name\":\"مالك الغرفة\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #ff0000, #ffffff)\",\"icon\":\"/room_badges/1772246171505.gif\",\"bg_type\":\"animated\"}}]}','{\"1\":0,\"2\":0,\"3\":0,\"4\":0,\"5\":0}');
/*!40000 ALTER TABLE `rooms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `settings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `site` text COLLATE utf8mb4_unicode_ci,
  `dro3` text COLLATE utf8mb4_unicode_ci,
  `them` text COLLATE utf8mb4_unicode_ci,
  `cover` text COLLATE utf8mb4_unicode_ci,
  `emo` text COLLATE utf8mb4_unicode_ci,
  `sico` text COLLATE utf8mb4_unicode_ci,
  `room_badges` text COLLATE utf8mb4_unicode_ci,
  `site_badges` text COLLATE utf8mb4_unicode_ci,
  `gifts_git` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES (1,'{\"bg\": \"406149\", \"msgst\": \"5\", \"allowg\": true, \"bclikes\": \"0\", \"buttons\": \"2D4634\", \"pmlikes\": \"0\", \"allowreg\": true, \"miclikes\": \"0\", \"notlikes\": \"0\", \"walllikes\": \"{\\\"likeMsgRoom\\\":\\\"0\\\",\\\"lengthMsgRoom\\\":\\\"100\\\",\\\"lengthMsgPm\\\":\\\"100\\\",\\\"lengthMsgBc\\\":\\\"100\\\",\\\"lengthUserReg\\\":\\\"20\\\",\\\"lengthUserG\\\":\\\"20\\\",\\\"bclikes\\\":\\\"0\\\"}\", \"background\": \"FFFFFF\", \"fileslikes\": \"0\", \"siteScript\": \"script.txt\", \"wallminutes\": \"0\"}','[\"1772580558341.gif\"]','[\"1604251846871.gif\",\"1772252251960.gif\",\"1772580666491.gif\"]','[\"1772580581175.gif\"]','[\"1772501928473.gif\"]','[\"1604252172995.gif\",\"1772252160489.gif\",\"1772580642594.gif\"]','[{\"id\":\"rb_1772246173563\",\"name\":\"مالك الغرفة\",\"bg\":\"linear-gradient(60deg, #ff0000, #fff200, #ff0000, #ffffff)\",\"icon\":\"/room_badges/1772246171505.gif\",\"bg_type\":\"animated\"},{\"id\":\"rb_1772246249976\",\"name\":\"مشرف الغرفة\",\"bg\":\"linear-gradient(60deg, #a20101, #a20101, #a20101, #a20101)\",\"icon\":\"/room_badges/1772246247221.gif\",\"bg_type\":\"static\"}]','[{\"id\":\"sb_1772251631930\",\"name\":\"مالك الموقع\",\"bg\":\"linear-gradient(60deg, #fa0000, #004cff, #5c0a0a, #261075)\",\"icon\":\"/room_badges/1772251906714.gif\",\"bg_type\":\"animated\"}]','[{\"id\":\"soyn5htr1772414888129\",\"file\":\"1772414886653.jpg\",\"coin\":10}]');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `site`
--

DROP TABLE IF EXISTS `site`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `site` (
  `id` int NOT NULL AUTO_INCREMENT,
  `banner` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `host` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ids` int DEFAULT NULL,
  `logo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site`
--

LOCK TABLES `site` WRITE;
/*!40000 ALTER TABLE `site` DISABLE KEYS */;
INSERT INTO `site` VALUES (1,'1772580532280.jpg','127.0.0.1',1,'1772580541898.jpg');
/*!40000 ALTER TABLE `site` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stats`
--

DROP TABLE IF EXISTS `stats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stats` (
  `id` int NOT NULL AUTO_INCREMENT,
  `state` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `room` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `time` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stats`
--

LOCK TABLES `stats` WRITE;
/*!40000 ALTER TABLE `stats` DISABLE KEYS */;
INSERT INTO `stats` VALUES (1,'إعدادت الموقع','chatmaster11','حفظ','','176.123.20.74','1771985027451'),(2,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.20.74','1771985055399'),(3,'تعديل اعجابات','chatmaster11','chatmaster11','الغرفة العامة','176.123.20.74','1771985112572'),(4,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.20.74','1771985126232'),(5,'مسح رسالة عامة','chatmaster11','chatmaster11','الغرفة العامة','176.123.20.74','1771987384127'),(6,'مسح رسالة عامة','chatmaster11','chatmaster11','الغرفة العامة','176.123.20.74','1771987386242'),(7,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.20.74','1771987477568'),(8,'إعدادت الموقع','chatmaster11','حفظ','','176.123.20.74','1771987513716'),(9,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.27.123','1772070518265'),(10,'إعدادت الموقع','chatmaster11','حفظ','','176.123.27.123','1772070913892'),(11,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772142814198'),(12,'تعديل اعجابات','chatmaster11','تتتت','الغرفة العامة','176.123.24.30','1772143019693'),(13,'تعديل اعجابات','chatmaster11','تتتت','الغرفة العامة','176.123.24.30','1772143426486'),(14,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772144178069'),(15,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772144595829'),(16,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772144890973'),(17,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772145483620'),(18,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772145778517'),(19,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772146013052'),(20,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772146453007'),(21,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772147175743'),(22,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772147581062'),(23,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772147819330'),(24,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772148066350'),(25,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772148324265'),(26,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772148700347'),(27,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772151906278'),(28,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772152103618'),(29,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772153183320'),(30,'تعديل اعجابات','chatmaster11','Zhsj','الغرفة العامة','176.123.24.30','1772153413040'),(31,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.24.30','1772161818298'),(32,'تعديل اعجابات','chatmaster11','يديدسم','الغرفة العامة','176.123.24.30','1772161978505'),(33,'تعديل اعجابات','chatmaster11','يديدسم','الغرفة العامة','176.123.24.30','1772162273643'),(34,'مسح رسالة عامة','chatmaster11','chatmaster11','الغرفة العامة','176.123.24.30','1772162381388'),(35,'مسح رسالة عامة','chatmaster11','chatmaster11','الغرفة العامة','176.123.24.30','1772162382443'),(36,'انشاء غرفه','chatmaster11','chatmaster11','ءننسنس','176.123.24.30','1772162443335'),(37,'عضويه مميزه','chatmaster11','chatmaster11','','134.35.22.71','1772216071102'),(38,'تعديل اعجابات','chatmaster11','kjkl','الغرفة العامة','176.123.21.103','1772229897323'),(39,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.21.103','1772230533281'),(40,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.21.103','1772232121526'),(41,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.29.143','1772246390141'),(42,'تعديل اعجابات','chatmaster11','medo','الغرفة العامة','176.123.29.143','1772246460191'),(43,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.29.143','1772246511432'),(44,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.29.143','1772246537063'),(45,'تعديل غرفه','chatmaster11','chatmaster11','الغرفة العامة','176.123.29.143','1772246551013'),(46,'تعديل غرفه','chatmaster11','chatmaster11','ءننسنس','176.123.29.143','1772247522784'),(47,'إظافة بنر','admin','chatmaster11','','176.123.29.143','1772252161268'),(48,'إظافة  اطار للصورة','admin','chatmaster11','','176.123.29.143','1772252190868'),(49,'إظافة ثيم','admin','chatmaster11','','176.123.29.143','1772252252470'),(50,'تعديل غرفه','admin','chatmaster11','الغرفة العامة','176.123.25.158','1772408030417'),(51,'تعديل صلاحية','admin','[admin] medo','','176.123.25.158','1772414533929'),(52,'إضافة هدية git','admin','chatmaster11','','176.123.25.158','1772414888131'),(53,'إضافة coin سرية','admin','medo','amount=10000000','176.123.25.158','1772415203029'),(54,'إعدادت الموقع','chatmaster11','حفظ','','176.123.25.158','1772415993954'),(55,'إعدادت الموقع','chatmaster11','حفظ','','176.123.25.158','1772416105124'),(56,'إظافة إختصار','chatmaster11','س1','','176.123.25.158','1772420596922'),(57,'حذف منشور','medo','chatmaster11','','176.123.25.158','1772422125506'),(58,'حذف منشور','medo','chatmaster11','','176.123.25.158','1772422126444'),(59,'حذف منشور','medo','chatmaster11','','176.123.25.158','1772422127424'),(60,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772496421333'),(61,'تعديل اعجابات','medo','Banss','الغرفة العامة','176.123.18.170','1772497182636'),(62,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772497493887'),(63,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772497538958'),(64,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772497803226'),(65,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772497816943'),(66,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772497859577'),(67,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772498029996'),(68,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772498036255'),(69,'مسح هدية | ايقونه','admin','chatmaster11','','176.123.18.170','1772498813077'),(70,'مسح هدية | ايقونه','admin','chatmaster11','','176.123.18.170','1772498815591'),(71,'إظافة هدية','admin','chatmaster11','','176.123.18.170','1772498820731'),(72,'إظافة هدية','admin','chatmaster11','','176.123.18.170','1772498826428'),(73,'إعدادت الموقع','chatmaster11','حفظ','','176.123.18.170','1772500283816'),(74,'تعديل غرفه','admin','chatmaster11','الغرفة العامة','176.123.18.170','1772501650384'),(75,'تعديل اعجابات','admin','medo','الغرفة العامة','176.123.18.170','1772501667646'),(76,'تعديل اعجابات','admin','medo','الغرفة العامة','176.123.18.170','1772501684165'),(77,'تعديل زخرفة','admin','medo','medoجحوة','176.123.18.170','1772501702817'),(78,'تعديل زخرفة','admin','medoجحوة','medo','176.123.18.170','1772501712872'),(79,'مسح فيس | ايقونه','admin','chatmaster11','','176.123.18.170','1772501923365'),(80,'إظافة فيس ','admin','chatmaster11','','176.123.18.170','1772501928736'),(81,'نقل إلى غرفة','admin','medo','الغرفة العامة','176.123.18.170','1772502113714'),(82,'تعديل صلاحية','admin','[admin] medo','','176.123.18.170','1772502133841'),(83,'تعديل صلاحية','admin','[] medo','','176.123.18.170','1772502145255'),(84,'تعديل صلاحية','admin','[admin] medo','','176.123.18.170','1772502178180'),(85,'تعديل صلاحية','admin','[] medo','','176.123.18.170','1772502186334'),(86,'اسكات','admin','medo','','176.123.18.170','1772502216797'),(87,'الغاء اسكات','admin','medo','','176.123.18.170','1772502250937'),(88,'طرد من الغرفة','admin','medo','الغرفة العامة','176.123.18.170','1772502267378'),(89,'حذف صورة','admin','medo','','176.123.18.170','1772502308005'),(90,'باند','chatmaster11','medo','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.18.170','1772502393639'),(91,'فك حظر','chatmaster11','medo','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','176.123.18.170','1772502449686'),(92,'إظافة هدية','admin','chatmaster11','','176.123.31.130','1772580558555'),(93,'مسح هدية | ايقونه','admin','chatmaster11','','176.123.31.130','1772580560580'),(94,'مسح هدية | ايقونه','admin','chatmaster11','','176.123.31.130','1772580561383'),(95,'إظافة  اطار للصورة','admin','chatmaster11','','176.123.31.130','1772580581417'),(96,'مسح اطار صورة | ايقونه','admin','chatmaster11','','176.123.31.130','1772580582540'),(97,'مسح اطار صورة | ايقونه','admin','chatmaster11','','176.123.31.130','1772580583370'),(98,'إظافة بنر','admin','chatmaster11','','176.123.31.130','1772580645755'),(99,'إظافة ثيم','admin','chatmaster11','','176.123.31.130','1772580667068'),(100,'تعديل غرفه','admin','chatmaster11','الغرفة العامة','176.123.31.130','1772580902827');
/*!40000 ALTER TABLE `stats` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storie`
--

DROP TABLE IF EXISTS `storie`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `storie` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `lastUpdated` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `item` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT '[]',
  `seen` tinyint(1) DEFAULT '0',
  `currentPreview` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT '[]',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storie`
--

LOCK TABLES `storie` WRITE;
/*!40000 ALTER TABLE `storie` DISABLE KEYS */;
INSERT INTO `storie` VALUES (1,'ro39wesujeaoarkprfv2hnvieignrek','/pic/1771987262817.jpg','chatmaster11',' ','','[{\"itid\":\"lipvp9u5pjtbouku3dlc\",\"type\":\"video\",\"length\":3,\"src\":\"/sendfile/1771987911691.mp4\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1771987876.941,\"seen\":false}]',0,'1771987876.941'),(2,'ro39wesujeaoarkprfv2hnvieignrek','/pic/1772580814682.jpg','admin',' ','','[{\"itid\":\"2fd6teukg7rk6dzm6hmj\",\"type\":\"photo\",\"length\":3,\"src\":\"/sendfile/1772664670584.jpg\",\"preview\":\" \",\"link\":\"\",\"linkText\":false,\"time\":1772664635.824,\"seen\":false}]',0,'1772664635.824');
/*!40000 ALTER TABLE `storie` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sub`
--

DROP TABLE IF EXISTS `sub`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sub` (
  `id` int NOT NULL AUTO_INCREMENT,
  `iduser` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sub` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `topic1` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `timestart` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `timefinish` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `timeis` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sub`
--

LOCK TABLES `sub` WRITE;
/*!40000 ALTER TABLE `sub` DISABLE KEYS */;
INSERT INTO `sub` VALUES (1,'5','','medo','medo','1772502186308','1772502186308','0');
/*!40000 ALTER TABLE `sub` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `idreg` int NOT NULL AUTO_INCREMENT,
  `bg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '#FFFFFF',
  `mcol` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '#000000',
  `ucol` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '#000000',
  `evaluation` int DEFAULT '0',
  `ico` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `ip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `fp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `uid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `msg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '(عضو جديد)',
  `pic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'pic.png',
  `pich` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'pich.png',
  `power` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `rep` bigint DEFAULT '0',
  `topic` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `youtub` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `them` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `cover` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `loginG` tinyint(1) DEFAULT '0',
  `muted` tinyint(1) DEFAULT '0',
  `documentationc` int DEFAULT '0',
  `lastssen` text COLLATE utf8mb4_unicode_ci,
  `joinuser` text COLLATE utf8mb4_unicode_ci,
  `site_badge_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `site_badge` text COLLATE utf8mb4_unicode_ci,
  `coins` bigint DEFAULT '0',
  `gift_ico` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  PRIMARY KEY (`idreg`),
  UNIQUE KEY `username` (`username`),
  KEY `idx_users_uid` (`uid`),
  KEY `idx_users_lid` (`lid`),
  KEY `idx_users_token` (`token`),
  KEY `idx_users_ip` (`ip`),
  KEY `idx_users_fp` (`fp`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','mvqidm8wjxs2vwjrhnlbbw25mtlmgho','15zarbz6qmjrmgx2fnukws','(عضو جديد)','pic.png','pich.png','ispower',0,'mohammed','mohammed','sha1$4dd2235f$1$87b432a4fedc3fe73ecb7e9f371c76650648f72f','h3w4t3a3ytb4btfl6htl1nk327ngb4fzfv4sij5g2wfge7tvafnqevlo5nmp5dh00kvmw93321nqjgwdik3tp6p6xsni5peshsn2mfqkuwdjee6big4r2lffcfcvnnxpzo7dcfwaay9tiuzb3kg579iwkncxkn9jo6p5vqnjyoyumsdby','','','',0,0,1,NULL,'1771981598748','','',0,''),(2,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','em7aqwukoyaghicc896p7ails1yct22','4696iz2d3pkl4995jfewpg','(عضو جديد)','pic.png','pich.png','Hide',0,'seohost','safari2023','sha1$ff8310e4$1$f27c0f25b663ad2ad222973171e94567ebb8786f','8198xa19ljl9bia05634qlx0kkx51xygearfqznzxred98hggckny1h75m310z0p2m68nytj95168710c7cw9haor1963khxnpgiwo5t1zc44lsphyuvkqi69n7ke7krcyvnx15vh1amklnwks5iikcxmisjo82utxmlvfh4nbf8ehauu','','','',0,0,1,NULL,'1771981598749','','',0,''),(3,'#FFFFFF','#000000','#000000',12,'/sico/1772580642594.gif','176.123.25.164','Windows.10.2qp.jlq.s6b.Chrome.qab.626.2fp','GYjwNFCkZJIDGRNLAAAd','ro39wesujeaoarkprfv2hnvieignrek','s4nnbhs0w7k0xfumxxw9ix','(عضو جديد)','/pic/1772580814682.jpg','/pic2/1772580819052.jpg','chatmaster',50000035,'admin','chatmaster11','sha1$c51bb41c$1$16824ad4042a4cfdf27792422042aa55078d7cb2','s5pe0rmf62lhv0hvapy5lvrpl5tbj214bp7locndtbxmx7qzblpqzvkd9cyragdfouhdm5absfki950d9sbh0bgbziry372jp2pxsqaymvlrfglw5vl2fhnz6ud5ew2uvv4hjrk81gdedxp5vwfazpqq76dskt6kkfgskidjlcne5r2y7','','/them/1604251846871.gif','/cover/1772580581175.gif',1,0,1,'1772669186062','1771981598750','sb_1772251631930','{\"id\":\"sb_1772251631930\",\"name\":\"مالك الموقع\",\"bg\":\"linear-gradient(60deg, #fa0000, #004cff, #5c0a0a, #261075)\",\"icon\":\"/room_badges/1772251906714.gif\",\"bg_type\":\"animated\"}',0,'/dro3/1772580558341.gif'),(4,'#FFFFFF','#000000','#000000',0,'','192.168.1.1','','','tcjs3di56qngs38636sm5h3rwopofz1','5v84efb1o9fqdyg0po5jzt','(عضو جديد)','pic.png','pich.png','chatmaster',0,'chatmaster','chatmaster','sha1$9a026f55$1$48b6189e1d25a3852c3f26fb2a2cbe5c726ccbe6','tkhmcbs9404malds01bh8f7ht0qm22eb189stwra32a5j8csyukp3kxzcuyv0r9kabbnv0c5b7xomp28h6sv32m6kr415oyymun4wjfo2py6pbdnw9i8jhasr3sqpyhwb0011twzmcqvciqnzyqnksn47ftwlg6tox28eibmsvzkjd0fy','','','',0,0,1,NULL,'1771981598750','','',0,''),(5,'#FFFFFF','#000000','#000000',23,'/gifts_git/1772414886653.jpg','176.123.25.164','Android.10.ykw.4nx.gjs.Chrome.58k.0oh.a5a','VxPi9UXi3mcUoivTAAAR','lsnzkw7khpq604x8giekkk2rg03hk30','dnkb9jk2njfdqt0rbglumr',' ، لست نصا يمكن ازالتة انا الفكرة، لست نصا يمكن ازالتة انا الفكرة','/pic/1772581270339.jpg','/pic2/1772581281140.jpg','',76786808,'medo','medo','sha1$b529aa5f$1$c2c8731dc99c1e64579b9424d35e4f89b4417723','1hpxqtb5u6nzkh2fr29h2f7vz3or7hcmsw2rhdezt804vjufwn5qdj9ckb2m8gyvi1d9f2bzd9q5dke3l3r1uo5vxgwt832su9wey1vqtv5qjfjyxen21sxuim85gobl07moixlfta1lah7qvk9cc5lr7jupl4vxitckm306yjukjnu3w','','','',0,0,0,'1772620558336','1772246436768','','{}',10000040,'/dro3/1772498820365.gif');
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

-- Dump completed on 2026-03-05  0:18:44
