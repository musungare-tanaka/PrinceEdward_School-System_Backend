# School Management API

Java 21 / Spring Boot 3 backend prototype using PostgreSQL, Flyway, BCrypt, JWT, validation, Actuator and OpenAPI. Implemented modules are authentication, administrator bootstrap, profile lookup and admission application registration/review. Student enrolment and the remaining student, academic, attendance, reporting, timetable and dashboard workflows remain unimplemented, so this is a working prototype slice rather than the complete system described in the brief.

## Local run

Create PostgreSQL role/database:

```sql
CREATE USER school_app WITH PASSWORD 'use-a-strong-secret';
CREATE DATABASE school_management OWNER school_app;
```

Set environment variables from `.env.example`, then run `mvn spring-boot:run`. Set a JWT secret at least 32 bytes long and unique administrator credentials. Flyway runs on startup. Health is `/actuator/health`; Swagger is `/swagger-ui/index.html`.

## VPS deployment

Run PostgreSQL independently on the VPS. Bind it to loopback/private network only, allow the Docker bridge subnet in `pg_hba.conf`, and do not expose 5432 publicly. Set `DB_HOST=host.docker.internal`.

```sh
docker build -t school-management-api .
docker run -d --name school-management-api --restart unless-stopped --env-file .env --add-host=host.docker.internal:host-gateway -p 127.0.0.1:8080:8080 school-management-api
docker logs -f school-management-api
docker restart school-management-api
```

Rebuild and replace the container to update. Migrations run on startup. Check `curl http://127.0.0.1:8080/actuator/health`. Use a reverse proxy with TLS for public traffic. Set `SPRING_PROFILES_ACTIVE=prod` to disable Swagger by default.

## API

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `POST /api/v1/admissions`
- `GET /api/v1/admissions[?status=PENDING]`
- `GET /api/v1/admissions/{id}`
- `PUT /api/v1/admissions/{id}` (pending only)
- `PATCH /api/v1/admissions/{id}/approve`
- `PATCH /api/v1/admissions/{id}/reject`
- `PATCH /api/v1/admissions/{id}/cancel`
- `GET /actuator/health`

## ER diagram

```mermaid
erDiagram
  USERS {
    bigint id PK
    varchar username UK
    varchar email UK
    varchar password_hash
    varchar role
    varchar account_status
  }
```

`mvn test` runs the JWT unit test. Full PostgreSQL, HTTP, Docker and school workflow integration verification has not been run. Refresh tokens are currently held in process memory (hashed keys); use a persistent token table before horizontal scaling or production use. Password reset, password change, user administration and refresh token expiry enforcement are also not yet implemented.
