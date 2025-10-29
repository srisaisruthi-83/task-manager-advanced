export default function Navbar({ user, logout }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-primary-600 text-white grid place-items-center font-bold">TM</div>
          <h1 className="text-lg font-semibold tracking-tight">Task Manager</h1>
        </div>
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-700">{user.email}</span>
            <button onClick={logout} className="btn-ghost text-slate-700">Logout</button>
          </div>
        )}
      </div>
    </header>
  )
}