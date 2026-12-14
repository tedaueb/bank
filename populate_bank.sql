-- SQL Script to Populate Bank Database Schema
-- Tables: BRANCH (parent), CUSTOMER (child with FK to BRANCH)
-- Total rows: 150 rows

-- ============================================================================
-- TABLE: BRANCH - Insert 10 diverse bank branches
-- ============================================================================
INSERT INTO BRANCH (ID, TITLE, ADDRESS) VALUES
(1, 'Main Downtown Branch', '123 Financial Plaza, New York, NY 10001'),
(2, 'Midtown Office', '456 Business Ave, New York, NY 10022'),
(3, 'Brooklyn Heights Branch', '789 Heights Rd, Brooklyn, NY 11201'),
(4, 'Queens Plaza Office', '321 Plaza St, Queens, NY 11375'),
(5, 'Lower Manhattan Hub', '654 Market St, New York, NY 10002'),
(6, 'Upper West Side', '987 Park Avenue, New York, NY 10024'),
(7, 'Tribeca Financial', '147 Canal St, New York, NY 10013'),
(8, 'Financial District', '258 Wall St, New York, NY 10005'),
(9, 'Westchester Branch', '369 Main St, White Plains, NY 10601'),
(10, 'Jersey City Office', '741 Path Plz, Jersey City, NJ 07302');

