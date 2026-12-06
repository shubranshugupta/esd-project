ALTER TABLE departments     ADD CONSTRAINT uq_dept_name    UNIQUE (name);
ALTER TABLE employees       ADD CONSTRAINT uq_emp_email    UNIQUE (email);
ALTER TABLE students        ADD CONSTRAINT uq_stu_email    UNIQUE (email);
ALTER TABLE students        ADD CONSTRAINT uq_stu_roll     UNIQUE (roll_number);
ALTER TABLE courses         ADD CONSTRAINT uq_course_code  UNIQUE (course_code);
ALTER TABLE domains         ADD CONSTRAINT uq_domain       UNIQUE (program, batch);
ALTER TABLE course_domain   ADD CONSTRAINT uq_cd           UNIQUE (course_id, domain_id);
ALTER TABLE faculty_courses ADD CONSTRAINT uq_fc           UNIQUE (faculty, course_id);
ALTER TABLE student_courses ADD CONSTRAINT uq_sc           UNIQUE (student_id, course_id);
ALTER TABLE course_schedule ADD CONSTRAINT uq_room_slot    UNIQUE (day, time, room, building);

ALTER TABLE course_schedule ADD CONSTRAINT chk_day
  CHECK (day IN ('MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'));
ALTER TABLE courses     ADD CONSTRAINT chk_credits      CHECK (credits > 0);
ALTER TABLE courses     ADD CONSTRAINT chk_capacity     CHECK (capacity > 0);
ALTER TABLE departments ADD CONSTRAINT chk_dept_cap     CHECK (capacity > 0);
ALTER TABLE domains     ADD CONSTRAINT chk_domain_cap   CHECK (capacity > 0);

ALTER TABLE employees ADD CONSTRAINT fk_emp_dept
  FOREIGN KEY (department) REFERENCES departments(department_id) ON DELETE SET NULL;

ALTER TABLE students ADD CONSTRAINT fk_stu_domain
  FOREIGN KEY (domain) REFERENCES domains(domain_id) ON DELETE SET NULL;

ALTER TABLE course_domain ADD CONSTRAINT fk_cd_course
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE;
ALTER TABLE course_domain ADD CONSTRAINT fk_cd_domain
  FOREIGN KEY (domain_id) REFERENCES domains(domain_id) ON DELETE CASCADE;

ALTER TABLE course_schedule ADD CONSTRAINT fk_cs_course
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE;

ALTER TABLE faculty_courses ADD CONSTRAINT fk_fc_emp
  FOREIGN KEY (faculty) REFERENCES employees(employee_id) ON DELETE CASCADE;
ALTER TABLE faculty_courses ADD CONSTRAINT fk_fc_course
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE;

ALTER TABLE student_courses ADD CONSTRAINT fk_sc_student
  FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE;
ALTER TABLE student_courses ADD CONSTRAINT fk_sc_course
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE;

CREATE INDEX idx_cd_domain ON course_domain(domain_id);
CREATE INDEX idx_cs_course ON course_schedule(course_id);
CREATE INDEX idx_fc_course ON faculty_courses(course_id);
CREATE INDEX idx_sc_course ON student_courses(course_id);
