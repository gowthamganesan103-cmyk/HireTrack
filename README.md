# HireTrack

HireTrack is a full-stack recruitment management platform with a **React + Vite + Tailwind CSS v4** frontend and a **Spring Boot 3 + Spring Security (JWT) + MySQL** REST API backend.

## Key Features

### Frontend (React 19, Vite, Tailwind CSS v4, React Router 7)
- Public landing page, Features, About, and Contact pages with accessible mobile navigation
- Simulated login and registration flows with validation, password visibility toggle, and confirmation
- Recruiter workspace dashboard with live metrics, hiring pipeline meters, upcoming interviews, and activity feed
- Job listings with search, status filtering, creation, editing, close/reopen lifecycle, and dedicated job details view (`/jobs/:jobId`)
- Candidate application management with stage updates, history timeline, and interview scheduling
- Interview outcomes, notes, cancellation, and calendar view
- Reports & Analytics page (`/reports`) with pipeline breakdown, job-wise applicant table, and formula-safe CSV export
- Profile settings page (`/profile`) with validation and session storage helpers
- API client (`src/api/api.js`) with JWT header attachment, 401 session cleanup, health check, and error normalization
- Reusable Tailwind v4 design system in `src/components/ui`

### Backend (`backend/` — Java 17, Spring Boot 3.2.5, MySQL, JWT, OpenAPI)
- Public `GET /api/health` endpoint and Swagger/OpenAPI docs
- Stateless JWT authentication with required ≥ 32-byte `JWT_SECRET`
- Least-privilege registration (`Role.CANDIDATE`) and profile update (`PUT /api/auth/me`)
- Role-based access control protecting candidate PII, applications, interviews, dashboard, and reports
- Safe resume upload validation (`.pdf`, `.doc`, `.docx`, ≤ 5 MB, path-traversal sanitization)
- Bounded pagination on jobs and candidates listings
- Sanitized error responses with HTTP 409 conflict and HTTP 413 upload-size handling
- 29 JUnit 5 unit tests covering security, exception handling, controllers, DTO validation, and services

## Getting started

### Frontend
Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

```sh
npm test          # Run Vitest suite
npm run test:watch
npm run build     # Create production build
npm run lint      # Run oxlint
```

### Backend
Requires Java 17+, Maven 3.8+, and MySQL 8+ (for running the server).

```sh
cd backend
mvn test
mvn package
JWT_SECRET="replace-with-a-unique-32-plus-byte-secret" mvn spring-boot:run
```

See [backend/README.md](backend/README.md) for environment variables and REST API documentation.

## Repository layout

```text
src/
  api/                Axios API client and error helpers
  components/layout/  Shared application and public shells
  components/ui/      Reusable design-system components
  context/            Session job, application, and interview state
  data/               Sample data
  hooks/              Shared application hooks
  pages/              Route-level screens (Dashboard, Jobs, JobDetails, Candidates, Interviews, Reports, Profile)
  routes/             React Router configuration
  styles/             Tailwind v4 design tokens and typography
  test/               Vitest + React Testing Library tests
  utils/              CSV export, auth session, validation, and application helpers
backend/
  src/main/java/      Spring Boot 3 REST API
  src/test/java/      JUnit 5 unit tests
```
