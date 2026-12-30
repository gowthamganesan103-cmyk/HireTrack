# HireTrack – Spring Boot Backend

Complete REST API backend for **HireTrack – Recruitment Management Platform**.

## Tech Stack
- Java 17
- Spring Boot 3.2.5
- Spring Web, Spring Data JPA, Spring Security, Validation
- MySQL 8+
- JWT (`jjwt` 0.12.5) with BCrypt password hashing
- Swagger / OpenAPI 3 (`springdoc-openapi`)

## Prerequisites
- Java 17
- Maven 3.8+
- MySQL 8+ running locally (database `hiretrack` is auto-created if missing)

## Environment Variables
Configure these in your environment (MySQL credentials have local defaults; `JWT_SECRET` is required):
- `DB_URL` (default: `jdbc:mysql://localhost:3306/hiretrack?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`)
- `DB_USERNAME` (default: `root`)
- `DB_PASSWORD` (default: `root`)
- `JWT_SECRET` (**required**; unique secret of at least 32 UTF-8 bytes)
- `JWT_EXPIRATION_MS` (default: `86400000`)
- `CORS_ALLOWED_ORIGINS` (default: `http://localhost:5173`)

## Run Backend & Tests
```bash
cd backend
mvn test             # Run JUnit 5 unit tests (29 tests)
mvn package          # Build runnable JAR
JWT_SECRET="replace-with-a-unique-32-plus-byte-secret" mvn spring-boot:run
```
- API base URL: `http://localhost:8080/api`
- Health check: `GET http://localhost:8080/api/health` *(public)*
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/api-docs`

## Security Notes
- Self-registration (`POST /api/auth/register`) always assigns `Role.CANDIDATE`.
- Only `GET /api/health`, `GET /api/jobs/**`, Swagger, and `POST /api/auth/{register,login,logout}` are public.
- Candidate, application, interview, dashboard, report, and `/api/auth/me` endpoints require a valid Bearer JWT and role checks.
- Resume uploads validate file extension (`.pdf`, `.doc`, `.docx`), size (≤ 5 MB), and sanitize filenames against path traversal.

## Sample Seeded Accounts
Automatically created on first startup (`DataInitializer`):
| Role | Email | Password |
|---|---|---|
| ADMIN | `admin@hiretrack.com` | `Admin@123` |
| RECRUITER | `recruiter@hiretrack.com` | `Recruiter@123` |
| CANDIDATE | `jordan.lee@example.com` | `Candidate@123` |

## Main REST Endpoints (Postman Testing)

### Auth (`/api/auth`)
- `POST /api/auth/register` – Register a new user
- `POST /api/auth/login` – Login and copy `data.token` as Bearer Token
- `POST /api/auth/logout` – Logout
- `GET /api/auth/me` – Current user profile (requires Bearer token)

### Jobs (`/api/jobs`)
- `GET /api/jobs?search=&department=&location=&status=&page=0&size=10`
- `GET /api/jobs/{id}`
- `POST /api/jobs` *(ADMIN / RECRUITER)*
- `PUT /api/jobs/{id}` *(ADMIN / RECRUITER)*
- `PATCH /api/jobs/{id}/status?status=ACTIVE|IN_REVIEW|CLOSED|DRAFT` *(ADMIN / RECRUITER)*
- `DELETE /api/jobs/{id}` *(ADMIN / RECRUITER)*

### Candidates (`/api/candidates`)
- `GET /api/candidates?search=&page=0&size=10`
- `GET /api/candidates/{id}`
- `POST /api/candidates` *(ADMIN / RECRUITER)*
- `PUT /api/candidates/{id}` *(ADMIN / RECRUITER)*
- `POST /api/candidates/{id}/resume` (`multipart/form-data`, field: `file`) *(ADMIN / RECRUITER)*
- `DELETE /api/candidates/{id}` *(ADMIN / RECRUITER)*

### Applications (`/api/applications`)
- `POST /api/applications` *(ADMIN / RECRUITER / CANDIDATE)* – Prevents duplicate applications
- `GET /api/applications`
- `GET /api/applications/job/{jobId}`
- `GET /api/applications/candidate/{candidateId}`
- `PATCH /api/applications/{id}/status` *(ADMIN / RECRUITER)*

### Interviews (`/api/interviews`)
- `GET /api/interviews`
- `GET /api/interviews/upcoming`
- `POST /api/interviews` *(ADMIN / RECRUITER)*
- `PUT /api/interviews/{id}` *(ADMIN / RECRUITER)*
- `PATCH /api/interviews/{id}/cancel` *(ADMIN / RECRUITER)*
- `POST /api/interviews/{id}/feedback` *(ADMIN / RECRUITER)*

### Dashboard & Reports
- `GET /api/dashboard`
- `GET /api/reports/applications`
- `GET /api/reports/jobs`
- `GET /api/reports/pipeline`
- `GET /api/reports/interviews`
- `GET /api/reports/outcomes`
