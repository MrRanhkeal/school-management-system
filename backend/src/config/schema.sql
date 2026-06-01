-- ============================================================
--  EduManage — School Management System  |  MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS school_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE school_management;

-- ── Users (auth) ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id         INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  name       VARCHAR(120) NOT NULL,
  email      VARCHAR(180) NOT NULL,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('admin','teacher','student','parent') NOT NULL DEFAULT 'teacher',
  avatar     VARCHAR(500)          DEFAULT NULL,
  is_active  TINYINT(1)  NOT NULL  DEFAULT 1,
  created_at TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Classes ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS classes (
  id          INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(80)  NOT NULL,
  grade_level VARCHAR(20)           DEFAULT NULL,
  room        VARCHAR(50)           DEFAULT NULL,
  schedule    VARCHAR(120)          DEFAULT NULL,
  teacher_id  INT          UNSIGNED DEFAULT NULL,
  is_active   TINYINT(1)  NOT NULL  DEFAULT 1,
  created_at  TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_classes_name (name),
  KEY idx_classes_teacher (teacher_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Teachers ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS teachers (
  id          INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT          UNSIGNED NOT NULL,
  employee_id VARCHAR(30)           DEFAULT NULL,
  subject     VARCHAR(120)          DEFAULT NULL,
  phone       VARCHAR(30)           DEFAULT NULL,
  address     TEXT                  DEFAULT NULL,
  hire_date   DATE                  DEFAULT NULL,
  created_at  TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_teachers_user (user_id),
  UNIQUE KEY uq_teachers_emp (employee_id),
  KEY idx_teachers_subject (subject),
  CONSTRAINT fk_teachers_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add FK from classes → teachers after both tables exist
ALTER TABLE classes
  ADD CONSTRAINT fk_classes_teacher
    FOREIGN KEY (teacher_id) REFERENCES teachers (id) ON DELETE SET NULL;

-- ── Students ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS students (
  id           INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id      INT          UNSIGNED NOT NULL,
  student_id   VARCHAR(30)           DEFAULT NULL,
  class_id     INT          UNSIGNED DEFAULT NULL,
  dob          DATE                  DEFAULT NULL,
  gender       ENUM('male','female','other') DEFAULT NULL,
  phone        VARCHAR(30)           DEFAULT NULL,
  address      TEXT                  DEFAULT NULL,
  parent_name  VARCHAR(120)          DEFAULT NULL,
  parent_phone VARCHAR(30)           DEFAULT NULL,
  enroll_date  DATE                  DEFAULT NULL,
  status       ENUM('active','inactive','pending','graduated') NOT NULL DEFAULT 'active',
  created_at   TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_students_user  (user_id),
  UNIQUE KEY uq_students_sid   (student_id),
  KEY idx_students_class  (class_id),
  KEY idx_students_status (status),
  CONSTRAINT fk_students_user  FOREIGN KEY (user_id)  REFERENCES users    (id) ON DELETE CASCADE,
  CONSTRAINT fk_students_class FOREIGN KEY (class_id) REFERENCES classes  (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Attendance ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS attendance (
  id          INT      UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id  INT      UNSIGNED NOT NULL,
  class_id    INT      UNSIGNED NOT NULL,
  date        DATE     NOT NULL,
  status      ENUM('present','absent','late','excused') NOT NULL DEFAULT 'present',
  note        TEXT              DEFAULT NULL,
  recorded_by INT      UNSIGNED DEFAULT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_attendance_entry (student_id, class_id, date),
  KEY idx_attendance_class  (class_id),
  KEY idx_attendance_date   (date),
  KEY idx_attendance_status (status),
  CONSTRAINT fk_att_student     FOREIGN KEY (student_id)  REFERENCES students (id) ON DELETE CASCADE,
  CONSTRAINT fk_att_class       FOREIGN KEY (class_id)    REFERENCES classes  (id) ON DELETE CASCADE,
  CONSTRAINT fk_att_recorded_by FOREIGN KEY (recorded_by) REFERENCES users    (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Subjects ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subjects (
  id          INT         UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(120) NOT NULL,
  code        VARCHAR(20)           DEFAULT NULL,
  description TEXT                  DEFAULT NULL,
  created_at  TIMESTAMP   NOT NULL  DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_subjects_name (name),
  UNIQUE KEY uq_subjects_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Grades ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS grades (
  id           INT      UNSIGNED NOT NULL AUTO_INCREMENT, --UNSIGNED is a fundamental data type in programming that stores only non-negative whole numbers
  student_id   INT      UNSIGNED NOT NULL,
  subject_id   INT      UNSIGNED NOT NULL,
  class_id     INT      UNSIGNED DEFAULT NULL,
  score        DECIMAL(5,2)      DEFAULT NULL,
  grade_letter VARCHAR(3)        DEFAULT NULL,
  term         VARCHAR(30)       DEFAULT NULL,
  academic_year VARCHAR(10)      DEFAULT NULL,
  note         TEXT              DEFAULT NULL,
  recorded_by  INT      UNSIGNED DEFAULT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_grade_entry (student_id, subject_id, term, academic_year),
  KEY idx_grades_class   (class_id),
  KEY idx_grades_subject (subject_id),
  CONSTRAINT fk_grades_student     FOREIGN KEY (student_id)  REFERENCES students (id) ON DELETE CASCADE,
  CONSTRAINT fk_grades_subject     FOREIGN KEY (subject_id)  REFERENCES subjects (id) ON DELETE CASCADE,
  CONSTRAINT fk_grades_class       FOREIGN KEY (class_id)    REFERENCES classes  (id) ON DELETE SET NULL,
  CONSTRAINT fk_grades_recorded_by FOREIGN KEY (recorded_by) REFERENCES users    (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Seed: default admin ───────────────────────────────────────
-- Password: 123456  (bcrypt hash)
INSERT IGNORE INTO users (name, email, password, role) VALUES (
  'ranh',
  'kealranh@school.edu',
  '$2a$12$lYVFXsOpewFcotcnAJmfkOVEcOcIxi3GnaHnwVGRuN..z4sCCUd7a', -- 123456
  'admin'
);

-- ── Seed: subjects ────────────────────────────────────────────
INSERT IGNORE INTO subjects (name, code) VALUES
  ('Mathematics',     'MATH'),
  ('English',         'ENG'),
  ('Science',         'SCI'),
  ('History',         'HIST'),
  ('Computer Science','CS'),
  ('Khmer',           'KHM'),
  ('Physical Education','PE'),
  ('Art',             'ART');