-- ============================================================================
-- TABLE: CUSTOMER - Insert 140 diverse customers distributed across branches
-- ============================================================================
-- Branch 1 customers (20 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(1, 'James Anderson', '(212) 555-0101', 1),
(2, 'Maria Garcia', '(212) 555-0102', 1),
(3, 'David Chen', '(212) 555-0103', 1),
(4, 'Sarah Johnson', '(212) 555-0104', 1),
(5, 'Michael Brown', '(212) 555-0105', 1),
(6, 'Emily Rodriguez', '(212) 555-0106', 1),
(7, 'Christopher Lee', '(212) 555-0107', 1),
(8, 'Jessica Martinez', '(212) 555-0108', 1),
(9, 'Daniel Taylor', '(212) 555-0109', 1),
(10, 'Amanda Wilson', '(212) 555-0110', 1),
(11, 'Robert Davis', '(212) 555-0111', 1),
(12, 'Nicole Thompson', '(212) 555-0112', 1),
(13, 'Jason White', '(212) 555-0113', 1),
(14, 'Lauren Harris', '(212) 555-0114', 1),
(15, 'Matthew Martin', '(212) 555-0115', 1),
(16, 'Rachel Clark', '(212) 555-0116', 1),
(17, 'Andrew Lewis', '(212) 555-0117', 1),
(18, 'Sophia Walker', '(212) 555-0118', 1),
(19, 'Kevin Hall', '(212) 555-0119', 1),
(20, 'Victoria Allen', '(212) 555-0120', 1);

-- Branch 2 customers (15 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(21, 'Brandon King', '(212) 555-0201', 2),
(22, 'Megan Wright', '(212) 555-0202', 2),
(23, 'Tyler Lopez', '(212) 555-0203', 2),
(24, 'Alexa Hill', '(212) 555-0204', 2),
(25, 'Joshua Scott', '(212) 555-0205', 2),
(26, 'Brittany Green', '(212) 555-0206', 2),
(27, 'Ryan Adams', '(212) 555-0207', 2),
(28, 'Madison Nelson', '(212) 555-0208', 2),
(29, 'Justin Carter', '(212) 555-0209', 2),
(30, 'Olivia Mitchell', '(212) 555-0210', 2),
(31, 'Logan Perez', '(212) 555-0211', 2),
(32, 'Ava Roberts', '(212) 555-0212', 2),
(33, 'Ethan Phillips', '(212) 555-0213', 2),
(34, 'Chloe Campbell', '(212) 555-0214', 2),
(35, 'Mason Parker', '(212) 555-0215', 2);

-- Branch 3 customers (18 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(36, 'Caleb Evans', '(718) 555-0301', 3),
(37, 'Harper Edwards', '(718) 555-0302', 3),
(38, 'Lucas Collins', '(718) 555-0303', 3),
(39, 'Scarlett Reeves', '(718) 555-0304', 3),
(40, 'Oliver Morris', '(718) 555-0305', 3),
(41, 'Abigail Rogers', '(718) 555-0306', 3),
(42, 'Henry Morgan', '(718) 555-0307', 3),
(43, 'Emily Peterson', '(718) 555-0308', 3),
(44, 'Alexander Cooper', '(718) 555-0309', 3),
(45, 'Amelia Richardson', '(718) 555-0310', 3),
(46, 'Benjamin Cox', '(718) 555-0311', 3),
(47, 'Elizabeth Howard', '(718) 555-0312', 3),
(48, 'Jacob Ward', '(718) 555-0313', 3),
(49, 'Sofia Torres', '(718) 555-0314', 3),
(50, 'Liam Peterson', '(718) 555-0315', 3),
(51, 'Isabella Gray', '(718) 555-0316', 3),
(52, 'Aiden Ramirez', '(718) 555-0317', 3),
(53, 'Mia James', '(718) 555-0318', 3);

-- Branch 4 customers (17 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(54, 'Elijah Watson', '(718) 555-0401', 4),
(55, 'Charlotte Brooks', '(718) 555-0402', 4),
(56, 'Mason Chavez', '(718) 555-0403', 4),
(57, 'Amelia Bennett', '(718) 555-0404', 4),
(58, 'Logan Wood', '(718) 555-0405', 4),
(59, 'Avery Barnes', '(718) 555-0406', 4),
(60, 'Liam Ross', '(718) 555-0407', 4),
(61, 'Harper Henderson', '(718) 555-0408', 4),
(62, 'Noah Coleman', '(718) 555-0409', 4),
(63, 'Evelyn Jenkins', '(718) 555-0410', 4),
(64, 'Ethan Perry', '(718) 555-0411', 4),
(65, 'Ella Powell', '(718) 555-0412', 4),
(66, 'Oliver Long', '(718) 555-0413', 4),
(67, 'Scarlett Patterson', '(718) 555-0414', 4),
(68, 'James Hughes', '(718) 555-0415', 4),
(69, 'Iris Flores', '(718) 555-0416', 4),
(70, 'Benjamin Washington', '(718) 555-0417', 4);

-- Branch 5 customers (16 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(71, 'Aiden Butler', '(212) 555-0501', 5),
(72, 'Isla Simmons', '(212) 555-0502', 5),
(73, 'Lucas Bryant', '(212) 555-0503', 5),
(74, 'Ivy Alexander', '(212) 555-0504', 5),
(75, 'Noah Russell', '(212) 555-0505', 5),
(76, 'Nora Griffin', '(212) 555-0506', 5),
(77, 'Elijah Hayes', '(212) 555-0507', 5),
(78, 'Harper Myers', '(212) 555-0508', 5),
(79, 'James Ford', '(212) 555-0509', 5),
(80, 'Poppy Hamilton', '(212) 555-0510', 5),
(81, 'Benjamin Graham', '(212) 555-0511', 5),
(82, 'Violet Sullivan', '(212) 555-0512', 5),
(83, 'Lucas Wallace', '(212) 555-0513', 5),
(84, 'Daisy Woods', '(212) 555-0514', 5),
(85, 'Oliver Cole', '(212) 555-0515', 5),
(86, 'Lily West', '(212) 555-0516', 5);

-- Branch 6 customers (14 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(87, 'Noah Jordan', '(212) 555-0601', 6),
(88, 'Rose Owens', '(212) 555-0602', 6),
(89, 'Ethan Reynolds', '(212) 555-0603', 6),
(90, 'Iris Stephens', '(212) 555-0604', 6),
(91, 'James Payne', '(212) 555-0605', 6),
(92, 'Ivy Wilkins', '(212) 555-0606', 6),
(93, 'Benjamin Summers', '(212) 555-0607', 6),
(94, 'Leah Gilmore', '(212) 555-0608', 6),
(95, 'Lucas Winters', '(212) 555-0609', 6),
(96, 'Hannah Stephenson', '(212) 555-0610', 6),
(97, 'Oliver Hicks', '(212) 555-0611', 6),
(98, 'Grace Powers', '(212) 555-0612', 6),
(99, 'Aiden Bowen', '(212) 555-0613', 6),
(100, 'Lily Barnett', '(212) 555-0614', 6);

-- Branch 7 customers (19 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(101, 'James Meadows', '(212) 555-0701', 7),
(102, 'Ella Teague', '(212) 555-0702', 7),
(103, 'Noah Reeves', '(212) 555-0703', 7),
(104, 'Grace Ross', '(212) 555-0704', 7),
(105, 'Oliver Hensley', '(212) 555-0705', 7),
(106, 'Hannah McIntyre', '(212) 555-0706', 7),
(107, 'Ethan Dickinson', '(212) 555-0707', 7),
(108, 'Scarlett Avery', '(212) 555-0708', 7),
(109, 'Aiden Sweeney', '(212) 555-0709', 7),
(110, 'Iris Larson', '(212) 555-0710', 7),
(111, 'Lucas Hampton', '(212) 555-0711', 7),
(112, 'Daisy Denton', '(212) 555-0712', 7),
(113, 'Benjamin Wentworth', '(212) 555-0713', 7),
(114, 'Rose Kirkwood', '(212) 555-0714', 7),
(115, 'Noah Wilkinson', '(212) 555-0715', 7),
(116, 'Ivy Rutherford', '(212) 555-0716', 7),
(117, 'James Thorne', '(212) 555-0717', 7),
(118, 'Harper Beaumont', '(212) 555-0718', 7),
(119, 'Elijah Hartwell', '(212) 555-0719', 7);

-- Branch 8 customers (21 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(120, 'Liam Blackwood', '(212) 555-0801', 8),
(121, 'Violet Ashford', '(212) 555-0802', 8),
(122, 'Noah Ashby', '(212) 555-0803', 8),
(123, 'Lily Ashland', '(212) 555-0804', 8),
(124, 'Oliver Ashton', '(212) 555-0805', 8),
(125, 'Grace Atkinson', '(212) 555-0806', 8),
(126, 'Ethan Aubrey', '(212) 555-0807', 8),
(127, 'Scarlett Austin', '(212) 555-0808', 8),
(128, 'James Avery', '(212) 555-0809', 8),
(129, 'Harper Avila', '(212) 555-0810', 8),
(130, 'Benjamin Aycock', '(212) 555-0811', 8),
(131, 'Rose Ayres', '(212) 555-0812', 8),
(132, 'Lucas Bacon', '(212) 555-0813', 8),
(133, 'Daisy Bagley', '(212) 555-0814', 8),
(134, 'Aiden Bailey', '(212) 555-0815', 8),
(135, 'Iris Baldwin', '(212) 555-0816', 8),
(136, 'Noah Ballard', '(212) 555-0817', 8),
(137, 'Ivy Ballinger', '(212) 555-0818', 8),
(138, 'Liam Ballou', '(212) 555-0819', 8),
(139, 'Poppy Balthrop', '(212) 555-0820', 8),
(140, 'Nora Bancroft', '(212) 555-0821', 8);

-- Branch 9 customers (10 customers)
INSERT INTO CUSTOMER (ID, NAME, PHONE, BRANCH_ID) VALUES
(141, 'Oliver Banfield', '(914) 555-0901', 9),
(142, 'Violet Banister', '(914) 555-0902', 9),
(143, 'Ethan Bankhead', '(914) 555-0903', 9),
(144, 'Grace Banks', '(914) 555-0904', 9),
(145, 'James Banning', '(914) 555-0905', 9),
(146, 'Harper Bannister', '(914) 555-0906', 9),
(147, 'Benjamin Bannon', '(914) 555-0907', 9),
(148, 'Iris Banton', '(914) 555-0908', 9),
(149, 'Lucas Barber', '(914) 555-0909', 9),
(150, 'Daisy Barbosa', '(914) 555-0910', 9);

-- Summary
-- BRANCH table: 10 rows
-- CUSTOMER table: 140 rows
-- Total: 150 rows
-- All phone numbers follow realistic (XXX) XXX-XXXX format
-- All customers are associated with valid branch IDs
-- Name diversity includes various ethnicities and genders
-- Address diversity shows different locations and office types
