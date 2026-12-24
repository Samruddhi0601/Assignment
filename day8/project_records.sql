CREATE DATABASE training_management;
USE training_management;
SHOW DATABASES;
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('ADMIN', 'STAFF') NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE'
);
show TABLES;
DESC users;
INSERT INTO users
(name, email, password, phone, designation, role, status)
VALUES
('Rahul Patil', 'rahul@gmail.com', 'hash_demo_001', '9876543210', 'Administrator', 'ADMIN', 'ACTIVE'),

('Priya Sharma', 'priya@gmail.com', 'hash_demo_002', '9876543211', 'Java Trainer', 'STAFF', 'ACTIVE'),

('Amit Deshmukh', 'amit@gmail.com', 'hash_demo_003', '9876543212', 'Python Trainer', 'STAFF', 'ACTIVE'),

('Sneha Joshi', 'sneha@gmail.com', 'hash_demo_004', '9876543213', 'Web Developer Trainer', 'STAFF', 'ACTIVE'),

('Rohan Shinde', 'rohan@gmail.com', 'hash_demo_005', '9876543214', 'Database Trainer', 'STAFF', 'INACTIVE');
SELECT * FROM users;
drop table courses;
show TABLES;
CREATE TABLE courses(
    course_id int PRIMARY KEY,
    course_name varchar(150) NOT NULL,
    description text,
    start_date date NOT NULL,
    end_date date NOT NULL,
    total_planned_hours decimal(8,2),
    status enum('upcoming','ongoing','completed') DEFAULT 'upcoming'
);
CREATE TABLE modules(
    module_id int PRIMARY KEY,
    course_id int NOT NULL,
    module_name varchar(150) NOT NULL,
    description text,
    planned_hours decimal(8,2),
    status enum('pending','in_progress','completed') DEFAULT 'pending',
    CONSTRAINT fk_course FOREIGN KEY(course_id) REFERENCES courses(course_id)
);
CREATE TABLE schedules(
    schedule_id int PRIMARY KEY,
    course_id int NOT NULL,
    module_id int NOT NULL,
    staff_id int NOT NULL,
    schedule_data date NOT NULL,
    start_time time NOT NULL,
    end_time time NOT NULL,
    session_type enum('lecture','lab'),
    topic varchar(255),
    status enum('sheduled','completed','cancelled') DEFAULT 'sheduled',
    created_by int NOT NULL,
    created_at timestamp DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_schedule_course FOREIGN KEY(course_id) REFERENCES courses(course_id),
    CONSTRAINT fk_schedule_module FOREIGN KEY(module_id) REFERENCES modules(module_id),
    CONSTRAINT fk_schedule_user FOREIGN KEY(staff_id) REFERENCES users(user_id),
    CONSTRAINT fk_schdule_creator FOREIGN KEY(created_by) REFERENCES users(user_id)
);
CREATE TABLE teaching_logs (
    log_id INT PRIMARY KEY,
    schedule_id INT NOT NULL UNIQUE,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5, 2) NOT NULL,
    remarks TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    reviewed_by INT NULL,
    rejection_reason TEXT NULL,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_logs_schedule FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id) ,
    CONSTRAINT fk_logs_staff FOREIGN KEY (staff_id) REFERENCES users(user_id) ,
    CONSTRAINT fk_logs_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(user_id) 
       
);
show TABLES;
INSERT INTO courses
(course_id, course_name, description, start_date, end_date, total_planned_hours, status)
VALUES
(1, 'MERN Stack Development',
 'Full stack web development using MongoDB, Express, React and Node.js',
 '2026-12-14', '2027-03-14', 180.00, 'ongoing'),

(2, 'Python Programming',
 'Python programming from basics to advanced',
 '2027-01-05', '2027-03-05', 120.00, 'upcoming'),

(3, 'Java Full Stack',
 'Java, Spring Boot and frontend development',
 '2026-09-01', '2026-11-30', 150.00, 'completed');
 SELECT * FROM courses;
 INSERT INTO modules
(module_id, course_id, module_name, description, planned_hours, status)
VALUES
(1, 1, 'HTML and CSS',
 'Introduction to HTML and CSS fundamentals',
 25.00, 'completed'),

