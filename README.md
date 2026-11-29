# TaskBoard - Full Stack Task Manager (Assessment 2)

TaskBoard is a separate full-stack project created only for Assessment 2. Assessment 1 remains untouched in `neha\assessment1`. This app lets a user add tasks, filter them, mark them complete, delete them, and see live statistics. The React frontend is deployed on Vercel at https://taskboard-a2.vercel.app and the Express REST API is deployed separately on Render at https://taskboard-backend-zum2.onrender.com.

## Tech Stack

- Frontend: React 19, Vite, HTML, CSS, JavaScript
- Backend: Node.js, Express.js, CORS
- Hosting: Vercel (React frontend), Render (Express REST API)
- Repository: separate public GitHub repository for Assessment 2

## Pages

| Route | Page | Purpose |
| --- | --- | --- |
| `#/dashboard` | Dashboard | Shows live API counts, completion progress, and recent tasks. |
| `#/tasks` | Tasks | Full task manager: add, filter, complete, reopen, and delete tasks. |
| `#/about` | About | Explains the frontend, API, and deployment split. |
| `#/contact` | Contact | Collects the GitHub, API health, and live app links for reviewers. |

Navigation uses hash routes, so no routing library is required. All pages share the same `App` state and the same Express API.

## Project Architecture

```text
taskboard-assessment2/
├── api/
│   └── index.js                  Vercel serverless entry; exports the Express app
├── backend/
│   ├── app.js                    Express routes and middleware, without listen()
│   ├── data/
│   │   └── tasks.js              Seed task data
│   ├── package.json              Backend scripts and dependencies
│   ├── package-lock.json         Backend dependency lockfile
│   └── server.js                 Local Node server; calls app.listen()
├── src/
│   ├── components/
│   │   ├── FilterBar.jsx         All / Active / Done filter chips
│   │   ├── SiteHeader.jsx        Brand, page navigation, API status badge
│   │   ├── TaskForm.jsx          Add-task form
│   │   └── TaskList.jsx          Task rows with complete and delete actions
│   ├── pages/
│   │   ├── About.jsx             About page
│   │   ├── Contact.jsx           Contact and submission links page
│   │   ├── Dashboard.jsx         Overview page with stats and recent tasks
│   │   └── TasksPage.jsx         Full task manager page
│   ├── api.js                    Fetch wrapper using VITE_API_URL
│   ├── App.jsx                   Shared state, page switching, API mutations
│   ├── main.jsx                  React root and StrictMode mount
│   ├── styles.css                Global styles and responsive layouts
│   └── useHashRoute.js           Hash router for the four pages
├── .env.example                  Local API URL template
├── .gitignore                    Files and folders ignored by Git
├── DEPLOYMENT-STEPS.txt          Deployment and submission checklist
├── index.html                    HTML shell and #root element
├── package.json                  Frontend scripts and dependencies
├── package-lock.json             Frontend dependency lockfile
├── README.md                     Project documentation
├── render.yaml                   Render Web Service config for the backend
├── vercel.json                   Routes /api/* to the serverless fallback
└── vite.config.js                Vite and React plugin configuration
```

### Request Flow

```text
Browser
  │
  │  React pages render from src/pages/
  │  src/api.js calls fetch(`${VITE_API_URL}/tasks...`)
  ▼
Render Web Service
  │  https://taskboard-backend-zum2.onrender.com
  │  render.yaml defines name, rootDir, build and start commands
  ▼
backend/server.js
  │  starts the Express app on the port Render provides
  ▼
backend/app.js
  │  REST routes: /api/health, /api/stats, /api/tasks
  ▼
In-memory tasks[]
```

Locally, `backend/server.js` starts `backend/app.js` on port `5000`, and `.env` points `src/api.js` to `http://localhost:5000/api`. In production, Vercel builds with `VITE_API_URL=https://taskboard-backend-zum2.onrender.com/api`, so all browser requests go to the Render API. `api/index.js` and `vercel.json` remain as a Vercel serverless fallback but are not the primary API host.

### What Each Area Owns

