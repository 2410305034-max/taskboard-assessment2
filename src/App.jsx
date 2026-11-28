import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from './api.js'
import TaskForm from './components/TaskForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskList from './components/TaskList.jsx'

const emptyStats = { total: 0, active: 0, done: 0, high: 0 }

export default function App() {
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

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="brand">
          <span className="logo">TF</span>
          <div>
            <h1>TaskBoard</h1>
            <p>Full stack task manager</p>
          </div>
        </div>
        <span className={`status ${status}`}><span className="dot" />{statusLabel}</span>
      </header>

      <main className="layout">
        <section className="panel editor">
          <h2>Add a task</h2>
          <p className="panel-sub">Tasks are created and stored by the Express API.</p>
          <TaskForm onAdd={addTask} busy={busy} />
          <div className="stats-grid">
            <div className="stat"><strong>{stats.total}</strong><span>Total</span></div>
            <div className="stat"><strong>{stats.active}</strong><span>Active</span></div>
            <div className="stat"><strong>{stats.done}</strong><span>Done</span></div>
            <div className="stat"><strong>{stats.high}</strong><span>High priority</span></div>
          </div>
        </section>

        <section className="panel board">
          <div className="board-head">
            <div>
              <h2>Your tasks</h2>
              <p className="panel-sub">Toggle or delete any task to update the API.</p>
            </div>
            <FilterBar value={filter} onChange={setFilter} stats={stats} />
          </div>
          {error && (
            <div className="error-banner" role="alert">
              <span>Could not reach the API: {error}</span>
              <button type="button" onClick={load}>Retry</button>
            </div>
          )}
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} busy={busy} />
        </section>
      </main>

      <footer className="footer">
        React + Vite on Vercel <span>·</span> Express on Render <span>·</span> Assessment 2
      </footer>
    </div>
  )
}
