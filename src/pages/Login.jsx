import { useState } from 'react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password) {
      localStorage.setItem('user', JSON.stringify({ email }))
      onLogin({ email })
    } else {
      alert('Please enter email and password')
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={handleSubmit} className="card w-96 p-6 space-y-4 text-center">
        <h2 className="text-xl font-semibold">Sign In</h2>
        <input className="input" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn-primary w-full" type="submit">Log In</button>
      </form>
    </div>
  )
}
