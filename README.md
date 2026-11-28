# TaskBoard - Full Stack Task Manager (Assessment 2)

TaskBoard is a separate full-stack project created only for Assessment 2. Assessment 1 remains untouched in `neha\assessment1`. This app lets a user add tasks, filter them, mark them complete, delete them, and see live statistics. All data comes from an Express API deployed on Render; the React frontend is deployed on Vercel.

## Tech Stack

- Frontend: React 19, Vite, HTML, CSS, JavaScript
- Backend: Node.js, Express.js, CORS
- Hosting: Vercel (frontend), Render (backend)
- Repository: separate public GitHub repository for Assessment 2

## Folder

```text
assessment2
  backend/
    data/tasks.js      Seed tasks
    package.json       Backend dependencies and start script
    server.js          Express API
  src/
    api.js             Fetch helper using VITE_API_URL
    components/        TaskForm, FilterBar, TaskList
    App.jsx
    styles.css
  .env.example
  README.md
  DEPLOYMENT-STEPS.txt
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

Create a **new public repository** for Assessment 2, for example `taskboard-assessment2`. Do not mix it with the Assessment 1 repository.

```powershell
cd assessment2
git init
git add .
git commit -m "Add TaskBoard full stack app for assessment 2"
git branch -M main
git remote add origin https://github.com/<owner>/<repository>.git
git push -u origin main
```

### Render (backend)

1. New Web Service → connect the Assessment 2 repository.
2. Root Directory: `backend`.
3. Runtime: Node.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Render injects `PORT`; `server.js` uses `process.env.PORT || 5000`.
7. Deploy and copy the URL, e.g. `https://taskboard-backend.onrender.com`.
8. Verify `https://taskboard-backend.onrender.com/api/health`.

### Vercel (frontend)

1. Import the Assessment 2 repository.
2. Framework preset: Vite.
3. Root Directory: `./`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add environment variable `VITE_API_URL` = `https://taskboard-backend.onrender.com/api`.
7. Redeploy after adding the variable. Vite embeds it at build time.
8. Copy the Vercel URL.

## Testing Checklist

- `npm run build` succeeds.
- `/api/health` returns JSON.
- Vercel page badge says `Live API`.
- Add, complete, reopen, filter and delete all work through the API.
- Browser Network tab shows requests to the Render URL, never to localhost.
- Both links open without login.

## Submission Links

- Vercel Frontend Link: `PASTE_VERCEL_URL_HERE`
- Render Backend Link: `PASTE_RENDER_URL_HERE`
- GitHub Repository Link: `PASTE_PUBLIC_GITHUB_URL_HERE`

## Viva Points

Describe the two-tier architecture, the REST endpoints, how `VITE_API_URL` is injected at build time, how CORS allows the Vercel origin to call Render, and how the app reports API failure instead of silently using fake data. Mention that Render free services sleep and wake on first request.
