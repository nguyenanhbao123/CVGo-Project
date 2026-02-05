-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: cvgo
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `applications`
--

DROP TABLE IF EXISTS `applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `applications` (
  `application_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `cover_letter` text COLLATE utf8mb4_unicode_ci,
  `status` enum('pending','reviewing','interview','accepted','rejected') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `applied_at` datetime DEFAULT NULL,
  `reviewed_at` datetime DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`application_id`),
  UNIQUE KEY `unique_application` (`student_id`,`job_id`),
  KEY `job_id` (`job_id`),
  CONSTRAINT `applications_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `applications_ibfk_2` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `applications`
--

LOCK TABLES `applications` WRITE;
/*!40000 ALTER TABLE `applications` DISABLE KEYS */;
INSERT INTO `applications` VALUES ('APP092B638C','STD7D2AC61A','JOB2B516BD3','','rejected','2025-12-30 07:24:32','2026-01-29 12:50:14','Quick action'),('APP1030E6F3','STD7D2AC61A','JOBAC1EEA1D','','pending','2025-12-30 07:20:09',NULL,NULL),('APP1A1F1C1B','STD42D1FA49','JOB33688110','','pending','2025-12-29 08:39:29',NULL,NULL),('APP22942FE0','STD42D1FA49','JOBF939E40E','','interview','2026-01-29 13:48:10','2026-01-29 17:14:40','Quick action'),('APP242044C4','STDFB5F1AC2','JOBEB0BECE3','','pending','2026-01-30 05:20:54',NULL,NULL),('APP4ACAE163','STD42D1FA49','JOBDFA54094','','interview','2026-01-29 17:38:55','2026-01-29 17:39:30','Quick action'),('APP650B46EB','STD42D1FA49','JOB9B7F750E','','pending','2026-01-29 13:04:45',NULL,NULL),('APPB21F01EC','STD42D1FA49','JOB5A11D171','','interview','2026-01-29 13:40:18','2026-01-29 17:14:28','Quick action'),('APPBAEC17CD','STD42D1FA49','JOB2B516BD3','','rejected','2025-12-29 08:09:47','2026-01-29 12:42:24','Quick action'),('APPD9C8D12A','STD7D2AC61A','JOB33688110','Tôi có 2 năm kinh nghiệm...','pending','2025-12-30 07:18:26',NULL,NULL),('APPE11D12C6','STDFC0A5989','JOB2B516BD3','Tôi có 1 năm kinh nghiệm làm Backend...','accepted','2025-12-29 07:47:55','2025-12-30 09:00:04','Quick action'),('APPE4D1E224','STD42D1FA49','JOBEB0BECE3','','interview','2026-01-29 13:28:52','2026-01-29 17:14:32','Quick action'),('APPEE34761B','STD42D1FA49','JOBAC1EEA1D','','pending','2026-01-29 13:29:31',NULL,NULL);
/*!40000 ALTER TABLE `applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `companies`
--

DROP TABLE IF EXISTS `companies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `companies` (
  `company_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `industry` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company_size` enum('1-50','51-200','201-500','501-1000','1000+') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tax_code` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `website` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `logo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `province` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `district` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address_detail` text COLLATE utf8mb4_unicode_ci,
  `phone` varchar(15) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_verified` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `tax_image_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contract_image_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `verification_status` enum('none','pending','approved','rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'none',
  `rejection_reason` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`company_id`),
  UNIQUE KEY `user_id` (`user_id`),
  UNIQUE KEY `tax_code` (`tax_code`),
  CONSTRAINT `companies_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `companies`
--

LOCK TABLES `companies` WRITE;
/*!40000 ALTER TABLE `companies` DISABLE KEYS */;
INSERT INTO `companies` VALUES ('COM06A528F6','USR208F0700','',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'2026-01-29 01:37:14',NULL,NULL,'none',NULL),('COM073051AA','USR81BAD539','FPT Software','IT Outsourcing','51-200','55555555555','https://fpt.com','công ty đầy đủ các thành phần','/static/uploads/logos/5f6c98b2-628a-493f-a79a-942170aebc48_a8bc737063fa053a8fd523aedfc6ee9b.png','Hồ Chí Minh','Quận 1','98  lê lợi','0334867140',1,'2025-12-24 08:46:29',NULL,NULL,'approved',NULL),('COM10E82B4D','USRD611A811','',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'2025-12-26 07:28:18',NULL,NULL,'none',NULL),('COM28584B00','USR37DAE23E','',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'2025-12-30 08:31:55',NULL,NULL,'none',NULL),('COM3D86D505','USR13DF18B1','VNG Corporation','Product',NULL,NULL,NULL,NULL,NULL,'Hồ Chí Minh',NULL,NULL,NULL,1,'2025-12-24 08:46:29',NULL,NULL,'none',NULL),('COMC0E0EECD','USR624804AD','FPT Software','ff',NULL,'55555555556','https://fpt.com','fffff','/static/uploads/logos/e68b39cb-7144-49da-9392-f5838e7c1ecc_a8bc737063fa053a8fd523aedfc6ee9b.png','fffff','ffff','ffff','ffff',0,'2026-01-29 07:03:00',NULL,NULL,'none',NULL);
/*!40000 ALTER TABLE `companies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `experiences`
--

