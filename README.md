# Academic ERP: Use Case 2.5 Course TimeTable

CSE513B Enterprise Software Development mini project.

> **Use case 2.5:** Display the timetable of the selected domain (M.Tech CSE, iM.Tech ECE, etc.). Also display the faculty associated with every course. On selection of a particular course, display the list of enrolled students.

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite 7. Only the `useState` and `useEffect` hooks, no router, `fetch` for API calls |
| Backend | Spring Boot 4.2, Java 21, Spring Data JPA (Hibernate), Bean Validation |
| Security | Spring Security, Google OAuth2 login (OIDC), role-based access (Admin / User) |
| Database | MySQL 8 |

---

## Features

- **Domain timetable:** pick a domain and see a weekly grid (days × time slots) with room, building and faculty for every class. Clashing classes are highlighted.
- **Courses and faculty:** a table of every course in the domain with credits, faculty and slots. Courses without a schedule are tagged.
- **Enrolled students:** click a course to see its enrolled students (Admin only).
- **Google login with RBAC:**

  | Role | Who | Can do |
  |---|---|---|
  | `ADMIN` | Employee in the **Admin** department | View any domain and the enrolled students of any course |
  | `USER` | Student | View the timetable of **their own domain** only |
  | rejected | Any other Google account | Cannot log in ("not registered in the ERP") |

- **Error handling:** every expected error returns JSON `{status, error, message, path, timestamp}` with the right code (400, 401, 403, 404, 405, 503) instead of a 500. The UI shows the message, with a Retry button where retrying makes sense.

---

## Project structure

```
mini_proj/
├── backend/                      Spring Boot REST API
│   ├── src/main/java/com/iiitb/erp/
│   │   ├── config/               SecurityConfig
│   │   ├── security/             email → role mapping, current user, 401/403 JSON handlers
│   │   ├── entity/               JPA entities
│   │   ├── repository/           Spring Data repositories and queries
│   │   ├── dto/                  API response records
│   │   ├── mapper/               entity → DTO
│   │   ├── service/              business logic
│   │   ├── controller/           REST endpoints
│   │   └── exception/            GlobalExceptionHandler
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── db/                   create_tables.sql, alter_tables.sql, insert_data.sql
│   ├── reset_db.ps1              recreates the MySQL database from the scripts
│   └── README.md
├── frontend/                     React + Vite app
│   ├── src/
│   │   ├── App.jsx               logged-in user, login vs timetable screen
│   │   ├── api/                  fetch wrapper + one function per endpoint
│   │   ├── pages/                LoginPage, TimetablePage
│   │   ├── components/           Navbar, DomainSelect, TimetableGrid, CourseList, EnrolledStudentsModal, StatusMessage
│   │   └── utils/timetable.js    grid building and formatting
│   └── README.md
└── README.md
```

---

## Prerequisites

- **Java 21** (Maven itself is not needed, the project uses the Maven wrapper)
- **Node.js 20+** and npm
- **MySQL 8.0.16+** running on `localhost:3306`
- A **Google Cloud OAuth client** and **two different Gmail accounts** (one Admin, one student)

---

## Setup and run

### 1. Google OAuth client (one-time)

In the [Google Cloud Console](https://console.cloud.google.com):

1. **APIs & Services → OAuth consent screen:** choose External and add both Gmail accounts as **Test users**.
2. **Credentials → Create OAuth client ID → Web application:**
   - Authorized JavaScript origin: `http://localhost:5173`
   - Authorized redirect URI: `http://localhost:8080/login/oauth2/code/google`
3. Copy the client ID and client secret.

### 2. Backend secrets

Create `backend/.env`. It is git-ignored, so never commit it:

```properties
GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxx
DB_USERNAME=root
DB_PASSWORD=your-mysql-password
```

### 3. Demo accounts

In `backend/src/main/resources/db/insert_data.sql`, put your two Gmail addresses:

- the **Admin** account in `employees`, in department 1 (`Admin`)
- the **student** account in `students`

Use two **different** emails. If the same email is both an Admin employee and a student, it always logs in as Admin.

### 4. Database

```powershell
cd backend
powershell -ExecutionPolicy Bypass -File .\reset_db.ps1
```

This drops and recreates the `academic_erp` database, then runs `create_tables.sql` → `alter_tables.sql` → `insert_data.sql`. Run it again after editing any script.

### 5. Backend (port 8080)

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### 6. Frontend (port 5173)

```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** and click **Sign in with Google**. Vite forwards `/api/*` to the backend, so no CORS setup is needed.

---

## API

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/oauth2/authorization/google` | public | Starts Google login |
| GET | `/api/me` | any logged-in | Email, name, role and domain of the current user |
| GET | `/api/domains` | ADMIN: all, USER: own | Domains for the dropdown |
| GET | `/api/domains/{id}/timetable` | ADMIN: any, USER: own domain | Courses, faculty and weekly slots |
| GET | `/api/courses/{id}/students` | ADMIN | Enrolled students of a course |
| POST | `/api/logout` | any logged-in | Ends the session |

---

## Database

Nine tables taken from the project UML: `departments`, `employees`, `domains`, `students`, `courses`, `course_domain`, `course_schedule`, `faculty_courses`, `student_courses`.

| Script | Contents |
|---|---|
| `create_tables.sql` | Tables only, no constraints |
| `alter_tables.sql` | Unique and check constraints, foreign keys, indexes |
| `insert_data.sql` | Demo data |

Hibernate runs with `ddl-auto=validate`: it only checks that the entities match these tables and never changes the schema.

---

## Demo walkthrough

| Flow | Steps | Expected |
|---|---|---|
| Admin, normal flow | Log in as Admin → pick **M.Tech CSE 2024** → click **CS501** | Timetable grid with faculty, then the enrolled-students list |
| Student, normal flow | Log in as the student | Dropdown locked to own domain, timetable shown |
| Domain without courses | Admin → **M.Sc DT 2024** | "No courses for this domain" |
| Course without students | Admin → **CS504** | "No students enrolled" |
| Other domain as student | Student → `http://localhost:5173/?domain=2` | 403 message |
| Student list as student | Student → click any class | 403 message |
| Unknown domain | Admin → `?domain=999` | 404 message |
| Bad domain id | Admin → `?domain=abc` or `?domain=-1` | 400 message |
| Unregistered account | Log in with a Google account not in the database | "Not registered in the ERP" on the login page |
| Not logged in | Open `http://localhost:8080/api/domains` in a private window | 401 JSON |

See [backend/README.md](backend/README.md) and [frontend/README.md](frontend/README.md) for more detail on each part.
