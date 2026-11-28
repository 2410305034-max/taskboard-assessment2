export default function TaskList({ tasks, onToggle, onDelete, busy }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>Nothing here yet</h3>
        <p>Add a task or switch the filter to see more.</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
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
              {task.dueDate && <span>Due {task.dueDate}</span>}
              <span>{task.completed ? 'Completed' : 'In progress'}</span>
            </div>
          </div>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(task)}
            disabled={busy}
            aria-label={`Delete ${task.title}`}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  )
}
