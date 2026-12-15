CREATE TABLE subjects (
 id BIGSERIAL PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 code VARCHAR(30) NOT NULL UNIQUE,
 active BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE student_subjects (
 student_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subject_id BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
 PRIMARY KEY(student_id, subject_id)
);
CREATE TABLE subject_results (
 id BIGSERIAL PRIMARY KEY,
 student_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subject_id BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
 academic_year VARCHAR(20) NOT NULL,
 term VARCHAR(30) NOT NULL,
 mark NUMERIC(5,2) NOT NULL CHECK(mark >= 0 AND mark <= 100),
 published BOOLEAN NOT NULL DEFAULT FALSE,
 updated_by VARCHAR(80) NOT NULL,
 updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 UNIQUE(student_id,subject_id,academic_year,term)
);
CREATE TABLE school_settings (setting_key VARCHAR(80) PRIMARY KEY, setting_value VARCHAR(200) NOT NULL);
INSERT INTO school_settings VALUES ('pass_threshold_percent','50');
