import { useState } from 'react'

export default function ProjectForm({ onAdd }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd({ name: name.trim(), description: description.trim() })
    setName(''); setDescription('')
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-3">
      <h3 className="text-sm font-semibold">Create Project</h3>
      <input className="input" placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} />
      <textarea className="input min-h-24" placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
      <div className="flex justify-end">
        <button className="btn-primary" type="submit">Add Project</button>
      </div>
    </form>
  )
}
