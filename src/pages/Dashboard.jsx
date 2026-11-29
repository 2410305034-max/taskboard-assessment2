import { navigate } from '../useHashRoute.js'

export default function Dashboard({ stats, tasks, busy, onToggle }) {
  const completion = stats.total ? Math.round((stats.done / stats.total) * 100) : 0

  return (
    <main className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Your workspace at a glance</h2>
          <p className="intro-copy">Live counts come from the Express API. Jump into the task manager to add, complete, or remove tasks.</p>
        </div>
        <button className="primary-btn compact" type="button" onClick={() => navigate('tasks')}>Open task manager</button>
      </section>

      <section className="panel dashboard-panel">
        <div className="dashboard-head">
          <h3>Completion</h3>
          <span>{completion}% complete</span>
        </div>
        <div className="progress-track" aria-label={`${completion}% of tasks complete`}>
          <div className="progress-fill" style={{ width: `${completion}%` }} />
        </div>
        <div className="stats-grid dashboard-stats">
          <div className="stat"><strong>{stats.total}</strong><span>Total tasks</span></div>
          <div className="stat"><strong>{stats.active}</strong><span>Active</span></div>
          <div className="stat"><strong>{stats.done}</strong><span>Done</span></div>
          <div className="stat"><strong>{stats.high}</strong><span>High priority</span></div>
        </div>
      </section>

      <section className="panel">
        <div className="dashboard-head">
          <h3>Recent tasks</h3>
          <button className="text-btn" type="button" onClick={() => navigate('tasks')}>View all</button>
        </div>
        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks in this view</h3>
            <p>Open the task manager to add one.</p>
          </div>
        ) : (
          <ul className="recent-list">
            {tasks.slice(0, 4).map((task) => (
              <li className={`task-item ${task.completed ? 'is-done' : ''}`} key={task.id}>
                <button
                  type="button"
                  className={`check-btn ${task.completed ? 'is-checked' : ''}`}
                  onClick={() => onToggle(task)}
                  disabled={busy}
                  aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
                >
                  {task.completed ? '✓' : ''}
                </button>
                <div className="task-body">
                  <p className="task-title">{task.title}</p>
                  <div className="task-meta">
                    <span className={`pill ${task.priority}`}>{task.priority}</span>
                    <span>{task.completed ? 'Completed' : 'In progress'}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
