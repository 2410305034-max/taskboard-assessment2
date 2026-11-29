# TaskBoard - Full Stack Task Manager (Assessment 2)

TaskBoard is a separate full-stack project created only for Assessment 2. Assessment 1 remains untouched in `neha\assessment1`. This app lets a user add tasks, filter them, mark them complete, delete them, and see live statistics. The React frontend and Express API are deployed together on Vercel at https://taskboard-a2.vercel.app.

## Tech Stack

- Frontend: React 19, Vite, HTML, CSS, JavaScript
- Backend: Node.js, Express.js, CORS
- Hosting: Vercel (frontend and serverless API)
- Repository: separate public GitHub repository for Assessment 2

## Pages

| Route | Page | Purpose |
| --- | --- | --- |
| `#/dashboard` | Dashboard | Shows live API counts, completion progress, and recent tasks. |
| `#/tasks` | Tasks | Full task manager: add, filter, complete, reopen, and delete tasks. |
| `#/about` | About | Explains the frontend, API, and deployment split. |
| `#/contact` | Contact | Collects the GitHub, API health, and live app links for reviewers. |

Navigation uses hash routes, so no routing library is required. All pages share the same `App` state and the same Express API.

## Folder

```text
assessment2
  api/
    index.js            Serverless entry used by Vercel
  backend/
    app.js              Express app without listen()
    data/tasks.js       Seed tasks
    package.json        Backend dependencies and start script
    server.js           Local Node server
  src/
    api.js              Fetch helper using VITE_API_URL
    components/         SiteHeader, TaskForm, FilterBar, TaskList
    pages/              Dashboard, TasksPage, About, Contact
    useHashRoute.js     Hash-based page routing
    App.jsx
    styles.css
  .env.example
  README.md
  DEPLOYMENT-STEPS.txt
  vercel.json           Routes /api/* to the serverless function
```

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

### Vercel (frontend + API)

1. Import the Assessment 2 repository into Vercel.
2. Framework preset: Vite.
3. Root Directory: `./`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Environment variable: `VITE_API_URL` = `/api` so browser requests stay on the same origin.
7. `vercel.json` rewrites `/api/(.*)` to the serverless function `api/index.js`.
8. `api/index.js` exports the Express app from `backend/app.js`; `backend/server.js` remains the local Node server.
9. Production URL: https://taskboard-a2.vercel.app
10. API health check: https://taskboard-a2.vercel.app/api/health

## Testing Checklist

- `npm run build` succeeds.
- All four hash routes open: `#/dashboard`, `#/tasks`, `#/about`, `#/contact`.
- `/api/health` returns JSON.
- Vercel page badge says `Live API`.
- Add, complete, reopen, filter and delete all work through the API.
- Browser Network tab shows requests to the same-origin `/api` path, never to localhost.
- The frontend and `https://taskboard-a2.vercel.app/api/health` open without login.

## Submission Links

- Live App: https://taskboard-a2.vercel.app
- Live API Health: https://taskboard-a2.vercel.app/api/health
- GitHub Repository: https://github.com/2410305034-max/taskboard-assessment2

## Viva Points

Describe the two-tier architecture, the REST endpoints, how `VITE_API_URL=/api` keeps browser requests on the same Vercel origin, how `vercel.json` routes `/api/*` to the Express serverless function, and how the app reports API failure instead of silently using fake data. Mention that `backend/server.js` is used for local development while `api/index.js` reuses `backend/app.js` on Vercel.