(2, 1, 'JavaScript',
 'JavaScript fundamentals and DOM manipulation',
 35.00, 'in_progress'),

(3, 1, 'ReactJS',
 'React components, hooks and state management',
 40.00, 'pending'),

(4, 2, 'Python Basics',
 'Variables, data types, loops and functions',
 30.00, 'pending'),

(5, 2, 'Python Libraries',
 'Introduction to NumPy and Pandas',
 40.00, 'pending'),

(6, 3, 'Java Programming',
 'Core Java and object oriented programming',
 50.00, 'completed');
 SELECT * FROM modules;
 INSERT INTO schedules
(schedule_id, course_id, module_id, staff_id,
 schedule_data, start_time, end_time,
 session_type, topic, status, created_by)
VALUES

(1, 1, 1, 2, '2026-12-14',
 '09:00:00', '11:00:00',
 'lecture', 'Introduction to HTML',
 'completed', 1),

(2, 1, 1, 2, '2026-12-15',
 '11:00:00', '13:00:00',
 'lab', 'HTML Practical',
 'completed', 1),

(3, 1, 2, 3, '2026-12-16',
 '09:00:00', '12:00:00',
 'lecture', 'JavaScript Basics',
 'completed', 1),

(4, 1, 2, 3, '2026-12-23',
 '13:00:00', '15:00:00',
 'lab', 'JavaScript Functions',
 'sheduled', 1),

(5, 1, 3, 4, '2026-12-24',
 '09:00:00', '11:00:00',
 'lecture', 'React Introduction',
 'sheduled', 1),

(6, 2, 4, 5, '2027-01-06',
 '10:00:00', '12:00:00',
 'lecture', 'Python Variables',
 'sheduled', 1),

(7, 2, 5, 3, '2027-01-08',
 '13:00:00', '15:00:00',
 'lab', 'NumPy Practical',
 'sheduled', 1),

(8, 3, 6, 2, '2026-11-25',
 '09:00:00', '12:00:00',
 'lecture', 'Core Java',
 'completed', 1);
SELECT * FROM schedules;
INSERT INTO teaching_logs
(log_id, schedule_id, staff_id, topics_covered,
 actual_start_time, actual_end_time,
 hours_completed, remarks, status,
 reviewed_by, rejection_reason, reviewed_at)
VALUES

(1, 1, 2, 'HTML Introduction and Basic Tags',
 '09:05:00', '11:00:00',
 1.92, 'Session completed successfully',
 'approved', 1, NULL, '2026-12-14 12:00:00'),

(2, 2, 2, 'HTML Forms and Tables',
 '11:00:00', '13:00:00',
 2.00, 'Students completed practical exercises',
 'approved', 1, NULL, '2026-12-15 14:00:00'),

(3, 3, 3, 'Variables, Data Types and Operators',
 '09:10:00', '12:00:00',
 2.83, 'Good student participation',
 'approved', 1, NULL, '2026-12-16 13:00:00'),

(4, 8, 2, 'Java Classes and Objects',
 '09:00:00', '12:00:00',
 3.00, 'Concepts explained with examples',
 'approved', 1, NULL, '2026-11-25 13:00:00'),

(5, 4, 3, 'JavaScript Functions',
 '13:00:00', '15:00:00',
 2.00, 'Session completed, awaiting review',
 'pending', NULL, NULL, NULL),

(6, 5, 4, 'React Components and JSX',
 '09:00:00', '11:00:00',
 2.00, 'Introduction to React components',
 'pending', NULL, NULL, NULL),

(7, 6, 5, 'Python Variables and Data Types',
 '10:00:00', '12:00:00',
 2.00, 'Session requires further explanation',
 'rejected', 1, 'Teaching topics need more details',
 '2027-01-06 14:00:00'),

(8, 7, 3, 'NumPy Arrays and Operations',
 '13:00:00', '15:00:00',
 2.00, 'Practical session completed',
 'pending', NULL, NULL, NULL);
 SELECT * FROM teaching_logs;

 SELECT * FROM users;

SELECT * FROM courses;

SELECT * FROM modules;

SELECT * FROM schedules;

SELECT * FROM teaching_logs;