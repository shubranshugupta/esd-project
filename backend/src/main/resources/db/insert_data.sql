INSERT INTO departments (name, capacity) VALUES
 ('Admin',          10),
 ('Faculty',        50),
 ('Accounts',       10),
 ('Library',        15),
 ('Placement Cell', 10),
 ('IT Support',     20);

INSERT INTO employees (first_name, last_name, email, title, department) VALUES
 ('Admin',  'User',     'admin.user@example.com',      'Registrar',             1),
 ('Anil',   'Mehta',    'anil.mehta@example.com',      'Professor',             2),
 ('Sujit',  'Kumar',    'sujit.kumar@example.com',     'Professor',             2),
 ('Meera',  'Rao',      'meera.rao@example.com',       'Asst. Professor',       2),
 ('Vikram', 'Desai',    'vikram.desai@example.com',    'Assoc. Professor',      2),
 ('Kavita', 'Iyer',     'kavita.iyer@example.com',     'Professor',             2),
 ('Rajesh', 'Verma',    'rajesh.verma@example.com',    'Asst. Professor',       2),
 ('Sunita', 'Joshi',    'sunita.joshi@example.com',    'Accounts Officer',      3),
 ('Deepak', 'Nair',     'deepak.nair@example.com',     'Chief Librarian',       4),
 ('Neha',   'Kulkarni', 'neha.kulkarni@example.com',   'Placement Coordinator', 5);

INSERT INTO domains (program, batch, capacity, qualification) VALUES
 ('M.Tech CSE',  '2024', 120, 'B.Tech'),
 ('iM.Tech ECE', '2023',  60, '12th'),
 ('M.Sc DT',     '2024',  40, 'B.Sc'),
 ('M.Tech ECE',  '2024',  60, 'B.Tech'),
 ('iM.Tech CSE', '2023', 120, '12th'),
 ('Ph.D',        '2024',  30, 'M.Tech');

INSERT INTO courses (course_code, name, description, year, term, credits, capacity) VALUES
 ('CS501', 'Enterprise Software Development', 'Layered enterprise apps',       2024, 'T1', 4, 100),
 ('CS502', 'Algorithms',                      'Design and analysis',           2024, 'T1', 4, 100),
 ('CS503', 'Machine Learning',                'Supervised & unsupervised',     2024, 'T1', 4,  80),
 ('EC501', 'VLSI Design',                     'CMOS circuit design',           2024, 'T1', 4,  60),
 ('CS504', 'Cloud Computing',                 'Distributed systems',           2024, 'T1', 4,  60),
 ('CS505', 'Database Management Systems',     'Relational & NoSQL internals',  2024, 'T1', 4, 100),
 ('CS506', 'Operating Systems',               'Concurrency, memory & kernels', 2024, 'T1', 4,  90),
 ('CS507', 'Computer Networks',               'TCP/IP, routing & protocols',   2024, 'T1', 4,  80),
 ('EC502', 'Embedded Systems',                'Microcontrollers & RTOS',       2024, 'T1', 4,  60),
 ('EC503', 'Digital Signal Processing',       'Transforms & digital filters',  2024, 'T1', 4,  60),
 ('AI501', 'Deep Learning',                   'Neural architectures & CNNs',   2024, 'T2', 4,  70),
 ('CS508', 'Cybersecurity Fundamentals',      'Cryptography & network defense',2024, 'T2', 4,  75);

INSERT INTO course_domain (course_id, domain_id) VALUES
 (1, 1), (2, 1), (3, 1), (5, 1), (6, 1), (8, 1), (11, 1), (12, 1),
 (3, 2), (4, 2), (9, 2), (10, 2),
 (4, 4), (9, 4), (10, 4), (11, 4),
 (1, 5), (2, 5), (6, 5), (7, 5), (8, 5), (12, 5),
 (3, 6), (11, 6);

