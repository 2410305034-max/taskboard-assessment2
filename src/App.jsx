import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from './api.js'
import useHashRoute, { navigate } from './useHashRoute.js'
import SiteHeader from './components/SiteHeader.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TasksPage from './pages/TasksPage.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

const emptyStats = { total: 0, active: 0, done: 0, high: 0 }

export default function App() {
  const route = useHashRoute()
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState(emptyStats)
  const [filter, setFilter] = useState('all')
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setStatus('loading')
    setError('')
    try {
      const data = await apiRequest(`/tasks?filter=${filter}`)
      setTasks(data.tasks)
      setStats(data.stats)
      setStatus('live')
    } catch (requestError) {
      setError(requestError.message)
      setStatus('error')
    }
  }, [filter])

  useEffect(() => {
    if (!window.location.hash) navigate('dashboard')
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const mutate = async (request) => {
    setBusy(true)
    try {
      await request()
      await load()
    } catch (requestError) {
      setError(requestError.message)
      setStatus('error')
    } finally {
      setBusy(false)
    }
  }

  const addTask = (payload) => mutate(() => apiRequest('/tasks', {
    method: 'POST',
    body: JSON.stringify(payload),
  }))

  const toggleTask = (task) => mutate(() => apiRequest(`/tasks/${task.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed: !task.completed }),
  }))

  const deleteTask = (task) => mutate(() => apiRequest(`/tasks/${task.id}`, {
    method: 'DELETE',
  }))

  const statusLabel = status === 'live' ? 'Live API' : status === 'loading' ? 'Connecting…' : 'API offline'

  const pages = {
    dashboard: (
      <Dashboard
        stats={stats}
        tasks={tasks}
        busy={busy}
        onToggle={toggleTask}
      />
    ),
    tasks: (
      <TasksPage
        tasks={tasks}
        stats={stats}
        filter={filter}
        onFilter={setFilter}
        onAdd={addTask}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onRetry={load}
        error={error}
        busy={busy}
      />
    ),
    about: <About />,
    contact: <Contact />,
  }

  return (
    <div className="app-shell">
      <SiteHeader route={route} status={status} statusLabel={statusLabel} />
      {pages[route] || pages.dashboard}
      <footer className="footer">
        React + Vite + Express on Vercel <span>·</span> Assessment 2
      </footer>
    </div>
  )
}
