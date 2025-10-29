export default function ProjectList({ projects, onOpen, onDelete }) {
  if (!projects.length) {
    return <div className="text-center text-slate-500 py-10">No projects yet. Create one below.</div>
  }
  return (
    <ul className="space-y-2">
      {projects.map(p => (
        <li key={p.id} className="card p-3 flex items-center justify-between">
          <button onClick={() => onOpen(p)} className="text-left font-medium hover:underline">{p.name}</button>
          <button onClick={() => onDelete(p.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
        </li>
      ))}
    </ul>
  )
}