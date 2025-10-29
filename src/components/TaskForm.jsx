import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({ title: title.trim(), priority, dueDate })
    setTitle(''); setPriority('medium'); setDueDate('')
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-3">
      <h3 className="text-sm font-semibold">Add Task</h3>
      <input className="input" placeholder="Task title" value={title} onChange={e=>setTitle(e.target.value)} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select className="select" value={priority} onChange={e=>setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input className="input" type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button className="btn-primary" type="submit">Add</button>
      </div>
    </form>
  )
}
