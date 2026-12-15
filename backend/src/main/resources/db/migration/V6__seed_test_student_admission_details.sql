INSERT INTO admissions (
 first_name,middle_name,last_name,date_of_birth,gender,national_id,birth_certificate_number,
 residential_address,nationality,previous_school,admission_date,academic_year,requested_class,
 guardian_name,guardian_phone,emergency_contact,medical_information,notes,status,created_at,updated_at,reviewed_by
)
SELECT 'Tendai','M.','Chirwa','2009-02-08','Male','TEST-NID-0004','TEST-BC-0004',
 '14 Example Road, Harare','Zimbabwe','Demo Secondary School','2027-01-12','2027','Form 4',
 'Munashe Chirwa','+263771000007','+263771000008','No known allergies',
 'Seeded test student admission details','ENROLLED',now(),now(),'testheadmaster'
WHERE NOT EXISTS (SELECT 1 FROM admissions WHERE national_id='TEST-NID-0004');
