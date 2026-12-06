# Academic ERP: Use Case 2.5 Course TimeTable (Frontend)

React 19 · Vite · Axios (no router)

React hooks used: **only `useState` and `useEffect`**.
The logged-in user is kept in `App.jsx` and passed down as props. There is no router: `App` shows
`LoginPage` when nobody is logged in and `TimetablePage` otherwise.

## Run

```powershell
# backend first (see ../backend/README.md), then:
npm install
npm run dev          # http://localhost:5173
```

Vite proxies `/api/*` to the backend on `:8080`. The **Sign in with Google** button goes to
`http://localhost:8080/oauth2/authorization/google`. After login the backend redirects to
`http://localhost:5173/timetable`. Override the backend URL with `VITE_BACKEND_URL` (see `.env.example`).

## Screens

| Screen | When | What it shows |
|---|---|---|
| Login | not logged in | Google sign-in. Shows a message for `?error=unregistered`, `session_expired`, `login_failed`, and after logout |
| Timetable | logged in | Domain dropdown → summary (courses / classes / faculty) → weekly grid → courses & faculty table |
| Timetable with `?domain=N` | logged in | Same, with domain N selected (the URL can be edited by hand to demo 400/403/404) |
| Course modal | click a class / "View students" | Course details + enrolled students (ADMIN). A student sees the backend's 403 message |

## Code layout

```
src/
├── App.jsx                    holds the logged-in user (GET /api/me) + logout; picks Login or Timetable screen
├── api/client.js              axios instance, error → { status, message }, 401 → back to login
├── api/timetableApi.js        one function per backend endpoint
├── components/
│   ├── Navbar.jsx             name, email, role badge, logout
│   ├── DomainSelect.jsx       dropdown (locked for students)
│   ├── TimetableGrid.jsx      days × time grid, clash highlight
│   ├── CourseList.jsx         courses, faculty, slots, "not scheduled" tag
│   ├── EnrolledStudentsModal.jsx
│   └── StatusMessage.jsx      Loading / EmptyState / ErrorBanner
├── pages/LoginPage.jsx, TimetablePage.jsx
└── utils/timetable.js         grid building, day/time formatting, course colours
```

## Demo checklist (UI)

| Flow | How |
|---|---|
| Admin normal flow | Log in as admin → pick **M.Tech CSE 2024** → click **CS501** → student list |
| Student normal flow | Log in as student → dropdown locked to own domain → grid + faculty |
| Empty domain | Admin → **M.Sc DT 2024** → "No courses for this domain" |
| Course without students | Admin → M.Tech CSE → **CS504** → "No students enrolled" |
| 403 other domain | Student → open `http://localhost:5173/?domain=2` |
| 403 student list | Student → click any class |
| 404 | Admin → `http://localhost:5173/?domain=999` |
| 400 | Admin → `http://localhost:5173/?domain=abc` or `?domain=-1` |
| Unregistered account | Log in with a Google account not in the DB → error on login page |
| Backend down | Stop the backend and refresh → "Cannot reach the server" |
