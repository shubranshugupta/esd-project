# Academic ERP: Use Case 2.5 Course TimeTable (Backend)

Spring Boot 4 · Java 21 · Spring Data JPA · MySQL 8 · Spring Security + Google OAuth2

## Setup

1. `backend/.env` (git-ignored) must contain:
   ```
   GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=xxxx
   DB_USERNAME=root
   DB_PASSWORD=your-mysql-password
   ```
   Google OAuth client: type Web application, redirect URI `http://localhost:8080/login/oauth2/code/google`.
2. Use **two different Gmail accounts** in `src/main/resources/db/insert_data.sql`:
   one in `employees` (Admin department) and one in `students`.
3. Create and load the database (drops and recreates `academic_erp`):
   ```powershell
   .\reset_db.ps1
   ```
4. Start (no Maven install needed: uses the wrapper):
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

## Database (MySQL)

Scripts in `src/main/resources/db/`, run once in this order by `reset_db.ps1` (or by hand in MySQL Workbench):

| File | Contents |
|---|---|
| `create_tables.sql` | 9 tables (no constraints) |
| `alter_tables.sql` | unique / check constraints, foreign keys, indexes |
| `insert_data.sql` | demo data |

Spring does **not** run them on start (`spring.sql.init.mode=never`), because MySQL keeps the data.
Hibernate runs with `ddl-auto=validate`: it only checks that the entities match these tables.
After editing a script, run `.\reset_db.ps1` again.

## API

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/api/me` | any | Logged-in user: email, name, role, domain |
| GET | `/api/domains` | ADMIN: all, USER: own | Domains for the dropdown |
| GET | `/api/domains/{id}/timetable` | ADMIN: any, USER: own domain | Courses + faculty + weekly slots |
| GET | `/api/courses/{id}/students` | ADMIN | Enrolled students |
| POST | `/api/logout` | any | Logout (200) |
| GET | `/oauth2/authorization/google` | public | Starts Google login |

**Roles:** email of an employee in the `Admin` department → `ADMIN`; email of a student → `USER`;
any other Google account → login rejected (`/login?error=unregistered` on the frontend).

**Errors** always come back as JSON `{status, error, message, path, timestamp}`:
400 bad/negative id · 401 not logged in · 403 wrong role / other domain · 404 unknown domain, course or endpoint · 503 database error.

## Code layout (`com.iiitb.erp`)

```
config/      SecurityConfig: URL rules, OAuth2 login, 401/403 handling, logout
security/    UserRoleResolver (email → role), ErpOidcUserService (applies role after Google login),
             CurrentUserService (who is logged in / domain check), Roles, JsonSecurityHandlers
entity/      Department, Employee, Domain, Student, Course, CourseSchedule, StudentCourse
repository/  JPA repositories (timetable fetch-join query, enrolled students query)
dto/         API response records (entities are never returned directly)
mapper/      TimetableMapper: entity → DTO, sorting of slots/courses
service/     TimetableService: business logic
controller/  TimetableController, AuthController
exception/   ResourceNotFoundException, GlobalExceptionHandler
```
