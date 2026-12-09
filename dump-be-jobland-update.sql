-- MySQL dump 10.13  Distrib 8.0.32, for Win64 (x86_64)
--
-- Host: 152.42.171.33    Database: be-jobland
-- ------------------------------------------------------
-- Server version	5.7.40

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
-- Table structure for table `candidate`
--

DROP TABLE IF EXISTS `candidate`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate`
--

LOCK TABLES `candidate` WRITE;
/*!40000 ALTER TABLE `candidate` DISABLE KEYS */;
INSERT INTO `candidate` VALUES (1,'cuongnguyenhd806@gmail.com','Cường Nguyễn','cuongnguyenhd806/1729265466050-CV_NguyenPhuongCuong.pdf'),(2,'cuongnguyenhd806@gmail.com','Cường Nguyễn','cuongnguyenhd806/1729265466050-CV_NguyenPhuongCuong.pdf'),(3,'cuongnguyenhd806@gmail.com','Cường Nguyễn','cuongnguyenhd806/1729265466050-CV_NguyenPhuongCuong.pdf');
/*!40000 ALTER TABLE `candidate` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `companies`
--

DROP TABLE IF EXISTS `companies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `companies` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `address` varchar(255) DEFAULT NULL,
  `company_model_enum` enum('OTHER','OUTSOURCE','PRODUCT') DEFAULT NULL,
  `company_size_enum` enum('LARGE','MEDIUM','SMALL') DEFAULT NULL,
  `company_type` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `description` mediumtext,
  `expertise` mediumtext,
  `logo` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `overtime` bit(1) NOT NULL,
  `status` bit(1) NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `work_end_time` varchar(255) DEFAULT NULL,
  `work_start_time` varchar(255) DEFAULT NULL,
  `action` enum('CREATE','DELETE','UPDATE') DEFAULT NULL,
  `wait_active` mediumtext,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `companies`
--