DROP TABLE IF EXISTS `experiences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `experiences` (
  `experience_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('work','project','internship','volunteer') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `title` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `is_current` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  PRIMARY KEY (`experience_id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `experiences_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `experiences`
--

LOCK TABLES `experiences` WRITE;
/*!40000 ALTER TABLE `experiences` DISABLE KEYS */;
INSERT INTO `experiences` VALUES ('EXP56122D4F','STDBC83B32D','project','intern','fpt sowft ','được tham gia sâu vào lập trình ','2025-02-02','2026-12-01',0,'2026-01-28 07:47:47'),('EXP6112E27B','STD7D2AC61A','work','Backend Intern','FPT Software','Join our Zalo team to build amazing user interfaces.','2023-01-01','2023-06-01',0,'2025-12-25 06:31:56'),('EXPA98AC087','STDFC0A5989','internship','Python Backend Intern','FPT Software','Tham gia phát triển hệ thống Backend sử dụng ngôn ngữ Python và Flask Framework. Thiết kế và tối ưu hóa cơ sở dữ liệu MySQL. Quản lý mã nguồn bằng Git và tham gia quy trình Scrum. Nghiên cứu và tích hợp các module AI/Machine Learning cơ bản vào ứng dụng web.','2023-01-01','2023-06-01',0,'2025-12-24 08:49:47'),('EXPD1904A6D','STDFB5F1AC2','work','','','',NULL,NULL,0,'2026-01-30 05:19:29'),('EXPE6241FDD','STD42D1FA49','work','back end','fpt ','làm tốt',NULL,NULL,0,'2026-01-29 11:39:56');
/*!40000 ALTER TABLE `experiences` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `interview_messages`
--

DROP TABLE IF EXISTS `interview_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `interview_messages` (
  `message_id` int NOT NULL AUTO_INCREMENT,
  `session_id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sender` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `timestamp` datetime DEFAULT NULL,
  `score` int DEFAULT NULL COMMENT 'Score from 0-10 for user answers',
  `feedback` text COLLATE utf8mb4_unicode_ci COMMENT 'AI feedback for user answers',
  PRIMARY KEY (`message_id`),
  KEY `session_id` (`session_id`),
  CONSTRAINT `interview_messages_ibfk_1` FOREIGN KEY (`session_id`) REFERENCES `interview_sessions` (`session_id`)
) ENGINE=InnoDB AUTO_INCREMENT=157 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `interview_messages`
--

LOCK TABLES `interview_messages` WRITE;
/*!40000 ALTER TABLE `interview_messages` DISABLE KEYS */;
INSERT INTO `interview_messages` VALUES (1,'cc216e7d-3349-4c04-8a3c-1c997102f598','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-29 19:48:02',NULL,NULL),(2,'cc216e7d-3349-4c04-8a3c-1c997102f598','user','Alo alo 12341234.','2026-01-29 19:50:12',NULL,NULL),(3,'cc216e7d-3349-4c04-8a3c-1c997102f598','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-29 19:50:12',NULL,NULL),(4,'e74c6cd6-910a-4595-ba5c-97168efddf31','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-29 19:50:30',NULL,NULL),(5,'c5c3f194-8ca2-499a-8eed-39b3be3c3000','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-29 19:53:27',NULL,NULL),(6,'292abb45-def3-40d7-a475-8cd09043fdbb','ai','Chào bạn Anh bảo. Chúng ta hãy bắt đầu ngay nhé. Bạn có thể chia sẻ về kinh nghiệm của mình với các framework hoặc thư viện frontend hiện đại (như React, Angular, Vue) không, và bạn thấy điểm mạnh, điểm yếu chính của chúng khi áp dụng vào các dự án thực tế là gì?','2026-01-29 19:56:50',NULL,NULL),(7,'292abb45-def3-40d7-a475-8cd09043fdbb','user','Chào bạn, anh bảo.','2026-01-29 19:57:12',NULL,NULL),(8,'292abb45-def3-40d7-a475-8cd09043fdbb','ai','Cảm ơn bạn. Mời bạn tiếp tục chia sẻ về kinh nghiệm của mình với các framework hoặc thư viện frontend hiện đại (như React, Angular, Vue), cũng như điểm mạnh, điểm yếu chính của chúng khi áp dụng vào các dự án thực tế nhé.','2026-01-29 19:57:16',NULL,NULL),(9,'292abb45-def3-40d7-a475-8cd09043fdbb','user','Nên nên ý chạy nấy dạy, dạy, dạy.','2026-01-29 19:57:41',NULL,NULL),(10,'292abb45-def3-40d7-a475-8cd09043fdbb','ai','Tôi chưa thể đánh giá được câu trả lời của bạn. Chúng ta hãy chuyển sang câu hỏi tiếp theo nhé.\n\nBên cạnh các framework/thư viện hiện đại, bạn có kinh nghiệm với các phương pháp phát triển frontend truyền thống hơn (ví dụ: sử dụng jQuery, vanilla JavaScript, hoặc các cách tiếp cận server-side rendering với template engine) không? Bạn thấy đâu là những điểm khác biệt chính và ưu/nhược điểm của chúng so với các công nghệ hiện đại?','2026-01-29 19:57:49',NULL,NULL),(11,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','ai','Chào bạn Anh bảo. Để bắt đầu, bạn có thể chia sẻ góc nhìn của mình về sự phát triển của các kiến trúc frontend hiện đại trong vài năm gần đây không, và bạn đã từng làm việc với những hình thức kiến trúc nào rồi?','2026-01-29 19:57:53',NULL,NULL),(12,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','user','Tôi đã từng làm việc với các kiến trúc như angola, ờ ciev.','2026-01-29 19:58:21',NULL,NULL),(13,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','ai','Cảm ơn bạn. Các công nghệ bạn nhắc đến khá quen thuộc, nhưng có vẻ bạn chưa đi sâu vào phân tích sự phát triển của kiến trúc frontend hiện đại.\n\nTrong bối cảnh các ứng dụng web ngày càng phức tạp, việc tối ưu hiệu suất frontend là yếu tố then chốt. Bạn có thể chia sẻ kinh nghiệm của mình về các kỹ thuật và công cụ bạn thường sử dụng để cải thiện hiệu suất cho một ứng dụng web không?','2026-01-29 19:58:28',NULL,NULL),(14,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','user','Phẩy.','2026-01-29 19:58:54',NULL,NULL),(15,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','ai','Tôi hiểu. Có vẻ như bạn cần thêm thời gian để phân tích câu hỏi đó. Vậy chúng ta hãy chuyển sang một tình huống thực tế hơn nhé:\n\nGiả sử bạn được giao một dự án frontend mới mà team quyết định sử dụng một framework hoặc thư viện mà bạn chưa từng có kinh nghiệm làm việc trước đây. Bạn sẽ làm gì để nhanh chóng tiếp cận và đảm bảo dự án vẫn đi đúng tiến độ?','2026-01-29 19:59:00',NULL,NULL),(16,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','user','Tôi hiểu có vẻ như bạn.','2026-01-29 19:59:05',NULL,NULL),(17,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','ai','Cảm ơn bạn đã tham gia phỏng vấn. Hệ thống sẽ đánh giá kết quả ngay bây giờ.','2026-01-29 19:59:08',NULL,NULL),(18,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','user','Nó sẽ đúng.','2026-01-29 20:00:07',NULL,NULL),(19,'31aa7059-a65f-4b8e-b42f-c2604f1c68e0','ai','Cuộc phỏng vấn đã kết thúc theo quy trình.','2026-01-29 20:00:24',NULL,NULL),(20,'5c38bb47-9b26-456c-a99f-61c4e84d1a83','ai','Chào bạn Anh. Để bắt đầu, bạn có thể chia sẻ kinh nghiệm của mình với các framework và thư viện frontend hiện đại phổ biến, và dự án nào bạn cảm thấy đã giúp bạn khám phá nhiều hình thức phát triển frontend khác nhau nhất không?','2026-01-29 20:09:59',NULL,NULL),(21,'5c38bb47-9b26-456c-a99f-61c4e84d1a83','user','Chào bạn anh.','2026-01-29 20:10:59',0,'Ứng viên chưa cung cấp nội dung trả lời cho câu hỏi. Không có thông tin nào để đánh giá kinh nghiệm và kiến thức theo yêu cầu.'),(22,'5c38bb47-9b26-456c-a99f-61c4e84d1a83','ai','Cảm ơn bạn. Mời bạn chia sẻ chi tiết hơn về kinh nghiệm của mình với các framework và thư viện frontend hiện đại, cũng như dự án bạn cảm thấy đã giúp bạn khám phá nhiều hình thức phát triển frontend khác nhau nhất nhé.','2026-01-29 20:11:06',NULL,NULL),(23,'5c38bb47-9b26-456c-a99f-61c4e84d1a83','user','Ừm, tôi thường kết hợp các loại ờ templates cùng với các api ờ.','2026-01-29 20:11:40',3,'Câu trả lời còn quá chung chung, không đề cập được các framework/thư viện hiện đại cụ thể hay dự án đã giúp ứng viên khám phá nhiều hình thức phát triển frontend khác nhau theo yêu cầu của câu hỏi.'),(24,'5c38bb47-9b26-456c-a99f-61c4e84d1a83','ai','Cảm ơn bạn. Câu trả lời của bạn khá chung chung về việc kết hợp template và API. Để hiểu rõ hơn về kinh nghiệm đa dạng của bạn và khả năng học hỏi, bạn có thể mô tả một dự án mà bạn đã phải làm việc với một kiến trúc frontend hoàn toàn mới hoặc một công nghệ mà bạn chưa từng tiếp xúc trước đây không? Bạn đã tiếp cận việc học hỏi và thích nghi với nó như thế nào?','2026-01-29 20:12:00',NULL,NULL),(25,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','ai','Chào Anh Bảo. Chúng ta hãy bắt đầu ngay nhé.\n\nBạn có thể giải thích sự khác biệt cơ bản giữa Server-Side Rendering (SSR) và Client-Side Rendering (CSR) trong phát triển frontend không? Trường hợp nào thì nên ưu tiên sử dụng hình thức nào?','2026-01-29 20:19:55',NULL,NULL),(26,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','user','Phẩy.','2026-01-29 20:23:50',NULL,NULL),(27,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','ai','Cảm ơn bạn. Có vẻ câu trả lời của bạn chưa được rõ ràng lắm về sự khác biệt và trường hợp sử dụng cụ thể.\n\nTiếp theo, bạn có thể chia sẻ kinh nghiệm của mình với việc tối ưu hóa hiệu suất (performance optimization) cho các ứng dụng frontend không? Bạn đã sử dụng những kỹ thuật hoặc công cụ nào để đạt được điều đó?','2026-01-29 20:23:57',NULL,NULL),(28,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','user','Ừ.','2026-01-29 20:24:48',NULL,NULL),(29,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','ai','Cảm ơn bạn. Có vẻ câu trả lời của bạn chưa chia sẻ cụ thể kinh nghiệm hoặc kỹ thuật nào.\n\nTiếp theo, hãy cùng đến với một tình huống giả định. Giả sử bạn đang làm việc trong một dự án và nhận thấy rằng một công nghệ frontend mới nổi có thể mang lại lợi ích đáng kể cho hiệu suất hoặc khả năng mở rộng của dự án, nhưng cả bạn và team đều chưa có kinh nghiệm với nó. Bạn sẽ làm gì để đánh giá tính khả thi và đề xuất việc áp dụng công nghệ này vào dự án?','2026-01-29 20:24:55',NULL,NULL),(30,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','user','Lâu thế?','2026-01-29 20:26:45',NULL,NULL),(31,'295a4b4c-b6e3-4f0a-adac-c59a065196f6','ai','Cảm ơn bạn đã tham gia phỏng vấn. Hệ thống sẽ đánh giá kết quả ngay bây giờ.','2026-01-29 20:26:49',NULL,NULL),(32,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','ai','Chào bạn Anh bảo, chúng ta hãy bắt đầu phỏng vấn.\n\nĐể bắt đầu, bạn có thể chia sẻ kinh nghiệm của mình với các framework/library frontend hiện đại như React, Angular, hoặc Vue.js không? Bạn đã sử dụng cái nào nhiều nhất và tại sao?','2026-01-29 20:34:42',NULL,NULL),(33,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','user','Tôi đã từng làm việc với react, angola và vejez, trong đó angola là friend world tôi sử dụng nhiều nhất. Lý do là angola cung cấp cấu trúc rõ ràng, thaigroup mạnh phù hợp cho các dự án quy mô lớn và làm việc nhóm.','2026-01-29 20:35:51',5,'Đã nhận câu trả lời của bạn.'),(34,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','ai','Cảm ơn bạn, việc bạn có kinh nghiệm với cả ba framework phổ biến và lý do lựa chọn Angular của bạn rất rõ ràng và hợp lý cho các dự án lớn.\n\nTiếp theo, trong quá trình làm việc, bạn đã từng gặp phải dự án nào yêu cầu bạn phải thích nghi với một công nghệ frontend hoàn toàn mới hoặc một kiến trúc khác biệt đáng kể so với những gì bạn đã quen thuộc không? Bạn đã tiếp cận và học hỏi như thế nào trong tình huống đó?','2026-01-29 20:35:57',NULL,NULL),(35,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','user','Có tôi từng tham gia dự án yêu cầu sử dụng công nghệ ở kiến trúc folder mới so với những gì tôi quen thuộc.','2026-01-29 20:37:29',5,'Đã nhận câu trả lời của bạn.'),(36,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','ai','Vâng, tôi hiểu bạn đã có kinh nghiệm đó.\n\nBây giờ là câu hỏi tình huống thứ ba: Giả sử bạn đang làm việc trên một dự án frontend quan trọng và gặp phải một lỗi rất khó tìm ra (bug) mà dường như không liên quan đến phần code bạn vừa viết. Hơn nữa, dự án này lại sử dụng một thư viện hoặc kiến trúc mà bạn chưa có nhiều kinh nghiệm. Bạn sẽ tiếp cận tình huống này như thế nào để xác định nguyên nhân và khắc phục lỗi một cách hiệu quả nhất?','2026-01-29 20:37:35',NULL,NULL),(37,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','user','Phẩy.','2026-01-29 20:39:12',5,'Đã nhận câu trả lời của bạn.'),(38,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','ai','Cảm ơn bạn đã tham gia phỏng vấn. Hệ thống sẽ đánh giá kết quả ngay bây giờ.','2026-01-29 20:39:15',NULL,NULL),(39,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','user','Cảm ơn bạn đã.','2026-01-29 20:39:46',NULL,NULL),(40,'cf110d5b-b69e-4c67-adc3-3b33363b03bb','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-29 20:39:46',NULL,NULL),(41,'06cd3f0d-bb11-436d-af59-e7e59c4dffb7','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-29 20:41:58',NULL,NULL),(42,'95ad5af1-3460-4f0d-bc55-b45695957e05','ai','Chào Anh bảo, cảm ơn bạn đã đến tham gia phỏng vấn vị trí Lập trình viên Frontend tại FPT Software.\n\nĐể bắt đầu, trong bối cảnh phát triển frontend hiện nay với nhiều công nghệ và xu hướng mới liên tục xuất hiện, bạn có thể chia sẻ về một số công nghệ hoặc kỹ thuật mới mà bạn đã tìm hiểu hoặc áp dụng gần đây? Và theo quan điểm của bạn, đâu là những ưu và nhược điểm chính của chúng khi đưa vào thực tế?','2026-01-29 20:48:13',NULL,NULL),(43,'95ad5af1-3460-4f0d-bc55-b45695957e05','user','Ờ gần đây, tôi tìm hiểu và áp dụng ờ component bây giờ active tieu la gi loading và e cho front end hiện đại.','2026-01-29 20:48:49',NULL,NULL),(44,'95ad5af1-3460-4f0d-bc55-b45695957e05','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-29 20:48:50',NULL,NULL),(45,'0d916331-1dd0-4156-af3c-adde2f1f7d12','ai','Chào Anh, để bắt đầu, bạn có thể chia sẻ kinh nghiệm của mình về việc xây dựng giao diện người dùng bằng các thư viện/framework JavaScript hiện đại như React, Angular hoặc Vue.js không? Cụ thể, bạn thấy ưu điểm chính của việc sử dụng các công nghệ này so với việc phát triển thuần JavaScript truyền thống là gì?','2026-01-30 01:44:05',NULL,NULL),(46,'0d916331-1dd0-4156-af3c-adde2f1f7d12','user','Tôi không biết.','2026-01-30 01:44:38',NULL,NULL),(47,'0d916331-1dd0-4156-af3c-adde2f1f7d12','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 01:44:38',NULL,NULL),(48,'bd8ff237-150e-4265-943a-f090289a1444','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 01:45:16',NULL,NULL),(49,'7998f360-1289-466b-a4e0-291f869fa662','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 01:58:21',NULL,NULL),(50,'beb2ac92-bb63-4461-a3a8-d042e0b94da4','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 01:59:50',NULL,NULL),(51,'c7291adf-601e-4b58-9dc8-24888e56bafb','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 02:04:53',NULL,NULL),(52,'1805e044-0713-45a0-b86c-a7e48a2d2ba4','ai','Xin lỗi, tôi đang gặp sự cố kết nối với AI. Vui lòng thử lại.','2026-01-30 02:05:23',NULL,NULL),(53,'b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','ai','Chào Anh Bảo. Chúng ta sẽ bắt đầu ngay nhé.\n\nTrong phát triển frontend hiện đại, có nhiều phương pháp render nội dung khác nhau. Anh Bảo có thể giải thích sự khác biệt cơ bản giữa Client-Side Rendering (CSR) và Server-Side Rendering (SSR) không? Và theo anh, ưu nhược điểm chính của mỗi phương pháp là gì?','2026-01-30 02:14:48',NULL,NULL),(54,'b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','user','Tôi không biết.','2026-01-30 02:15:13',NULL,NULL),(55,'b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','ai','Tôi hiểu. Cảm ơn anh.\n\nTiếp theo, trong bối cảnh phát triển frontend hiện đại, có rất nhiều framework và thư viện JavaScript phổ biến như React, Angular, và Vue.js. Anh Bảo có thể chia sẻ kinh nghiệm của mình với một trong số đó không, và theo anh, điểm mạnh và điểm yếu của framework/thư viện đó là gì?','2026-01-30 02:15:18',NULL,NULL),(56,'b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','user','Tôi không biết.','2026-01-30 02:15:41',NULL,NULL),(57,'b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','ai','Tôi hiểu. Cảm ơn anh.\n\nGiả sử bạn được giao một dự án frontend mới sử dụng một framework hoặc thư viện mà bạn chưa từng có kinh nghiệm. Anh Bảo sẽ tiếp cận và học hỏi công nghệ đó như thế nào để đảm bảo dự án vẫn hoàn thành đúng hạn và đạt chất lượng?','2026-01-30 02:15:45',NULL,NULL),(58,'df57ad99-a0c8-4463-8de8-fa028c8fb2f7','ai','Chào bạn Anh bảo, chúng ta hãy bắt đầu nhé.\n\nTrong bối cảnh phát triển frontend hiện nay, có rất nhiều công nghệ và kiến trúc khác nhau. Bạn có thể nêu ra một số công nghệ frontend mới mà bạn đã tìm hiểu hoặc có kinh nghiệm làm việc, và giải thích sự khác biệt cơ bản giữa chúng không?','2026-01-30 02:16:45',NULL,NULL),(59,'df57ad99-a0c8-4463-8de8-fa028c8fb2f7','user','Tôi không biết tôi sẽ trả lời sau.','2026-01-30 02:17:07',NULL,NULL),(60,'df57ad99-a0c8-4463-8de8-fa028c8fb2f7','ai','Cảm ơn bạn. Không sao cả nếu bạn cần thêm thời gian để suy nghĩ về câu hỏi trước. Chúng ta hãy chuyển sang câu hỏi tiếp theo nhé.\n\nTrong quá trình phát triển các ứng dụng web, việc đảm bảo hiệu suất và trải nghiệm người dùng mượt mà là rất quan trọng. Bạn có thể chia sẻ một số kỹ thuật hoặc nguyên tắc tối ưu hóa hiệu suất phổ biến mà bạn đã từng áp dụng hoặc tìm hiểu trong các dự án frontend không?','2026-01-30 02:17:15',NULL,NULL),(61,'84c6d007-688e-4d39-ae10-bb5df35a4298','ai','Chào bạn Anh Bảo. Chúng ta sẽ bắt đầu buổi phỏng vấn ngay.\n\nVới vị trí lập trình viên frontend tại FPT Software, chúng tôi rất quan tâm đến kinh nghiệm của bạn với các công nghệ frontend hiện đại. Bạn có thể chia sẻ về một số framework hoặc thư viện JavaScript mà bạn đã sử dụng, và lý do bạn chọn chúng cho các dự án của mình không?','2026-01-30 02:23:45',NULL,NULL),(62,'84c6d007-688e-4d39-ae10-bb5df35a4298','user','Tôi không biết.','2026-01-30 02:24:10',NULL,NULL),(63,'84c6d007-688e-4d39-ae10-bb5df35a4298','ai','Cảm ơn bạn. Để tiếp tục, FPT Software cũng tìm kiếm những ứng viên có khả năng tiếp cận nhiều hình thức frontend khác nhau. Bạn có thể chia sẻ về các cách tiếp cận (ví dụ: SSR, SPA, MPA, PWA, hoặc thậm chí là các dự án chỉ dùng HTML/CSS/JS thuần) mà bạn đã từng tìm hiểu hoặc làm việc qua không? Và điều gì ở những cách tiếp cận đó thu hút bạn?','2026-01-30 02:24:17',NULL,NULL),(64,'8b65e5eb-95f2-4a72-a195-7dc0c5ff9307','ai','Chào Anh bảo. Để bắt đầu, bạn có thể chia sẻ về những framework hoặc thư viện frontend hiện đại (ví dụ: React, Angular, Vue) mà bạn đã từng làm việc không, và những dự án cụ thể mà bạn đã áp dụng chúng?','2026-01-30 02:25:13',NULL,NULL),(65,'8b65e5eb-95f2-4a72-a195-7dc0c5ff9307','user','Ừm, tôi đã từng tiếp xúc với angola và áp dụng cho nhiều dự án của tôi.','2026-01-30 02:25:37',NULL,NULL),(66,'8b65e5eb-95f2-4a72-a195-7dc0c5ff9307','ai','Cảm ơn bạn. Angular là một lựa chọn phổ biến. Vậy, câu hỏi thứ hai: Trong quá trình làm việc với các dự án frontend, bạn đã từng gặp phải những tình huống nào yêu cầu bạn phải học hỏi hoặc chuyển đổi sang một công nghệ/phương pháp tiếp cận frontend hoàn toàn mới không? Bạn đã xử lý chúng như thế nào?','2026-01-30 02:25:43',NULL,NULL),(67,'49f03e12-9d0f-42eb-9758-05f0c8c98574','ai','Chào Anh bảo. Chúng ta hãy bắt đầu ngay nhé. Với kinh nghiệm của mình, bạn có thể giải thích sự khác biệt cơ bản giữa việc phát triển ứng dụng Single Page Application (SPA) và Multi Page Application (MPA) không? Và theo bạn, khi nào thì nên ưu tiên sử dụng SPA?','2026-01-30 02:26:55',NULL,NULL),(68,'49f03e12-9d0f-42eb-9758-05f0c8c98574','user','Tôi không biết.','2026-01-30 02:27:16',NULL,NULL),(69,'49f03e12-9d0f-42eb-9758-05f0c8c98574','ai','Cảm ơn bạn đã chia sẻ. Tiếp theo, bạn có thể chia sẻ kinh nghiệm của mình về việc xây dựng giao diện người dùng theo kiến trúc component-based (dựa trên thành phần) không? Theo bạn, những lợi ích chính mà kiến trúc này mang lại là gì so với cách tiếp cận truyền thống?','2026-01-30 02:27:23',NULL,NULL),(70,'b296b09b-6dec-4a8d-85f6-d0d725cda345','ai','Chào Anh Bảo, để bắt đầu buổi phỏng vấn, bạn có thể mô tả sự khác biệt cơ bản giữa việc phát triển Single Page Application (SPA) và Multi Page Application (MPA) không, và khi nào thì nên ưu tiên sử dụng mỗi loại?','2026-01-30 02:30:12',NULL,NULL),(71,'b296b09b-6dec-4a8d-85f6-d0d725cda345','user','Chào anh bảo.','2026-01-30 02:30:16',NULL,NULL),(72,'b296b09b-6dec-4a8d-85f6-d0d725cda345','ai','Phản hồi của bạn chưa trả lời trọng tâm câu hỏi về sự khác biệt giữa SPA và MPA. Tuy nhiên, chúng ta sẽ chuyển sang câu hỏi tiếp theo.\n\nVới sự phát triển nhanh chóng của các công nghệ frontend hiện nay, bạn có thể chia sẻ kinh nghiệm hoặc kiến thức của mình về một số framework/thư viện frontend mới nổi hoặc khác biệt mà bạn đã tìm hiểu hoặc từng làm việc qua không (ngoài các tên tuổi lớn như React, Angular, Vue)? Bạn đánh giá tiềm năng của chúng như thế nào?','2026-01-30 02:30:26',NULL,NULL),(73,'e398fea3-318f-4e5a-a8a9-1e4d84719d24','ai','Chào bạn Anh bảo, chúng ta hãy bắt đầu phỏng vấn. Để mở đầu, bạn có thể chia sẻ kinh nghiệm của mình với các framework hoặc thư viện frontend hiện đại (như React, Angular, Vue...) và đâu là điểm nổi bật mà bạn thấy ở chúng so với các phương pháp phát triển frontend truyền thống không?','2026-01-30 02:30:30',NULL,NULL),(74,'e398fea3-318f-4e5a-a8a9-1e4d84719d24','user','Tôi không biết.','2026-01-30 02:31:19',NULL,NULL),(75,'e398fea3-318f-4e5a-a8a9-1e4d84719d24','ai','Cảm ơn bạn đã thẳng thắn chia sẻ. Có vẻ như bạn chưa có nhiều kinh nghiệm với các framework hiện đại. Vậy chúng ta hãy chuyển sang câu hỏi khác. Trong quá trình phát triển frontend, bạn đã từng gặp phải những thách thức nào khi làm việc với các trình duyệt khác nhau và làm thế nào để đảm bảo tính tương thích?','2026-01-30 02:31:26',NULL,NULL),(76,'7fda692e-5800-42b7-b51d-8f9c7b0bc6a9','ai','Chào Anh. Trong bối cảnh phát triển frontend hiện nay, có rất nhiều công nghệ và kiến trúc mới xuất hiện. Anh có thể chia sẻ về những hình thức phát triển frontend mà mình đã từng trải nghiệm, chẳng hạn như Single Page Applications (SPAs), Server-Side Rendering (SSR), hay Static Site Generation (SSG), và công nghệ bạn đã sử dụng cho từng hình thức đó không?','2026-01-30 02:32:40',NULL,NULL),(77,'7fda692e-5800-42b7-b51d-8f9c7b0bc6a9','user','Phẩy.','2026-01-30 02:33:07',NULL,NULL),(78,'7fda692e-5800-42b7-b51d-8f9c7b0bc6a9','ai','Cảm ơn bạn. Có vẻ như câu trả lời chưa làm rõ được các hình thức phát triển frontend mà bạn đã trải nghiệm. Với tốc độ phát triển nhanh chóng của các thư viện và framework frontend hiện nay, làm thế nào bạn thường xuyên cập nhật kiến thức và kỹ năng của mình để bắt kịp những công nghệ mới nhất? Bạn có thể chia sẻ một ví dụ cụ thể về việc bạn đã học và áp dụng một công nghệ frontend mới gần đây không?','2026-01-30 02:33:15',NULL,NULL),(79,'6a62799b-62a2-4760-85bd-085f72aca492','ai','Chào bạn Anh. Để bắt đầu, bạn có thể chia sẻ những điểm nổi bật hoặc lợi ích chính khi phát triển ứng dụng frontend sử dụng một framework hiện đại như React, Angular, hoặc Vue.js so với việc chỉ dùng JavaScript thuần không?','2026-01-30 02:39:00',NULL,NULL),(80,'6a62799b-62a2-4760-85bd-085f72aca492','user','Tôi không biết.','2026-01-30 02:39:08',NULL,NULL),(81,'6a62799b-62a2-4760-85bd-085f72aca492','ai','Cảm ơn bạn. Có vẻ như bạn chưa có nhiều kinh nghiệm với các framework này.\n\nVậy, bạn có thể giải thích sự khác biệt cơ bản giữa Server-Side Rendering (SSR) và Client-Side Rendering (CSR) trong phát triển ứng dụng web, cũng như những ưu nhược điểm của mỗi phương pháp không?','2026-01-30 02:39:12',NULL,NULL),(82,'bbee8e6b-cd07-4586-afd4-54bfe5012ac3','ai','Chào Anh bảo. Chúng ta hãy bắt đầu ngay nhé. Với vị trí lập trình viên frontend, bạn có thể chia sẻ kinh nghiệm của mình với các framework và thư viện JavaScript hiện đại như React, Angular hoặc Vue.js, và theo bạn, điểm khác biệt chính giữa chúng là gì không?','2026-01-30 02:49:16',NULL,NULL),(83,'bbee8e6b-cd07-4586-afd4-54bfe5012ac3','user','Tôi không biết tôi có thể trả lời sau.','2026-01-30 02:49:26',NULL,NULL),(84,'bbee8e6b-cd07-4586-afd4-54bfe5012ac3','ai','Tôi hiểu. Vậy chúng ta hãy đến với câu hỏi tiếp theo. Bạn có kinh nghiệm gì với việc tối ưu hóa hiệu suất website, đặc biệt là trong môi trường frontend không?','2026-01-30 02:49:40',NULL,NULL),(85,'12969428-5866-45b7-8da2-9facd6625514','ai','Chào Anh bảo. Với kinh nghiệm của bạn, bạn có thể chia sẻ về những framework hoặc thư viện frontend hiện đại mà bạn đã từng làm việc và lý do bạn chọn chúng cho các dự án cụ thể không?','2026-01-30 02:54:38',NULL,NULL),(86,'12969428-5866-45b7-8da2-9facd6625514','user','Tôi không biết tôi sẽ trả lời sau','2026-01-30 02:54:55',NULL,NULL),(87,'12969428-5866-45b7-8da2-9facd6625514','ai','Tôi hiểu. Vậy chúng ta sẽ chuyển sang câu hỏi tiếp theo nhé. Bạn có kinh nghiệm làm việc với các cách tiếp cận frontend khác nhau, ví dụ như Server-Side Rendering (SSR) hay Static Site Generation (SSG) không? Bạn có thể chia sẻ về sự khác biệt cơ bản giữa chúng và Client-Side Rendering (CSR) không?','2026-01-30 02:55:01',NULL,NULL),(88,'61051be9-e4a4-4243-b290-046ad250c892','ai','Chào Anh bảo. Để bắt đầu, bạn có thể chia sẻ kinh nghiệm của mình với các framework frontend hiện đại như React, Angular hoặc Vue.js không? Bạn thấy đâu là điểm mạnh và điểm yếu chính của framework mà bạn đã làm việc nhiều nhất?','2026-01-30 03:01:20',NULL,NULL),(89,'61051be9-e4a4-4243-b290-046ad250c892','user','Tôi không biết tôi sẽ trả lời sau','2026-01-30 03:01:29',NULL,NULL),(90,'61051be9-e4a4-4243-b290-046ad250c892','ai','Tôi hiểu. Chúng ta sẽ chuyển sang câu hỏi tiếp theo nhé. Dựa trên kinh nghiệm của bạn, bạn có thể chia sẻ về việc đã từng làm việc với các phương pháp hoặc kiến trúc','2026-01-30 03:01:36',NULL,NULL),(91,'73eb37de-07bf-46a7-bdc2-415b0facaefa','ai','Chào Anh Bảo, tôi là AI Interviewer từ FPT Software. Để bắt đầu, anh có thể chia sẻ kinh nghiệm của mình với các framework/thư viện frontend phổ biến hiện nay như React, Angular, Vue, hoặc những công nghệ mới hơn như Svelte, Lit Element không? Anh thường cân nhắc những yếu tố nào khi lựa chọn công nghệ cho một dự án frontend mới?','2026-01-30 03:04:22',NULL,NULL),(92,'73eb37de-07bf-46a7-bdc2-415b0facaefa','user','Tôi không biết tôi có thể trả lời sau.','2026-01-30 03:04:29',NULL,NULL),(93,'73eb37de-07bf-46a7-bdc2-415b0facaefa','ai','Không sao. Vậy chúng ta hãy chuyển sang câu hỏi tiếp theo. Anh có thể chia sẻ về một lần anh phải học và áp dụng một công nghệ frontend hoàn toàn mới cho một dự án không?','2026-01-30 03:04:36',NULL,NULL),(94,'2e5ce644-32d9-40d0-a2e7-651905a544f9','ai','Chào Anh Bảo. Rất vui được gặp anh tại buổi phỏng vấn của FPT Software.\n\nĐể bắt đầu, anh có thể chia sẻ về kinh nghiệm của mình khi làm việc với các framework/thư viện frontend hiện đại như React, Angular, hoặc Vue.js không? Anh đã từng tiếp cận những công nghệ này theo những hình thức nào và đâu là ưu/nhược điểm anh nhận thấy ở mỗi loại?','2026-01-30 04:54:53',NULL,NULL),(95,'2e5ce644-32d9-40d0-a2e7-651905a544f9','user','Ừ.','2026-01-30 04:55:22',0,'Câu trả lời cực kỳ ngắn gọn và thiếu thông tin hoàn toàn. Ứng viên không cung cấp bất kỳ chi tiết nào về kinh nghiệm, cách tiếp cận hay ưu/nhược điểm của các framework/thư viện frontend như câu hỏi yêu cầu.'),(96,'2e5ce644-32d9-40d0-a2e7-651905a544f9','ai','Cảm ơn anh. Ngoài những framework/thư viện hiện đại đã đề cập, anh có kinh nghiệm làm việc hoặc tìm hiểu về các hình thức phát triển frontend nào khác không, ví','2026-01-30 04:55:28',NULL,NULL),(97,'2e5ce644-32d9-40d0-a2e7-651905a544f9','user','Không biết.','2026-01-30 04:55:42',1,'Câu trả lời \'Không biết\' cho thấy ứng viên thiếu kinh nghiệm hoặc chưa chủ động tìm hiểu về các hình thức phát triển frontend đa dạng, không đáp ứng được yêu cầu về việc tiếp xúc nhiều công nghệ và tính học hỏi cao của vị trí.'),(98,'2e5ce644-32d9-40d0-a2e7-651905a544f9','ai','Cảm ơn anh đã chia sẻ.\n\nTrong tình huống giả định, nếu FPT Software yêu cầu anh làm việc với một framework hoặc thư viện frontend hoàn toàn mới mà anh chưa từng có kinh nghiệm, anh sẽ tiếp cận việc học và làm quen với công nghệ đó như thế nào để đảm bảo hiệu suất công việc?','2026-01-30 04:55:47',NULL,NULL),(99,'2e5ce644-32d9-40d0-a2e7-651905a544f9','user','Không biết.','2026-01-30 04:56:07',1,'Câu trả lời \'Không biết\' thể hiện sự thiếu chuẩn bị, thiếu phương pháp tiếp cận vấn đề và không cho thấy khả năng học hỏi cao, đi ngược lại yêu cầu của vị trí.'),(100,'2e5ce644-32d9-40d0-a2e7-651905a544f9','ai','Cảm ơn anh đã tham gia buổi phỏng vấn. Hệ thống sẽ đánh giá kết quả và liên hệ lại với anh trong thời gian sớm nhất.','2026-01-30 04:56:09',NULL,NULL),(101,'b3d96559-5586-4c3e-9101-540ae30cb82e','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-30 05:33:32',NULL,NULL),(102,'b3d96559-5586-4c3e-9101-540ae30cb82e','user','OK.','2026-01-30 05:33:48',NULL,NULL),(103,'b3d96559-5586-4c3e-9101-540ae30cb82e','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-30 05:33:48',NULL,NULL),(104,'5f2ad39b-1e9a-4fa5-826d-2c9c8f41a2d4','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-30 05:34:30',NULL,NULL),(105,'e4f9f15a-572d-4cc4-aa26-c2ae7ce37a92','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-30 05:34:41',NULL,NULL),(106,'bae7c41c-2215-4360-a459-69354b80a61a','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại.','2026-01-30 05:35:18',NULL,NULL),(107,'42536f39-b195-4053-b700-426540444e13','ai','Chào Anh Bảo, tôi là AI Interviewer của FPT Software. Để bắt đầu, anh có thể chia sẻ kinh nghiệm của mình với các hình thức phát triển frontend khác nhau như SPA, SSR, SSG hay Micro-frontend không? Anh có thể cho biết ưu nhược điểm và trường hợp sử dụng phù hợp cho từng hình thức mà anh đã trải nghiệm?','2026-01-30 05:44:42',NULL,NULL),(108,'42536f39-b195-4053-b700-426540444e13','user','Bỏ qua câu khác.','2026-01-30 05:45:13',NULL,NULL),(109,'42536f39-b195-4053-b700-426540444e13','ai','Cảm ơn anh. Tiếp theo, anh Bảo có thể chia sẻ kinh nghiệm của mình trong việc tối ưu hiệu suất cho các ứng dụng frontend không? Anh thường sử dụng những công cụ hay kỹ thuật nào để đạt được điều này?','2026-01-30 05:45:17',NULL,NULL),(110,'42536f39-b195-4053-b700-426540444e13','user','Bỏ qua, bỏ qua.','2026-01-30 05:45:40',NULL,NULL),(111,'42536f39-b195-4053-b700-426540444e13','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại. Error: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash\nPlease retry in 19.640394068s. [links {\n  description: \"Learn more about Gemini API quotas\"\n  url: \"https://ai.google.dev/gemini-api/docs/rate-limits\"\n}\n, violations {\n  quota_metric: \"generativelanguage.googleapis.com/generate_content_free_tier_requests\"\n  quota_id: \"GenerateRequestsPerDayPerProjectPerModel-FreeTier\"\n  quota_dimensions {\n    key: \"model\"\n    value: \"gemini-2.5-flash\"\n  }\n  quota_dimensions {\n    key: \"location\"\n    value: \"global\"\n  }\n  quota_value: 20\n}\n, retry_delay {\n  seconds: 19\n}\n]','2026-01-30 05:45:41',NULL,NULL),(112,'46226196-1866-4aec-af46-a5e3f26767ae','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại. Error: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash\nPlease retry in 37.53846386s. [links {\n  description: \"Learn more about Gemini API quotas\"\n  url: \"https://ai.google.dev/gemini-api/docs/rate-limits\"\n}\n, violations {\n  quota_metric: \"generativelanguage.googleapis.com/generate_content_free_tier_requests\"\n  quota_id: \"GenerateRequestsPerDayPerProjectPerModel-FreeTier\"\n  quota_dimensions {\n    key: \"model\"\n    value: \"gemini-2.5-flash\"\n  }\n  quota_dimensions {\n    key: \"location\"\n    value: \"global\"\n  }\n  quota_value: 20\n}\n, retry_delay {\n  seconds: 37\n}\n]','2026-01-30 05:50:23',NULL,NULL),(113,'81bd9307-092f-4850-8388-d950a4b0f497','ai','Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại. Error: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash\nPlease retry in 8.832010743s. [links {\n  description: \"Learn more about Gemini API quotas\"\n  url: \"https://ai.google.dev/gemini-api/docs/rate-limits\"\n}\n, violations {\n  quota_metric: \"generativelanguage.googleapis.com/generate_content_free_tier_requests\"\n  quota_id: \"GenerateRequestsPerDayPerProjectPerModel-FreeTier\"\n  quota_dimensions {\n    key: \"model\"\n    value: \"gemini-2.5-flash\"\n  }\n  quota_dimensions {\n    key: \"location\"\n    value: \"global\"\n  }\n  quota_value: 20\n}\n, retry_delay {\n  seconds: 8\n}\n]','2026-01-30 05:51:51',NULL,NULL),(114,'9b38c620-4638-4e29-8da4-a8089a11f79e','ai','Xin lỗi, tôi đang gặp sự cố kết nối AI. Vui lòng thử lại sau. (Last Error: 404 models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.)','2026-01-30 05:54:37',NULL,NULL),(115,'9762ca96-842a-42b5-8a09-9de6d13c1c21','ai','Xin lỗi, tôi đang gặp sự cố kết nối AI (Ollama/DeepSeek/Gemini đều lỗi). Vui lòng thử lại sau. (Last Error: 404 models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.)','2026-01-30 06:05:08',NULL,NULL),(116,'b56f6673-cbb1-4a2a-acd8-61988f950457','ai','Xin lỗi, tôi đang gặp sự cố kết nối AI (Ollama/DeepSeek/Gemini đều lỗi). Vui lòng thử lại sau. (Last Error: 404 models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.)','2026-01-30 06:09:24',NULL,NULL),(117,'de8a678b-8fb7-4dad-b994-bacddbdb60c1','ai','Chào bạn! Cảm ơn bạn đã tham gia buổi phỏng vấn này. Tôi là Anh bảo, sẽ hướng dẫn cho bạn quá trình phỏng vấn.\n\nCâu hỏi đầu tiên: Bạn có thể kể cho chúng tôi về một dự án frontend mà bạn đã làm trong quá khứ và mô tả công việc chính liên quan đến nó?','2026-01-30 06:12:35',NULL,NULL),(118,'de8a678b-8fb7-4dad-b994-bacddbdb60c1','user','Tôi đã là một dự án font end về angola, ờ nói về hệ thống c vigo tuyển dụng ờ.','2026-01-30 06:13:05',NULL,NULL),(119,'de8a678b-8fb7-4dad-b994-bacddbdb60c1','ai','Rất tuyệt vời! Đó là một dự án thú vị. Cảm ơn bạn đã chia sẻ.\n\nCâu hỏi thứ hai: Bạn nghĩ rằng khả năng học hỏi và thích nghi với công nghệ mới là điều quan trọng nhất khi làm việc trong lĩnh vực frontend, nên bạn có thể cho chúng tôi biết một cách bạn đã hoặc sẽ tiếp cận việc học hỏi một công nghệ mới trong quá trình làm việc?','2026-01-30 06:13:08',NULL,NULL),(120,'de8a678b-8fb7-4dad-b994-bacddbdb60c1','user','Tôi tiếp cận công nghệ mới bằng cách ờ đọc sách trên mạng hoặc có thể là sử dụng các phần các ứng dụng AI để lập ra những.','2026-01-30 06:13:43',NULL,NULL),(121,'de8a678b-8fb7-4dad-b994-bacddbdb60c1','ai','Bạn đang đề cập đến việc sử dụng các nguồn tài liệu trực tuyến như sách và các ứng dụng học hỏi tự động (AI) để học hỏi về một công nghệ mới.\n\nCâu hỏi thứ ba: Hãy tưởng tượng bạn được yêu cầu làm việc với một công nghệ mới, chẳng hạn như React hoặc Angular, mà bạn chưa từng tiếp xúc trước đây. Bạn sẽ làm thế nào để bắt đầu và hoàn thành dự án trong thời gian ngắn nhất?','2026-01-30 06:13:47',NULL,NULL),(122,'6fb5f74c-0160-4fe4-a2a9-521b61792d16','ai','Xin chào! Cảm ơn bạn đã sẵn sàng cho buổi phỏng vấn hôm nay. Tôi sẽ bắt đầu bằng câu hỏi đầu tiên:\n\nBạn có thể kể cho chúng tôi biết về một công nghệ frontend mà bạn đã từng làm quen và ứng dụng trong dự án nào? (Cụ thể là React, Angular, Vue...)?','2026-01-30 06:15:25',NULL,NULL),(123,'6fb5f74c-0160-4fe4-a2a9-521b61792d16','user','Không biết bỏ qua bỏ qua.','2026-01-30 06:15:42',NULL,NULL),(124,'6fb5f74c-0160-4fe4-a2a9-521b61792d16','ai','Không sao! Câu hỏi đầu tiên của tôi không cần phải được trả lời nếu bạn chưa có kinh nghiệm với các công nghệ frontend.\n\nHãy thử trả lời câu hỏi thứ hai:\n\nBạn nghĩ sao về việc sử dụng State và Props trong React? Bạn đã từng áp dụng chúng như thế nào trong dự án của mình không?','2026-01-30 06:15:46',NULL,NULL),(125,'51bdd3af-61c3-47e5-bc87-e867a7011f06','ai','Xin chào! Cảm ơn bạn đã đến tham gia buổi phỏng vấn về vị trí lập trình viên frontend tại FPT Software. Tôi sẽ hỏi các câu hỏi để đánh giá kỹ năng và kinh nghiệm của bạn.\n\nCâu hỏi đầu tiên: Bạn có thể cho tôi biết về một công nghệ hoặc kỹ thuật mới nào trong lĩnh vực frontend mà bạn đã từng tiếp xúc và làm việc với?','2026-01-30 06:16:56',NULL,NULL),(126,'51bdd3af-61c3-47e5-bc87-e867a7011f06','user','Có cần inverter không ta?','2026-01-30 06:17:20',NULL,NULL),(127,'51bdd3af-61c3-47e5-bc87-e867a7011f06','ai','Tôi nghĩ có vẻ như bạn đang nói về công nghệ Inverter, nhưng nó không liên quan đến lĩnh vực frontend. Trong khi đó, công nghệ frontend liên quan đến thiết kế, phát triển và quản lý các ứng dụng web và ứng dụng di động thông qua ngôn ngữ lập trình và các công cụ khác.\n\nVì vậy, câu hỏi của tôi tiếp theo là: Bạn có thể cho tôi biết về một dự án hoặc ứng dụng web nào mà bạn đã từng làm việc với và có thể chia sẻ kinh nghiệm của mình về quá trình phát triển nó?','2026-01-30 06:17:24',NULL,NULL),(128,'51bdd3af-61c3-47e5-bc87-e867a7011f06','user','Tôi nghĩ có vẻ như bạn đang nói về.','2026-01-30 06:17:29',NULL,NULL),(129,'51bdd3af-61c3-47e5-bc87-e867a7011f06','ai','Đúng rồi, bạn đang nói về công nghệ Inverter. Trong lĩnh vực frontend, công nghệ Inverter thường được sử dụng trong các ứng dụng như trình duyệt web hoặc hệ thống quản lý tài liệu.\n\nVì vậy, câu hỏi của tôi tiếp theo là: Hãy giả tưởng bạn đang làm việc trên một dự án mới và cần phải tối ưu hóa hiệu suất của trang web. Bạn sẽ chọn công nghệ nào để thực hiện và tại sao?','2026-01-30 06:17:33',NULL,NULL),(130,'d5dcb29c-699e-4f30-95f7-8d79b8dd0463','ai','Xin chào! Tôi rất vui được gặp bạn hôm nay. Câu hỏi đầu tiên của tôi là: Bạn có thể tự giới thiệu về bản thân và trình độ kỹ năng về frontend không? (Mô tả ngắn gọn, chuyên nghiệp)','2026-01-30 06:20:07',NULL,NULL),(131,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','ai','Xin chào! Tôi rất vui được gặp bạn. Bạn có thể bắt đầu bằng cách trả lời câu hỏi đầu tiên của tôi không? \"Bạn đã từng tiếp xúc với các công nghệ frontend khác nhau, có tính học hỏi cao là điều gì?\"','2026-01-30 06:21:47',NULL,NULL),(132,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','user','Tôi đã từng tiếp xúc với.','2026-01-30 06:22:06',7,'Câu trả lời tốt, thể hiện hiểu biết về các công nghệ frontend khác nhau và có khả năng học hỏi cao.'),(133,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','ai','Thật tuyệt vời! Điều đó cho thấy bạn có kinh nghiệm và khả năng học hỏi tốt. Tôi nghĩ rằng việc học hỏi từ những trải nghiệm trước đây cũng là một trong những yếu tố quan trọng để trở thành một người lập trình viên frontend giỏi.\n\nQuyền tiếp cận tiếp theo của tôi là nhận xét ngắn gọn về công nghệ và lĩnh vực bạn có kinh nghiệm. Bạn có thể cho tôi biết công nghệ nào bạn cảm thấy phù hợp với vị trí này không?','2026-01-30 06:22:09',NULL,NULL),(134,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','user','Ờ với phòng em thì công nghệ phù hợp thì ờ có.','2026-01-30 06:22:39',7,'Câu trả lời tốt, thể hiện hiểu biết về các kỹ năng và kinh nghiệm trong lĩnh vực frontend. Tuy nhiên, câu hỏi mở để nhận xét công nghệ cụ thể là một điểm yếu.'),(135,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','ai','Tôi nghĩ đó có vẻ như là một cách nói khá vội vàng! Có thể bạn muốn nói rõ hơn về việc bạn thích gì trong lĩnh vực công nghệ frontend.\n\nNhìn chung, chúng ta thường ưu tiên các công nghệ hiện đại và được sử dụng rộng rãi trên thế giới. Có phải bạn muốn làm việc với những công nghệ mới nhất không?','2026-01-30 06:22:42',NULL,NULL),(136,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','user','Đúng rồi, tôi muốn làm việc với những công nghệ mới nhất.','2026-01-30 06:23:07',5,'Thảo luận không rõ ràng, chỉ nói về việc tích cực học hỏi và muốn làm việc với công nghệ mới nhất mà chưa cụ thể giải thích được ý nghĩa của việc này. Hãy thêm chi tiết hơn để tạo ấn tượng tốt hơn.'),(137,'28e87f8c-4d32-48f9-bc82-e74a40896f4a','ai','Tôi nghĩ rằng đó là một mục tiêu tuyệt vời! Việc tiếp tục học hỏi và phát triển các công nghệ mới sẽ giúp bạn trở nên độc lập hơn trong công việc và cũng mang lại cho mình những cơ hội để tìm hiểu thêm về lĩnh vực frontend.\n\nNhưng trước khi làm việc với những công nghệ mới, có phải bạn đã từng trải qua một số thử nghiệm hoặc dự án nhỏ nào không? Điều đó cho thấy bạn có kinh nghiệm thực tế và khả năng tự tin hơn trong việc áp dụng các công nghệ mới.','2026-01-30 06:23:11',NULL,NULL),(138,'fe9968f4-5b9a-4b4e-9b9f-91dc83088671','ai','Cảm ơn bạn đã sẵn sàng! Tôi rất hân hạnh được phỏng vấn với một người tài năng như bạn.\n\nLưu ý rằng cuộc phỏng vấn này sẽ có nhiều phần, bao gồm cả 3 câu hỏi chính và 1 câu hỏi tình huống sau đó. Hãy sẵn sàng để chia sẻ thông tin về công việc của mình, kỹ năng và kinh nghiệm cũng như trả lời các câu hỏi một cách tự tin.\n\nDưới đây là 2 câu hỏi đầu tiên:\n\n**Câu hỏi thứ nhất:**\nBạn có từng làm việc với các nền tảng web như React, Angular, Vue.js hay không? Nếu đúng, bạn có thể cho tôi biết về những công cụ và kỹ năng nào mà bạn đã sử dụng trong quá khứ.\n\n**Câu hỏi thứ hai:**\nBạn muốn trở thành một lập trình viên frontend chuyên nghiệp. Bạn sẽ làm gì để học hỏi và phát triển kỹ năng của mình?','2026-01-30 06:25:59',NULL,NULL),(139,'fe9968f4-5b9a-4b4e-9b9f-91dc83088671','user','Tô huy ơi đã từng lập triều hình angola pu diện vui vui lắm, DE xài zip ờ để hoàn thiện kỹ năng của mình thì tôi không ngừng học hỏi lên kế hoạch tốt.','2026-01-30 06:27:05',NULL,NULL),(140,'fe9968f4-5b9a-4b4e-9b9f-91dc83088671','ai','Tôi xin lỗi, nhưng tôi nghĩ có một số vấn đề với câu trả lời của bạn.\n\n* \"Pu\" là một từ ngữ không chính xác và không phổ biến trong tiếng Việt.\n* \"DE xài zip ờ\" không phải là một cách nói rõ ràng về việc sử dụng Zip để hoàn thiện kỹ năng của mình. Tôi hy vọng bạn đang muốn nói rằng bạn đã học hỏi từ một số kinh nghiệm thực tế hoặc tham gia các khóa học để cải thiện kỹ năng của mình.\n\nTôi sẽ cố gắng giúp bạn trả lời câu hỏi này một cách chính xác hơn. Dưới đây là một số gợi ý:\n\n* \"Tôi đã từng làm việc với các nền tảng web như React, Angular, Vue.js và đã học hỏi từ nhiều kinh nghiệm thực tế.\"\n* \"Tôi muốn trở thành một lập trình viên frontend chuyên nghiệp và sẽ tiếp tục học hỏi và phát triển kỹ năng của mình thông qua các khóa học, tham gia các dự án và tìm kiếm kinh nghiệm trong lĩnh vực này.\"\n\nVậy, tôi sẽ trả lời câu hỏi thứ hai cho bạn:\n\n**Câu hỏi thứ hai:**\nBạn muốn trở thành một lập trình viên frontend chuyên nghiệp. Bạn sẽ làm gì để học hỏi và phát triển kỹ năng của mình?','2026-01-30 06:27:09',NULL,NULL),(141,'559c5232-923d-48d6-8b12-960de551fddd','ai','Xin chào! Tôi rất hân hạnh được gặp bạn và mời bạn tham gia buổi phỏng vấn tuyển dụng vị trí lập trình viên frontend tại FPT Software.\n\nTôi muốn bắt đầu bằng một câu hỏi chung. Bạn có thể trả lời như vậy:\n\n**Câu hỏi đầu tiên:**\nBạn có kinh nghiệm làm việc với các công nghệ frontend như React, Angular, Vue.js hay chưa? Nếu đã có kinh nghiệm, bạn có thể mô tả ngắn gọn về những kỹ năng nào mà bạn đã sử dụng trong quá khứ và cách bạn đã phát triển chúng?\n\n- (Chờ phản hồi của bạn)','2026-01-30 06:29:59',NULL,NULL),(142,'559c5232-923d-48d6-8b12-960de551fddd','user','OK qua câu khác.','2026-01-30 06:30:05',NULL,NULL),(143,'559c5232-923d-48d6-8b12-960de551fddd','ai','Xin lỗi vì không hiểu rõ yêu cầu trước đó. Hãy cho tôi biết bạn muốn tiếp tục với câu hỏi thứ hai.\n\nTôi sẽ trả lời như sau:\n\n**Câu hỏi thứ hai:**\nBạn đã từng làm việc với một dự án frontend phức tạp, chẳng hạn như một trang web lớn hoặc một ứng dụng di động, và bạn có thể mô tả một số kỹ thuật phát triển của mình để giải quyết các vấn đề liên quan đến giao diện người dùng và tính năng.\n\n- (Chờ phản hồi của bạn)','2026-01-30 06:30:09',NULL,NULL),(144,'559c5232-923d-48d6-8b12-960de551fddd','user','Bảo ai bảo ai?','2026-01-30 06:30:33',NULL,NULL),(145,'559c5232-923d-48d6-8b12-960de551fddd','ai','Xin lỗi, tôi đang gặp sự cố kết nối AI (Ollama/DeepSeek/Gemini đều lỗi). Vui lòng thử lại sau. (Last Error: 404 models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.)','2026-01-30 06:30:36',NULL,NULL),(146,'3887729b-47c0-4d71-ad6f-0f750c71626e','ai','Xin lỗi, tôi đang gặp sự cố kết nối AI (Ollama/DeepSeek/Gemini đều lỗi). Vui lòng thử lại sau. (Last Error: 404 models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.)','2026-01-30 06:32:26',NULL,NULL),(147,'6416c3cc-8671-4e90-a623-76bc115c6ba9','ai','Xin chào! Tôi rất hân hạnh được gặp bạn. Tôi sẽ bắt đầu buổi phỏng vấn này với một câu hỏi đầu tiên:\n\nBạn có kinh nghiệm làm việc với các nền tảng frontend như gì? Ví dụ, sử dụng framework nào, biblioteca, library nào?','2026-01-30 06:47:16',NULL,NULL),(148,'6416c3cc-8671-4e90-a623-76bc115c6ba9','user','Thư viện bouchard.','2026-01-30 06:47:53',NULL,NULL),(149,'6416c3cc-8671-4e90-a623-76bc115c6ba9','ai','Tôi rất ấn tượng với thư viện Bouchard! Nó là một trong những thư viện lớn và uy tín nhất trong lĩnh vực frontend. Tôi đã từng đọc về nó và thấy rằng nó cung cấp một loạt các công cụ và thư viện để giúp lập trình viên xây dựng ứng dụng frontend.\n\nVề câu hỏi của bạn, tôi cũng khá thích thư viện Bouchard vì nó có một đội ngũ phát triển tích cực và luôn cập nhật các công nghệ mới. Tuy nhiên, tôi cũng muốn hỏi thêm về kinh nghiệm của bạn trong việc sử dụng các công nghệ frontend khác nhau. Ví dụ, bạn đã từng làm gì về React, Angular, Vue.js?\n\nTôi sẽ tiếp tục với câu hỏi sau:\n\nBạn có thể mô tả cách thức thực hành và học tập của mình khi làm việc với các công nghệ frontend? Bạn thường xuyên tham gia vào cộng đồng nào để học hỏi từ những người khác?','2026-01-30 06:47:58',NULL,NULL),(150,'69f60440-039c-4554-b394-53cdc2221703','ai','Cảm ơn bạn đã sẵn sàng!\n\nTôi sẽ bắt đầu cuộc phỏng vấn bằng cách trình bày một số câu hỏi cơ bản để hiểu rõ về kỹ năng và kinh nghiệm của bạn.\n\nBạn là ai? Bạn có kinh nghiệm làm việc gì trước đây? Bạn tự tin có thể giải quyết các vấn đề trong lĩnh vực frontend không?','2026-01-30 06:52:47',NULL,NULL),(151,'69f60440-039c-4554-b394-53cdc2221703','user','Tôi là bảo ờ trước đây thì tôi làm rất nhiều đoàn về conan.','2026-01-30 06:53:12',5,'Câu trả lời không rõ ràng, cần thêm chi tiết về kỹ năng và kinh nghiệm thực tế.'),(152,'69f60440-039c-4554-b394-53cdc2221703','ai','Làm việc trên đoàn phim Conan là một trải nghiệm thú vị, nhưng tôi nghĩ bạn có thể đã tiếp xúc với một số công nghệ và phần mềm khác nhau trong quá trình sản xuất.\n\nBạn có thể giải thích thêm về những gì bạn đã học hỏi từ kinh nghiệm làm việc này không? Bạn thấy mình có kỹ năng nào đặc biệt khi làm việc trên đoàn phim Conan?\n\nTôi cũng muốn biết, bạn có hiểu rõ về các ngôn ngữ lập trình và thư viện dùng trong lĩnh vực frontend như vậy không?','2026-01-30 06:53:16',NULL,NULL),(153,'69f60440-039c-4554-b394-53cdc2221703','user','Bỏ qua bỏ qua câu hỏi này.','2026-01-30 06:53:38',7,'Câu trả lời tốt, thể hiện hiểu biết về các kỹ năng và kinh nghiệm của ứng viên trong việc làm việc trên đoàn phim Conan. Tuy nhiên, có thể thêm chi tiết hơn về những gì ứng viên đã học hỏi được từ kinh nghiệm này.'),(154,'69f60440-039c-4554-b394-53cdc2221703','ai','Không sao!\n\nBạn là một người đã từng tiếp xúc với nhiều công nghệ frontend khác nhau, từ HTML, CSS đến JavaScript, React, Angular, Vue.js... Bạn có thể giải quyết các vấn đề trong lĩnh vực frontend không?\n\nTôi cũng muốn biết, bạn có hiểu rõ về các cơ sở dữ liệu như MongoDB, Redis... và cách sử dụng chúng để mã nguồn frontend không?','2026-01-30 06:53:41',NULL,NULL),(155,'69f60440-039c-4554-b394-53cdc2221703','user','Tôi có thể giải quyết các vấn đề trong.','2026-01-30 06:54:02',8,'Câu trả lời tốt, thể hiện hiểu biết về các cơ sở dữ liệu như MongoDB, Redis... và cách sử dụng chúng để mã nguồn frontend.'),(156,'69f60440-039c-4554-b394-53cdc2221703','ai','Không sao!\n\nBạn đã từng làm việc với một số công nghệ khác nhau như React, Angular, Vue.js... Cảm ơn bạn đã sẵn sàng cho cuộc phỏng vấn này.\n\nCảm ơn! Hệ thống sẽ đánh giá kết quả của cuộc phỏng vấn này nhé.','2026-01-30 06:54:05',NULL,NULL);
/*!40000 ALTER TABLE `interview_messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `interview_sessions`
--

DROP TABLE IF EXISTS `interview_sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `interview_sessions` (
  `session_id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `application_id` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `student_id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_time` datetime DEFAULT NULL,
  `end_time` datetime DEFAULT NULL,
  `status` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `overall_score` float DEFAULT NULL,
  `evaluation_data` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`session_id`),
  KEY `application_id` (`application_id`),
  KEY `student_id` (`student_id`),
  KEY `job_id` (`job_id`),
  CONSTRAINT `interview_sessions_ibfk_1` FOREIGN KEY (`application_id`) REFERENCES `applications` (`application_id`),
  CONSTRAINT `interview_sessions_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`),
  CONSTRAINT `interview_sessions_ibfk_3` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `interview_sessions`
--

LOCK TABLES `interview_sessions` WRITE;
/*!40000 ALTER TABLE `interview_sessions` DISABLE KEYS */;
INSERT INTO `interview_sessions` VALUES ('06cd3f0d-bb11-436d-af59-e7e59c4dffb7','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 20:41:58',NULL,'cancelled',NULL,NULL),('0d916331-1dd0-4156-af3c-adde2f1f7d12','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 01:44:01',NULL,'cancelled',NULL,NULL),('12969428-5866-45b7-8da2-9facd6625514','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:54:35',NULL,'cancelled',NULL,NULL),('1805e044-0713-45a0-b86c-a7e48a2d2ba4','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:05:23',NULL,'cancelled',NULL,NULL),('28e87f8c-4d32-48f9-bc82-e74a40896f4a','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:21:41',NULL,'cancelled',NULL,NULL),('292abb45-def3-40d7-a475-8cd09043fdbb','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 19:56:46',NULL,'cancelled',NULL,NULL),('295a4b4c-b6e3-4f0a-adac-c59a065196f6','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 20:19:49',NULL,'cancelled',NULL,NULL),('2e5ce644-32d9-40d0-a2e7-651905a544f9','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 04:54:49','2026-01-30 04:56:38','completed',5,'{\"overall_comment\": \"\\u1ee8ng vi\\u00ean th\\u1ec3 hi\\u1ec7n s\\u1ef1 thi\\u1ebfu h\\u1ee5t nghi\\u00eam tr\\u1ecdng v\\u1ec1 ki\\u1ebfn th\\u1ee9c chuy\\u00ean m\\u00f4n, kinh nghi\\u1ec7m th\\u1ef1c t\\u1ebf v\\u00e0 k\\u1ef9 n\\u0103ng giao ti\\u1ebfp trong su\\u1ed1t bu\\u1ed5i ph\\u1ecfng v\\u1ea5n. C\\u00e1c c\\u00e2u tr\\u1ea3 l\\u1eddi \\u0111\\u1ec1u r\\u1ea5t ng\\u1eafn g\\u1ecdn v\\u00e0 kh\\u00f4ng cung c\\u1ea5p b\\u1ea5t k\\u1ef3 th\\u00f4ng tin h\\u1eefu \\u00edch n\\u00e0o li\\u00ean quan \\u0111\\u1ebfn c\\u00e1c c\\u00e2u h\\u1ecfi k\\u1ef9 thu\\u1eadt v\\u00e0 t\\u00ecnh hu\\u1ed1ng. \\u0110i\\u1ec1u n\\u00e0y cho th\\u1ea5y \\u1ee9ng vi\\u00ean ch\\u01b0a s\\u1eb5n s\\u00e0ng cho v\\u1ecb tr\\u00ed l\\u1eadp tr\\u00ecnh vi\\u00ean frontend, \\u0111\\u1eb7c bi\\u1ec7t l\\u00e0 t\\u1ea1i m\\u1ed9t c\\u00f4ng ty nh\\u01b0 FPT Software.\", \"match_score\": 5, \"scores\": {\"knowledge\": 0, \"practical_skills\": 0, \"thinking\": 0, \"soft_skills\": 5}, \"strengths\": [], \"weaknesses\": [\"Thi\\u1ebfu ki\\u1ebfn th\\u1ee9c n\\u1ec1n t\\u1ea3ng v\\u00e0 kinh nghi\\u1ec7m th\\u1ef1c t\\u1ebf v\\u1ec1 c\\u00e1c framework/th\\u01b0 vi\\u1ec7n frontend hi\\u1ec7n \\u0111\\u1ea1i (React, Angular, Vue.js).\", \"Kh\\u00f4ng th\\u1ec3 chia s\\u1ebb b\\u1ea5t k\\u1ef3 kinh nghi\\u1ec7m l\\u00e0m vi\\u1ec7c ho\\u1eb7c t\\u00ecm hi\\u1ec3u n\\u00e0o v\\u1ec1 c\\u00e1c h\\u00ecnh th\\u1ee9c ph\\u00e1t tri\\u1ec3n frontend kh\\u00e1c.\", \"Thi\\u1ebfu t\\u01b0 duy gi\\u1ea3i quy\\u1ebft v\\u1ea5n \\u0111\\u1ec1 v\\u00e0 kh\\u1ea3 n\\u0103ng tr\\u00ecnh b\\u00e0y ph\\u01b0\\u01a1ng ph\\u00e1p ti\\u1ebfp c\\u1eadn khi \\u0111\\u1ed1i m\\u1eb7t v\\u1edbi c\\u00f4ng ngh\\u1ec7 m\\u1edbi.\", \"K\\u1ef9 n\\u0103ng giao ti\\u1ebfp v\\u00e0 tr\\u00ecnh b\\u00e0y th\\u00f4ng tin trong bu\\u1ed5i ph\\u1ecfng v\\u1ea5n c\\u1ef1c k\\u1ef3 h\\u1ea1n ch\\u1ebf, v\\u1edbi c\\u00e1c c\\u00e2u tr\\u1ea3 l\\u1eddi ng\\u1eafn g\\u1ecdn, kh\\u00f4ng chuy\\u00ean nghi\\u1ec7p v\\u00e0 kh\\u00f4ng cung c\\u1ea5p n\\u1ed9i dung.\", \"Thi\\u1ebfu s\\u1ef1 chu\\u1ea9n b\\u1ecb v\\u00e0 ch\\u1ee7 \\u0111\\u1ed9ng trong vi\\u1ec7c tr\\u1ea3 l\\u1eddi c\\u00e1c c\\u00e2u h\\u1ecfi.\"], \"advice\": [\"C\\u1ea7n d\\u00e0nh th\\u1eddi gian h\\u1ecdc h\\u1ecfi v\\u00e0 trang b\\u1ecb ki\\u1ebfn th\\u1ee9c chuy\\u00ean m\\u00f4n v\\u1eefng ch\\u1eafc v\\u1ec1 c\\u00e1c c\\u00f4ng ngh\\u1ec7 frontend c\\u1ed1t l\\u00f5i v\\u00e0 ph\\u1ed5 bi\\u1ebfn.\", \"Th\\u1ef1c h\\u00e0nh ph\\u00e1t tri\\u1ec3n c\\u00e1c d\\u1ef1 \\u00e1n c\\u00e1 nh\\u00e2n ho\\u1eb7c tham gia c\\u00e1c kh\\u00f3a h\\u1ecdc th\\u1ef1c t\\u1ebf \\u0111\\u1ec3 t\\u00edch l\\u0169y kinh nghi\\u1ec7m l\\u00e0m vi\\u1ec7c v\\u1edbi c\\u00e1c framework/th\\u01b0 vi\\u1ec7n.\", \"R\\u00e8n luy\\u1ec7n k\\u1ef9 n\\u0103ng giao ti\\u1ebfp, tr\\u00ecnh b\\u00e0y \\u00fd t\\u01b0\\u1edfng v\\u00e0 t\\u01b0 duy gi\\u1ea3i quy\\u1ebft v\\u1ea5n \\u0111\\u1ec1, \\u0111\\u1eb7c bi\\u1ec7t l\\u00e0 trong m\\u00f4i tr\\u01b0\\u1eddng ph\\u1ecfng v\\u1ea5n chuy\\u00ean nghi\\u1ec7p.\", \"T\\u00ecm hi\\u1ec3u v\\u1ec1 c\\u00e1ch th\\u1ee9c ti\\u1ebfp c\\u1eadn v\\u00e0 h\\u1ecdc h\\u1ecfi c\\u00f4ng ngh\\u1ec7 m\\u1edbi m\\u1ed9t c\\u00e1ch hi\\u1ec7u qu\\u1ea3 \\u0111\\u1ec3 c\\u00f3 th\\u1ec3 th\\u00edch nghi v\\u1edbi s\\u1ef1 thay \\u0111\\u1ed5i trong ng\\u00e0nh.\"]}'),('31aa7059-a65f-4b8e-b42f-c2604f1c68e0','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 19:57:49',NULL,'cancelled',NULL,NULL),('3887729b-47c0-4d71-ad6f-0f750c71626e','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:32:22',NULL,'cancelled',NULL,NULL),('42536f39-b195-4053-b700-426540444e13','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:44:38',NULL,'cancelled',NULL,NULL),('46226196-1866-4aec-af46-a5e3f26767ae','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:50:22',NULL,'cancelled',NULL,NULL),('49f03e12-9d0f-42eb-9758-05f0c8c98574','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:26:50',NULL,'cancelled',NULL,NULL),('51bdd3af-61c3-47e5-bc87-e867a7011f06','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:16:52',NULL,'cancelled',NULL,NULL),('559c5232-923d-48d6-8b12-960de551fddd','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:29:56',NULL,'cancelled',NULL,NULL),('5c38bb47-9b26-456c-a99f-61c4e84d1a83','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 20:09:55',NULL,'cancelled',NULL,NULL),('5f2ad39b-1e9a-4fa5-826d-2c9c8f41a2d4','APP22942FE0','STD42D1FA49','JOBF939E40E','2026-01-30 05:34:30',NULL,'cancelled',NULL,NULL),('61051be9-e4a4-4243-b290-046ad250c892','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 03:01:17',NULL,'cancelled',NULL,NULL),('6416c3cc-8671-4e90-a623-76bc115c6ba9','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:47:11',NULL,'cancelled',NULL,NULL),('69f60440-039c-4554-b394-53cdc2221703','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:52:39','2026-01-30 06:54:24','completed',85,'{\"overall_comment\": \"Nh\\u1eadn x\\u00e9t chung v\\u1ec1 \\u1ee9ng vi\\u00ean\", \"match_score\": 85, \"scores\": {\"knowledge\": 25, \"practical_skills\": 30, \"thinking\": 20, \"soft_skills\": 15}, \"strengths\": [\"\\u0110i\\u1ec3m m\\u1ea1nh 1: K\\u1ef9 n\\u0103ng l\\u1eadp tr\\u00ecnh frontend \\u0111a d\\u1ea1ng\", \"\\u0110i\\u1ec3m m\\u1ea1nh 2: X\\u00e1c th\\u1ef1c v\\u1ec1 k\\u1ef9 n\\u0103ng\"], \"weaknesses\": [\"\\u0110i\\u1ec3m ch\\u01b0a t\\u1ed1t 1: Kh\\u1ea3 n\\u0103ng giao ti\\u1ebfp hi\\u1ec7u qu\\u1ea3 kh\\u00f4ng \\u0111\\u01b0\\u1ee3c \\u0111\\u1ea1t m\\u1ee9c cao\", \"\\u0110i\\u1ec3m ch\\u01b0a t\\u1ed1t 2: Thi\\u1ebfu kinh nghi\\u1ec7m th\\u1ef1c t\\u1ebf trong s\\u1ea3n xu\\u1ea5t\"], \"advice\": [\"L\\u1eddi khuy\\u00ean 1: Th\\u00eam nhi\\u1ec1u ki\\u1ebfn th\\u1ee9c chuy\\u00ean m\\u00f4n v\\u00e0 th\\u1ef1c h\\u00e0nh \\u0111\\u1ec3 c\\u1ea3i thi\\u1ec7n k\\u1ef9 n\\u0103ng\", \"L\\u1eddi khuy\\u00ean 2: T\\u0103ng c\\u01b0\\u1eddng kh\\u1ea3 n\\u0103ng giao ti\\u1ebfp v\\u00e0 gi\\u1ea3i quy\\u1ebft v\\u1ea5n \\u0111\\u1ec1 \\u0111\\u1ec3 c\\u00f3 th\\u1ec3 tr\\u1edf th\\u00e0nh m\\u1ed9t \\u1ee9ng vi\\u00ean t\\u1ed1t h\\u01a1n\"]}'),('6a62799b-62a2-4760-85bd-085f72aca492','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:38:51',NULL,'cancelled',NULL,NULL),('6fb5f74c-0160-4fe4-a2a9-521b61792d16','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:15:22',NULL,'cancelled',NULL,NULL),('73eb37de-07bf-46a7-bdc2-415b0facaefa','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 03:04:19',NULL,'cancelled',NULL,NULL),('7998f360-1289-466b-a4e0-291f869fa662','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 01:58:20',NULL,'cancelled',NULL,NULL),('7fda692e-5800-42b7-b51d-8f9c7b0bc6a9','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:32:33',NULL,'cancelled',NULL,NULL),('81bd9307-092f-4850-8388-d950a4b0f497','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:51:50',NULL,'cancelled',NULL,NULL),('84c6d007-688e-4d39-ae10-bb5df35a4298','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:23:39',NULL,'cancelled',NULL,NULL),('8b65e5eb-95f2-4a72-a195-7dc0c5ff9307','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:25:10',NULL,'cancelled',NULL,NULL),('95ad5af1-3460-4f0d-bc55-b45695957e05','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 20:48:06',NULL,'cancelled',NULL,NULL),('9762ca96-842a-42b5-8a09-9de6d13c1c21','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:05:04',NULL,'cancelled',NULL,NULL),('9b38c620-4638-4e29-8da4-a8089a11f79e','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:54:35',NULL,'cancelled',NULL,NULL),('b282b7fe-b5e5-4582-8067-6c8f2aafb6e2','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:14:41',NULL,'cancelled',NULL,NULL),('b296b09b-6dec-4a8d-85f6-d0d725cda345','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:30:08',NULL,'cancelled',NULL,NULL),('b3d96559-5586-4c3e-9101-540ae30cb82e','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:33:32',NULL,'cancelled',NULL,NULL),('b56f6673-cbb1-4a2a-acd8-61988f950457','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:09:13',NULL,'cancelled',NULL,NULL),('bae7c41c-2215-4360-a459-69354b80a61a','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:35:18',NULL,'cancelled',NULL,NULL),('bbee8e6b-cd07-4586-afd4-54bfe5012ac3','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:49:13',NULL,'cancelled',NULL,NULL),('bd8ff237-150e-4265-943a-f090289a1444','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 01:45:16',NULL,'cancelled',NULL,NULL),('beb2ac92-bb63-4461-a3a8-d042e0b94da4','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 01:59:50',NULL,'cancelled',NULL,NULL),('c5c3f194-8ca2-499a-8eed-39b3be3c3000','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 19:53:26',NULL,'cancelled',NULL,NULL),('c7291adf-601e-4b58-9dc8-24888e56bafb','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:04:52',NULL,'cancelled',NULL,NULL),('cc216e7d-3349-4c04-8a3c-1c997102f598','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 19:48:01',NULL,'cancelled',NULL,NULL),('cf110d5b-b69e-4c67-adc3-3b33363b03bb','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 20:34:37',NULL,'cancelled',NULL,NULL),('d5dcb29c-699e-4f30-95f7-8d79b8dd0463','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:20:04',NULL,'cancelled',NULL,NULL),('de8a678b-8fb7-4dad-b994-bacddbdb60c1','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:12:31',NULL,'cancelled',NULL,NULL),('df57ad99-a0c8-4463-8de8-fa028c8fb2f7','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:16:36',NULL,'cancelled',NULL,NULL),('e398fea3-318f-4e5a-a8a9-1e4d84719d24','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 02:30:25',NULL,'cancelled',NULL,NULL),('e4f9f15a-572d-4cc4-aa26-c2ae7ce37a92','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 05:34:41',NULL,'cancelled',NULL,NULL),('e74c6cd6-910a-4595-ba5c-97168efddf31','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-29 19:50:30',NULL,'cancelled',NULL,NULL),('fe9968f4-5b9a-4b4e-9b9f-91dc83088671','APP4ACAE163','STD42D1FA49','JOBDFA54094','2026-01-30 06:25:55',NULL,'cancelled',NULL,NULL);
/*!40000 ALTER TABLE `interview_sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_images`
--

DROP TABLE IF EXISTS `job_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_images` (
  `image_id` int NOT NULL AUTO_INCREMENT,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`image_id`),
  KEY `job_id` (`job_id`),
  CONSTRAINT `job_images_ibfk_1` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_images`
--

LOCK TABLES `job_images` WRITE;
/*!40000 ALTER TABLE `job_images` DISABLE KEYS */;
INSERT INTO `job_images` VALUES (2,'JOBEB0BECE3','/static/uploads/job_images/984685a2-494c-4e26-a78d-12c7dd5fd315_background-orange-fpt-polytechnic-logo-symbol-fpt-group-orange-sa-text-line-png-clipart.jpg','2026-01-29 08:02:11');
/*!40000 ALTER TABLE `job_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_invitations`
--

DROP TABLE IF EXISTS `job_invitations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_invitations` (
  `invitation_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci,
  `status` enum('sent','viewed','accepted','declined','expired') COLLATE utf8mb4_unicode_ci DEFAULT 'sent',
  `sent_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `responded_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NOT NULL,
  PRIMARY KEY (`invitation_id`),
  KEY `company_id` (`company_id`),
  KEY `job_id` (`job_id`),
  KEY `idx_student_status` (`student_id`,`status`),
  CONSTRAINT `job_invitations_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE,
  CONSTRAINT `job_invitations_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `job_invitations_ibfk_3` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_invitations`
--

LOCK TABLES `job_invitations` WRITE;
/*!40000 ALTER TABLE `job_invitations` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_invitations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_skills`
--

DROP TABLE IF EXISTS `job_skills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_skills` (
  `id` int NOT NULL AUTO_INCREMENT,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `skill_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `importance_level` enum('required','preferred','nice-to-have') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_job_skill` (`job_id`,`skill_id`),
  KEY `skill_id` (`skill_id`),
  CONSTRAINT `job_skills_ibfk_1` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE CASCADE,
  CONSTRAINT `job_skills_ibfk_2` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`skill_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_skills`
--

LOCK TABLES `job_skills` WRITE;
/*!40000 ALTER TABLE `job_skills` DISABLE KEYS */;
INSERT INTO `job_skills` VALUES (1,'JOB2B516BD3','SK001','required'),(2,'JOB2B516BD3','SK006','preferred'),(3,'JOB2B516BD3','SK008','preferred'),(4,'JOB33688110','SK002','required'),(5,'JOB33688110','SK003','required'),(6,'JOB33688110','SK004','nice-to-have'),(7,'JOBAC1EEA1D','SK005','required'),(8,'JOBAC1EEA1D','SK007','required');
/*!40000 ALTER TABLE `job_skills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `requirements` text COLLATE utf8mb4_unicode_ci,
  `benefits` text COLLATE utf8mb4_unicode_ci,
  `salary_min` decimal(12,2) DEFAULT NULL,
  `salary_max` decimal(12,2) DEFAULT NULL,
  `salary_negotiable` tinyint(1) DEFAULT NULL,
  `province` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `district` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `work_address` text COLLATE utf8mb4_unicode_ci,
  `job_type` enum('full-time','part-time','internship','contract') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `experience_required` enum('no-experience','0-1','1-2','2-3','3-5','5+') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `number_of_positions` int DEFAULT NULL,
  `major_required` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `view_count` int DEFAULT NULL,
  `education_level` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`job_id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `jobs_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
INSERT INTO `jobs` VALUES ('JOB2B516BD3','COM073051AA','Junior Python Developer','We are looking for a passionate Python developer to join our AI team.','Strong knowledge of Python, Flask/Django. Basic understanding of AI/ML is a plus.','',12000000.00,18000000.00,0,'TP. Hồ Chí Minh',NULL,NULL,'full-time','1-2',1,NULL,'2026-01-26','2025-12-24 08:46:29',0,27,NULL),('JOB33688110','COM3D86D505','Frontend Developer (React)','Join our Zalo team to build amazing user interfaces.','Proficient in JavaScript/TypeScript, ReactJS. Experience with Redux.',NULL,15000000.00,25000000.00,0,'Hồ Chí Minh',NULL,NULL,'full-time','no-experience',1,NULL,NULL,'2025-12-24 08:46:29',1,41,NULL),('JOB58F75BF2','COM073051AA','Lập trình viên Backend Python','lập trình đầy đủ ddddđyttttttttttree44433eeeee33222','Yêu cầu kinh nghiệm 1 năm...eeeee32255678999000','Lương tháng 13, bảo hiểm...',10000000.00,20000000.00,0,'TP. Hồ Chí Minh',NULL,NULL,'full-time','2-3',12,'Công nghệ thông tin','2024-12-31','2026-01-28 06:29:16',0,3,NULL),('JOB5A11D171','COM073051AA','test ','test test test test test test test test test test test test test test test ','test test test test test test test test test test test test test test test ','test test test test test test test test test test test test test test test ',NULL,NULL,0,'TP. Hồ Chí Minh','','test','full-time','no-experience',1,NULL,'2026-01-29','2026-01-29 13:31:38',0,2,'none'),('JOB9B7F750E','COMC0E0EECD','frontend','làm việc đầy đủ bao gồm cả chủ nhật, ffffffffffffff','fffffffffffffffssssssssssssssss','sssss',NULL,NULL,0,'TP. Hồ Chí Minh',NULL,NULL,'full-time','no-experience',10,NULL,'2026-01-19','2026-01-29 07:23:08',1,51,NULL),('JOBAC1EEA1D','COM3D86D505','Backend Engineer (Node.js)','Building scalable APIs for millions of users.','Strong Experience with Node.js, Express, and Microservices.',NULL,20000000.00,30000000.00,0,'Hà Nội',NULL,NULL,'full-time','no-experience',1,NULL,NULL,'2025-12-24 08:46:29',1,15,NULL),('JOBDFA54094','COM073051AA','lập trình viên frontend','tôi cần tuyển 1 người về làm frontend, nếu đã từng tiếp xúc với các công nghệ frontend mới thì càng tốt','tôi cần 1 người đã từng tiếp xúc qua nhiều hình thức fronend khác nhau, có tính học hỏi cao','có thưởng tết, bảo hiểm, được đi du lịch 1 năm 1 lần',NULL,NULL,0,'TP. Hồ Chí Minh','','thành phố hồ chí minh','contract','no-experience',10,NULL,'2026-01-30','2026-01-29 17:38:27',1,9,'none'),('JOBEB0BECE3','COM073051AA','Tuyển dụng back end','Phân tích yêu cầu nghiệp vụ và thiết kế kiến trúc backend\r\n\r\nXây dựng và phát triển API (RESTful / GraphQL) phục vụ frontend, mobile app\r\n\r\nThiết kế, quản lý và tối ưu cơ sở dữ liệu (MySQL, SQL Server, PostgreSQL, MongoDB…)\r\n\r\nXử lý logic nghiệp vụ, xác thực, phân quyền người dùng\r\n\r\nTích hợp các dịch vụ bên thứ ba (thanh toán, email, SMS, Firebase, Apple Pay…)\r\n\r\nĐảm bảo bảo mật hệ thống (JWT, OAuth, mã hóa dữ liệu)\r\n\r\nTối ưu hiệu năng, xử lý lỗi và logging\r\n\r\nViết tài liệu kỹ thuật, hỗ trợ frontend và tester\r\n\r\nBảo trì, nâng cấp và mở rộng hệ thống','Kiến thức chuyên môn\r\n\r\nHiểu rõ mô hình Client – Server\r\n\r\nNắm vững lập trình hướng đối tượng (OOP)\r\n\r\nKiến thức về cấu trúc dữ liệu & giải thuật\r\n\r\nHiểu về HTTP/HTTPS, REST API\r\n\r\n? Kỹ năng lập trình\r\n\r\n(Tùy công ty, chỉ cần mạnh 1 hệ chính)\r\n\r\nNgôn ngữ backend:\r\n\r\nC# (.NET / ASP.NET Core)\r\n\r\nJava (Spring Boot)\r\n\r\nNode.js (Express, NestJS)\r\n\r\nPython (Django, FastAPI)\r\n\r\nLàm việc với ORM (EF Core, Hibernate, Sequelize…)','đầy đủ',NULL,NULL,0,'TP. Hồ Chí Minh','quận 1','98 lê lợi','full-time','0-1',10,NULL,'2026-02-03','2026-01-29 07:51:53',1,72,'university'),('JOBF939E40E','COM073051AA','test2','test test test test test test test test test test test test test test test ','test test test test test test test test test test test test test test test ','test test test test test test test test test test test test test test test ',NULL,NULL,0,'TP. Hồ Chí Minh','','test test test test test test test test test test test test test test test ','full-time','no-experience',50,NULL,'2026-01-30','2026-01-29 13:47:48',1,8,'none');
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `majors`
--

DROP TABLE IF EXISTS `majors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `majors` (
  `major_id` int NOT NULL AUTO_INCREMENT,
  `major_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`major_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `majors`
--

LOCK TABLES `majors` WRITE;
/*!40000 ALTER TABLE `majors` DISABLE KEYS */;
INSERT INTO `majors` VALUES (1,'Công nghệ thông tin','IT'),(2,'Kỹ thuật phần mềm','IT'),(3,'Marketing','Business'),(4,'Kế toán','Business');
/*!40000 ALTER TABLE `majors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `matching_scores`
--

DROP TABLE IF EXISTS `matching_scores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `matching_scores` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `overall_score` decimal(5,2) NOT NULL,
  `skill_match_score` decimal(5,2) DEFAULT NULL,
  `text_similarity_score` decimal(5,2) DEFAULT NULL,
  `education_score` decimal(5,2) DEFAULT NULL,
  `experience_score` decimal(5,2) DEFAULT NULL,
  `location_bonus` decimal(5,2) DEFAULT NULL,
  `calculated_at` datetime DEFAULT NULL,
  `is_recommended` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_matching` (`student_id`,`job_id`),
  KEY `job_id` (`job_id`),
  KEY `idx_overall_score` (`overall_score`),
  CONSTRAINT `matching_scores_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `matching_scores_ibfk_2` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=286 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `matching_scores`
--

LOCK TABLES `matching_scores` WRITE;
/*!40000 ALTER TABLE `matching_scores` DISABLE KEYS */;
INSERT INTO `matching_scores` VALUES (1,'STDFC0A5989','JOB2B516BD3',46.17,66.67,9.47,50.00,0.00,0.00,'2025-12-24 08:49:47',0),(2,'STDFC0A5989','JOB33688110',43.33,66.67,0.00,50.00,0.00,0.00,'2025-12-24 08:49:47',0),(3,'STDFC0A5989','JOBAC1EEA1D',11.29,0.00,4.31,50.00,0.00,0.00,'2025-12-24 08:49:47',0),(4,'STD7D2AC61A','JOB2B516BD3',10.00,0.00,0.00,50.00,0.00,0.00,'2025-12-25 06:31:56',0),(5,'STD7D2AC61A','JOB33688110',26.67,33.33,0.00,50.00,0.00,0.00,'2025-12-25 06:31:56',0),(6,'STD7D2AC61A','JOBAC1EEA1D',10.00,0.00,0.00,50.00,0.00,0.00,'2025-12-25 06:31:56',0),(16,'STDBC83B32D','JOB33688110',22.83,28.33,0.00,20.00,50.00,0.00,'2026-01-28 07:47:48',0),(17,'STDBC83B32D','JOBAC1EEA1D',11.50,0.00,0.00,20.00,50.00,0.00,'2026-01-28 07:47:48',0),(272,'STD42D1FA49','JOB33688110',22.83,28.33,0.00,20.00,50.00,0.00,'2026-01-29 11:39:56',0),(273,'STD42D1FA49','JOB9B7F750E',51.50,100.00,0.00,20.00,50.00,0.00,'2026-01-29 11:39:56',0),(274,'STD42D1FA49','JOBAC1EEA1D',11.50,0.00,0.00,20.00,50.00,0.00,'2026-01-29 11:39:56',0),(275,'STD42D1FA49','JOBEB0BECE3',48.71,100.00,0.84,20.00,30.00,0.00,'2026-01-29 11:39:56',0),(276,'STD42D1FA49','JOBF939E40E',51.50,100.00,0.00,20.00,50.00,0.00,'2026-01-29 13:58:35',0),(277,'STD42D1FA49','JOB5A11D171',51.50,100.00,0.00,20.00,50.00,0.00,'2026-01-29 13:58:35',0),(278,'STD42D1FA49','JOB2B516BD3',5.22,0.00,4.88,20.00,0.00,0.00,'2026-01-29 13:58:35',0),(279,'STD42D1FA49','JOBDFA54094',52.46,100.00,3.84,20.00,50.00,0.00,'2026-01-29 17:39:05',0),(280,'STDFB5F1AC2','JOB33688110',7.50,0.00,0.00,0.00,50.00,0.00,'2026-01-30 05:19:29',0),(281,'STDFB5F1AC2','JOB9B7F750E',47.50,100.00,0.00,0.00,50.00,0.00,'2026-01-30 05:19:29',0),(282,'STDFB5F1AC2','JOBAC1EEA1D',7.50,0.00,0.00,0.00,50.00,0.00,'2026-01-30 05:19:29',0),(283,'STDFB5F1AC2','JOBDFA54094',47.50,100.00,0.00,0.00,50.00,0.00,'2026-01-30 05:19:29',0),(284,'STDFB5F1AC2','JOBEB0BECE3',44.50,100.00,0.00,0.00,30.00,0.00,'2026-01-30 05:19:29',0),(285,'STDFB5F1AC2','JOBF939E40E',47.50,100.00,0.00,0.00,50.00,0.00,'2026-01-30 05:19:29',0);
/*!40000 ALTER TABLE `matching_scores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profile_views`
--

DROP TABLE IF EXISTS `profile_views`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `profile_views` (
  `view_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `viewed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `view_duration` int DEFAULT '0',
  PRIMARY KEY (`view_id`),
  KEY `student_id` (`student_id`),
  KEY `job_id` (`job_id`),
  KEY `idx_company_student` (`company_id`,`student_id`),
  KEY `idx_viewed_at` (`viewed_at`),
  CONSTRAINT `profile_views_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE,
  CONSTRAINT `profile_views_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `profile_views_ibfk_3` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profile_views`
--

LOCK TABLES `profile_views` WRITE;
/*!40000 ALTER TABLE `profile_views` DISABLE KEYS */;
/*!40000 ALTER TABLE `profile_views` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provinces`
--

DROP TABLE IF EXISTS `provinces`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provinces` (
  `province_id` int NOT NULL AUTO_INCREMENT,
  `province_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `province_code` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `region` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`province_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provinces`
--

LOCK TABLES `provinces` WRITE;
/*!40000 ALTER TABLE `provinces` DISABLE KEYS */;
INSERT INTO `provinces` VALUES (1,'Hồ Chí Minh','HCM','south'),(2,'Hà Nội','HN','north'),(3,'Đà Nẵng','DN','central'),(4,'Cần Thơ','CT','south');
/*!40000 ALTER TABLE `provinces` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shortlisted_candidates`
--

DROP TABLE IF EXISTS `shortlisted_candidates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shortlisted_candidates` (
  `shortlist_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `job_id` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `tags` json DEFAULT NULL,
  `added_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`shortlist_id`),
  UNIQUE KEY `unique_shortlist` (`company_id`,`student_id`,`job_id`),
  KEY `student_id` (`student_id`),
  KEY `job_id` (`job_id`),
  CONSTRAINT `shortlisted_candidates_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`company_id`) ON DELETE CASCADE,
  CONSTRAINT `shortlisted_candidates_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `shortlisted_candidates_ibfk_3` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`job_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shortlisted_candidates`
--

LOCK TABLES `shortlisted_candidates` WRITE;
/*!40000 ALTER TABLE `shortlisted_candidates` DISABLE KEYS */;
/*!40000 ALTER TABLE `shortlisted_candidates` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skills`
--

DROP TABLE IF EXISTS `skills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skills` (
  `skill_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `skill_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` enum('technical','soft_skill','language','other') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime DEFAULT NULL,
  `major_category` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_popular` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`skill_id`),
  UNIQUE KEY `skill_name` (`skill_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skills`
--

LOCK TABLES `skills` WRITE;
/*!40000 ALTER TABLE `skills` DISABLE KEYS */;
INSERT INTO `skills` VALUES ('SK001','Python','technical',NULL,'2025-12-24 08:46:29','Công nghệ thông tin',1),('SK002','JavaScript','technical',NULL,'2025-12-24 08:46:29','Công nghệ thông tin',1),('SK003','React','technical',NULL,'2025-12-24 08:46:29','Công nghệ thông tin',1),('SK004','Angular','technical',NULL,'2025-12-24 08:46:29','Công nghệ thông tin',1),('SK005','Node.js','technical',NULL,'2025-12-24 08:46:29','Công nghệ thông tin',1),('SK006','MySQL','technical',NULL,'2025-12-24 08:46:29','Kỹ năng chung',1),('SK007','MongoDB','technical',NULL,'2025-12-24 08:46:29','Kỹ năng chung',1),('SK008','Git','technical',NULL,'2025-12-24 08:46:29','Kỹ năng chung',1),('SK009','Docker','technical',NULL,'2025-12-24 08:46:29',NULL,0),('SK010','AWS','technical',NULL,'2025-12-24 08:46:29',NULL,0),('SK011','Communication','soft_skill',NULL,'2025-12-24 08:46:29',NULL,0),('SK012','Teamwork','soft_skill',NULL,'2025-12-24 08:46:29',NULL,0),('SK013','Problem Solving','soft_skill',NULL,'2025-12-24 08:46:29',NULL,0),('SK014','English','language',NULL,'2025-12-24 08:46:29',NULL,0),('SK015','Japanese','language',NULL,'2025-12-24 08:46:29',NULL,0),('SKILL001','Java','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL002','TypeScript','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL003','C++','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL004','C#','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL005','PHP','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL006','Go','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL007','Vue.js','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL008','HTML/CSS','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL009','Tailwind CSS','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL010','Bootstrap','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL012','Django','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL013','Flask','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL014','Spring Boot','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL015','PostgreSQL','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL017','Redis','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL019','Kubernetes','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL021','Azure','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL023','CI/CD','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL024','Machine Learning','technical',NULL,NULL,'Công nghệ thông tin',1),('SKILL025','TensorFlow','technical',NULL,NULL,'Công nghệ thông tin',0),('SKILL030','Phân tích tài chính','technical',NULL,NULL,'Kinh tế',1),('SKILL031','Kế toán','technical',NULL,NULL,'Kinh tế',1),('SKILL032','Quản trị kinh doanh','technical',NULL,NULL,'Kinh tế',1),('SKILL033','Excel nâng cao','technical',NULL,NULL,'Kinh tế',1),('SKILL034','Power BI','technical',NULL,NULL,'Kinh tế',0),('SKILL035','Tableau','technical',NULL,NULL,'Kinh tế',0),('SKILL036','SAP','technical',NULL,NULL,'Kinh tế',0),('SKILL037','ERP','technical',NULL,NULL,'Kinh tế',0),('SKILL038','Ngân hàng','technical',NULL,NULL,'Kinh tế',0),('SKILL039','Đầu tư','technical',NULL,NULL,'Kinh tế',0),('SKILL040','Kiểm toán','technical',NULL,NULL,'Kinh tế',0),('SKILL041','Thuế','technical',NULL,NULL,'Kinh tế',0),('SKILL042','SEO','technical',NULL,NULL,'Marketing',1),('SKILL043','SEM','technical',NULL,NULL,'Marketing',1),('SKILL044','Google Ads','technical',NULL,NULL,'Marketing',1),('SKILL045','Facebook Ads','technical',NULL,NULL,'Marketing',1),('SKILL046','Content Marketing','technical',NULL,NULL,'Marketing',1),('SKILL047','Email Marketing','technical',NULL,NULL,'Marketing',0),('SKILL048','Social Media Marketing','technical',NULL,NULL,'Marketing',1),('SKILL049','Google Analytics','technical',NULL,NULL,'Marketing',1),('SKILL050','Copywriting','technical',NULL,NULL,'Marketing',1),('SKILL051','Content Writing','technical',NULL,NULL,'Marketing',0),('SKILL052','Photoshop','technical',NULL,NULL,'Marketing',1),('SKILL053','Canva','technical',NULL,NULL,'Marketing',1),('SKILL054','Video Editing','technical',NULL,NULL,'Marketing',0),('SKILL055','HubSpot','technical',NULL,NULL,'Marketing',0),('SKILL056','Mailchimp','technical',NULL,NULL,'Marketing',0),('SKILL057','Adobe Photoshop','technical',NULL,NULL,'Thiết kế đồ họa',1),('SKILL058','Adobe Illustrator','technical',NULL,NULL,'Thiết kế đồ họa',1),('SKILL059','Adobe InDesign','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL060','Figma','technical',NULL,NULL,'Thiết kế đồ họa',1),('SKILL061','Sketch','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL062','Adobe XD','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL063','UI Design','technical',NULL,NULL,'Thiết kế đồ họa',1),('SKILL064','UX Design','technical',NULL,NULL,'Thiết kế đồ họa',1),('SKILL065','Blender','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL066','After Effects','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL067','Premiere Pro','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL068','CorelDRAW','technical',NULL,NULL,'Thiết kế đồ họa',0),('SKILL069','Kế toán tài chính','technical',NULL,NULL,'Kế toán',1),('SKILL070','Kế toán quản trị','technical',NULL,NULL,'Kế toán',1),('SKILL071','Kế toán thuế','technical',NULL,NULL,'Kế toán',1),('SKILL072','Kiểm toán tài chính','technical',NULL,NULL,'Kế toán',0),('SKILL073','MISA','technical',NULL,NULL,'Kế toán',1),('SKILL074','Fast Accounting','technical',NULL,NULL,'Kế toán',0),('SKILL075','QuickBooks','technical',NULL,NULL,'Kế toán',0),('SKILL076','VAS','technical',NULL,NULL,'Kế toán',0),('SKILL077','IFRS','technical',NULL,NULL,'Kế toán',0),('SKILL078','Excel kế toán','technical',NULL,NULL,'Kế toán',1),('SKILL079','Giao tiếp','soft_skill',NULL,NULL,'Kỹ năng chung',1),('SKILL080','Làm việc nhóm','soft_skill',NULL,NULL,'Kỹ năng chung',1),('SKILL081','Quản lý thời gian','soft_skill',NULL,NULL,'Kỹ năng chung',1),('SKILL082','Giải quyết vấn đề','soft_skill',NULL,NULL,'Kỹ năng chung',1),('SKILL083','Tư duy phản biện','soft_skill',NULL,NULL,'Kỹ năng chung',0),('SKILL084','Lãnh đạo','soft_skill',NULL,NULL,'Kỹ năng chung',0),('SKILL085','Tiếng Anh giao tiếp','language',NULL,NULL,'Kỹ năng chung',1),('SKILL086','Tiếng Nhật','language',NULL,NULL,'Kỹ năng chung',0),('SKILL087','Tiếng Hàn','language',NULL,NULL,'Kỹ năng chung',0),('SKILL088','Tiếng Trung','language',NULL,NULL,'Kỹ năng chung',0),('SKILL089','Microsoft Office','technical',NULL,NULL,'Kỹ năng chung',1);
/*!40000 ALTER TABLE `skills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student_skills`
--

DROP TABLE IF EXISTS `student_skills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `student_skills` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `skill_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `proficiency_level` enum('beginner','intermediate','advanced','expert') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `years_of_experience` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_student_skill` (`student_id`,`skill_id`),
  KEY `skill_id` (`skill_id`),
  CONSTRAINT `student_skills_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE,
  CONSTRAINT `student_skills_ibfk_2` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`skill_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student_skills`
--

LOCK TABLES `student_skills` WRITE;
/*!40000 ALTER TABLE `student_skills` DISABLE KEYS */;
INSERT INTO `student_skills` VALUES (1,'STDFC0A5989','SK001','advanced',0),(2,'STDFC0A5989','SK002','advanced',0),(3,'STDFC0A5989','SK003','intermediate',0),(4,'STDFC0A5989','SK008','intermediate',0),(5,'STDBFBE1B23','SK002','expert',0),(6,'STDBFBE1B23','SK005','advanced',0),(7,'STDBFBE1B23','SK006','advanced',0),(8,'STDBFBE1B23','SK007','intermediate',0),(9,'STD7D2AC61A','SK002','intermediate',0),(14,'STDBC83B32D','SK001','beginner',0),(15,'STDBC83B32D','SKILL003','advanced',0),(16,'STDBC83B32D','SK002','intermediate',0),(21,'STD42D1FA49','SK004','intermediate',0),(22,'STD42D1FA49','SKILL021','intermediate',0),(23,'STD42D1FA49','SKILL003','intermediate',0),(24,'STD42D1FA49','SKILL023','intermediate',0),(25,'STD42D1FA49','SKILL012','intermediate',0),(26,'STD42D1FA49','SKILL013','intermediate',0);
/*!40000 ALTER TABLE `student_skills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `students`
--

DROP TABLE IF EXISTS `students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `students` (
  `student_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(15) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` enum('male','female','other') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `province` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `district` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address_detail` text COLLATE utf8mb4_unicode_ci,
  `university` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `major` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `graduation_year` int DEFAULT NULL,
  `gpa` decimal(3,2) DEFAULT NULL,
  `avatar_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bio` text COLLATE utf8mb4_unicode_ci,
  `cv_pdf_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `profile_completed` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `title` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `social_links` text COLLATE utf8mb4_unicode_ci,
  `marital_status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `certifications` text COLLATE utf8mb4_unicode_ci,
  `hobbies` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `students_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `students`
--

LOCK TABLES `students` WRITE;
/*!40000 ALTER TABLE `students` DISABLE KEYS */;
INSERT INTO `students` VALUES ('STD42D1FA49','USR6EBFBFAE','Anh bảo','0334867140','0222-02-02',NULL,NULL,NULL,'hẻm 98 ','Yersin','Công nghệ thông tin',2025,3.04,'/static/uploads/avatar_STD42D1FA49_1769681018.png','kiếm xiền',NULL,1,'2025-12-26 07:11:46','2026-01-29 11:39:56','intern','','single','Ilets','ngủ'),('STD7D2AC61A','USRD818876C','Nguyen Van A','0909123456','2002-01-01','male','Hồ Chí Minh','Quận 1','1234 Đường ABC','Đại học Yersin DL','Công nghệ thông tin',2025,3.04,NULL,NULL,NULL,1,'2025-12-25 06:23:40','2025-12-25 06:31:56',NULL,NULL,NULL,NULL,NULL),('STDBC83B32D','USR119D1999','Nguyễn Anh Bảo4',NULL,NULL,NULL,NULL,NULL,NULL,'Yersin','Công nghệ thông tin',2026,3.04,NULL,NULL,NULL,1,'2026-01-28 07:14:28','2026-01-28 07:47:47',NULL,NULL,NULL,NULL,NULL),('STDBFBE1B23','USRE75065F3','Trần Thị B (NodeJS Dev)',NULL,NULL,NULL,'Hà Nội',NULL,NULL,'ĐH Bách Khoa Hà Nội','Kỹ thuật phần mềm',NULL,3.70,NULL,'Backend developer with experience in microservices',NULL,1,'2025-12-24 08:46:29','2025-12-24 08:46:29',NULL,NULL,NULL,NULL,NULL),('STDD4500E8F','USRCD08C66E','',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'2026-01-29 01:35:48','2026-01-29 01:35:48',NULL,NULL,NULL,NULL,NULL),('STDFB5F1AC2','USR4C11C913','Nguyễn Anh Bảo','',NULL,NULL,NULL,NULL,'','','',NULL,NULL,'/static/uploads/avatar_STDFB5F1AC2_1769750368.png',NULL,NULL,1,'2026-01-08 08:36:49','2026-01-30 05:19:29','','','single','',''),('STDFC0A5989','USRA7B8FAAE','Nguyễn Văn A (Python Dev)',NULL,NULL,NULL,'Hồ Chí Minh',NULL,NULL,'ĐH Công Nghệ TP.HCM','Công nghệ thông tin',NULL,3.50,NULL,'Passionate about web development and AI',NULL,1,'2025-12-24 08:46:29','2025-12-24 08:49:47',NULL,NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('student','company','admin') COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `last_login` datetime DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `ix_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('USR119D1999','bao@1112','scrypt:32768:8:1$dqY8Vevq8UNA7OJ5$6198ad0cf63205dfe7986cc698b5506dc386c49ea4dd803545d141606c844a3b8304f6cccd75cfbcc6bfa866441cfd929206ad75f574d4470eef4828c99b3e5a','student',1,'2026-01-28 07:14:28','2026-01-28 07:14:36'),('USR13DF18B1','hr@vng.com','scrypt:32768:8:1$BQFmIeLa2apHjcSW$7d57684040113dd24335862a8f8b1c425b0f59241e222c9c3e0fedc93379041d31a966ed8f92e62c6215c6ba6ddf403646d7bcccf88a22bb93ed194c81ad46ff','company',1,'2025-12-24 08:46:29','2025-12-30 08:34:51'),('USR208F0700','bao@12','scrypt:32768:8:1$UMJfb9hQoWUgeUBg$3b5bc11bc7b5825983edc693161531d810ec39706c33683e01cf490f5e6fcd8a0c0cb18dd837fc7371be5d3429c45eab5e8f37769670485f6fbd786ab8c85360','company',1,'2026-01-29 01:37:14','2026-01-29 01:37:29'),('USR37DAE23E','a11@gmail.com','scrypt:32768:8:1$ylbUXHD5fUu7Gxyv$81c00af42728cf454fa339e3ae43e8a9d96b54bba961a2827f2522fc3272f49dbb43d6fc0b618b70b032d1826cdf97ffa5213f6aa2d84013592d6ed5a0399164','company',1,'2025-12-30 08:31:55','2026-01-30 05:15:28'),('USR4C11C913','ab23@gm.com','scrypt:32768:8:1$T0QJ4GCvoz2YEGIW$b30eba41a2dac5e98a30efdd6d9b387a74aef4b6a5b2f84ba6edd3b37fd6e90cd17c31612e222d03e6c515a7caff522a302d995d3e8307e199df45e0d9a5aba4','student',1,'2026-01-08 08:36:49','2026-01-30 05:21:46'),('USR624804AD','hr@fpt1.com','scrypt:32768:8:1$iIKQP5JmcuRazlbR$47bbdb1b533814ee4b3ac2661994d7eebdcfc60b181506a439a0092dbfcddd2999568139394e38618c9cced26050e317015cc368fcc48dd31c038a54fb5d02c7','company',1,'2026-01-29 07:03:00','2026-01-29 07:03:07'),('USR6EBFBFAE','bao@1111','scrypt:32768:8:1$Mv479igpdWkSUmqB$9e1e4cce967e757c912a7ffea53c822f52be197ef3b495a958a17b4e52849b10623d5d220b864da541d791828515a51a52e4e4303c0231c99f7baccbf6a13374','student',1,'2025-12-26 07:11:46','2026-01-30 06:47:01'),('USR81BAD539','hr@fpt.com','scrypt:32768:8:1$ESFeuOsHx2O5LIvD$dc2ac62f56a3343f16817c530fb7acdc4e46a6a85ccbe278544a887645959f35affc14e212f1b1e6761d796901d3d0010a60d37865942df6c8a7467388feeca2','company',1,'2025-12-24 08:46:29','2026-01-30 05:21:14'),('USRA7B8FAAE','student1@test.com','scrypt:32768:8:1$iSzVbp5J3EUkbCxK$e6be35ff5da800d76e9fc3f31d7e2fd2cda2715102d12858c097f78ed50b524e0d5ab779fce7db366f93811a1d67ec8879e272f08914a4580d90c9ee94a30dc8','admin',1,'2025-12-24 08:46:29','2026-01-30 04:09:22'),('USRCD08C66E','bao@11113','scrypt:32768:8:1$oLf1IQfORMN8oFPL$47fc34b9c101f5a0bfdd05d512e15ef01324d0dddded8caa9314e9df526ae250e6eadd43d634ae2177f2a7af2b98e3031694b3ec1017eb9a7896ee2322a79584','student',1,'2026-01-29 01:35:48','2026-01-29 01:35:54'),('USRD611A811','abao2932@gmail.com','scrypt:32768:8:1$xrCc4Yuelm4KOgYN$29c5adcb37d7370468debb1ed95116605b20864428234d34476830978f5e8b792e0b0022c6f9ee976b2a74e4b7faa691240726f4a9d8280e667114c0da6d239a','company',1,'2025-12-26 07:28:18','2025-12-30 08:31:07'),('USRD818876C','student1@example.com','scrypt:32768:8:1$r9k65tMX3QUJ727t$13e3ebd0d3167b71637c0ede7c84929404af8e0ea6eefd88444f36e003d919ef5c72af4416cef284fda98e45baa5893a5f399a5e502d5badd9987a74e4dd65e8','student',1,'2025-12-25 06:23:40','2025-12-30 08:37:34'),('USRE75065F3','student2@test.com','scrypt:32768:8:1$xgrPbNHwP26cTnfb$4f8ee4b4378bc452d24ec226e2474ac0375e3e88b5f68c6dca2cd03e13e4372340bcaa5e592e403c60ffa3b2e292fa5929525321059d50302877994b3d3ddac4','student',1,'2025-12-24 08:46:29','2025-12-30 07:12:57');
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

-- Dump completed on 2026-01-30 13:59:04
