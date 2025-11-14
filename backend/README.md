# Canara CIE Backend (Spring Boot + MongoDB)

This is a generated backend scaffold for the `canara-cie-pulse` frontend you provided.
It uses Spring Boot (Java 17) and MongoDB.

## Features included
- User registration & login (JWT)
- Basic User CRUD
- Course CRUD
- MongoDB configuration
- Simple security configuration

## Run locally
1. Install Java 17 and Maven.
2. Ensure MongoDB is running on localhost:27017 or change `src/main/resources/application.properties`.
3. Build and run:
```bash
mvn -f pom.xml clean package
java -jar target/cie-backend-0.0.1-SNAPSHOT.jar
```
4. Endpoints:
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/users
- CRUD /api/courses

## Docker (optional)
A Dockerfile is included. Build and run after editing `application.properties` or providing env vars.


## Added features
- JWT request filter and role-based access (ROLE_ADMIN, ROLE_TEACHER, ROLE_STUDENT).
- Attendance and CIE record models + CRUD endpoints.
- Image upload endpoint with Cloudinary integration (configure CLOUDINARY_URL).
- Sample data loader seeds admin/teacher/student, courses, attendance, CIE records on first run.
- Postman collection included: `postman_collection.json`.

## Quick notes
- To enable Cloudinary uploads set environment variable `CLOUDINARY_URL` (e.g. `cloudinary://api_key:api_secret@cloud_name`) or set `cloudinary.url` in `application.properties`.
- Seed credentials (created by SampleDataLoader):
  - admin@example.com / admin123
  - rao@example.com / teacher123
  - student@example.com / student123


## Added integrations and tooling

### Role-based method security
Controllers are annotated with `@PreAuthorize` to restrict actions to ADMIN/TEACHER/STUDENT as appropriate.
Make sure to create users with correct roles.

### Email verification & password reset (dev-friendly)
- On signup the app returns a verification token in the response (for development). In production configure SMTP in `application.properties` (`spring.mail.*`) and adapt AuthService to send actual emails.
- Use `/api/auth/verify?token=...` to verify the account.
- Use `/api/auth/forgot-password?email=...` to generate a reset token (returned in response) and `/api/auth/reset-password?token=...&newPassword=...` to reset.

### Docker Compose
A `docker-compose.yml` is included. To run locally:
```bash
# build the jar first
mvn -f pom.xml clean package -DskipTests
docker compose up --build
```
This starts MongoDB and the backend. The backend will be reachable at `http://localhost:8080`.

### Postman
- `postman_collection.json` and `postman_environment.json` are provided.
- Import them into Postman and set environment variables (token, ids) after creating resources.

