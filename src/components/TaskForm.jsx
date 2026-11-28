import { useState } from 'react'

export default function TaskForm({ onAdd, busy }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    if (!title.trim()) return
    await onAdd({ title, priority, dueDate })
    setTitle('')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <label className="field">
        <span>Task title</span>
        <input
          type="text"
          placeholder="e.g. Submit deployment links"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
        />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Priority</span>
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="field">
          <span>Due date</span>
          <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </label>
      </div>
      <button className="primary-btn" type="submit" disabled={busy || !title.trim()}>
        {busy ? 'Saving…' : 'Add task'}
      </button>
    </form>
  )
}