INSERT INTO course_schedule (course_id, time, day, room, building) VALUES
 (1,  '09:30:00', 'MONDAY',    'R101', 'A'),
 (1,  '09:30:00', 'WEDNESDAY', 'R101', 'A'),
 (2,  '11:15:00', 'MONDAY',    'R102', 'A'),
 (2,  '11:15:00', 'THURSDAY',  'R102', 'A'),
 (3,  '14:00:00', 'TUESDAY',   'R201', 'B'),
 (3,  '14:00:00', 'FRIDAY',    'R201', 'B'),
 (4,  '09:30:00', 'TUESDAY',   'R301', 'C'),
 (5,  '15:45:00', 'WEDNESDAY', 'R103', 'A'),
 (6,  '11:15:00', 'TUESDAY',   'R104', 'A'),
 (6,  '11:15:00', 'FRIDAY',    'R104', 'A'),
 (7,  '14:00:00', 'MONDAY',    'R202', 'B'),
 (7,  '14:00:00', 'THURSDAY',  'R202', 'B'),
 (8,  '09:30:00', 'THURSDAY',  'R105', 'A'),
 (9,  '15:45:00', 'TUESDAY',   'R302', 'C'),
 (10, '11:15:00', 'WEDNESDAY', 'R303', 'C'),
 (11, '15:45:00', 'THURSDAY',  'R203', 'B'),
 (12, '14:00:00', 'WEDNESDAY', 'R106', 'A');

INSERT INTO faculty_courses (faculty, course_id) VALUES
 (2, 1), (3, 2), (4, 3), (3, 3), (4, 4), (2, 5),
 (5, 6), (6, 7), (7, 8), (5, 9), (6, 10),
 (4, 11), (7, 11),
 (6, 12);

INSERT INTO students (roll_number, first_name, last_name, email, cgpa, total_credits, graduation_year, domain) VALUES
 ('MT2024001',  'Shubh',      'Gupta',  'shubh@example.com', 3.50, 12, 2026, 1),
 ('MT2024002',  'Rahul',     'Sharma',   'rahul@example.com',         3.20,  8, 2026, 1),
 ('MT2024003',  'Priya',     'Nair',     'priya@example.com',         3.80,  8, 2026, 1),
 ('IMT2023001', 'Arjun',     'Das',      'arjun@example.com',         3.10,  8, 2028, 2),
 ('MT2024004',  'Sneha',     'Reddy',    'sneha@example.com',         3.65, 12, 2026, 1),
 ('MT2024005',  'Rohan',     'Kulkarni', 'rohan@example.com',         3.05,  8, 2026, 1),
 ('IMT2023002', 'Ananya',    'Iyer',     'ananya@example.com',        3.90, 12, 2028, 2),
 ('IMT2023003', 'Karthik',   'Menon',    'karthik@example.com',       2.95,  8, 2028, 2),
 ('MTE2024001', 'Divya',     'Shetty',   'divya@example.com',         3.45, 12, 2026, 4),
 ('IMT2023004', 'Siddharth', 'Verma',    'siddharth@example.com',     3.30, 12, 2028, 5),
 ('IMT2023005', 'Meenakshi', 'Pillai',   'meenakshi@example.com',     3.75,  8, 2028, 5),
 ('PHD2024001', 'Aditya',    'Joshi',    'aditya@example.com',        3.85,  8, 2029, 6);

INSERT INTO student_courses (student_id, course_id) VALUES
 (1, 1), (1, 2), (1, 3),
 (2, 1), (2, 3),
 (3, 1), (3, 2),
 (4, 3), (4, 4),
 (5, 1), (5, 6), (5, 11),
 (6, 2), (6, 8),
 (7, 3), (7, 4), (7, 9),
 (8, 9), (8, 10),
 (9, 4), (9, 9), (9, 10),
 (10, 1), (10, 6), (10, 7),
 (11, 7), (11, 12),
 (12, 3), (12, 11);