LOCK TABLES `companies` WRITE;
/*!40000 ALTER TABLE `companies` DISABLE KEYS */;
INSERT INTO `companies` VALUES (1,'ETown Central Building, 11 Doan Van Bo, Ward 13, District 4, Ho Chi Minh','PRODUCT','LARGE','Dịch Vụ Tài Chính','Japan','2024-10-14 07:44:51.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Top 1 Fintech Company</span></p><p><strong>About our parent company, Money Forward, Inc.</strong></p><ul><li>Top fintech company in Japan</li><li>Listed on First Section of the Tokyo Stock Exchange (for large companies)</li><li>A ruby committer belongs to our company</li><li>Provides B2C services, a personal financial management service “Money Forward ME”, which has 12 million users in Japan and No. 1 market share in Japan</li><li>Provides B2B services, “MF Cloud Series”, SaaS-type service platform for businesses, providing comprehensive services for back office operations</li></ul><p><strong>About Money Forward Vietnam Co., Ltd</strong></p><ul><li>100% Japanese company</li><li>Opportunities to create services for Vietnamese market, Southeast Asian market, world market</li><li>English-speaking environment</li><li>Interesting Engineering Projects</li><li class=\"ql-indent-1\">Develop brand-new services related finance services, back office operation (Saas)</li><li class=\"ql-indent-1\">Develop new features in personal financial management service in Japan</li></ul>','<p>Small agile team with Ruby on Rails, Swift and Kotlin</p><p><a href=\"https://itviec.com/viec-lam-it/ruby-on-rails?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Ruby on Rails</a><a href=\"https://itviec.com/viec-lam-it/php?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">PHP</a><a href=\"https://itviec.com/viec-lam-it/golang?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Golang</a><a href=\"https://itviec.com/viec-lam-it/database?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Database</a><a href=\"https://itviec.com/viec-lam-it/sql?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">SQL</a><a href=\"https://itviec.com/viec-lam-it/english?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">English</a></p><p>- Languages: Ruby on Rails, Golang, AI, JavaScript, Swift, Kotlin, Objective-C, Android Java</p><p>- Tools: G Suite, GitHub, Slack, ChatWork, Trello, CircleCI, Docker, New Relic, Datadog</p><p>- Platforms: Heroku, AWS, GCP</p><p>- Methods: Agile, Scrum</p><p>- Machines: Macbook Pro, Dell monitor</p>','1728891788949-money-forward-vi-t-nam-logo.png',' MONEY FORWARD VIETNAM CO.,LTD',_binary '\0',_binary '','2024-10-14 07:48:15.000000','admin@gmail.com','friday','monday',NULL,NULL),(2,'Mapletree Business Centre, District 7, Ho Chi Minh','PRODUCT','LARGE','Vận Tải, Logistics và Kho Hàng','Singapore','2024-10-14 07:46:58.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Driving Southeast Asia Forward Together</span></p><ul><li><strong>Get to know Grab</strong></li></ul><p><strong>Grab is Southeast Asia’s leading superapp.</strong>&nbsp;We are dedicated to improving the lives of millions of users across the region by providing them everyday services such as deliveries, mobility, financial services, enterprise services and others. More than that, we provide the opportunity for them to have a better life. And that aspiration starts inside Grab because we believe in a seamless blend of work and home life, making every aspect of life better for all.&nbsp;</p><p><strong>Guided by The Grab Way</strong>, which spells out our mission, how we believe we can achieve it, and our operating principles—<strong>the 4Hs: Heart, Hunger, Honour and Humilit</strong>y—we work to create economic empowerment for the people of Southeast Asia. With our unwavering commitment to our values, we believe that we\'re more than a service provider; we\'re agents of positive change.</p><ul><li><strong>Get to know Grab Tech Family &amp; Career Ladder</strong></li></ul><p>The Grab Tech Organization is structured into diverse&nbsp;<strong>Tech Families (TFs</strong>), each comprising autonomous and empowered teams focused on tackling specific business opportunities. These TFs encompass a wide array of roles such as&nbsp;<strong>Software Engineering, Quality Assurance, Data Science, Product Management, Product Analytics, and Product Design, among others</strong>.&nbsp;</p><p>Career development within these Tech Families is steered by the&nbsp;<strong>Grab Tech Career Ladder</strong>, presenting opportunities for advancement in either People Management or Individual Contributor roles.</p><ul><li><strong>Get to know Grab Vietnam R&amp;D Center</strong></li></ul><p><strong>The Vietnam R&amp;D Center is a crucial part of Grab\'s global strategy.</strong>&nbsp;Located in Ho Chi Minh City,&nbsp;<strong>this center is among Grab\'s seven global R&amp;D sites</strong>&nbsp;(Vietnam, Singapore, Malaysia, Indonesia, India, China, and Romania), driving numerous strategic projects and technological endeavors for the Company.&nbsp;</p><p>The team is distinguished for its rapid and consistent growth, marked by diverse engagement activities across cross-functional teams, and efforts to nurture the future workforce of Grab. Together, the Vietnam R&amp;D Center is integral to&nbsp;<strong>Grab\'s mission of driving Southeast Asia forward through technology.</strong></p>','<p>Key Skills We Are Looking For</p><p><a href=\"https://itviec.com/viec-lam-it/golang?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Golang</a><a href=\"https://itviec.com/viec-lam-it/ios?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">iOS</a><a href=\"https://itviec.com/viec-lam-it/android?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Android</a><a href=\"https://itviec.com/viec-lam-it/javascript?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">JavaScript</a><a href=\"https://itviec.com/viec-lam-it/english?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">English</a><a href=\"https://itviec.com/viec-lam-it/database?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Database</a></p><p><strong>Our Core Tech Stacks:</strong></p><ul><li><strong>Backend:</strong>&nbsp;Java, Kotlin, Golang, Node.js, Python, Scala</li><li><strong>Frontend:</strong>&nbsp;React.js, Angular</li><li><strong>Mobile:&nbsp;</strong>Swift, Kotlin</li><li><strong>DevOps &amp; Deployment:</strong>&nbsp;Docker, Kubernetes, Jenkins, Terraform</li><li><strong>Cloud Services:</strong>&nbsp;AWS, GCP, Azure</li><li><strong>Data &amp; AI:</strong>&nbsp;Kafka, Spark, TensorFlow, PyTorch</li><li><strong>Databases:</strong>&nbsp;MySQL, PostgreSQL, MongoDB, Cassandra, Redis</li><li><strong>Monitoring:</strong>&nbsp;Prometheus, Grafana, ELK Stack</li></ul>','1728891915266-Grab_Final_Master_Logo_2019_RGB_%28green%29.png',' Grab (Vietnam) Ltd.',_binary '\0',_binary '','2024-10-17 14:20:07.000000','admin@gmail.com','friday','monday',NULL,NULL),(3,'Tòa nhà MB, số 18 Lê Văn Lương, Cau Giay, Ha Noi','PRODUCT','LARGE','Chưa có','Vietnam','2024-10-14 07:51:17.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Ngân Hàng TMCP Quân Đội</span></p><p>1. Tầm nhìn</p><p>Trở thành một trong những ngân hàng tốt nhất Việt Nam, hướng tới vị trí trong top 3, với định vị là một ngân hàng cộng đồng, có đội ngũ nhân viên thân thiện và điểm giao dịch thuận lợi.</p><p><br></p><p>2. Phương châm chiến lược</p><p>Tăng trưởng mạnh, tạo sự khác biệt và bền vững bằng văn hóa kỷ luật, đội ngũ nhân sự tinh thông về nghiệp vụ, cam kết cao và được tổ chức khoa học.</p>','<p>Our Key Skills</p><p><a href=\"https://itviec.com/viec-lam-it/java?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Java</a><a href=\"https://itviec.com/viec-lam-it/javascript?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">JavaScript</a><a href=\"https://itviec.com/viec-lam-it/golang?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Golang</a><a href=\"https://itviec.com/viec-lam-it/oracle?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Oracle</a><a href=\"https://itviec.com/viec-lam-it/angularjs?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">AngularJS</a><a href=\"https://itviec.com/viec-lam-it/reactjs?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">ReactJS</a></p><p><strong>Mobile</strong>&nbsp;:&nbsp;React Native (Javascript), Flutter (Dart), Mini App&nbsp;</p><p><br></p><p><strong>Web:&nbsp;</strong>AngularJs, ReactJs, Micro FrontEnd, HTML/Javascript/CSS&nbsp;</p><p><br></p><p><strong>Back-end:&nbsp;</strong>SpringBoot (Java), Golang, Hasura, GraphQL, MongoDB, Oracle, Microservice&nbsp;</p><p><br></p><p><strong>System &amp; Cloud</strong>:&nbsp;AWS, Google Cloud, Viettel Cloud, Kubernetes, Microsoft Azure, Multi DC</p>','1728892185605-Logo+MB+he+mau+RGB+01.png','MB Banks',_binary '\0',_binary '','2024-12-02 11:06:27.765980','admin@gmail.com','friday','monday',NULL,NULL),(4,'Tầng 9,10,11,12 Tòa nhà MB Bank, số 21 Cát Linh - Phường Cát Linh, Dong Da, Ha Noi','PRODUCT','LARGE','Dịch Vụ Tài Chính','Vietnam','2024-10-14 07:53:14.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Overview about Mcredit - Công ty Tài chính TNHH MB Shinsei</span></p><p>Được thành lập từ năm 2016, Công Ty Tài Chính Trách Nhiệm Hữu Hạn MB Shinsei (Mcredit) là công ty tài chính liên doanh giữa Ngân hàng TMCP Quân đội (thuộc MB Group) và Ngân hàng SBI Shinsei (Nhật Bản).</p><p>Trong giai đoạn chuyển đổi số mạnh mẽ, Mcredit tập trung phát triển các sản phẩm: Core banking, Core card, Bot, Mobile banking… bằng nền tảng công nghệ: Cloud, Mobile (Flutter) và tối ưu các công nghệ Java, .Net, Python (AI, ML), Flutter cùng sự đồng hành của đối tác hàng đầu: Amazon Web Services, T24…</p><p>Mcredit hướng tới việc xây dựng môi trường làm việc tốt nhất cho nhân viên bằng&nbsp;chế độ làm việc linh hoạt (Agile),&nbsp;chuyên nghiệp, có máy tập thể hình, bàn bi-a, khu pantry riêng và các hoạt động giải trí đa dạng sau mỗi giờ làm việc. Mcredit còn thường xuyên tổ chức các cuộc thi dành riêng cho khối IT về game cũng như tổ chức các khóa học, buổi chia sẻ về nghiệp vụ và công nghệ.</p>','<p><br></p>','1728892301904-credit.png','Mcredit - Công ty Tài chính TNHH MB Shinsei',_binary '\0',_binary '',NULL,NULL,'friday','monday',NULL,NULL),(5,'2 - 2A Phan Dinh Giot, Tan Binh, Ho Chi Minh','OTHER','LARGE','Ngân Hàng','Vietnam','2024-10-14 07:57:51.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Cung ứng các sản phẩm - dịch vụ tài chính ngân hàng trọn gói</span></p><ul><li>ABBANK thành lập&nbsp;năm 1993, với tầm nhìn trở thành một trong những NH hàng đầu VN tập trung vào lĩnh vực bán lẻ.</li><li>Theo đuổi chiến lược hoạt động gắn với hiệu quả và bền vững cùng phương châm “lấy sự hài lòng của khách hàng làm trọng tâm trong mọi hoạt động kinh doanh”, trong suốt chặng đường 27 năm phát triển, ABBANK luôn được đánh giá là một NH uy tín, là người đồng hành tận tâm, đáng tin cậy của các Khách hàng, Đối tác và Nhà đầu tư.</li><li>ABBANK chú trọng công tác nâng cao chất lượng dịch vụ với đội ngũ nhân sự chuyên nghiệp, tận tâm; phát triển các sản phẩm dịch vụ giải pháp tài chính tiện ích, hiệu quả và linh hoạt; nâng cấp cơ sở vật chất và mở rộng mạng lưới điểm giao dịch rộng khắp trên toàn quốc. Tất cả nỗ lực này nhằm tạo ra giá trị gia tăng cùng những trải nghiệm dịch vụ tài chính vượt trội cho khách hàng khi giao dịch với ABBANK.</li><li>Không chỉ hướng đến sự bền vững trong hoạt động kinh doanh, ABBANK còn ghi dấu ấn là một NH thân thiện và tích cực trong các hoạt động cộng đồng, hướng đến sự phát triển bền vững, lâu dài của xã hội thông qua các dự án đầu tư cho giáo dục, y tế, khuyến tài và những chiến dịch “sống xanh” được thực hiện trên khắp các vùng miền đất nước.</li></ul>','<p><br></p>','1728892583049-logo.png',' ABBANK',_binary '\0',_binary '','2024-11-11 13:43:36.280549','admin@gmail.com','friday','monday',NULL,NULL),(6,'Helios Bldg + QTSC9, Quang Trung Software City, Tan Chanh Hiep Ward, District 12, Ho Chi Minh','OTHER','LARGE','Dịch Vụ và Tư Vấn IT','United States','2024-10-14 08:00:18.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Hitachi Digital Services Vietnam&nbsp;</span></p><p>We’re Hitachi Digital Services, a global digital solutions business. We harness digital innovation and a passion for technology to co-create meaningful solutions to complex challenges. Our people are trusted transformers, with deep engineering expertise, focused on a sustainable future for all. Together, we take our business and customers from what’s now to what’s next.</p><p>A Top 10 Coolest Industrial IoT Company, our data, cloud integration, modernization, and AI take theme park fans on magical rides. Conserve natural resources. Protect rainforests and save lives. We serve 85% of the Fortune 100, as well as nine out of ten of the top banks and telecoms, media, and entertainment companies. We guide businesses, industries, and society on a journey to identify and accelerate. Unlocking potential on a vast scale by transforming their enterprises with edge-to-core solutions, solutions that impact society, and the ways we all work and live.</p><p>Diversity, equity, and inclusion (DEI) are integral to our culture and identity. Diverse thinking, a commitment to allyship, and a culture of empowerment help us achieve powerful results. We want you to be you, with all the ideas, lived experience, and fresh perspective that brings. We support your uniqueness and give people from all backgrounds everything they need to succeed.</p><p>We help take care of your today and tomorrow with industry-leading benefits, as well as support, services, and resources that look after your holistic health and well-being.&nbsp;</p>','<p>Our Key Skills</p><p><a href=\"https://itviec.com/viec-lam-it/c++?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">C++</a><a href=\"https://itviec.com/viec-lam-it/python?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Python</a><a href=\"https://itviec.com/viec-lam-it/devops?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">DevOps</a><a href=\"https://itviec.com/viec-lam-it/java?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Java</a><a href=\"https://itviec.com/viec-lam-it/golang?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Golang</a><a href=\"https://itviec.com/viec-lam-it/japanese?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Japanese</a></p><ul><li><em>Digital Experience/Product Engineering/ Application Modernization...</em></li><li>IoT/ Data Management/ Analyst/ Smart Space..</li><li>SAP/ ERP/AWS/ Oracle... (Consultancy &amp; Implementations)</li><li>Embedded Application/ Firmware….</li><li>Automation/Functional/ system/ integration tests ....</li><li>Application Management / Cloud / Infrastructure Services...</li></ul>','1728892711604-Hitachi-Shield-Mark-Red-White-Background-200x200.png','Hitachi Digital Services',_binary '\0',_binary '','2024-11-11 14:11:21.586779','admin@gmail.com','friday','monday',NULL,NULL),(7,'Copac Square Building, 12 Tôn Đản, phường 13, District 4, Ho Chi Minh','PRODUCT','LARGE','May mặc và Thời Trang','United Kingdom','2024-10-14 08:02:28.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">Global Fashion Group (GFG) is the leading fashion and lifestyle destination in growth markets</span></p><p>Global Fashion Group (GFG) is the leading fashion and lifestyle destination in growth markets across LATAM, SEA and ANZ. From our people to our customers and partners, we exist to empower everyone to express their true selves through fashion. Our three e-commerce platforms: Dafiti, ZALORA and THE ICONIC connect an assortment of international, local and own brands to over 800 million consumers from diverse cultures and lifestyles. GFG’s platforms provide seamless and inspiring customer experiences from discovery to delivery, powered by art &amp; science that is infused with unparalleled local knowledge. As part of the Group’s vision is to be the #1 online destination for fashion &amp; lifestyle in growth markets, we are committed to doing this responsibly by being people and planet positive across everything we do.</p>','<p>Modern technology stacks</p><p><a href=\"https://itviec.com/viec-lam-it/php?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">PHP</a><a href=\"https://itviec.com/viec-lam-it/nodejs?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">NodeJS</a><a href=\"https://itviec.com/viec-lam-it/aws?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">AWS</a><a href=\"https://itviec.com/viec-lam-it/python?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">Python</a><a href=\"https://itviec.com/viec-lam-it/sql?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">SQL</a><a href=\"https://itviec.com/viec-lam-it/golang?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"background-color: rgb(255, 255, 255); color: rgb(65, 64, 66);\">Golang</a></p><ul><li>Languages: Golang, Python, Java, PHP, Javascript</li><li>Frontend: React, Redux/Apollo Client, GraphQL</li><li>Infrastructure: AWS, infrastructure as code with CD/CI tools</li></ul>','1728892861760-_GFG+logo+1.png','Global Fashion Group',_binary '\0',_binary '','2024-11-11 14:15:41.998345','admin@gmail.com','friday','monday',NULL,NULL),(8,'TNR Tower, 54A Nguyen Chi Thanh, Lang Thuong, Dong Da, Ha Noi','PRODUCT','LARGE','Ngân Hàng','Australia','2024-10-14 08:04:12.000000','admin@gmail.com','<p><span style=\"color: rgb(18, 18, 18);\">The NAB Innovation Centre Vietnam is owned by NAB - Australia’s largest business bank.</span></p><p>The NAB Innovation Centre Vietnam (NAB Vietnam) is part of National Australia Bank&nbsp;(NAB) Technology &amp; Enterprise Operations division. The mission of the NAB Vietnam is to connect the talents&nbsp;of Vietnam to NAB and together improve the lives of those in the Vietnam technology community.</p><p>As Australia’s largest business bank,&nbsp;NAB is focused on delivering great experiences for customers. To do this it uses modern technologies, alongside great technology talent including leading software engineers, cloud experts and quality engineers.</p><p><strong>We’re working on interesting projects to help NAB’s 10 million customers:</strong>&nbsp;By joining&nbsp;us,&nbsp;local software engineers will have&nbsp;access to a wide variety of projects and opportunities, working closely with&nbsp;colleagues in Australia and with global partners such as AWS and Microsoft to take advantage of the latest&nbsp;modern&nbsp;technologies.</p><p><strong>We’re investing in you:</strong>&nbsp;We strive&nbsp;to create not only a great place to work, but also the best technology centre for tech engineers to thrive.</p><p><strong>It’s more than just a career!</strong></p><p>We believe in people with ideas and dreams, and we want you to achieve your aspirations. If you have an appetite to learn, grow and elevate others around you, this is the place for you!</p>','<p>The latest Cloud &amp; Micro-services technologies</p><p><a href=\"https://itviec.com/viec-lam-it/nodejs?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">NodeJS</a><a href=\"https://itviec.com/viec-lam-it/reactjs?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">ReactJS</a><a href=\"https://itviec.com/viec-lam-it/java?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Java</a><a href=\"https://itviec.com/viec-lam-it/agile?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Agile</a><a href=\"https://itviec.com/viec-lam-it/devops?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">DevOps</a><a href=\"https://itviec.com/viec-lam-it/cloud?click_source=Skill+tag\" rel=\"noopener noreferrer\" target=\"_blank\" style=\"color: rgb(65, 64, 66); background-color: rgb(255, 255, 255);\">Cloud</a></p><p><strong>Languages &amp; Frameworks</strong></p><p>JavaScript ES6, TypeScript, Node.js, React - Redux, Java, Spring Boot, Serverless, .NET</p><p><strong>Cloud Services - AWS, Azure</strong></p><p>Lambda, Postgres, S3, API Gateway, CLI, SNS/SQS, EC2, ECS, Cloud Watch, Splunk, SignalFX, AppDynamics</p><p><strong>DevOps</strong></p><p>Jenkins, Artifactory, SonarQube, GitHub, CloudFormation, Kubernetes, CHEF, Hashicorp Sentinel, Packer, Terraform, Harshicorp Vault, KONG gateway, Venafi</p><p><strong>Collaboration</strong></p><p>Microsoft Outlook, JIRA, Confluence, Microsoft Teams, ServiceNow, Rally</p>','1728892974579-NAB_Logo_RGB_1x1.png','NAB Innovation Centre Vietnam',_binary '\0',_binary '','2024-11-11 13:45:49.344515','admin@gmail.com','friday','monday',NULL,NULL),(26,'Tầng 9 - Etown 3, 364 Cộng Hòa, phường 13, Tan Binh, Ho Chi Minh','OTHER','MEDIUM','Dịch Vụ và Tư Vấn IT','Japan','2024-10-25 02:52:49.000000','anonymousUser','<p><span style=\"color: rgb(18, 18, 18);\">ONE OF THE TOP ICT JAPANESE COMPANIES IN VIETNAM</span></p><p>NEC established its liaison office in Vietnam in the early 1990s. In line with its growth strategy, it was re-organized as NEC Vietnam Co., Ltd. in 2006, with a newfound commitment to grow the business and contribute towards the people and society of Vietnam.</p><p><br></p><p>In a rapidly changing business environment, we have evolved to be a comprehensive solution provider, to deliver on our core strengths of providing Solutions for Society, which involves providing social infrastructure benefiting citizens and communities.</p><p><br></p><p>Today, we are highly dependent on ICT technologies. We are proud to say that NEC is well-positioned to meet the needs of the market, to have the relevant technologies in-house, and is ready to deliver.</p><p><br></p><p>Refer to&nbsp;<strong><em>https://www.facebook.com/NECVietnam.page</em></strong>&nbsp;for new chances and do not hesitate to apply to NEC VietNam.</p>','<p>We provide Solutions &amp; Services, including:</p><p><strong>1./ Software development (Offshore) for many clients from Japan &amp; APAC Region (Singapore, Malaysia, etc.).</strong></p><p><strong>2./ System integrator in the field of:</strong></p><ul><li>Telecom Carrier Industry</li><li>Retail Industry</li><li>Manufacturing Industry</li><li>Food and Beverage Industry</li><li>Public Sector&nbsp;<strong>(Biometrics on Vietnam National ID, Satellite LOTUSat-1)</strong></li></ul><p><strong>3./ Integrate with own and/or partner solutions.</strong></p><p><strong>4./ Face Recognition Solution “Smart Face Authentication”.</strong></p>','1729842028864-nec.png','NEC Vietnam',_binary '',_binary '','2024-11-11 13:33:37.317178','admin@gmail.com','friday','monday',NULL,NULL);
/*!40000 ALTER TABLE `companies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_candidate`
--

DROP TABLE IF EXISTS `company_candidate`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_candidate` (
  `candidate_id` bigint(20) NOT NULL,
  `company_id` bigint(20) NOT NULL,
  PRIMARY KEY (`company_id`,`candidate_id`),
  KEY `FKsexyrlrwfml1vjex6tjc9oqp5` (`candidate_id`),
  CONSTRAINT `FKanf3owk2dj0gx7augwgypih49` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `FKsexyrlrwfml1vjex6tjc9oqp5` FOREIGN KEY (`candidate_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_candidate`
--

LOCK TABLES `company_candidate` WRITE;
/*!40000 ALTER TABLE `company_candidate` DISABLE KEYS */;
INSERT INTO `company_candidate` VALUES (23,3),(25,3);
/*!40000 ALTER TABLE `company_candidate` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_subscriber`
--

DROP TABLE IF EXISTS `company_subscriber`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_subscriber` (
  `send_email` bit(1) NOT NULL,
  `subscriber_id` bigint(20) NOT NULL,
  `company_id` bigint(20) NOT NULL,
  PRIMARY KEY (`company_id`,`subscriber_id`),
  KEY `FKhgf2dtmr99x1xrt17mt0k3cfq` (`subscriber_id`),
  CONSTRAINT `FKe2oy3tjssn5s2mr08eg3tm964` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `FKhgf2dtmr99x1xrt17mt0k3cfq` FOREIGN KEY (`subscriber_id`) REFERENCES `subscribers` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_subscriber`
--

LOCK TABLES `company_subscriber` WRITE;
/*!40000 ALTER TABLE `company_subscriber` DISABLE KEYS */;
INSERT INTO `company_subscriber` VALUES (_binary '',5,1),(_binary '',7,1),(_binary '',11,2),(_binary '',5,3),(_binary '',7,3),(_binary '',11,3),(_binary '',5,5),(_binary '',7,5),(_binary '',5,6),(_binary '',11,6),(_binary '',5,26);
/*!40000 ALTER TABLE `company_subscriber` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `action` enum('CREATE','DELETE','UPDATE') DEFAULT NULL,
  `active` bit(1) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `description` mediumtext,
  `end_date` datetime(6) DEFAULT NULL,
  `level` enum('FRESHER','INTERN','JUNIOR','MIDDLE','SENIOR') DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `salary` double DEFAULT NULL,
  `start_date` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `wait_active` mediumtext,
  `company_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKrtmqcrktb6s7xq8djbs2a2war` (`company_id`),
  CONSTRAINT `FKrtmqcrktb6s7xq8djbs2a2war` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
INSERT INTO `jobs` VALUES (1,NULL,_binary '','2024-10-14 08:29:09.000000','mbbank@gmail.com','<h2>3 Lý do để gia nhập công ty</h2><ul><li>Mức lương cạnh tranh, hấp dẫn</li><li>Môi trường làm việc chuyên nghiệp, thân thiện</li><li>Được làm việc với các hệ thống hiện đại, tiên tiến</li></ul><h2>Mô tả công việc</h2><ul><li>Phát triển, ứng dụng, tối ưu, tích hợp mô hình AI cho các bài toán ứng dụng trong hoạt động Kinh doanh/Ngân hàng về các lĩnh vực Computer Vision, NLP...</li><li>Tham gia vào các công đoạn triển khai dịch vụ: Kiến trúc hệ thống, thiết kế mô hình hoạt động, luồng hoạt động, chức năng, tối ưu performance</li><li>Coding, test metrics, service và unit test theo mô hình DevOps, MLOps</li><li>Nghiên cứu, tìm hiểu các bài báo khoa học mới nhất về AI, ML, DL</li></ul><h2>Yêu cầu công việc</h2><ul><li>Tốt nghiệp Đại học các chuyên ngành Công nghệ thông tin, Khoa học máy tính, Điện tử viễn thông, Công nghệ phần mềm, Hệ thống thông tin ...</li><li>Kinh nghiệm làm việc ở vị trí tuyển dụng tối thiểu 1,5 năm</li><li>Kinh nghiệm về ngôn ngữ lập trình Python, Java, Scala</li><li>Kinh nghiệm về Service/MicroService với một trong các framework FastAPI/Flask/Django</li><li>Kinh nghiệm về Tensorflow/Pytorch/DGL/PyG/Onnx</li><li>Hiểu biết căn bản về API (Restful/gRPC), Lập trình an toàn, đảm bảo &amp; tối ưu hiệu năng</li><li>Hiểu biết căn bản về Git và Git Flow, Docker/ Kubernete, Kubeflow/MLFlow, TritonServer/ Tensorflow Serving</li><li>Kiến thức về các dạng bài toán Supervised learning, Reinforcement learning</li><li>Kiến thức về xử lý Ảnh/Video/Âm thanh/Ngôn ngữ tự nhiên</li><li>Kiến thức CNN/RNN/Transformer/Attention, SVM/KNN/Clustering, GNN vv...</li><li>Kỹ thuật Knowledge Distiller/ Model Prune,&nbsp;Model Quantization</li></ul><p>- Bắt buộc có&nbsp;kinh nghiệm về triển khai 1 trong các bài toán sau:&nbsp;&nbsp;</p><p>&nbsp;&nbsp;&nbsp;1. Realtime fraud detection, hoặc bài toán về Realtime Analytics cho hệ thống với số lượng TPS lớn.&nbsp;</p><p>&nbsp;&nbsp;2. Realtime Recommendation System cho hệ thống với số lượng TPs lớn.&nbsp;</p><p>&nbsp;&nbsp;3. Online Graph Analytics: Phát triển graph analytics cho hệ thống với số lượng TPs lớn, yêu cầu độ trễ thấp.</p><h2>Tại sao bạn sẽ yêu thích làm việc tại đây</h2><p><strong>Trải nghiệm Thu nhập hấp dẫn với gói đãi ngộ toàn diện:</strong>&nbsp;</p><ul><li>Thưởng&nbsp;tháng lương 13; Thưởng thành tích 06 tháng, 1 năm ; Thưởng các&nbsp;dịp lễ tết trong năm ; Thưởng theo danh hiệu cá nhân và tập thể…&nbsp;</li><li>Du lịch nghỉ dưỡng hàng năm, Khám sức khỏe định kì; Gói bảo hiểm sức khỏe cá nhân và người thân (MIC); Quà tặng và ngày nghỉ sinh nhật hưởng nguyên lương&nbsp;</li></ul><p><strong>Cơ hội nghề nghiệp và phát triển bản thân:</strong>&nbsp;</p><ul><li>Được thử sức với các nền tảng công nghệ mới, tham gia vào những dự án chuyển đổi lớn của ngân hàng&nbsp;</li><li>Có cơ hội học hỏi từ các Chuyên gia, lãnh đạo nội bộ hàng đầu tại MB trong lĩnh vực IT, Tài chính ngân hàng&nbsp;</li><li>Được trải nghiệm các&nbsp;phương pháp học tập&nbsp;mới và&nbsp;phát triển năng lực theo lộ trình công danh.&nbsp;</li><li>Hưởng các chính sách hỗ trợ, khuyến khích học tập, nâng cao trình độ và phát triển bản thân (chứng chỉ nghề quốc tế...)&nbsp;</li></ul><p><strong>Môi trường làm việc lý tưởng với:</strong>&nbsp;</p><ul><li>Những người cộng sự thân thiện và tài năng&nbsp;</li><li>Cơ sở vật chất, không gian làm việc xanh và hiện đại.</li></ul>','2025-01-08 08:52:20.129000','SENIOR','HA NOI','AI Engineer ( Python/ Scala/ Django/ Java ) - Khối CNTT',0,40000000,'2024-10-14 08:28:53.000000','2024-12-02 08:52:23.380745','admin@gmail.com',NULL,3),(2,NULL,_binary '','2024-10-14 08:32:51.000000','mbbank@gmail.com','<h2>3 Lý do để gia nhập công ty</h2><ul><li>Mức lương cạnh tranh, hấp dẫn</li><li>Môi trường làm việc chuyên nghiệp, thân thiện</li><li>Được làm việc với các hệ thống hiện đại, tiên tiến</li></ul><h2>Mô tả công việc</h2><p><strong>Junior BackEnd Developer:</strong></p><ul><li>Lập trình, phát triển các hệ thống, ứng dụng của Ngân hàng.</li><li>Phát triển hoặc phối hợp cùng các nhà cung cấp phát triển và triển khai các giải pháp CNTT.</li><li>Quản lý, phát triển dịch vụ tích hợp với các hệ thống core như: T24, WAY4, BPM, CRM, CIC ...</li><li>Quản lý, phát triển API trên API Gateway phục vụ tích hợp với các đối tác trong nước và quốc tế.</li><li>Nghiên cứu, thử nghiệm, triển khai áp dụng các xu hướng công nghệ mới vào việc phát triển: GraphQL, Docker Container (K8s), CICD, EventSourcing, CQRS, NoSQL ...</li><li>Duy trì hoạt động của các sản phẩm dịch vụ trong phạm vi quản lý.</li></ul><p><strong>Senior BackEnd Developer:&nbsp;</strong>Bổ sung các nhóm công việc sau:</p><ul><li>Tham gia phân tích nghiệp vụ, đề xuất giải pháp, phương án triển khai nhằm cải tiến, nâng cao hiệu quả của các dự án trong quá trình làm việc.</li><li>Lên timeline công việc, chia tasks cho các thành viên trong nhóm, giám sát và hỗ trợ các thành viên hoàn thành đúng cam kết.</li><li>Dẫn dắt nhóm 03-06 nhân sự, giúp thành viên cùng phát triển và hoàn thành nhiệm vụ được giao</li></ul><h2>Yêu cầu công việc</h2><p><strong>Yêu cầu chung:</strong></p><ul><li>Tốt nghiệp Đại học chính quy các chuyên ngành Công nghệ thông tin, Khoa học máy tính, Điện tử viễn thông, Công nghệ phần mềm, Hệ thống thông tin .…</li><li>Thành thạo tiếng Anh (<em>TOEIC 450 trở lên hoặc tương đương</em>).</li><li>Hiểu biết về quy trình phát triển phần mềm và quen thuộc với tư duy làm việc Agile.</li></ul><p><strong>Đối với ứng viên Junior:</strong></p><ul><li>Tối thiểu 02 năm kinh nghiệm làm việc tại các công ty, dự án về lập trình BackEnd.</li><li>Thành thạo ít nhất 01 trong các ngôn ngữ BackEnd (<em>VD: Java</em>).</li><li>Thành thạo, làm việc tốt với Spring framework: Spring Core, Spring Security, Spring Boots.</li><li>Thành thạo ít nhất 01 trong các loại database: Oracle, SQLserver, PostgreSQL, Mongodb ...</li><li>Có kinh nghiệm trong mảng tài chính ngân hàng là một lợi thế.</li></ul><p>​<strong>Đối với ứng viên Senior:&nbsp;</strong>Bổ sung các điều kiện:</p><ul><li>Tối thiểu 03 năm kinh nghiệm làm việc tại các công ty, dự án về lập trình BackEnd; trong đó, tối thiểu 01 năm kinh nghiệm làm việc với microservices.</li><li>Có kiến thức tốt về kiến trúc hệ thống; thông thuộc nhiều thiết kế phần mềm.</li><li>Hiểu biết sâu về các kỹ thuật/công nghệ: MySQL, Redis, MongoDB, PostgreSQL, Kafka …</li><li>Có khả năng tuning performance của ứng dụng, hệ thống.</li><li>Có kinh nghiệm phát triển, sử dụng cloud, FrontEnd là một lợi thế.</li></ul><h2>Tại sao bạn sẽ yêu thích làm việc tại đây</h2><ul><li>Mức lương cạnh tranh, hấp dẫn (Thưởng xếp loại thực hiện công việc 6 tháng/lần, thưởng sinh nhật ngân hàng, thưởng các ngày lễ tết trong năm…).</li><li>Chế độ phúc lợi cạnh tranh: Du lịch hàng năm, Khám sức khỏe định kì hàng năm; Gói bảo hiểm sức khỏe; Các hoạt động tri ân, chăm lo đời sống tinh thần CBNV và Thân nhân...</li><li>Môi trường làm việc chuyên nghiệp, thân thiện, cởi mở.</li><li>Được làm việc với các hệ thống hiện đại, tiên tiến nhất thị trường, áp dụng các công nghệ hàng đầu về an ninh bảo mật để đảm bảo an toàn cho người sử dụng.</li><li>Cơ hội học hỏi nghiệp vụ ngân hàng.</li></ul>','2024-10-21 08:32:39.000000','FRESHER','HA NOI','Backend Developer (Java/Spring/Oracle) - All Level',2,20000000,'2024-10-14 08:32:37.000000','2024-10-20 14:21:43.000000','admin@gmail.com',NULL,3),(3,NULL,_binary '','2024-10-15 08:29:08.000000','admin@gmail.com','<h2>3 Lý do để gia nhập công ty</h2><ul><li>Very competitive remuneration package</li><li>Build products for millions of users in Australia</li><li>Hybrid and flexible working environment</li></ul><h2>Mô tả công việc</h2><p><strong><em>By applying for the above position, you accept and agree that your personal data and any information stated in the attached curriculum vitae (CV) will be used and processed by ITViec and NAB Vietnam for recruitment purposes. The storage and processing of such information will comply with the applicable laws of Vietnam, and the policies and procedures of ITViec and NAB Vietnam regarding personal data, as amended from time to time.</em></strong></p><p>&nbsp;</p><p><strong>ABOUT THE JOB</strong></p><p>We\'re seeking experienced and talented testing engineers to work on our banking services that serves millions of customers daily.</p><p>You will:</p><ul><li>Ensure the quality assessments of the deliverables in the squad</li><li>Ensure Product/ Software quality</li></ul><p>&nbsp;</p><p><strong>What will you be responsible for?</strong></p><ul><li>A QE is confined to a particular delivery squad and follows the scrum model and delivery governance as part of the squad</li><li>Responsible for the quality assessments of the deliverables/ user stories in the delivery squad</li><li>Responsible for all QE deliveries across delivery squads of high quality</li><li>Have a SDET(Software development Engineer test) mindset of conducting RCA for any defects</li><li>Responsible for the automation of complex user stories that are part of Delivery Sprint and the creation of Automation Test Suite</li><li>Responsible for the creation/ updation of the Test Docs and get it reviewed&nbsp;</li><li>Participate in software development process including review of code written by other developers, if required.</li><li>Responsible for testing the complex test scenarios.</li></ul><h2>Yêu cầu công việc</h2><ul><li>Degree or tertiary qualification in Technology</li><li><strong>+&nbsp;3-5 years of quality engineering experience</strong>&nbsp;and strong Software Testing mindset.</li><li>Strong programming skills in&nbsp;<strong>Java or Python</strong></li><li>Knowledge of working with&nbsp;<strong>various automation tools and/or other comparable technologies.</strong></li><li>Knowledge of<strong>&nbsp;UI Automation using Selenium, Cucumber, Page Object Design Pattern, Page Factory, TestNG etc.</strong></li><li>Knowledge of&nbsp;<strong>API/ Backend Automation using Rest Assured, Junit, Mockito, Spring Boot, Cucumber</strong>&nbsp;Knowledge of performing testing in different phases of software development life cycle and in CI/CD projects</li><li>Proficient in creating/ maintaining&nbsp;<strong>Test Beds and Test Docs (like: RTM, Test Plan, Test Strategy Doc etc.)</strong></li><li>Work with the teams identifying opportunities to deliver Quality Engineering.</li></ul><h2>Tại sao bạn sẽ yêu thích làm việc tại đây</h2><p><strong>1. Generous compensation and benefit package</strong>&nbsp;</p><ul><li>Attractive salary and benefits&nbsp;</li><li>20-day annual leave and 7-day sick leave, etc.&nbsp;</li><li>13th month salary and Annual Performance Bonus&nbsp;</li><li>Premium healthcare for yourself and family members&nbsp;</li></ul><p><strong>2. Exciting career and development opportunities </strong>&nbsp;</p><ul><li>Large scale products with modern technologies in banking domain&nbsp;</li><li>Clear roadmap for career advancement in both technical and leadership pathways&nbsp;</li><li>Sponsored certificates in both IT and banking/finance&nbsp;</li><li>Premium accounts on Udemy/A Cloud Guru/Coursera/LinkedIn, etc.&nbsp;</li><li>English learning with native teachers&nbsp;</li></ul><p><strong>3. Professional and engaging working environment</strong>&nbsp;</p><ul><li>Hybrid working model and excellent work-life balance&nbsp;</li><li>Well-equipped &amp; modern Agile office with fully-stocked pantry&nbsp;</li><li>Annual company trip and events&nbsp;</li></ul><p><br></p><p><strong>A DIVERSE AND INCLUSIVE WORKPLACE WORKS BETTER FOR EVERYONE</strong>&nbsp;</p><p>NAB is a place where colleagues of all genders, sexualities and ages, carers and colleagues with disability, and colleagues from all cultures, races and religions have the opportunity to thrive, connect and grow.&nbsp;</p><p><br></p><p><strong>If this excites you, let\'s have a chat over a cup of coffee!</strong>&nbsp;</p>','2024-10-14 08:28:50.000000','JUNIOR','HA NOI','Mid/Senior Quality Engineer',2,25000000,'2024-10-13 08:28:47.000000','2024-10-20 14:22:04.000000','admin@gmail.com',NULL,8),(4,NULL,_binary '','2024-10-15 08:35:34.000000','admin@gmail.com','<h2>3 Lý do để gia nhập công ty</h2><ul><li>International working environment</li><li>Highly scalable platforms with 2+ billion visits</li><li>Great colleagues</li></ul><h2>Mô tả công việc</h2><p>Global Fashion Group is the leading fashion and lifestyle destination in growth markets across LATAM, SEA and ANZ. From our people to our customers and partners, we exist to empower everyone to express their true selves through fashion. Our three e-commerce platforms: Dafiti, ZALORA and THE ICONIC connect an assortment of international, local and own brands to over 800 million consumers from diverse cultures and lifestyles. GFG’s platforms provide seamless and inspiring customer experiences from discovery to delivery, powered by art &amp; science that is infused with unparalleled local knowledge. As part of the Group’s vision is to be the #1 online destination for fashion &amp; lifestyle in growth markets, we are committed to doing this responsibly by being people and planet positive across everything we do.</p><p>&nbsp;</p><p><strong>THE TEAM&nbsp;</strong></p><p>At GFG, Technology is core to long-term success and is a crucial enabler of a great Customer Experience. We are a mix of experts in fashion, logistics, data analytics, marketing, and design, guided by business consultants and tech geniuses – everyone contributes to the success of GFG.</p><p>&nbsp;</p><p><strong>ABOUT THE ROLE&nbsp;</strong></p><ul><li>You will be working in the Frontend team as a<strong>&nbsp;Senior Frontend Engineer</strong>&nbsp;and help with the new and improved UI for our marketplace platform</li><li>You will build and maintain new and existing features of the platform on a daily basis</li><li>You will support efforts to contribute highly readable, tested and performant code</li><li>You enjoy working and mentoring others by sharing your knowledge and doing regular code reviews</li></ul><h2>Yêu cầu công việc</h2><ul><li>You have expert knowledge of React and react-based frameworks</li><li>You have good hands on experience with GraphQL on a client side</li><li>You have working experience with TypeScript</li><li>You have solid data structures and algorithms knowledge</li><li>You have experience styling components using CSS or JSS</li><li>You have knowledge and experience with node.js</li><li>Excellent written and verbal English language skills&nbsp;</li><li>Ability to make independent decisions and take ownership</li></ul><h2>Tại sao bạn sẽ yêu thích làm việc tại đây</h2><ul><li>Annual Leave: 15 days</li><li>Sick leave/Mental Health Days: 30 days.</li><li>Occasion leave: 1 day.</li><li>13th month salary.</li><li>Annual bonus: up to 3 months based salary (depends on company performance).</li><li>Home Workspace support: up to 7mil/person.</li><li>Medical benefits: Social insurance, medical insurance &amp; AON insurance.</li><li>Macbook is provided.</li><li>Support for English class.</li><li>Support Gym membership.</li><li>Additionally, we offer a flat hierarchy, a fun and flexible work environment.</li></ul>','2024-12-31 08:52:27.783000','SENIOR','HO CHI MINH','Senior Front-end Engineer (React/Typescript)',2,20000000,'2024-10-06 08:35:00.000000','2024-12-02 08:52:34.421262','admin@gmail.com',NULL,7),(6,NULL,_binary '','2024-11-07 02:37:38.651213','admin@gmail.com','<ul><li class=\"ql-align-justify\">Salary: Up to 2000 USD&nbsp;</li><li class=\"ql-align-justify\">Location: Vietcombank Tower 05 Me Linh Square, Ben Nghe Ward, District 1, Ho Chi Minh</li><li class=\"ql-align-justify\">Working style: Office</li><li class=\"ql-align-justify\">Type of Employment: Full-time</li><li class=\"ql-align-justify\">Probationary Period: 02 months</li></ul><h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Interact with the development team in Japan to receive requirements.</li><li class=\"ql-align-justify\">Create templates and create web pages.</li><li class=\"ql-align-justify\">Input information to the system, review the contents.</li><li class=\"ql-align-justify\">Customize with HTML, CSS, and JavaScript to reproduce the specified design.</li><li class=\"ql-align-justify\">Manage projects that should be handled on the Vietnamese side.</li><li class=\"ql-align-justify\">Training, support and lower ranking members.</li><li class=\"ql-align-justify\">Research and develop new technology related to projects</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><p class=\"ql-align-justify\">Must-have</p><ul><li class=\"ql-align-justify\">Preferably a bachelor’s degree in IT, Computer Science or related fields.</li><li class=\"ql-align-justify\">At least 1+ year of experience in web development.</li><li class=\"ql-align-justify\">Proficient in HTML, CSS and JavaScript programming languages.</li><li class=\"ql-align-justify\">Experience in Photoshop and others.</li></ul><p class=\"ql-align-justify\">Nice to have</p><ul><li class=\"ql-align-justify\">Experience in creating and customizing wordpress templates.</li><li class=\"ql-align-justify\">Experience in UI/UX design.</li><li class=\"ql-align-justify\">Leadership skill.</li></ul><h2>Phúc lợi dành cho bạn</h2><p class=\"ql-align-justify\">Working environment</p><ul><li class=\"ql-align-justify\">Start up company in Vietnam, but in Japan we have more than 1,000 members.</li><li class=\"ql-align-justify\">Modern technology</li><li class=\"ql-align-justify\">English-speaking environment with CEO, Managers</li><li class=\"ql-align-justify\">Working time: Monday to Friday - 9:00 to 18:00</li><li class=\"ql-align-justify\">Working style: In the early stages of establishment, we work at the office together for smooth communication, understand more about the members\' capabilities, and improve the level of mutual trust. After ensuring the criterias, we can completely set up remote or hybrid remote working mode in the near future</li></ul><p class=\"ql-align-justify\">We want to work with members</p><ul><li class=\"ql-align-justify\">Proactive</li><li class=\"ql-align-justify\">Open-minded</li><li class=\"ql-align-justify\">Cooperative</li><li class=\"ql-align-justify\">Respect</li><li class=\"ql-align-justify\">Meeting deadlines</li><li class=\"ql-align-justify\">Eager to learn</li></ul><p class=\"ql-align-justify\">Benefits</p><ul><li class=\"ql-align-justify\">13th month bonus + KPI bonus</li><li class=\"ql-align-justify\">Performance Review 01 year/month</li><li class=\"ql-align-justify\">Various social insurances</li><li class=\"ql-align-justify\">100% probation salary</li><li class=\"ql-align-justify\">12 days annual leave + others</li><li class=\"ql-align-justify\">Various training and training systems in the technical field</li><li class=\"ql-align-justify\">Awards&nbsp;</li><li class=\"ql-align-justify\">Opportunity to work in Japan offices</li><li class=\"ql-align-justify\">Free tea, coffee, botox water</li><li class=\"ql-align-justify\">Flexible lunch time</li><li class=\"ql-align-justify\">Technical seminar</li><li class=\"ql-align-justify\">Team building events&nbsp;</li><li class=\"ql-align-justify\">Company building events (Company trip, Year end party..)</li><li class=\"ql-align-justify\">Parking fee</li><li class=\"ql-align-justify\">Start the projects from Zero</li></ul>','2024-12-31 08:52:51.943000','JUNIOR','HO CHI MINH','Frontend Software Engineer (HTML/CSS/JavaScript)',1,20000000,'2024-11-07 02:37:21.700000','2024-12-02 08:52:53.365686','admin@gmail.com',NULL,6),(7,NULL,_binary '','2024-11-07 02:49:52.949269','admin@gmail.com','<p class=\"ql-align-justify\">We are seeking passionate, results focused&nbsp;<em>Software Engineers</em>&nbsp;to take accountability for the design and delivery of&nbsp;<span style=\"color: var(--tw-prose-bold);\">digital banking applications.</span>&nbsp;You will be part of our delivery team and will be responsible for providing technical contribution throughout all phases of the software delivery life cycle.</p><p class=\"ql-align-justify\">What will you be responsible for?</p><h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Design, develop, review, implement, and manage large-scale software products in web application development projects using Golang and ReactJS/React Native.</li><li class=\"ql-align-justify\">Participate in Agile software development, prototyping, and code review with international development teams to build scalable microservices-based products;</li><li class=\"ql-align-justify\">Understand the requirements of the customer or business and utilize this knowledge to develop applications that are consistent with this;</li><li class=\"ql-align-justify\">Provide robust coding practices, solid unit/component test coverage, and debugging code.</li><li class=\"ql-align-justify\">Developing production-quality web interfaces using REST web services.</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">Must have:</span></p><ul><li class=\"ql-align-justify\">At least 1+ years of experience in backend development using Golang.</li><li class=\"ql-align-justify\">From 1+ years of experience in frontend development using ReactJS, solid experience in JavaScript ES6/TypeScript working with React.JS.</li><li class=\"ql-align-justify\">Experience with Caching systems and strategies such as Redis.</li><li class=\"ql-align-justify\">Good to have understanding of SQL Database.</li><li class=\"ql-align-justify\">Understanding of RESTful APIs design.</li><li class=\"ql-align-justify\">Well-versed in writing structured, well-documented, maintainable, and clean code</li><li class=\"ql-align-justify\">Excellent in problem-solving and analytical skills.</li><li class=\"ql-align-justify\">Strong understanding of standard Software Engineering processes, Testing, and Agile methodology.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">Nice to have:</span></p><ul><li class=\"ql-align-justify\">Experience in the Banking or Financial Services industry;</li><li class=\"ql-align-justify\">Experience in using front-end testing and test runners (eg. Selenium, Mocha/Chai/Jest).</li><li class=\"ql-align-justify\">Experience in React Native.</li></ul><h2>Phúc lợi dành cho bạn</h2><ul><li class=\"ql-align-justify\">Mức lương theo năng lực + Thưởng KPI</li><li class=\"ql-align-justify\">Đánh giá năng lực và xét lương 2 lần / năm (6 tháng / lần)</li><li class=\"ql-align-justify\">Được tiếp xúc với các công nghệ mới nhất trên thế giới</li><li class=\"ql-align-justify\">Môi trường công nghệ trẻ trung, chủ yếu 9x</li><li class=\"ql-align-justify\">Được đào tạo và nâng cao nghiệp vụ thường xuyên</li><li class=\"ql-align-justify\">Làm việc trực tiếp với Ban giám đốc, là những người trẻ có kinh nghiệm, tư duy chiến lược và sáng tạo, từng du học và làm việc ở London</li><li class=\"ql-align-justify\">Đóng BHXH, BHYT, BHTN đầy đủ</li><li class=\"ql-align-justify\">Du lịch, nghỉ mát tận chân trời góc bể</li><li class=\"ql-align-justify\">Không gian làm việc thoải mái, có chỗ để xe miễn phí</li><li class=\"ql-align-justify\">Thưởng các ngày lễ, tết, ...theo quy định</li><li class=\"ql-align-justify\">Làm việc, học hỏi và phát triển cùng đồng nghiệp trẻ tài năng, đam mê và có lý tưởng lớn</li><li class=\"ql-align-justify\">Cùng nghiên cứu và thử thách với những công nghệ mới và các hot tech trend trên thế giới AI, VR&amp;AR...</li><li class=\"ql-align-justify\">Được tư vấn và chia sẻ về phát triển năng lực và nghề nghiệp bản thân</li><li class=\"ql-align-justify\">Thứ 2 đến thứ 6 (sáng 8h30 -12h30, chiều 13h30 -17h30)</li></ul>','2026-04-10 06:59:12.432000','JUNIOR','HO CHI MINH','Software Engineers',2,40000000,'2024-11-04 02:49:34.632000','2025-04-12 06:59:13.918990','admin@gmail.com',NULL,7),(8,NULL,_binary '','2024-11-07 02:51:13.416976','admin@gmail.com','<h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Be able to develop and deploy games on Website and Mobile platforms</li><li class=\"ql-align-justify\">Developing and maintaining 2D games using Phaser or Pixi.js, as well as collaborating with other developers, designers, artists, and testers.</li><li class=\"ql-align-justify\">Write clean, composable, and maintainable code as you develop world-class products.</li><li class=\"ql-align-justify\">Building sustainable, reusable, testable, and efficient coding to be used in the future.</li><li class=\"ql-align-justify\">Collaborate and troubleshoot with other development teams to achieve a target.</li><li class=\"ql-align-justify\">Stay up to date on new technology stacks.</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">1.&nbsp;&nbsp;Knowledge expert</span></p><ul><li class=\"ql-align-justify\">Bachelor’s degree in information technology, Engineering, Computer Science or relevant degree.</li><li class=\"ql-align-justify\">Have 2+ years of experience in the same role.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">2.&nbsp;&nbsp;Skills</span></p><ul><li class=\"ql-align-justify\">Strong analytical and English communication skills is a must.</li><li class=\"ql-align-justify\">Experience with JavaScript, Typescript and its modern ES6+ syntax and features</li><li class=\"ql-align-justify\">Having knowledge of web applications or HTML5 games (Canvas, WebGL)</li><li class=\"ql-align-justify\">Having experience with an HTML5 game engine or framework (CreateJS, PIXI, Phaser, Construct2, Cocos Creator,...) is an advantage</li><li class=\"ql-align-justify\">Good understanding of the differences between multiple delivery platforms, such as mobile vs. desktop, and optimizing to match the specific platform.</li><li class=\"ql-align-justify\">Experience with using version control software</li><li class=\"ql-align-justify\">Good at math and knowledgeable about shaders is an advantage.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">3.&nbsp;&nbsp;Attitude</span></p><ul><li class=\"ql-align-justify\">Enjoy challenging software development work.</li><li class=\"ql-align-justify\">Detail -oriented and eager to learn about game types, products, and platforms.</li><li class=\"ql-align-justify\">Having ability to adapt to various culture and environments</li><li class=\"ql-align-justify\">Friendly and sociable, always exploring and proposing new technologies</li></ul><h2>Phúc lợi dành cho bạn</h2><ul><li class=\"ql-align-justify\">13th-month salary</li><li class=\"ql-align-justify\">Review salary once per year</li><li class=\"ql-align-justify\">Insurances such as Vietnamese labor law</li><li class=\"ql-align-justify\">Meal and parking allowances are covered by the company</li><li class=\"ql-align-justify\">Exciting company outings/events and team-building activities</li><li class=\"ql-align-justify\">Open, friendly, professional working environment, values-driven, and agile culture.</li><li class=\"ql-align-justify\">Attractive career path, we focus on your development</li><li class=\"ql-align-justify\">Sponsorship for training courses, and professional certificates</li><li class=\"ql-align-justify\">Work-life balance 40-hr per week from Mon to Fri</li></ul>','2026-04-10 06:59:04.492000','MIDDLE','HO CHI MINH','Game Frontend Developer (Pixi.js)',2,30000000,'2024-11-19 02:50:52.942000','2025-04-12 06:59:06.007655','admin@gmail.com',NULL,7),(9,NULL,_binary '','2024-11-07 02:54:01.522731','admin@gmail.com','<h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Develop, record and maintain cutting edge Vuejs web applications with mobile first in mindset</li><li class=\"ql-align-justify\">Build innovative, state-of-the-art applications and collaborate with the User Experience (UX) team</li><li class=\"ql-align-justify\">Cooperate with BE developers to consume backend data services via REST API.</li><li class=\"ql-align-justify\">Lead the entire web application development life cycle right from concept stage to delivery and post launch support</li><li class=\"ql-align-justify\">Convey effectively with all task progress, evaluations, suggestions, schedules along with technical and process issues</li><li class=\"ql-align-justify\">Document the development process, architecture, and standard components</li><li class=\"ql-align-justify\">Coordinate with co-developers and keep project managers well informed of the status of development effort and serves as liaison between development staff and project manager</li><li class=\"ql-align-justify\">Keep abreast of new trends and best practices in web development.</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><ul><li>Good knowledge of VueJS.</li><li class=\"ql-align-justify\">In depth knowledge of Javascript, CSS.</li><li class=\"ql-align-justify\">BS/MS degree in Computer Science, Engineering, MIS or similar relevant field</li><li class=\"ql-align-justify\">Experience in unit testing and Quasar Framework is a plus.</li><li class=\"ql-align-justify\">Hands on experience with REST API as a consumer.</li><li class=\"ql-align-justify\">Creative and efficient problem solver</li><li class=\"ql-align-justify\">Ability to speak in both Vietnamese and English.</li></ul><h2>Phúc lợi dành cho bạn</h2><ul><li>Build solid foundation for IT career path through an accelerate 12-month development</li><li>Acquire strong technical and soft skills</li><li>Work in cutting edge technology projects</li><li>Buddy with friendly colleagues and learn from senior experts</li><li>Develop a strong sense of business insight</li><li>Development journey come along with growing benefits</li><li>Receive attractive benefits (meal allowance, 13th month salary, performance bonus, healthcare insurance,...)</li></ul>','2026-05-07 06:58:55.422000','MIDDLE','DA NANG','[Junior/Middle] FRONTEND ENGINEER',1,30000000,'2024-11-14 02:53:49.046000','2025-04-12 06:58:58.813823','admin@gmail.com',NULL,2),(10,NULL,_binary '','2024-11-07 02:56:37.183970','admin@gmail.com','<h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Chủ động rà quét, săn tìm các sự cố bảo mật (Threat Hunting).</li><li class=\"ql-align-justify\">Phân tích mã độc.</li><li class=\"ql-align-justify\">Nghiên cứu, áp dụng các công nghệ mới về an ninh bảo mật.</li><li class=\"ql-align-justify\">Phát triển, tối ưu hóa và thực hiện phân tích giải pháp phát hiện nguy cơ, tăng hiệu quả của việc giám sát an ninh mạng và xử lý sự cố.</li><li class=\"ql-align-justify\">Tiếp nhận và đưa ra các giải pháp xử lý các sự kiện bảo mật mức độ ảnh hưởng cao/nghiêm trọng.</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">1. Tiêu chuẩn chung:</span></p><ul><li class=\"ql-align-justify\">Là công dân Việt Nam, có hộ khẩu thường trú tại Việt Nam. Tuổi đời không quá 35 tuổi.</li><li class=\"ql-align-justify\">Có sức khoẻ để đảm nhiệm công tác.</li><li class=\"ql-align-justify\">Có phẩm chất đạo đức tốt, không có tiền án, tiền sự; không trong thời gian bị truy cứu trách nhiệm hình sự, chấp hành án phạt tù, án treo,&nbsp;cải tạo không giam giữ, quản chế, đang chịu biện pháp giáo dục tại địa phương, đang chữa bệnh, cai nghiện…</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">2. Tiêu chuẩn cụ thể:</span></p><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">2.1. Trình độ chuyên môn</span></p><ul><li class=\"ql-align-justify\">Tốt nghiệp Đại học trở lên, hệ chính quy (bao gồm đại học văn bằng 2, không bao gồm hình thức học liên thông lên đại học) tại các&nbsp;trường Đại học trong nước hoặc tốt nghiệp Đại học trở lên tại các trường Đại học nước ngoài, Đại học liên kết.</li><li class=\"ql-align-justify\">Chuyên ngành: Yêu cầu tốt nghiệp các chuyên ngành sau: An toàn thông tin, Công nghệ thông tin, Điện tử viễn thông, Toán tin hoặc tương đương.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">2.2 Ngoại ngữ:</span></p><ul><li class=\"ql-align-justify\">Ứng viên đạt 1 trong các chứng chỉ sau: TOEIC đạt 600/990, Toefl PBT/IPT đạt 500/677, Toefl CBT đạt 173/300, Toefl iBT đạt 61/120,&nbsp;Ielts đạt 5.5/9.0, Cambridge Exam đạt First (FCE), B2 Khung Châu Âu, 4/6 Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam. Chấp&nbsp;nhận ứng viên bổ sung chứng chỉ tiếng Anh trong thời gian 24 tháng kể từ ngày được tuyển dụng.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">2.3 Kiến thức, kỹ năng, kinh nghiệm:</span></p><ul><li class=\"ql-align-justify\">Có tính chủ động, có khả năng tư duy, tự nghiên cứu, đọc hiểu các tài liệu chuyên ngành liên quan tới các giải pháp an ninh bảo mật.</li><li class=\"ql-align-justify\">Có tư duy về lập trình, có thể sử dụng ít nhất một trong những ngôn ngữ lập trình như JS, Python, Java, …</li><li class=\"ql-align-justify\">Có hiểu biết về các kỹ thuật tấn công, có khả năng xây dựng giả lập các tấn công theo các phase trong cyber kill chain là một lợi thế.</li><li class=\"ql-align-justify\">Có một trong các chứng chỉ liên quan đến Malware Analysis, Incident Response, Forensic như CHFI/GCFA/GCIH/GREM… là một lợi thế.</li><li class=\"ql-align-justify\">Có khả năng làm việc độc lập, có tính tự giác, chủ động trong công việc.</li></ul><h2>Phúc lợi dành cho bạn</h2><ul><li class=\"ql-align-justify\">Lương tháng 13 (Trung bình 4-5 tháng lương cơ bản)</li><li class=\"ql-align-justify\">Được hưởng lương, thưởng và các cơ chế khuyến khích theo thỏa thuận và theo quy định của Ngân hàng TMCP Đầu tư và Phát triển Việt Nam.</li><li class=\"ql-align-justify\">Được chi bổ sung thu nhập theo kết quả làm việc, vị trí công việc và theo quy định của BIDV.</li><li class=\"ql-align-justify\">Review lương 2 lần/năm</li><li class=\"ql-align-justify\">Cung cấp thiết bị làm việc</li><li class=\"ql-align-justify\">Du lịch - Nghỉ dưỡng - Team building hằng năm</li><li class=\"ql-align-justify\">Khám sức khỏe định kỳ</li><li class=\"ql-align-justify\">Các phúc lợi hiếu hỷ, tiền mừng sinh nhật</li><li class=\"ql-align-justify\">Tham gia đầy đủ bảo hiểm theo quy định</li><li class=\"ql-align-justify\">Nghỉ phép năm theo quy định của Nhà nước</li><li class=\"ql-align-justify\">Thời gian làm việc: Thứ 2 - Thứ 6 từ 08 giờ tới 17 giờ</li></ul>','2024-12-31 08:52:42.079000','MIDDLE','DA NANG','Chuyên viên phân tích sự kiện bảo mật (Forensic Team) – Mã vị trí CNTT13 (số lượng 01)',1,20000000,'2024-11-21 02:56:21.768000','2024-12-02 08:52:43.820087','admin@gmail.com',NULL,5),(11,NULL,_binary '','2024-11-07 02:59:33.599822','admin@gmail.com','<p class=\"ql-align-justify\">We are looking for full-time developers including Junior Algorithm Engineers, Software Engineers, and Frontend/Backend Engineers. You will join an academic-based project led by Professor Kevin Chang, senior engineers at Cazoodle. You are expected to commit 40 hours/week (full-time position), physically in our office in Hanoi. We’ll have a probation period of two months and thereafter will renew/continue yearly, depending on performance, at the end of each term.</p><p class=\"ql-align-justify\">Overview:</p><p class=\"ql-align-justify\">Cazoodle specializes in building new search engines that aggregate information from thousands of online sources, creating a one stop-destination for users to quickly navigate through all their possible choices at once.</p><p class=\"ql-align-justify\">We are seeking software developers to join our team tasked with maintaining and developing not only our vertical search applications but also our crawling platform which helps collect and aggregate data from online sources.</p><h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Developing software products, joining in one of more development phases from analysis, design, coding, testing to deployment and maintenance.</li><li class=\"ql-align-justify\">Working closely with data engineers, business staff and other company departments to create/enhance internal software and improve work productivity.</li><li class=\"ql-align-justify\">Collaborating with customer supports to address and resolve end-users’ technical inquiries</li><li class=\"ql-align-justify\">Discovering ideas and innovations on both product ideas and technical solutions.</li><li class=\"ql-align-justify\">Learning from leads and seniors to develop necessary skills and expertises towards building products.</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><p class=\"ql-align-justify\"><em>You are an ideal candidate if you have:</em></p><ul><li class=\"ql-align-justify\">Any experience working with the following development languages and frameworks, but not limited to: Python, PHP, Javascript, CSS, Java, C#; Django, Yii, SCSS, Bootstraps…</li><li class=\"ql-align-justify\">Any experience working with databases and search engines. Familiarity with search indexers like SOLR or ElasticSearch is a plus.&nbsp;</li><li class=\"ql-align-justify\">Good logical thinking and problem solving skills.</li><li class=\"ql-align-justify\">Discipline to follow documentation requirements and conventions built by the team.</li><li class=\"ql-align-justify\">Good communication skills. Can also communicate in English fluently.</li><li class=\"ql-align-justify\">Any experience with building/implementing AI/ML/NLP/DM techniques such as word embedding, entity recognition, information extraction, large language models, and web search is a big plus.</li></ul><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">* Pay:</span>&nbsp;<span style=\"color: var(--tw-prose-bold);\">$750 - $1250/month</span>&nbsp;(full-time) depending on qualification.</p><p class=\"ql-align-justify\"><span style=\"color: var(--tw-prose-bold);\">* Note:</span>&nbsp;Apply with English CV</p><h2>Phúc lợi dành cho bạn</h2><ul><li class=\"ql-align-justify\">Pay: $750 - $1250/month (full-time), depending on qualification.</li><li class=\"ql-align-justify\">Competitive package with private health insurance, training and sports support.</li><li class=\"ql-align-justify\">Appealing year-end bonus.</li><li class=\"ql-align-justify\">Good environment for improving personal skills and abilities to make good products.</li></ul><p><br></p>','2024-11-30 02:59:20.851000','JUNIOR','DA NANG','Software Development (PHP, Python, C#) - Junior [In office]',1,25000000,'2024-11-07 02:59:17.304000',NULL,NULL,NULL,26),(12,NULL,_binary '','2024-11-07 03:02:50.605061','admin@gmail.com','<h2>Trách nhiệm công việc</h2><ul><li class=\"ql-align-justify\">Phát triển và duy trì phần mềm cho các sản phẩm, máy móc liên quan đến ngành công nghiệp bán dẫn</li><li class=\"ql-align-justify\">Tham gia vào quá trình thiết kế, phát triển, kiểm thử và triển khai các ứng dụng phần mềm điều khiển máy móc, Robot</li><li class=\"ql-align-justify\">Xây dựng, bảo trì mã nguồn, thực hiện cải tiến và tối ưu hóa</li><li class=\"ql-align-justify\">Làm việc cùng các bộ phận khác như kỹ thuật, thiết kế để đảm bảo các yêu cầu kỹ thuật và thời gian được đáp ứng</li><li class=\"ql-align-justify\">Đảm bảo chất lượng mã nguồn và tuân thủ theo các quy trình lập trình công nghiệp</li></ul><h2>Kỹ năng &amp; Chuyên môn</h2><ul><li class=\"ql-align-justify\">Kinh nghiệm làm việc với ngôn ngữ lập trình C# (WPF Application) (ưu tiên có kinh nghiệm về Prism Library)</li><li class=\"ql-align-justify\">Kiến thức vững về các nguyên lý lập trình hướng đối tượng, đa luồng</li><li class=\"ql-align-justify\">Kỹ năng tốt về phân tích, thiết kế và triển khai phần mềm</li><li class=\"ql-align-justify\">Khả năng làm việc độc lập và trong nhóm</li><li class=\"ql-align-justify\">Kỹ năng giao tiếp tốt và khả năng giải quyết vấn đề</li><li class=\"ql-align-justify\">Tốt nghiệp đại học chuyên ngành công nghệ thông tin, điện tử viễn thông</li><li class=\"ql-align-justify\">Tiếng Anh cơ bản</li><li class=\"ql-align-justify\">Có kinh nghiệm lập trình điều khiển máy là lợi thế</li></ul><h2>Phúc lợi dành cho bạn</h2><ul><li class=\"ql-align-justify\">Mức lương cao, thỏa thuận theo năng lực, có xét tăng lương hàng năm</li><li class=\"ql-align-justify\">Chế độ phúc lợi theo quy định của pháp luật (thưởng lễ Tết, sinh nhật, tháng lương 13)</li><li class=\"ql-align-justify\">Được đào tạo và phát triển chuyên môn, cơ hội đi đào tạo tại Hàn Quốc</li><li class=\"ql-align-justify\">Được tham gia bảo hiểm từ thời gian thử việc</li></ul><p><br></p>','2024-11-30 03:02:39.815000','JUNIOR','HO CHI MINH','[Urgent] KỸ SƯ PHẦN MỀM (C#, Prism Library Developer)',2,15000000,'2024-11-07 03:02:36.568000',NULL,NULL,NULL,1),(14,NULL,_binary '','2024-12-02 11:02:43.327596','mbbank@gmail.com','<h2>3 Lý do để gia nhập công ty</h2><ul><li>Mức lương cạnh tranh, hấp dẫn</li><li>Môi trường làm việc chuyên nghiệp, thân thiện</li><li>Được làm việc với các hệ thống hiện đại, tiên tiến</li></ul><h2>Mô tả công việc</h2><p>- Cấu hình, quản trị, giám sát và vận hành các hệ thống ứng dụng của Ngân hàng trên nên tảng IIS/ Websphere/ Weblogic/Apache Tomcat/ Ngnix/ HA Proxy/ jBoss/ Websphere,…</p><p>- Giám sát, kiểm tra việc tối ưu hóa tham số ứng dụng, phối hợp với các bên đưa ra giải pháp cải thiện chất lượng ứng dụng, cải thiện trải nghiệm người dùng</p><p>- Hỗ tợ xử lý các lỗi ghi nhận từ ứng dụng (issues, problems): khoanh vùng, phối hợp với các bên (nội bộ, bên ngoài) đánh giá và xử lý</p><p>- Xử lý các sự cố liên quan</p><h2>Yêu cầu công việc</h2><p>- Tốt nghiệp hệ chính quy các trường Đại học/Cao học trở lên</p><p>- Có kinh nghiệm theo đúng mô tả công việc là một lợi thế</p><p>- Có kinh nghiệm, kiến thức về các mảng liên quan tại Ngân hàng, Tổ chức Tài chính là một lợi thế</p><p>- Ưu tiên các ứng viên có kinh nghiệm vận hành thực tế các hệ thống như IBM System P (AIX)/ Các hệ thống/ giải pháp Backup chuyên dụng</p><h2>Tại sao bạn sẽ yêu thích làm việc tại đây</h2><p><strong>Trải nghiệm Thu nhập hấp dẫn với gói đãi ngộ toàn diện:</strong>&nbsp;</p><p>- Thưởng&nbsp;tháng lương 13; Thưởng thành tích 06 tháng, 1 năm ; Thưởng các&nbsp;dịp lễ tết trong năm ; Thưởng theo danh hiệu cá nhân và tập thể…&nbsp;</p><p>- Du lịch nghỉ dưỡng hàng năm, Khám sức khỏe định kì; Gói bảo hiểm sức khỏe cá nhân và người thân (MIC); Quà tặng và ngày nghỉ sinh nhật hưởng nguyên lương&nbsp;</p><p><strong>Cơ hội nghề nghiệp và phát triển bản thân:</strong>&nbsp;</p><p>-&nbsp;Được thử sức với các nền tảng công nghệ mới, tham gia vào những dự án chuyển đổi lớn của ngân hàng&nbsp;</p><p>- Có cơ hội học hỏi từ các Chuyên gia, lãnh đạo nội bộ hàng đầu tại MB trong lĩnh vực IT, Tài chính ngân hàng&nbsp;</p><p>- Được trải nghiệm các&nbsp;phương pháp học tập&nbsp;mới và&nbsp;phát triển năng lực theo lộ trình công danh.&nbsp;</p><p>- Hưởng các chính sách hỗ trợ, khuyến khích học tập, nâng cao trình độ và phát triển bản thân (chứng chỉ nghề quốc tế...)&nbsp;</p><p><strong>Môi trường làm việc lý tưởng với:</strong>&nbsp;</p><p>- Những người cộng sự thân thiện và tài năng&nbsp;</p><p>- Cơ sở vật chất, không gian làm việc xanh và hiện đại.</p>','2026-04-08 06:58:40.871000','MIDDLE','HA NOI','CV/ CVCC Quản trị ứng dụng (Java/ Oracle/ System Admin)',0,30000000,'2024-12-02 11:02:24.686000','2025-04-12 06:58:45.152570','admin@gmail.com',NULL,3);
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permission_role`
--

DROP TABLE IF EXISTS `permission_role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permission_role` (
  `role_id` bigint(20) NOT NULL,
  `permission_id` bigint(20) NOT NULL,
  KEY `FK6mg4g9rc8u87l0yavf8kjut05` (`permission_id`),
  KEY `FK3vhflqw0lwbwn49xqoivrtugt` (`role_id`),
  CONSTRAINT `FK3vhflqw0lwbwn49xqoivrtugt` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `FK6mg4g9rc8u87l0yavf8kjut05` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permission_role`
--

LOCK TABLES `permission_role` WRITE;
/*!40000 ALTER TABLE `permission_role` DISABLE KEYS */;
INSERT INTO `permission_role` VALUES (1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(1,7),(1,8),(1,9),(1,10),(1,11),(1,12),(1,13),(1,14),(1,15),(1,16),(1,17),(1,18),(1,19),(1,20),(1,21),(1,22),(1,23),(1,24),(1,25),(1,26),(1,27),(1,28),(1,29),(1,30),(1,31),(1,32),(1,33),(1,34),(1,35),(1,36),(1,37),(1,38),(1,39),(1,40),(1,41),(1,42),(1,43),(1,44),(1,45),(1,46),(1,47),(1,48),(1,49),(1,57),(1,58),(1,59),(1,60),(1,61),(1,62),(1,63),(1,64),(2,2),(2,4),(2,6),(2,7),(2,8),(2,9),(2,10),(2,16),(2,17),(2,18),(2,19),(2,20),(2,36),(2,37),(2,38),(2,45),(2,46),(2,47),(2,48),(2,49),(2,50),(2,51),(2,52),(2,53),(2,54),(2,55),(2,56);
/*!40000 ALTER TABLE `permission_role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permissions` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `api_path` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `method` varchar(255) DEFAULT NULL,
  `module` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permissions`
--

LOCK TABLES `permissions` WRITE;
/*!40000 ALTER TABLE `permissions` DISABLE KEYS */;
INSERT INTO `permissions` VALUES (1,'/api/v1/companies','2024-10-14 07:23:19.000000','','POST','COMPANIES','Create a company',NULL,NULL),(2,'/api/v1/companies','2024-10-14 07:23:19.000000','','PUT','COMPANIES','Update a company',NULL,NULL),(3,'/api/v1/companies/{id}','2024-10-14 07:23:19.000000','','DELETE','COMPANIES','Delete a company',NULL,NULL),(4,'/api/v1/companies/{id}','2024-10-14 07:23:19.000000','','GET','COMPANIES','Get a company by id',NULL,NULL),(5,'/api/v1/companies','2024-10-14 07:23:19.000000','','GET','COMPANIES','Get companies with pagination',NULL,NULL),(6,'/api/v1/jobs','2024-10-14 07:23:19.000000','','POST','JOBS','Create a job',NULL,NULL),(7,'/api/v1/jobs','2024-10-14 07:23:19.000000','','PUT','JOBS','Update a job',NULL,NULL),(8,'/api/v1/jobs/{id}','2024-10-14 07:23:19.000000','','DELETE','JOBS','Delete a job',NULL,NULL),(9,'/api/v1/jobs/{id}','2024-10-14 07:23:19.000000','','GET','JOBS','Get a job by id',NULL,NULL),(10,'/api/v1/jobs','2024-10-14 07:23:19.000000','','GET','JOBS','Get jobs with pagination',NULL,NULL),(11,'/api/v1/permissions','2024-10-14 07:23:19.000000','','POST','PERMISSIONS','Create a permission',NULL,NULL),(12,'/api/v1/permissions','2024-10-14 07:23:19.000000','','PUT','PERMISSIONS','Update a permission',NULL,NULL),(13,'/api/v1/permissions/{id}','2024-10-14 07:23:19.000000','','DELETE','PERMISSIONS','Delete a permission',NULL,NULL),(14,'/api/v1/permissions/{id}','2024-10-14 07:23:19.000000','','GET','PERMISSIONS','Get a permission by id',NULL,NULL),(15,'/api/v1/permissions','2024-10-14 07:23:19.000000','','GET','PERMISSIONS','Get permissions with pagination',NULL,NULL),(16,'/api/v1/resumes','2024-10-14 07:23:19.000000','','POST','RESUMES','Create a resume',NULL,NULL),(17,'/api/v1/resumes','2024-10-14 07:23:19.000000','','PUT','RESUMES','Update a resume',NULL,NULL),(18,'/api/v1/resumes/{id}','2024-10-14 07:23:19.000000','','DELETE','RESUMES','Delete a resume',NULL,NULL),(19,'/api/v1/resumes/{id}','2024-10-14 07:23:19.000000','','GET','RESUMES','Get a resume by id',NULL,NULL),(20,'/api/v1/resumes','2024-10-14 07:23:19.000000','','GET','RESUMES','Get resumes with pagination',NULL,NULL),(21,'/api/v1/roles','2024-10-14 07:23:19.000000','','POST','ROLES','Create a role',NULL,NULL),(22,'/api/v1/roles','2024-10-14 07:23:19.000000','','PUT','ROLES','Update a role',NULL,NULL),(23,'/api/v1/roles/{id}','2024-10-14 07:23:19.000000','','DELETE','ROLES','Delete a role',NULL,NULL),(24,'/api/v1/roles/{id}','2024-10-14 07:23:19.000000','','GET','ROLES','Get a role by id',NULL,NULL),(25,'/api/v1/roles','2024-10-14 07:23:19.000000','','GET','ROLES','Get roles with pagination',NULL,NULL),(26,'/api/v1/users','2024-10-14 07:23:19.000000','','POST','USERS','Create a user',NULL,NULL),(27,'/api/v1/users','2024-10-14 07:23:19.000000','','PUT','USERS','Update a user',NULL,NULL),(28,'/api/v1/users/{id}','2024-10-14 07:23:19.000000','','DELETE','USERS','Delete a user',NULL,NULL),(29,'/api/v1/users/{id}','2024-10-14 07:23:19.000000','','GET','USERS','Get a user by id',NULL,NULL),(30,'/api/v1/users','2024-10-14 07:23:19.000000','','GET','USERS','Get users with pagination',NULL,NULL),(31,'/api/v1/subscribers','2024-10-14 07:23:19.000000','','POST','SUBSCRIBERS','Create a subscriber',NULL,NULL),(32,'/api/v1/subscribers','2024-10-14 07:23:19.000000','','PUT','SUBSCRIBERS','Update a subscriber',NULL,NULL),(33,'/api/v1/subscribers/{id}','2024-10-14 07:23:19.000000','','DELETE','SUBSCRIBERS','Delete a subscriber',NULL,NULL),(34,'/api/v1/subscribers/{id}','2024-10-14 07:23:19.000000','','GET','SUBSCRIBERS','Get a subscriber by id',NULL,NULL),(35,'/api/v1/subscribers','2024-10-14 07:23:19.000000','','GET','SUBSCRIBERS','Get subscribers with pagination',NULL,NULL),(36,'/api/v1/files','2024-10-14 07:23:19.000000','','POST','FILES','Download a file',NULL,NULL),(37,'/api/v1/files','2024-10-14 07:23:19.000000','','GET','FILES','Upload a file',NULL,NULL),(38,'/api/v1/jobs-wait','2024-10-14 07:33:07.000000','admin@gmail.com','GET','JOBS','get job wait with pagination',NULL,NULL),(39,'/api/v1/skills','2024-10-15 02:07:25.000000','admin@gmail.com','POST','SKILLS','Create a skill',NULL,NULL),(40,'/api/v1/skills','2024-10-15 02:07:43.000000','admin@gmail.com','PUT','SKILLS','update a skill',NULL,NULL),(41,'/api/v1/skills/{id}','2024-10-15 02:08:05.000000','admin@gmail.com','DELETE','SKILLS','Delete a skill',NULL,NULL),(42,'/api/v1/skills/{id}','2024-10-15 02:08:25.000000','admin@gmail.com','GET','SKILLS','Get a skill by id',NULL,NULL),(43,'/api/v1/skill','2024-10-15 02:08:40.000000','admin@gmail.com','GET','SKILLS','Get skill with pagination',NULL,NULL),(44,'/api/v1/jobs/action-pass-create','2024-10-15 02:53:37.000000','admin@gmail.com','POST','REVIEWJOB','review create job',NULL,NULL),(45,'/api/v1/jobs/action-reject-update/{id}','2024-10-15 02:53:56.000000','admin@gmail.com','DELETE','REVIEWJOB','action reject update job',NULL,NULL),(46,'/api/v1/jobs/action-reject-create/{id}','2024-10-15 02:54:16.000000','admin@gmail.com','DELETE','REVIEWJOB','action reject create job',NULL,NULL),(47,'/api/v1/jobs/action-reject-delete/{id}','2024-10-15 02:54:33.000000','admin@gmail.com','DELETE','REVIEWJOB','action reject delete job',NULL,NULL),(48,'/api/v1/resume-apply-job','2024-10-16 08:07:48.000000','admin@gmail.com','GET','RESUMES','resume apply job',NULL,NULL),(49,'/api/v1/resume-apply-job','2024-10-18 02:28:10.000000','admin@gmail.com','PUT','RESUMES','update status resume',NULL,NULL),(50,'/api/v1/candidates/search','2024-10-19 09:41:55.000000','admin@gmail.com','GET','CANDIDATE','search candidate',NULL,NULL),(51,'/api/v1/candidates','2024-10-19 09:42:21.000000','admin@gmail.com','POST','CANDIDATE','save candidate',NULL,NULL),(52,'/api/v1/candidates','2024-10-19 09:42:46.000000','admin@gmail.com','GET','CANDIDATE','fetch all saved candidate',NULL,NULL),(53,'/api/v1/candidates/{companyId}/{userId}','2024-10-19 09:43:11.000000','admin@gmail.com','DELETE','CANDIDATE','delete saved candidate',NULL,NULL),(54,'/api/v1/reviews','2024-10-23 01:53:44.000000','admin@gmail.com','GET','REVIEWS','get all reviews by company',NULL,NULL),(55,'/api/v1/reviews/{companyId}/{userId}','2024-10-23 01:54:08.000000','admin@gmail.com','DELETE','REVIEWS','delete reviews',NULL,NULL),(56,'/api/v1/reviews','2024-10-23 01:54:32.000000','admin@gmail.com','PUT','REVIEWS','update reviews',NULL,NULL),(57,'/api/v1/companies-wait','2024-10-23 14:46:14.000000','admin@gmail.com','GET','COMPANIES','Get company wait with pagination',NULL,NULL),(58,'/api/v1/companies/action-reject-update/{id}','2024-10-25 08:54:54.000000','admin@gmail.com','DELETE','REVIEWCOMPANY','action reject update company',NULL,NULL),(59,'/api/v1/companies/action-reject-delete/{id}','2024-10-25 08:55:16.000000','admin@gmail.com','DELETE','REVIEWCOMPANY','action reject delete company',NULL,NULL),(60,'/api/v1/companies/action-pass-create','2024-10-25 09:09:37.000000','admin@gmail.com','POST','REVIEWCOMPANY','review create company',NULL,NULL),(61,'/api/v1/register-company','2024-10-25 14:29:57.000000','admin@gmail.com','GET','REGISTERCOMPANY','fetch all register company',NULL,NULL),(62,'/api/v1/register-company','2024-10-25 14:30:16.000000','admin@gmail.com','POST','REGISTERCOMPANY','create register company',NULL,NULL),(63,'/api/v1/register-company/{id}','2024-10-25 14:30:38.000000','admin@gmail.com','GET','REGISTERCOMPANY','fetch register company by id',NULL,NULL),(64,'/api/v1/register-company/{id}','2024-10-25 14:30:56.000000','admin@gmail.com','DELETE','REGISTERCOMPANY','delete register company',NULL,NULL);
/*!40000 ALTER TABLE `permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `register_company`
--

DROP TABLE IF EXISTS `register_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `register_company` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `company_id` bigint(20) DEFAULT NULL,
  `verify` bit(1) NOT NULL,
  `address_company` varchar(255) DEFAULT NULL,
  `name_company` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_bo45drqmtolkv8p8acoh998mn` (`company_id`),
  CONSTRAINT `FKkk67a4y6fbk6mlevg26e2o7t6` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `register_company`
--

LOCK TABLES `register_company` WRITE;
/*!40000 ALTER TABLE `register_company` DISABLE KEYS */;
INSERT INTO `register_company` VALUES (33,'2024-12-03 07:17:25.857690','anonymousUser','datdeo86@gmail.com','Nguyễn Phương Cường','0367201132','HR','2024-12-03 07:17:46.287666','admin@gmail.com',NULL,_binary '','Binh Thanh, Ho Chi Minh','ELCA'),(34,'2024-12-06 08:53:21.353693','anonymousUser','aimtt2808@gmail.com','Dương Thế Ngọt','0123123123','HR',NULL,NULL,NULL,_binary '\0','Cupertino, California, Hoa Kỳ','Apple'),(35,'2024-12-06 09:49:29.054490','anonymousUser','apple@gmail.com','Nguyễn Văn A','0758079267','HR','2024-12-06 09:50:10.227829','admin@gmail.com',NULL,_binary '','Cupertino, California, US','Apple');
/*!40000 ALTER TABLE `register_company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resume_company`
--

DROP TABLE IF EXISTS `resume_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resume_company` (
  `company_id` bigint(20) NOT NULL,
  `resume_id` bigint(20) NOT NULL,
  KEY `FKajbpbs2a69e4llnkx8tfa84y3` (`resume_id`),
  KEY `FKr1jwhm01587kaerv91kh0dhvd` (`company_id`),
  CONSTRAINT `FKajbpbs2a69e4llnkx8tfa84y3` FOREIGN KEY (`resume_id`) REFERENCES `resumes` (`id`),
  CONSTRAINT `FKr1jwhm01587kaerv91kh0dhvd` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resume_company`
--

LOCK TABLES `resume_company` WRITE;
/*!40000 ALTER TABLE `resume_company` DISABLE KEYS */;
/*!40000 ALTER TABLE `resume_company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resume_job`
--

DROP TABLE IF EXISTS `resume_job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resume_job` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `letter` varchar(500) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `status` enum('APPROVED','PENDING','REJECTED','REVIEWING') DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `job_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK3sabg2b45srvgqlrguco9gemh` (`job_id`),
  CONSTRAINT `FK3sabg2b45srvgqlrguco9gemh` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resume_job`
--

LOCK TABLES `resume_job` WRITE;
/*!40000 ALTER TABLE `resume_job` DISABLE KEYS */;
INSERT INTO `resume_job` VALUES (9,'2024-10-17 08:23:43.000000','datdeo86@gmail.com','datdeo86@gmail.com','','Cường Nguyễn','PENDING','2024-10-28 14:03:27.000000','admin@gmail.com','datdeo86/1729153422424-CV_Tran_Trong_Binh.pdf',1),(10,'2024-10-18 02:16:42.000000','datdeo86@gmail.com','datdeo86@gmail.com','hello hello','Cường Nguyễn','PENDING','2024-10-28 14:03:21.000000','admin@gmail.com','datdeo86/1729217693943-CV_NguyenPhuongCuong.pdf',2),(11,'2024-10-28 14:16:41.000000','cuongnguyenhd806@gmail.com','cuongnguyenhd806@gmail.com','dfsdfsdfds','Cường Nguyễn','PENDING','2024-12-03 06:45:33.327340','cuongnguyenhd806@gmail.com','cuongnguyenhd806/1731335401335-CV_Tran_Trong_Binh.pdf',1),(12,'2024-11-07 10:18:16.075064','phanan1000@gmail.com','phanan1000@gmail.com','','An Phan','PENDING',NULL,NULL,'phanan1000/1730913446680-ATTT.docx',7),(13,'2024-11-15 07:22:59.619246','cuongnguyenhd806@gmail.com','cuongnguyenhd806@gmail.com','','Cường Nguyễn','PENDING',NULL,NULL,'cuongnguyenhd806/1731335401335-CV_Tran_Trong_Binh.pdf',11),(15,'2024-12-02 11:04:08.858803','cuongnguyenhd806@gmail.com','cuongnguyenhd806@gmail.com','dsfdsfdsf','Cường Nguyễn','REVIEWING','2024-12-02 11:04:38.247787','mbbank@gmail.com','cuongnguyenhd806/1731335401335-CV_Tran_Trong_Binh.pdf',14),(20,'2024-12-06 14:52:31.322951','wevola8521@bawsny.com','wevola8521@bawsny.com','sfdsf','wevola8521@bawsny.com','PENDING',NULL,NULL,'wevola8521/1733496270322-JD-TTS-BACKEND.docx',1);
/*!40000 ALTER TABLE `resume_job` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resumes`
--

DROP TABLE IF EXISTS `resumes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resumes` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `is_default` bit(1) NOT NULL,
  `open` bit(1) NOT NULL,
  `status` enum('APPROVED','PENDING','REJECTED','REVIEWING') DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK340nuaivxiy99hslr3sdydfvv` (`user_id`),
  CONSTRAINT `FK340nuaivxiy99hslr3sdydfvv` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resumes`
--

LOCK TABLES `resumes` WRITE;
/*!40000 ALTER TABLE `resumes` DISABLE KEYS */;
INSERT INTO `resumes` VALUES (11,'2024-11-02 09:26:18.000000','cuongnguyenhd806@gmail.com',_binary '',_binary '\0',NULL,'2024-11-11 14:30:01.444220','cuongnguyenhd806@gmail.com','cuongnguyenhd806/1731335401335-CV_Tran_Trong_Binh.pdf',23),(12,'2024-11-06 17:17:26.777656','phanan1000@gmail.com',_binary '',_binary '\0',NULL,'2024-12-06 14:46:30.342243','phanan1000@gmail.com','phanan1000/1733496390228-20085191.pdf',25),(13,'2024-12-06 14:44:30.387173','wevola8521@bawsny.com',_binary '',_binary '\0',NULL,NULL,NULL,'wevola8521/1733496270322-JD-TTS-BACKEND.docx',38),(14,'2024-12-06 14:50:54.894444','andoan319@gmail.com',_binary '',_binary '\0',NULL,NULL,NULL,'andoan319/1733496654787-kiem+thu.docx',39),(15,'2024-12-06 16:27:44.441538','pnam55588@gmail.com',_binary '',_binary '\0',NULL,NULL,NULL,'pnam55588/1733502464318-Fullstack_Developer_PhamHaNam.pdf',41),(16,'2024-12-06 16:36:45.808971','nguyenquockhoi20036191@gmail.com',_binary '',_binary '\0',NULL,NULL,NULL,'nguyenquockhoi20036191/1733503005755-CV+Kh%C3%B4i.pdf',42),(17,'2024-12-06 16:45:24.891123','quangdungbltl@gmail.com',_binary '',_binary '\0',NULL,NULL,NULL,'quangdungbltl/1733503524839-DANH+SACH+BAI+TAP+NHOM+MON+QTVH+TRONG+TMDT+%281%29.pdf',43),(18,'2024-12-07 02:15:05.325668','datdeo86@gmail.com',_binary '',_binary '\0',NULL,NULL,NULL,'datdeo86/1733537705257-CV_NguyenPhuongCuong+%282%29.pdf',44);
/*!40000 ALTER TABLE `resumes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `review_company`
--

DROP TABLE IF EXISTS `review_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `review_company` (
  `favorite` varchar(255) DEFAULT NULL,
  `improve` varchar(255) DEFAULT NULL,
  `rate` double NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) NOT NULL,
  `company_id` bigint(20) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `active` bit(1) NOT NULL,
  PRIMARY KEY (`company_id`,`user_id`),
  KEY `FKqufpv2915db6sx72me9bg7tva` (`user_id`),
  CONSTRAINT `FKbpqf0uetdrjlpnkjfmrn9k86s` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `FKqufpv2915db6sx72me9bg7tva` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `review_company`
--

LOCK TABLES `review_company` WRITE;
/*!40000 ALTER TABLE `review_company` DISABLE KEYS */;
INSERT INTO `review_company` VALUES ('sdfdsfdsfsdf','sdfdsfdsfsfs',4,'dsfdsfdsfds',23,1,'2024-12-02 10:38:27.989757','cuongnguyenhd806@gmail.com',NULL,NULL,_binary '\0'),('OK','OK',5,'Test',25,1,'2024-11-06 17:05:58.877558','phanan1000@gmail.com',NULL,NULL,_binary '\0'),('dà','fda',4,'fad',32,1,'2024-12-02 06:10:03.512727','trieuphan3701@gmail.com',NULL,NULL,_binary '\0'),('Môi trường làm việc tốt, đãi ngộ tuyệt vời.','Không',5,'Nhà tuyển dụng tuyệt vời',36,2,'2024-12-06 09:17:58.787827','aimtt2808@gmail.com',NULL,NULL,_binary '\0'),('Tốt','Không có',5,'Đánh giá',39,2,'2024-12-06 14:51:52.227534','andoan319@gmail.com',NULL,NULL,_binary '\0'),('I think that I love working here because the company has good environment to me can learn more about this','I am agreed with good policies of the company that I can do learn more about the company',5,'Công ty tận tâm thee',3,3,NULL,NULL,'2024-10-22 03:35:06.000000','mbbank@gmail.com',_binary ''),('sdfsdfsdfds','dsfsdfdsfs',5,'sasadsfd',23,3,NULL,NULL,'2024-12-03 06:42:50.018528','cuongnguyenhd806@gmail.com',_binary '\0'),('Ok','Ok',5,'Test 2',25,3,'2024-11-06 17:07:27.904965','phanan1000@gmail.com',NULL,NULL,_binary '\0'),('Tôi không thích','Cải thải thiện thái độ ',1,'Thái độ ',39,4,'2024-12-06 14:54:34.438945','andoan319@gmail.com',NULL,NULL,_binary '\0');
/*!40000 ALTER TABLE `review_company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `dislike` varchar(255) DEFAULT NULL,
  `prefer` varchar(255) DEFAULT NULL,
  `rate` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `company_id` bigint(20) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKk2a1dwx049yrpih2icki3p0oe` (`company_id`),
  KEY `FKcgy7qjc1r99dp117y9en6lxye` (`user_id`),
  CONSTRAINT `FKcgy7qjc1r99dp117y9en6lxye` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKk2a1dwx049yrpih2icki3p0oe` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,_binary '','2024-10-14 07:23:19.000000','','Admin thì full permissions','SUPER_ADMIN','2024-10-25 14:31:07.000000','admin@gmail.com'),(2,_binary '','2024-10-14 08:20:26.000000','admin@gmail.com','role for hr','HR','2024-10-31 10:00:14.000000','admin@gmail.com');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill_candidate`
--

DROP TABLE IF EXISTS `skill_candidate`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_candidate` (
  `candidate_id` bigint(20) NOT NULL,
  `skill_id` bigint(20) NOT NULL,
  KEY `FK1h7wupwg82f0iudobpgen3pdt` (`skill_id`),
  KEY `FK5mk63uamyfpt6jvgjnpnfb9op` (`candidate_id`),
  CONSTRAINT `FK1h7wupwg82f0iudobpgen3pdt` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`id`),
  CONSTRAINT `FK5mk63uamyfpt6jvgjnpnfb9op` FOREIGN KEY (`candidate_id`) REFERENCES `candidate` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_candidate`
--

LOCK TABLES `skill_candidate` WRITE;
/*!40000 ALTER TABLE `skill_candidate` DISABLE KEYS */;
INSERT INTO `skill_candidate` VALUES (1,5),(1,7),(2,5),(2,7),(3,5),(3,7);
/*!40000 ALTER TABLE `skill_candidate` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill_company`
--

DROP TABLE IF EXISTS `skill_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_company` (
  `company_id` bigint(20) NOT NULL,
  `skill_id` bigint(20) NOT NULL,
  KEY `FK849u4do7dvyucjfact0wxskvt` (`skill_id`),
  KEY `FK2bfdr9bs7y3xdc21v7oe4r527` (`company_id`),
  CONSTRAINT `FK2bfdr9bs7y3xdc21v7oe4r527` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `FK849u4do7dvyucjfact0wxskvt` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_company`
--

LOCK TABLES `skill_company` WRITE;
/*!40000 ALTER TABLE `skill_company` DISABLE KEYS */;
INSERT INTO `skill_company` VALUES (1,8),(1,44),(1,52),(1,53),(1,56),(4,4),(4,13),(4,18),(4,45),(4,49),(4,55),(2,2),(2,52),(2,53),(2,56),(2,57),(2,58),(26,1),(26,2),(26,4),(26,45),(26,55),(26,62),(5,1),(5,4),(5,59),(5,60),(5,61),(5,62),(8,4),(8,13),(8,43),(8,61),(8,62),(6,1),(6,4),(6,6),(6,52),(6,56),(6,61),(7,1),(7,8),(7,22),(7,43),(7,52),(7,55),(3,2),(3,4),(3,13),(3,14),(3,52),(3,54);
/*!40000 ALTER TABLE `skill_company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill_job`
--

DROP TABLE IF EXISTS `skill_job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_job` (
  `job_id` bigint(20) NOT NULL,
  `skill_id` bigint(20) NOT NULL,
  KEY `FKe7yh9oo8wy62c58j09i5lfluc` (`skill_id`),
  KEY `FKeumfr4gno9r0liu5iu3slc1iw` (`job_id`),
  CONSTRAINT `FKe7yh9oo8wy62c58j09i5lfluc` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`id`),
  CONSTRAINT `FKeumfr4gno9r0liu5iu3slc1iw` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_job`
--

LOCK TABLES `skill_job` WRITE;
/*!40000 ALTER TABLE `skill_job` DISABLE KEYS */;
INSERT INTO `skill_job` VALUES (2,4),(2,18),(2,54),(3,63),(3,64),(3,65),(11,1),(11,4),(11,5),(11,8),(11,38),(12,5),(12,22),(12,53),(1,1),(1,4),(1,19),(4,3),(4,13),(4,38),(10,1),(10,56),(10,67),(6,2),(6,37),(6,38),(14,4),(14,54),(9,2),(9,34),(9,38),(8,2),(8,37),(8,56),(7,13),(7,22),(7,34);
/*!40000 ALTER TABLE `skill_job` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill_subscriber`
--

DROP TABLE IF EXISTS `skill_subscriber`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_subscriber` (
  `send_email` bit(1) NOT NULL,
  `subscriber_id` bigint(20) NOT NULL,
  `skill_id` bigint(20) NOT NULL,
  PRIMARY KEY (`skill_id`,`subscriber_id`),
  KEY `FKmjxkkwymatagwu6yk8wk5grrp` (`subscriber_id`),
  CONSTRAINT `FKj5jawgwh177jsmebv4qamadod` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`id`),
  CONSTRAINT `FKmjxkkwymatagwu6yk8wk5grrp` FOREIGN KEY (`subscriber_id`) REFERENCES `subscribers` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_subscriber`
--

LOCK TABLES `skill_subscriber` WRITE;
/*!40000 ALTER TABLE `skill_subscriber` DISABLE KEYS */;
INSERT INTO `skill_subscriber` VALUES (_binary '',10,1),(_binary '',16,1),(_binary '',7,2),(_binary '',9,2),(_binary '',11,2),(_binary '',13,2),(_binary '',14,2),(_binary '',15,2),(_binary '',16,2),(_binary '',5,3),(_binary '',10,3),(_binary '',11,3),(_binary '',12,3),(_binary '',13,3),(_binary '',16,3),(_binary '',5,4),(_binary '',7,4),(_binary '',10,4),(_binary '',11,4),(_binary '',14,4),(_binary '',5,6),(_binary '',16,6),(_binary '',5,7),(_binary '',10,7),(_binary '',13,11),(_binary '',10,13),(_binary '',14,24);
/*!40000 ALTER TABLE `skill_subscriber` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skills`
--

DROP TABLE IF EXISTS `skills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skills` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skills`
--

LOCK TABLES `skills` WRITE;
/*!40000 ALTER TABLE `skills` DISABLE KEYS */;
INSERT INTO `skills` VALUES (1,_binary '','2024-10-14 07:35:14.000000','admin@gmail.com','Python',NULL,NULL),(2,_binary '','2024-10-14 07:35:23.000000','admin@gmail.com','JavaScript',NULL,NULL),(3,_binary '','2024-10-14 07:35:29.000000','admin@gmail.com','TypeScript',NULL,NULL),(4,_binary '','2024-10-14 07:35:34.000000','admin@gmail.com','Java',NULL,NULL),(5,_binary '','2024-10-14 07:35:42.000000','admin@gmail.com','C#',NULL,NULL),(6,_binary '','2024-10-14 07:35:48.000000','admin@gmail.com','C++',NULL,NULL),(7,_binary '','2024-10-14 07:35:54.000000','admin@gmail.com','Ruby',NULL,NULL),(8,_binary '','2024-10-14 07:35:58.000000','admin@gmail.com','PHP',NULL,NULL),(9,_binary '','2024-10-14 07:36:03.000000','admin@gmail.com','Swift',NULL,NULL),(10,_binary '','2024-10-14 07:36:08.000000','admin@gmail.com','Kotlin',NULL,NULL),(11,_binary '','2024-10-14 07:36:13.000000','admin@gmail.com','Go',NULL,NULL),(12,_binary '','2024-10-14 07:36:19.000000','admin@gmail.com','Rust',NULL,NULL),(13,_binary '','2024-10-14 07:36:26.000000','admin@gmail.com','React',NULL,NULL),(14,_binary '','2024-10-14 07:36:58.000000','admin@gmail.com','Angular',NULL,NULL),(15,_binary '','2024-10-14 07:37:14.000000','admin@gmail.com','VueJS',NULL,NULL),(16,_binary '','2024-10-14 07:37:24.000000','admin@gmail.com','NextJS',NULL,NULL),(17,_binary '','2024-10-14 07:37:29.000000','admin@gmail.com','NestJS',NULL,NULL),(18,_binary '','2024-10-14 07:37:35.000000','admin@gmail.com','Spring Boot',NULL,NULL),(19,_binary '','2024-10-14 07:37:42.000000','admin@gmail.com','Django',NULL,NULL),(20,_binary '','2024-10-14 07:37:47.000000','admin@gmail.com','Flask',NULL,NULL),(21,_binary '','2024-10-14 07:37:59.000000','admin@gmail.com','ExpressJS',NULL,NULL),(22,_binary '','2024-10-14 07:38:06.000000','admin@gmail.com','MySQL',NULL,NULL),(23,_binary '','2024-10-14 07:38:12.000000','admin@gmail.com','PostgreSQL',NULL,NULL),(24,_binary '','2024-10-14 07:38:17.000000','admin@gmail.com','MongoDB',NULL,NULL),(25,_binary '','2024-10-14 07:38:22.000000','admin@gmail.com','SQLite',NULL,NULL),(26,_binary '','2024-10-14 07:38:27.000000','admin@gmail.com','Redis',NULL,NULL),(27,_binary '','2024-10-14 07:38:34.000000','admin@gmail.com','Cassandra',NULL,NULL),(28,_binary '','2024-10-14 07:38:45.000000','admin@gmail.com','Git',NULL,NULL),(29,_binary '','2024-10-14 07:38:49.000000','admin@gmail.com','Docker',NULL,NULL),(30,_binary '','2024-10-14 07:38:55.000000','admin@gmail.com','Jenkins',NULL,NULL),(31,_binary '','2024-10-14 07:39:08.000000','admin@gmail.com','Kubernetes',NULL,NULL),(32,_binary '','2024-10-14 07:39:17.000000','admin@gmail.com','CI/CD',NULL,NULL),(33,_binary '','2024-10-14 07:39:23.000000','admin@gmail.com','Microservices',NULL,NULL),(34,_binary '','2024-10-14 07:39:29.000000','admin@gmail.com','RESTful API',NULL,NULL),(35,_binary '','2024-10-14 07:39:34.000000','admin@gmail.com','GraphQL',NULL,NULL),(36,_binary '','2024-10-14 07:39:39.000000','admin@gmail.com','Serverless',NULL,NULL),(37,_binary '','2024-10-14 07:39:45.000000','admin@gmail.com','HTML',NULL,NULL),(38,_binary '','2024-10-14 07:39:51.000000','admin@gmail.com','CSS',NULL,NULL),(39,_binary '','2024-10-14 07:40:08.000000','admin@gmail.com','SASS/SCSS',NULL,NULL),(40,_binary '','2024-10-14 07:40:15.000000','admin@gmail.com','Tailwind CSS',NULL,NULL),(41,_binary '','2024-10-14 07:40:24.000000','admin@gmail.com','Material-UI (MUI)',NULL,NULL),(42,_binary '','2024-10-14 07:40:30.000000','admin@gmail.com','Bootstrap',NULL,NULL),(43,_binary '','2024-10-14 07:40:39.000000','admin@gmail.com','NodeJS',NULL,NULL),(44,_binary '','2024-10-14 07:40:49.000000','admin@gmail.com','Ruby on Rails',NULL,NULL),(45,_binary '','2024-10-14 07:40:56.000000','admin@gmail.com','ASP.NET Core',NULL,NULL),(46,_binary '','2024-10-14 07:41:25.000000','admin@gmail.com','PHP (Laravel)',NULL,NULL),(47,_binary '','2024-10-14 07:41:43.000000','admin@gmail.com','Swift (iOS)',NULL,NULL),(48,_binary '','2024-10-14 07:41:50.000000','admin@gmail.com','Kotlin/Java (Android)',NULL,NULL),(49,_binary '','2024-10-14 07:41:55.000000','admin@gmail.com','Flutter',NULL,NULL),(50,_binary '','2024-10-14 07:42:01.000000','admin@gmail.com','React Native',NULL,NULL),(51,_binary '','2024-10-14 07:42:06.000000','admin@gmail.com','Xamarin',NULL,NULL),(52,_binary '','2024-10-14 07:47:27.000000','admin@gmail.com','Golang',NULL,NULL),(53,_binary '','2024-10-14 07:47:33.000000','admin@gmail.com','Database',NULL,NULL),(54,_binary '','2024-10-14 07:47:38.000000','admin@gmail.com','Oracle',NULL,NULL),(55,_binary '','2024-10-14 07:47:44.000000','admin@gmail.com','AWS',NULL,NULL),(56,_binary '','2024-10-14 07:47:51.000000','admin@gmail.com','English',NULL,NULL),(57,_binary '','2024-10-14 07:48:48.000000','admin@gmail.com','Android',NULL,NULL),(58,_binary '','2024-10-14 07:48:52.000000','admin@gmail.com','IOS',NULL,NULL),(59,_binary '','2024-10-14 07:55:22.000000','admin@gmail.com','solution architect',NULL,NULL),(60,_binary '','2024-10-14 07:55:43.000000','admin@gmail.com','Security',NULL,NULL),(61,_binary '','2024-10-14 07:55:53.000000','admin@gmail.com','DevOps',NULL,NULL),(62,_binary '','2024-10-14 07:56:03.000000','admin@gmail.com','Cloud',NULL,NULL),(63,_binary '','2024-10-15 08:27:33.000000','admin@gmail.com','QA QC',NULL,NULL),(64,_binary '','2024-10-15 08:27:40.000000','admin@gmail.com','Automation Test',NULL,NULL),(65,_binary '','2024-10-15 08:27:46.000000','admin@gmail.com','Tester',NULL,NULL),(66,_binary '','2024-10-25 09:22:47.000000','admin@gmail.com','Team Leader',NULL,NULL),(67,_binary '','2024-10-29 08:18:24.000000','admin@gmail.com','Business Analyst',NULL,NULL);
/*!40000 ALTER TABLE `skills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subscribers`
--

DROP TABLE IF EXISTS `subscribers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subscribers` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_kp0dvbghfk9uv3anox37surff` (`user_id`),
  CONSTRAINT `FKll9lhik8xj3ep6ahtdt7me7pu` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subscribers`
--

LOCK TABLES `subscribers` WRITE;
/*!40000 ALTER TABLE `subscribers` DISABLE KEYS */;
INSERT INTO `subscribers` VALUES (5,'2024-10-28 01:33:29.000000','cuongnguyenhd806@gmail.com','cuongnguyenhd806@gmail.com',NULL,NULL,23),(6,'2024-10-28 01:42:10.000000','mbbank@gmail.com','mbbank@gmail.com',NULL,NULL,3),(7,'2024-11-06 17:06:50.334843','phanan1000@gmail.com','phanan1000@gmail.com',NULL,NULL,25),(8,'2024-12-02 06:11:14.536625','giapchicuong@gmail.com','giapchicuong@gmail.com',NULL,NULL,31),(9,'2024-12-06 08:48:10.327246','aimtt2808@gmail.com','aimtt2808@gmail.com',NULL,NULL,36),(10,'2024-12-06 14:43:49.477630','wevola8521@bawsny.com','wevola8521@bawsny.com',NULL,NULL,38),(11,'2024-12-06 14:48:33.907066','andoan319@gmail.com','andoan319@gmail.com',NULL,NULL,39),(12,'2024-12-06 16:16:11.182892','admin@gmail.com','admin@gmail.com',NULL,NULL,1),(13,'2024-12-06 16:27:17.133933','pnam55588@gmail.com','pnam55588@gmail.com',NULL,NULL,41),(14,'2024-12-06 16:35:00.178507','nguyenquockhoi20036191@gmail.com','nguyenquockhoi20036191@gmail.com',NULL,NULL,42),(15,'2024-12-06 16:44:40.242800','quangdungbltl@gmail.com','quangdungbltl@gmail.com',NULL,NULL,43),(16,'2024-12-07 02:14:50.153156','datdeo86@gmail.com','datdeo86@gmail.com',NULL,NULL,44);
/*!40000 ALTER TABLE `subscribers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `time_cron_resume`
--

DROP TABLE IF EXISTS `time_cron_resume`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `time_cron_resume` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `cron_enum` enum('EXPIRE','MAIL','NOTWORK') DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `time_cron_resume`
--

LOCK TABLES `time_cron_resume` WRITE;
/*!40000 ALTER TABLE `time_cron_resume` DISABLE KEYS */;
INSERT INTO `time_cron_resume` VALUES (3,'2024-12-19 13:39:44.000000','NOTWORK'),(15,'2024-12-19 13:39:45.000000','MAIL');
/*!40000 ALTER TABLE `time_cron_resume` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_job`
--

DROP TABLE IF EXISTS `user_job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_job` (
  `user_id` bigint(20) NOT NULL,
  `job_id` bigint(20) NOT NULL,
  PRIMARY KEY (`job_id`,`user_id`),
  KEY `FKk21pxmvwnt38pdyav8w30lcjw` (`user_id`),
  CONSTRAINT `FKk21pxmvwnt38pdyav8w30lcjw` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKthmoqigd0qevx3kuedv1diltm` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_job`
--

LOCK TABLES `user_job` WRITE;
/*!40000 ALTER TABLE `user_job` DISABLE KEYS */;
INSERT INTO `user_job` VALUES (23,1),(23,6),(23,7),(25,7);
/*!40000 ALTER TABLE `user_job` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `age` int(11) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `code_id` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `expire` datetime(6) DEFAULT NULL,
  `gender` enum('FEMALE','MALE','OTHER') DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `refresh_token` mediumtext,
  `type` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `updated_by` varchar(255) DEFAULT NULL,
  `verify` bit(1) NOT NULL,
  `company_id` bigint(20) DEFAULT NULL,
  `role_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKin8gn4o1hpiwe6qe4ey7ykwq7` (`company_id`),
  KEY `FKp56c1712k691lhsyewcssf40f` (`role_id`),
  CONSTRAINT `FKin8gn4o1hpiwe6qe4ey7ykwq7` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `FKp56c1712k691lhsyewcssf40f` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,_binary '','hn',25,NULL,NULL,'2024-10-14 07:23:20.000000','','admin@gmail.com',NULL,'MALE','I\'m super admin','$2a$10$Vn7icC.3b1TWA3w3UD1ndeVaIA1ieJRrMH94VAaTLP/o2Mcb3zO4C','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhZG1pbkBnbWFpbC5jb20iLCJleHAiOjE3NTMwODEwMDksImlhdCI6MTc0NDQ0MTAwOSwidXNlciI6eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBnbWFpbC5jb20iLCJuYW1lIjoiSSdtIHN1cGVyIGFkbWluIn19.ZCM_UPV80Gkl94iVz4QQs3vUKq03MPEh7NV2FWCZZN8O2apRSDmItpUJPnNZNLG5n2pzox4jJDZAIJu--3k6Vw','CREDENTIAL','2025-04-12 06:56:49.132769','admin@gmail.com',_binary '',NULL,1),(3,_binary '','Ha Noi',22,'1733501854696-Logo+MB+he+mau+RGB+01.png',NULL,'2024-10-14 08:22:35.000000','admin@gmail.com','mbbank@gmail.com',NULL,'MALE','MBBANK','$2a$10$ePw1ZaUYAf/4vAOltd9lt.A28OVxU.bdKhRXP.XfkufBOTYI0sdtu','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJtYmJhbmtAZ21haWwuY29tIiwiZXhwIjoxNzQzMjU2ODAyLCJpYXQiOjE3MzQ2MTY4MDIsInVzZXIiOnsiaWQiOjMsImVtYWlsIjoibWJiYW5rQGdtYWlsLmNvbSIsIm5hbWUiOiJNQkJBTksifX0.FWxv8vFSW28WSg2UoMHJKDmy8hr7MS0g9m5OLfHWmqZ2Ge6dPgVMyEhTZLJ5KVfRZqTfNUZ3e7ncqxwl5dUZAg','CREDENTIAL','2024-12-19 14:00:02.000000','mbbank@gmail.com',_binary '',3,2),(4,_binary '','HCM',22,NULL,NULL,'2024-10-15 08:00:47.000000','admin@gmail.com','nab@gmail.com',NULL,'MALE','nab','$2a$10$heC6i8R12PAASpPFp58l1egUTiGZS1QNa3dQMu/lPepZdj5dwu3Fu','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJuYWJAZ21haWwuY29tIiwiZXhwIjoxNzM4MjA4MTI1LCJpYXQiOjE3Mjk1NjgxMjUsInVzZXIiOnsiaWQiOjQsImVtYWlsIjoibmFiQGdtYWlsLmNvbSIsIm5hbWUiOiJuYWIifX0.DVIFmrlWb7O5iCT1aZsTcatomKwLFqY9LQ-MmcIZpc-4m8Wvvrzl7cZ9VozaqJVO2oiqMSCG9WZBstjKjjfmjA','CREDENTIAL','2024-10-22 03:35:25.000000','nab@gmail.com',_binary '',8,2),(14,_binary '',NULL,0,NULL,NULL,'2024-10-25 02:52:50.000000','anonymousUser','cuongnguyen806@gmail.com',NULL,NULL,'nguyễn phương cường','$2a$10$ePw1ZaUYAf/4vAOltd9lt.A28OVxU.bdKhRXP.XfkufBOTYI0sdtu','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjdW9uZ25ndXllbjgwNkBnbWFpbC5jb20iLCJleHAiOjE3Mzg0ODgxMDksImlhdCI6MTcyOTg0ODEwOSwidXNlciI6eyJpZCI6MTQsImVtYWlsIjoiY3VvbmduZ3V5ZW44MDZAZ21haWwuY29tIiwibmFtZSI6Im5ndXnhu4VuIHBoxrDGoW5nIGPGsOG7nW5nIn19.s4qISE7zgrHC9kaYkrdYxcgUzg5G0GDouRNKMGAwfsst8xNfy6asBnTYZ52lpQ7ABFL6WHhwEJGRiug2qEo1mw','CREDENTIAL','2024-10-25 09:21:49.000000','cuongnguyen806@gmail.com',_binary '',26,2),(23,_binary '','HCM',18,'1733536577127-avatar.png',NULL,'2024-10-28 01:33:12.000000','anonymousUser','cuongnguyenhd806@gmail.com',NULL,'MALE','Cường Nguyễn','$2a$10$Ny/cCBAvPrRECYFwUo96h.9i/g1jxhbRAdZN00wopp.kubSki/0Fq','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjdW9uZ25ndXllbmhkODA2QGdtYWlsLmNvbSIsImV4cCI6MTc0MjIxOTkzNSwiaWF0IjoxNzMzNTc5OTM1LCJ1c2VyIjp7ImlkIjoyMywiZW1haWwiOiJjdW9uZ25ndXllbmhkODA2QGdtYWlsLmNvbSIsIm5hbWUiOiJDxrDhu51uZyBOZ3V54buFbiJ9fQ.lvyqvq4HHm5TrbiuCg9vXj3JnYI99U_ZEav2J0pTkS3B58TnLyBqpjw58J6DLBtIglECRzOMYU1nYpydZnRb6Q','GOOGLE','2024-12-07 13:58:55.487371','cuongnguyenhd806@gmail.com',_binary '',NULL,NULL),(25,_binary '',NULL,0,'ACg8ocK7rszWPDl_Tofy4uC5dgGEcgxjXGnndsuA2a0oQajmXCb71g=s96-c.png',NULL,'2024-11-06 17:05:16.497110','anonymousUser','phanan1000@gmail.com',NULL,NULL,'An Phan','$2a$10$045ZSLzZpebpO1iZ.CvGyuW2DO1lqdZrY/4diHv3nuE4tCY9.HWb.','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJwaGFuYW4xMDAwQGdtYWlsLmNvbSIsImV4cCI6MTc0MjEzNjM3NCwiaWF0IjoxNzMzNDk2Mzc0LCJ1c2VyIjp7ImlkIjoyNSwiZW1haWwiOiJwaGFuYW4xMDAwQGdtYWlsLmNvbSIsIm5hbWUiOiJBbiBQaGFuIn19.Sse51KSGOcoT7G1BaXKovMWcWDJ18EJLUbawjMLhnbygwxFYjtNaC8ZGm1dk56vH18KXXgzerdoghsg5sbQ5bw','GOOGLE','2024-12-06 14:46:14.951925','phanan1000@gmail.com',_binary '',NULL,NULL),(26,_binary '',NULL,0,'ACg8ocJLdyhrpqYV6GAQZkYQb7qpVOYyQva5DekQUsJRShpcPEihOYZA=s96-c.png',NULL,'2024-11-07 02:28:50.188644','anonymousUser','duongngoc378@gmail.com',NULL,NULL,'Thế Ngọc Dương','$2a$10$xes6WCdAZ/kEBi8LZBM.3uS/lcCUIRGb/T6IZX/BujyMdzFwlwUum','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJkdW9uZ25nb2MzNzhAZ21haWwuY29tIiwiZXhwIjoxNzQwOTIzOTI2LCJpYXQiOjE3MzIyODM5MjYsInVzZXIiOnsiaWQiOjI2LCJlbWFpbCI6ImR1b25nbmdvYzM3OEBnbWFpbC5jb20iLCJuYW1lIjoiVGjhur8gTmfhu41jIETGsMahbmcifX0.ckiKnhb25R0Z21TjgnMRR4XDTUI4gySHnXCq4qCgV2AoXISo4ByvLEsv2ndxlfWvn4asWmkeqHu7H1aYr6bJ0Q','GOOGLE','2024-11-22 13:58:46.303112','duongngoc378@gmail.com',_binary '',NULL,NULL),(28,_binary '',NULL,0,'ACg8ocJo5B2d417KOZCWxTvFyrjC3xuVKEc-ihjwJjop45Gi7Iiuow=s96-c.png',NULL,'2024-11-07 10:26:28.385081','anonymousUser','nguyencuong8622@gmail.com',NULL,NULL,'Cuong Nguyen','$2a$10$sxzwjBjJeH2ohfNyId9lQuv1AFSa4UjFNSVrtSv9i5O2sFStjV5ee','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJuZ3V5ZW5jdW9uZzg2MjJAZ21haWwuY29tIiwiZXhwIjoxNzQwMDM3NTcxLCJpYXQiOjE3MzEzOTc1NzEsInVzZXIiOnsiaWQiOjI4LCJlbWFpbCI6Im5ndXllbmN1b25nODYyMkBnbWFpbC5jb20iLCJuYW1lIjoiQ3VvbmcgTmd1eWVuIn19.wVbbdhFbAjtJMUcFo4JcAX1DdbG0i5Iyw1aBfs3MhMXB_aI73l0ufNzVTLcRO1vZuzk868PQZTE2ln6HMIGuIA','GOOGLE','2024-11-12 07:46:11.318030','nguyencuong8622@gmail.com',_binary '',NULL,NULL),(29,_binary '',NULL,0,'ACg8ocLBs3vdof8sQeEnL8lw9hQMKdLx5c3NlKTFIHu2Wr-jZeCgNg=s96-c.png',NULL,'2024-11-20 04:11:34.533820','anonymousUser','ndai6653@gmail.com',NULL,NULL,'Đại Nguyễn','$2a$10$8m8.RmwWVrliERNAxlXI8OGGxDTys6arOqImK7q.KY752uNd1sgSS','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJuZGFpNjY1M0BnbWFpbC5jb20iLCJleHAiOjE3NDA3MTU4OTQsImlhdCI6MTczMjA3NTg5NCwidXNlciI6eyJpZCI6MjksImVtYWlsIjoibmRhaTY2NTNAZ21haWwuY29tIiwibmFtZSI6IsSQ4bqhaSBOZ3V54buFbiJ9fQ.xULMGz-O37KL-4WH7LIa09iBMSuwbRpoY9wBAVYv13dELJlTF3vPJhcsnAVkFpZ02xfML58J30YfituKuXO9jw','GOOGLE','2024-11-20 04:11:34.641931','ndai6653@gmail.com',_binary '',NULL,NULL),(31,_binary '',NULL,0,'ACg8ocJleqR_pO4r9MlfRe7bC2aF95SJ5msvr855cWW9zQ2GgmErrGJC=s96-c.png',NULL,'2024-12-02 06:08:57.372905','anonymousUser','giapchicuong@gmail.com',NULL,NULL,'Giáp Chí Cường','$2a$10$F4xKHkXDewxCN/TRwdl9Zu8FfbhhmnuAmduggdycJJGZI03f.MUVW','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJnaWFwY2hpY3VvbmdAZ21haWwuY29tIiwiZXhwIjoxNzQxNzYwMTEyLCJpYXQiOjE3MzMxMjAxMTIsInVzZXIiOnsiaWQiOjMxLCJlbWFpbCI6ImdpYXBjaGljdW9uZ0BnbWFpbC5jb20iLCJuYW1lIjoiR2nDoXAgQ2jDrSBDxrDhu51uZyJ9fQ.iqzqCrLxYsb9uREDbK6ZzCkWvhmLJciqKoH1kJG9Zgbgvg1xW1aIK-BzbZZqi9hG6r6agcM0gTJStK2QPEa-vg','GOOGLE','2024-12-02 06:15:12.679745','giapchicuong@gmail.com',_binary '',NULL,NULL),(32,_binary '',NULL,0,'ACg8ocICZdy2iwHNqZOr2iiOmbyVMJeX-PhgsOTpVsAsdlQimi8IbF-r=s96-c.png',NULL,'2024-12-02 06:09:21.850672','anonymousUser','trieuphan3701@gmail.com',NULL,NULL,'Hai Trieu Phan','$2a$10$Ck.G8ckny7wW5LbXlCOTCOIUoDPNzWy.CDPeKZciwI4gv.u492f3u','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ0cmlldXBoYW4zNzAxQGdtYWlsLmNvbSIsImV4cCI6MTc0MTc1OTc2MSwiaWF0IjoxNzMzMTE5NzYxLCJ1c2VyIjp7ImlkIjozMiwiZW1haWwiOiJ0cmlldXBoYW4zNzAxQGdtYWlsLmNvbSIsIm5hbWUiOiJIYWkgVHJpZXUgUGhhbiJ9fQ.N8FEDiDIMt1lTg_FAkgJ3sxB9c-3hxhvG3yYd294Ad_eMUb0jIdxohQ5HrvoJECBWGCM5kbG_rkeh-fwN7Fvzg','GOOGLE','2024-12-02 06:09:21.946262','trieuphan3701@gmail.com',_binary '',NULL,NULL),(36,_binary '',NULL,0,'ACg8ocLX7xOmzF-fiqv7Goo_3n6dW0cm0JMi1zjoRS1fDx7rL8OuqQ=s96-c.png',NULL,'2024-12-06 08:45:29.443692','anonymousUser','aimtt2808@gmail.com',NULL,NULL,'Thanh Thang Mai','$2a$10$kW91Lyavaa6zmQjTVxRZKuyGDPCM2eTm.eJrIwDW0m397MtcgOpuW','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhaW10dDI4MDhAZ21haWwuY29tIiwiZXhwIjoxNzQyMTI3MzU3LCJpYXQiOjE3MzM0ODczNTcsInVzZXIiOnsiaWQiOjM2LCJlbWFpbCI6ImFpbXR0MjgwOEBnbWFpbC5jb20iLCJuYW1lIjoiVGhhbmggVGhhbmcgTWFpIn19.6YXBd1X99cVHNnbWLDVvTEf7j-H1YYfGPvfvUHjMLL4s6jEPTDF3ConVt2GkxoC9_s8CEpcilVyq7wLo9tJzuw','GOOGLE','2024-12-06 12:15:57.162591','aimtt2808@gmail.com',_binary '',NULL,NULL),(38,_binary '','HCM',18,'1733498594740-elca-logo.png',NULL,'2024-12-06 13:40:12.466606','anonymousUser','wevola8521@bawsny.com',NULL,NULL,'wevola8521@bawsny.com','$2a$10$qvsb1zUtqoLYhuG5cCxcEOVygDFev12sCEun9h9H2kb3lM2SAPK2S','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ3ZXZvbGE4NTIxQGJhd3NueS5jb20iLCJleHAiOjE3NDIxMzg1NjgsImlhdCI6MTczMzQ5ODU2OCwidXNlciI6eyJpZCI6MzgsImVtYWlsIjoid2V2b2xhODUyMUBiYXdzbnkuY29tIiwibmFtZSI6Indldm9sYTg1MjFAYmF3c255LmNvbSJ9fQ.3vRDCp4Hjg1aDygbzbJzQw995bkLQChpCZOc8efWLH4GsdJ4x4VTXYg-i62TuWdLRDPpTYcnwCmxBV4JLPZ0RA','CREDENTIAL','2024-12-06 15:23:17.163917','anonymousUser',_binary '',NULL,NULL),(39,_binary '',NULL,0,'ACg8ocLWegXb1xticEId0FrcrpWLXxdbUSBaARmEmD3YasFEXOVn6Q=s96-c.png',NULL,'2024-12-06 14:47:35.580823','anonymousUser','andoan319@gmail.com',NULL,NULL,'an doan','$2a$10$sYbLjPtc6Xltm/93Qj7pJ.iZvztfOzSsMMMr.gtWaD4916718uT3i','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhbmRvYW4zMTlAZ21haWwuY29tIiwiZXhwIjoxNzQyMTM2NDU1LCJpYXQiOjE3MzM0OTY0NTUsInVzZXIiOnsiaWQiOjM5LCJlbWFpbCI6ImFuZG9hbjMxOUBnbWFpbC5jb20iLCJuYW1lIjoiYW4gZG9hbiJ9fQ.6v3r0B2A8EE57yQPY5ixUim_50jOI51VFf-Lh26_voCmNe_oA6ZYMXKCjQaJh_YarssiWPkTCb9OKtYwzxKD4g','GOOGLE','2024-12-06 14:47:35.677297','andoan319@gmail.com',_binary '',NULL,NULL),(40,_binary '',NULL,0,NULL,NULL,'2024-12-06 14:53:18.574473','anonymousUser','nguyenvanlong25102002@gmail.com',NULL,NULL,'Nguyễn Long','$2a$10$r55OQhXWnlgDwyP1NjTjRuCN3G0K6w0Ca419dZ8H/U1z5j3cWEYuq','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJuZ3V5ZW52YW5sb25nMjUxMDIwMDJAZ21haWwuY29tIiwiZXhwIjoxNzQyMTM2ODY4LCJpYXQiOjE3MzM0OTY4NjgsInVzZXIiOnsiaWQiOjQwLCJlbWFpbCI6Im5ndXllbnZhbmxvbmcyNTEwMjAwMkBnbWFpbC5jb20iLCJuYW1lIjoiTmd1eeG7hW4gTG9uZyJ9fQ.K3zBRWbYpWFT-AUi87Hd_wKpgIdZb93xhUYxiSOZWz4IFblSZHXmFZ8UraeBB-e_1e5B8tTLMmo5ggC0U7ws2Q','CREDENTIAL','2024-12-06 14:54:28.940907','nguyenvanlong25102002@gmail.com',_binary '',NULL,NULL),(41,_binary '',NULL,0,'ACg8ocKu7YJctxAXziu-zFh73R_3UZcxnkugXFvSUhOLGhAjHooLVg=s96-c.png',NULL,'2024-12-06 16:26:36.526249','anonymousUser','pnam55588@gmail.com',NULL,NULL,'Nam Phạm Hà','$2a$10$6eqSdESr0LZDwtAAbo4IkePlVqpkVTOxuLb.yeRij/m.n9VclITq6','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJwbmFtNTU1ODhAZ21haWwuY29tIiwiZXhwIjoxNzQyMTQyMzk2LCJpYXQiOjE3MzM1MDIzOTYsInVzZXIiOnsiaWQiOjQxLCJlbWFpbCI6InBuYW01NTU4OEBnbWFpbC5jb20iLCJuYW1lIjoiTmFtIFBo4bqhbSBIw6AifX0.phWcIlHrMillTvGsqqgAMLeOCImKcGG5k4r-zz7nxm1EC65LRW99EhTBmk8TcBoiVa2Ym2kUcWCmB5XlcNJj4g','GOOGLE','2024-12-06 16:26:36.897755','pnam55588@gmail.com',_binary '',NULL,NULL),(42,_binary '','Tp.HCM',22,'ACg8ocLqxq8huPFV010DXBe752Wc1WbG-p8Vt3mOmRgNpDAVlC6HeA=s96-c.png',NULL,'2024-12-06 16:34:31.766675','anonymousUser','nguyenquockhoi20036191@gmail.com',NULL,'MALE','Khôi Nguyễn Quốc','$2a$10$xYkfzhfLuR2tvlBtmhVQ1.PXpux3WE.2c0UH6Z.8uGtsaz5.wYiEW','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJuZ3V5ZW5xdW9ja2hvaTIwMDM2MTkxQGdtYWlsLmNvbSIsImV4cCI6MTc0MjE0Mjg3MSwiaWF0IjoxNzMzNTAyODcxLCJ1c2VyIjp7ImlkIjo0MiwiZW1haWwiOiJuZ3V5ZW5xdW9ja2hvaTIwMDM2MTkxQGdtYWlsLmNvbSIsIm5hbWUiOiJLaMO0aSBOZ3V54buFbiBRdeG7kWMifX0.jSgwykK07VGDgrMjW4WBk1f0hLz_UVPUpxCNyA_n9_6EMVyupZ5D7Rqr3zjwP0US5uBxBPojeAhppj56ehBe7A','GOOGLE','2024-12-06 16:38:12.020599','anonymousUser',_binary '',NULL,NULL),(43,_binary '',NULL,0,'ACg8ocKLg50-wBkljRwnvQ1acK00Sq_dZD2DRI8tIGUJoyuVLynEkWE=s96-c.png',NULL,'2024-12-06 16:43:58.302776','anonymousUser','quangdungbltl@gmail.com',NULL,NULL,'Dũng Điểu Phan Quang','$2a$10$7RJNju1jfa2hHruF0B.t2OC0fRSDhngwaL8fWGDsEHhu1Sq6gu63C','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJxdWFuZ2R1bmdibHRsQGdtYWlsLmNvbSIsImV4cCI6MTc0MjE0MzQzOCwiaWF0IjoxNzMzNTAzNDM4LCJ1c2VyIjp7ImlkIjo0MywiZW1haWwiOiJxdWFuZ2R1bmdibHRsQGdtYWlsLmNvbSIsIm5hbWUiOiJExaluZyDEkGnhu4N1IFBoYW4gUXVhbmcifX0.rGE7K7ytAtWKyGGEYd2ORh2_EE-a1emZL8eiJZVugfqc5pJ_HWnnTrALafOcT6UfKYkeWbtcZvIzg5BGGt3z0Q','GOOGLE','2024-12-06 16:43:58.402524','quangdungbltl@gmail.com',_binary '',NULL,NULL),(44,_binary '','HCM',18,'1733537665621-avatar.png',NULL,'2024-12-07 02:12:53.508304','anonymousUser','datdeo86@gmail.com',NULL,NULL,'Nguyễn Phương Cường','$2a$10$BAh2YRewfEpzz6deRe6e/OX8q9PYXnftQO2zqkvSQbCnD0IIehO7m','eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJkYXRkZW84NkBnbWFpbC5jb20iLCJleHAiOjE3NDIxNzc2ODIsImlhdCI6MTczMzUzNzY4MiwidXNlciI6eyJpZCI6NDQsImVtYWlsIjoiZGF0ZGVvODZAZ21haWwuY29tIiwibmFtZSI6Ik5ndXnhu4VuIFBoxrDGoW5nIEPGsOG7nW5nIn19.5APkp2v0Lrq-nybYvDiHqpno6LO_D6ESBZ1BHsM7lGJFZguxB57h9Dkzs0ODesdkZi9VcjbuBY-cRC3HdmV-zQ','CREDENTIAL','2024-12-07 02:14:42.976183','datdeo86@gmail.com',_binary '',NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'be-jobland'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-12 14:01:28
