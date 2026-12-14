CREATE TABLE users (
 id BIGSERIAL PRIMARY KEY,
 first_name VARCHAR(100) NOT NULL,
 last_name VARCHAR(100) NOT NULL,
 email VARCHAR(254) NOT NULL UNIQUE,
 username VARCHAR(80) NOT NULL UNIQUE,
 password_hash VARCHAR(100) NOT NULL,
 phone_number VARCHAR(40),
 role VARCHAR(30) NOT NULL CHECK (role IN ('ADMIN','HEADMASTER','TEACHER','RECEPTIONIST','STUDENT')),
 account_status VARCHAR(30) NOT NULL CHECK (account_status IN ('ACTIVE','INACTIVE','SUSPENDED','LOCKED')),
 last_login_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL,
 updated_at TIMESTAMPTZ NOT NULL,
 created_by VARCHAR(100), updated_by VARCHAR(100)
);
CREATE INDEX idx_users_role_status ON users(role,account_status);
