import { randomUUID } from 'node:crypto'
import cors from 'cors'
import express from 'express'
import { tasks as seedTasks } from './data/tasks.js'

const app = express()
const tasks = [...seedTasks]
const priorities = ['low', 'medium', 'high']

const stats = () => ({
  total: tasks.length,
  active: tasks.filter((task) => !task.completed).length,
  done: tasks.filter((task) => task.completed).length,
  high: tasks.filter((task) => task.priority === 'high').length,
})

app.use(cors())
app.use(express.json())

app.get('/', (_request, response) => {
  response.json({
    service: 'TaskBoard API',
    status: 'ok',
    endpoints: ['/api/health', '/api/stats', '/api/tasks', '/api/tasks/:id'],
  })
})

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', uptime: Math.round(process.uptime()), timestamp: new Date().toISOString() })
})

app.get('/api/stats', (_request, response) => {
  response.json(stats())
})

app.get('/api/tasks', (request, response) => {
  const filter = typeof request.query.filter === 'string' ? request.query.filter : 'all'
  const results = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed
      if (filter === 'done') return task.completed
      return true
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  response.json({ count: results.length, tasks: results, stats: stats() })
})

app.get('/api/tasks/:id', (request, response) => {
  const task = tasks.find((item) => item.id === request.params.id)
  if (!task) return response.status(404).json({ error: 'Task not found' })
  response.json({ task })
})

app.post('/api/tasks', (request, response) => {
  const { title, priority = 'medium', dueDate = '' } = request.body || {}
  if (typeof title !== 'string' || !title.trim()) {
    return response.status(400).json({ error: 'A task title is required' })
  }
  const task = {
    id: randomUUID(),
    title: title.trim(),
    priority: priorities.includes(priority) ? priority : 'medium',
    dueDate: typeof dueDate === 'string' ? dueDate : '',
    completed: false,
    createdAt: new Date().toISOString(),
  }
  tasks.unshift(task)
  response.status(201).json({ task, stats: stats() })
})

app.patch('/api/tasks/:id', (request, response) => {
  const task = tasks.find((item) => item.id === request.params.id)
  if (!task) return response.status(404).json({ error: 'Task not found' })
  const { title, priority, dueDate, completed } = request.body || {}
  if (typeof title === 'string' && title.trim()) task.title = title.trim()
  if (priorities.includes(priority)) task.priority = priority
  if (typeof dueDate === 'string') task.dueDate = dueDate
  if (typeof completed === 'boolean') task.completed = completed
  response.json({ task, stats: stats() })
})

app.delete('/api/tasks/:id', (request, response) => {
  const index = tasks.findIndex((item) => item.id === request.params.id)
  if (index === -1) return response.status(404).json({ error: 'Task not found' })
  tasks.splice(index, 1)
  response.json({ ok: true, stats: stats() })
})

app.use((_request, response) => {
  response.status(404).json({ error: 'Not found' })
})

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError) return response.status(400).json({ error: 'Invalid JSON body' })
  console.error(error)
  response.status(500).json({ error: 'Internal server error' })
})

export default app
