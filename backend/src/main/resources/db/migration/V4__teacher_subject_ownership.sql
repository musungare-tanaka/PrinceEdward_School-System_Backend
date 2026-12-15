CREATE TABLE teacher_subjects (
 teacher_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subject_id BIGINT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
 PRIMARY KEY(teacher_id,subject_id)
);
