INSERT INTO subjects(name,code,active) VALUES
 ('Mathematics','MATH',TRUE),
 ('English Language','ENG',TRUE),
 ('Shona','SHONA',TRUE),
 ('Combined Science','SCI',TRUE),
 ('Heritage Studies','HERITAGE',TRUE),
 ('Geography','GEO',TRUE),
 ('History','HIST',TRUE),
 ('Biology','BIO',TRUE),
 ('Chemistry','CHEM',TRUE),
 ('Physics','PHYS',TRUE),
 ('Agriculture','AGRIC',TRUE),
 ('Commerce','COMM',TRUE),
 ('Principles of Accounting','ACCOUNTS',TRUE),
 ('Computer Science','COMPSCI',TRUE),
 ('Family and Religious Studies','FRS',TRUE)
ON CONFLICT(code) DO NOTHING;
INSERT INTO teacher_subjects(teacher_id,subject_id)
SELECT u.id,s.id FROM users u CROSS JOIN subjects s
WHERE u.username='testteacher' AND s.code='MATH'
ON CONFLICT DO NOTHING;
