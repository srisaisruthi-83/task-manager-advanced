import ProjectList from '../components/ProjectList.jsx'
import ProjectForm from '../components/ProjectForm.jsx'

export default function Dashboard({ projects, onOpen, onCreate, onDelete }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Projects</h2>
      </div>
      <ProjectList projects={projects} onOpen={onOpen} onDelete={onDelete} />
      <ProjectForm onAdd={onCreate} />
    </div>
  )
}
