# EduManage — School Management System

A modern, fully responsive React frontend for managing school operations including students, teachers, classes, attendance, and grades.

---

## Tech Stack

| Tool             | Purpose                          |
|------------------|----------------------------------|
| React 18         | UI framework                     |
| React Router v6  | Client-side routing              |
| Axios            | HTTP client                      |
| Recharts         | Dashboard charts                 |
| Lucide React     | Icon library                     |
| Vite             | Build tool & dev server          |

---

## Project Structure

```
frontend/
├── src/
│   ├── api/            # Axios instance + all API modules
│   ├── components/
│   │   ├── styles.jsx  # Global CSS design tokens
│   │   └── layout/     # Header, Footer, Sidebar
│   ├── context/        # AuthContext (login/logout/state)
│   ├── pages/          # One file per route/page
│   ├── App.jsx         # Router + layout wiring
│   └── main.jsx        # React entry point
├── config.js           # App-wide configuration
├── index.html          # HTML shell
└── package.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Environment Variables

Create a `.env` file in the `frontend/` root:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

---

## Pages

| Route         | Page              | Auth Required |
|---------------|-------------------|---------------|
| `/`           | Home (landing)    | No            |
| `/login`      | Login             | No            |
| `/register`   | Register          | No            |
| `/dashboard`  | Dashboard         | Yes           |
| `/students`   | Students          | Yes           |
| `/teachers`   | Teachers          | Yes           |
| `/classes`    | Classes           | Yes           |
| `/attendance` | Attendance        | Yes           |
| `/grades`     | Grades            | Yes           |

---

## Responsive Breakpoints

| Breakpoint | Behavior                                         |
|------------|--------------------------------------------------|
| Desktop    | Full sidebar + header + content area             |
| Tablet     | Sidebar collapses to icon-only mode              |
| Mobile     | Sidebar hidden, hamburger menu in header         |

---

## Authentication Flow

- Token stored in `localStorage` under key `school_mgmt_token`
- `AuthContext` wraps the app and provides `login`, `logout`, `register`
- Protected routes redirect to `/login` if unauthenticated
- Public routes (login/register) redirect to `/dashboard` if already authenticated

---

## Design System

All tokens are CSS custom properties in `src/components/styles.jsx`:

- `--color-primary` · `--color-success` · `--color-danger` · `--color-warning`
- `--font-display` (Sora) · `--font-body` (DM Sans)
- `--sidebar-width` · `--header-height`
- Utility classes: `.card`, `.btn`, `.btn-primary`, `.badge`, `.input`, `.table-wrap`