| Area | Files | Responsibility |
| --- | --- | --- |
| App shell | `index.html`, `src/main.jsx`, `src/App.jsx` | Mounts React, stores shared task state, and chooses the active page. |
| Pages | `src/pages/*.jsx` | Four screens: Dashboard, Tasks, About, and Contact. |
| Shared UI | `src/components/*.jsx` | Header, form, filter chips, and task rows reused by pages. |
| API client | `src/api.js` | One fetch helper that adds the API base URL and handles errors. |
| Routing | `src/useHashRoute.js` | Reads `#/dashboard`, `#/tasks`, `#/about`, and `#/contact`. |
| Backend app | `backend/app.js`, `backend/data/tasks.js` | Express routes, validation, statistics, and seed tasks. |
| Local server | `backend/server.js` | Starts the same Express app for development on port 5000. |
| Deployment wiring | `api/index.js`, `vercel.json` | Serves the Express app as the Vercel serverless fallback. |
| Render backend | `render.yaml`, `backend/server.js` | Defines the separate Render Web Service for the Express API. |

## Local Development

Start the backend:

```powershell
cd assessment2\backend
npm install
npm start
```

Check `http://localhost:5000/api/health`.

Start the frontend from `assessment2` in a second terminal:

```powershell
copy .env.example .env
```

Edit `.env`:

```text
VITE_API_URL=http://localhost:5000/api
```

Then:

```powershell
npm install
npm run dev
```

For a production-style local check:

```powershell
npm run build
npm run preview
```

The header badge shows `Live API` when the backend responds and `API offline` when it does not.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Service name and endpoint list |
| GET | `/api/health` | Health check with uptime and timestamp |
| GET | `/api/stats` | Total, active, done and high-priority counts |
| GET | `/api/tasks?filter=all` | Tasks filtered by `all`, `active` or `done` |
| GET | `/api/tasks/:id` | One task |
| POST | `/api/tasks` | Create task. Body: `{ "title": "Demo", "priority": "high", "dueDate": "2026-11-30" }` |
| PATCH | `/api/tasks/:id` | Update title, priority, due date or completed |
| DELETE | `/api/tasks/:id` | Delete task |

Tasks are stored in memory for this assessment, so the list resets when the Render service restarts. Connect MongoDB Atlas if persistent storage is required.

## Deployment

### GitHub

The separate public repository for Assessment 2 is https://github.com/2410305034-max/taskboard-assessment2. It is not mixed with the Assessment 1 repository.

```powershell
git clone https://github.com/2410305034-max/taskboard-assessment2.git
cd taskboard-assessment2
npm install
```

### Render (backend)

1. Create a new Web Service from `https://github.com/2410305034-max/taskboard-assessment2`.
2. Root Directory: `backend`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Health check path: `/api/health`.
6. Environment variable: `NODE_ENV=production`.
7. `render.yaml` in the repository stores the same service configuration.
8. Backend URL: https://taskboard-backend-zum2.onrender.com
9. API health check: https://taskboard-backend-zum2.onrender.com/api/health

### Vercel (frontend)

1. Import the Assessment 2 repository into Vercel.
2. Framework preset: Vite.
3. Root Directory: `./`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Environment variable: `VITE_API_URL` = `https://taskboard-backend-zum2.onrender.com/api`.
7. Vercel serves only the static React build; task data comes from Render.
8. Production URL: https://taskboard-a2.vercel.app

## Testing Checklist

- `npm run build` succeeds.
- All four hash routes open: `#/dashboard`, `#/tasks`, `#/about`, `#/contact`.
- Render `/api/health` returns JSON.
- Vercel page badge says `Live API`.
- Add, complete, reopen, filter and delete all work through the Render API.
- Browser Network tab shows requests to `taskboard-backend-zum2.onrender.com`, never to localhost.
- The frontend and https://taskboard-backend-zum2.onrender.com/api/health open without login.

## Submission Links

- Live App: https://taskboard-a2.vercel.app
- Render API Health: https://taskboard-backend-zum2.onrender.com/api/health
- GitHub Repository: https://github.com/2410305034-max/taskboard-assessment2

## Viva Points

Describe the two-tier architecture, the REST endpoints, how `VITE_API_URL` points the Vercel build to the Render backend, how `render.yaml` defines the Web Service, and how the app reports API failure instead of silently using fake data. Mention that `backend/server.js` is used locally and on Render, while `api/index.js` with `vercel.json` is kept only as a fallback.
