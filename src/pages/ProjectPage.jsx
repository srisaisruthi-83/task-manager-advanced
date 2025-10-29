import { useEffect, useMemo, useRef, useState } from 'react'
import TaskForm from '../components/TaskForm.jsx'
import EditableTask from '../components/EditableTask.jsx'

export default function ProjectPage({ project, onBack, onUpdate }) {
  const [query, setQuery] = useState('')
  const [prio, setPrio] = useState('all')
  const notifiedRef = useRef(null)

  // Initialize 'notified set' from localStorage per project to avoid duplicate notifications
  useEffect(() => {
    const key = `notified_${project.id}`
    try {
      const raw = localStorage.getItem(key)
      notifiedRef.current = new Set(raw ? JSON.parse(raw) : [])
    } catch {
      notifiedRef.current = new Set()
    }
  }, [project.id])

  // Request Notification permission on mount
  useEffect(() => {
    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().catch(()=>{})
      }
    }
  }, [])

  // Reminder loop: checks every minute for tasks due within the next hour
  useEffect(() => {
    const key = `notified_${project.id}`
    const interval = setInterval(() => {
      if (!('Notification' in window)) return
      if (Notification.permission !== 'granted') return

      const now = new Date()
      project.tasks.forEach(t => {
        if (!t.dueDate || t.status === 'done') return
        const due = new Date(t.dueDate)
        if (isNaN(+due)) return
        const diff = due - now // ms until due
        if (diff <= 3600000 && diff > 0) { // within next hour
          const already = notifiedRef.current?.has(t.id)
          if (!already) {
            new Notification('Task due soon', {
              body: `${t.title} (Project: ${project.name})`,
              tag: `${project.id}-${t.id}`
            })
            notifiedRef.current?.add(t.id)
            try { localStorage.setItem(key, JSON.stringify(Array.from(notifiedRef.current))) } catch {}
          }
        }
      })
    }, 60000) // every minute
    return () => clearInterval(interval)
  }, [project.id, project.name, project.tasks])

  const tasks = useMemo(() => {
    return project.tasks.filter(t => {
      const q = query.trim().toLowerCase()
      const matchQ = q ? t.title.toLowerCase().includes(q) : true
      const matchP = prio === 'all' ? true : (t.priority || 'medium') === prio
      return matchQ && matchP
    })
  }, [project.tasks, query, prio])

  const handleAdd = ({ title, priority, dueDate }) => {
    const id = crypto.randomUUID()
    const newTask = { id, title, priority, dueDate, status: 'todo' }
    onUpdate({ ...project, tasks: [newTask, ...project.tasks] })
  }

  const deleteTask = (id) => {
    onUpdate({ ...project, tasks: project.tasks.filter(t => t.id !== id) })
  }

  const toggleTask = (id) => {
    const updated = project.tasks.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t)
    onUpdate({ ...project, tasks: updated })
  }

  const saveTask = (updatedTask) => {
    const updated = project.tasks.map(t => t.id === updatedTask.id ? updatedTask : t)
    onUpdate({ ...project, tasks: updated })
  }

  const total = project.tasks.length || 1
  const done = project.tasks.filter(t => t.status === 'done').length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <button onClick={onBack} className="btn-ghost text-slate-700">&larr; Back</button>
          <h2 className="text-xl font-semibold">{project.name}</h2>
          {project.description && <p className="text-sm text-slate-600">{project.description}</p>}
        </div>
        <div className="card p-3 w-[220px]">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Progress</span><span>{pct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-primary-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <input className="input sm:flex-1" placeholder="Search tasks..." value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="select sm:w-56" value={prio} onChange={e=>setPrio(e.target.value)}>
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <ul className="space-y-2">
        {tasks.map(t => (
          <EditableTask
            key={t.id}
            task={t}
            onDelete={() => deleteTask(t.id)}
            onToggleDone={() => toggleTask(t.id)}
            onSave={saveTask}
          />
        ))}
      </ul>

      <TaskForm onAdd={handleAdd} />
    </div>
  )
}
