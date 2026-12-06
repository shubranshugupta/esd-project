CREATE TABLE departments (
  department_id INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(50)  NOT NULL,
  capacity      INT          NOT NULL
);

CREATE TABLE employees (
  employee_id     INT AUTO_INCREMENT PRIMARY KEY,
  first_name      VARCHAR(50)  NOT NULL,
  last_name       VARCHAR(50),
  email           VARCHAR(100) NOT NULL,
  title           VARCHAR(50),
  photograph_path VARCHAR(255),
  department      INT
);

CREATE TABLE domains (
  domain_id     INT AUTO_INCREMENT PRIMARY KEY,
  program       VARCHAR(50)  NOT NULL,
  batch         VARCHAR(10)  NOT NULL,
  capacity      INT          NOT NULL,
  qualification VARCHAR(100)
);

CREATE TABLE students (
  student_id      INT AUTO_INCREMENT PRIMARY KEY,
  roll_number     VARCHAR(20)  NOT NULL,
  first_name      VARCHAR(50)  NOT NULL,
  last_name       VARCHAR(50),
  email           VARCHAR(100) NOT NULL,
  photograph_path VARCHAR(255),
  cgpa            DECIMAL(3,2),
  total_credits   INT,
  graduation_year INT,
  domain          INT
);

CREATE TABLE courses (
  course_id   INT AUTO_INCREMENT PRIMARY KEY,
  course_code VARCHAR(20)  NOT NULL,
  name        VARCHAR(100) NOT NULL,
  description VARCHAR(500),
  year        INT,
  term        VARCHAR(10),
  credits     INT          NOT NULL,
  capacity    INT          NOT NULL
);

CREATE TABLE course_domain (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  domain_id INT NOT NULL
);

CREATE TABLE course_schedule (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT          NOT NULL,
  time      TIME         NOT NULL,
  day       VARCHAR(10)  NOT NULL,
  room      VARCHAR(20)  NOT NULL,
  building  VARCHAR(50)  NOT NULL
);

CREATE TABLE faculty_courses (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  faculty   INT NOT NULL,
  course_id INT NOT NULL
);

CREATE TABLE student_courses (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id  INT NOT NULL
);
