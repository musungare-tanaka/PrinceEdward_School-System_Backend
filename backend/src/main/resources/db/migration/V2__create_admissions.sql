CREATE TABLE admissions (
 id BIGSERIAL PRIMARY KEY,
 first_name VARCHAR(100) NOT NULL,
 middle_name VARCHAR(100),
 last_name VARCHAR(100) NOT NULL,
 date_of_birth DATE NOT NULL,
 gender VARCHAR(30),
 national_id VARCHAR(100) UNIQUE,
 birth_certificate_number VARCHAR(100),
 residential_address VARCHAR(500), nationality VARCHAR(80), previous_school VARCHAR(200),
 admission_date DATE NOT NULL,
 academic_year VARCHAR(20) NOT NULL,
 requested_class VARCHAR(100) NOT NULL,
 guardian_name VARCHAR(200), guardian_phone VARCHAR(50), emergency_contact VARCHAR(50),
 medical_information VARCHAR(2000), notes VARCHAR(2000),
 status VARCHAR(30) NOT NULL CHECK (status IN ('PENDING','APPROVED','REJECTED','ENROLLED','CANCELLED')),
 created_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL, reviewed_by VARCHAR(80)
);
CREATE INDEX idx_admissions_status ON admissions(status);
