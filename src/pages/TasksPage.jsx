import FilterBar from '../components/FilterBar.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskList from '../components/TaskList.jsx'

export default function TasksPage({
  tasks,
  stats,
  filter,
  onFilter,
  onAdd,
  onToggle,
  onDelete,
  onRetry,
  error,
  busy,
}) {
  return (
    <main className="layout">
      <section className="panel editor">
        <h2>Add a task</h2>
        <p className="panel-sub">Tasks are created and stored by the Express API.</p>
        <TaskForm onAdd={onAdd} busy={busy} />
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
          <FilterBar value={filter} onChange={onFilter} stats={stats} />
        </div>
        {error && (
          <div className="error-banner" role="alert">
            <span>Could not reach the API: {error}</span>
            <button type="button" onClick={onRetry}>Retry</button>
          </div>
        )}
        <TaskList tasks={tasks} onToggle={onToggle} onDelete={onDelete} busy={busy} />
      </section>
    </main>
  )
}
