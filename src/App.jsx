import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import Login from './pages/Login.jsx'
import { loadState, saveState } from './utils/storage.js'
import { sampleProjects } from './data/sample.js'

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))
  const [projects, setProjects] = useState(() => loadState('projects', sampleProjects))
  const [active, setActive] = useState(null)

  useEffect(() => { saveState('projects', projects) }, [projects])

  if (!user) return <Login onLogin={setUser} />

  const logout = () => { localStorage.removeItem('user'); setUser(null) }

  const openProject = (p) => setActive(p.id)
  const backToList = () => setActive(null)

  const createProject = ({ name, description }) => {
    const p = { id: crypto.randomUUID(), name, description, tasks: [] }
    setProjects([p, ...projects])
  }

  const deleteProject = (id) => {
    if (confirm('Delete this project?')) {
      setProjects(projects.filter(p => p.id !== id))
      if (active === id) setActive(null)
    }
  }

  const updateProject = (updated) => {
    setProjects(projects.map(p => p.id === updated.id ? updated : p))
  }

  const current = projects.find(p => p.id === active)

  return (
    <div className="min-h-full">
      <Navbar user={user} logout={logout} />
      {!current ? (
        <Dashboard
          projects={projects}
          onOpen={openProject}
          onCreate={createProject}
          onDelete={deleteProject}
        />
      ) : (
        <ProjectPage project={current} onBack={backToList} onUpdate={updateProject} />
      )}
    </div>
  )
}
