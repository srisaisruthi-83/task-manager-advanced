import { useState } from 'react'

export default function EditableTask({ task, onDelete, onToggleDone, onSave }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [priority, setPriority] = useState(task.priority || 'medium')
  const [dueDate, setDueDate] = useState(task.dueDate || '')

  const save = () => {
    onSave({ ...task, title: title.trim() || task.title, priority, dueDate })
    setEditing(false)
  }

  return (
    <li className="card p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={task.status === 'done'} onChange={onToggleDone} />
          {!editing ? (
            <div>
              <p className={`font-medium ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
              <div className="text-xs text-slate-500 flex gap-2">
                <span className="badge bg-slate-100 text-slate-700">Priority: {task.priority || 'medium'}</span>
                {task.dueDate && <span>Due: {task.dueDate}</span>}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
              <select className="select" value={priority} onChange={e=>setPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <input className="input" type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!editing ? (
            <button onClick={()=>setEditing(true)} className="btn-ghost text-slate-700 text-sm">Edit</button>
          ) : (
            <button onClick={save} className="btn-primary text-sm">Save</button>
          )}
          <button onClick={onDelete} className="btn-danger text-sm">Delete</button>
        </div>
      </div>
    </li>
  )
}
