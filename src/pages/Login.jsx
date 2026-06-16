import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import Spinner from '../components/Spinner'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) { setError('Please fill in all fields'); return }
    setLoading(true)
    setError('')
    try {
      const res = await authAPI.login(form)
      login(res.data.user, res.data.token)
      navigate(res.data.user.role === 'admin' ? '/admin' : '/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  // Demo login shortcut (for development)
  const demoLogin = (role) => {
    const demoUser = role === 'admin'
      ? { id: 1, name: 'Admin', email: 'admin@ml.shop', role: 'admin' }
      : { id: 2, name: 'Sok Dara', email: 'dara@gmail.com', role: 'user' }
    login(demoUser, 'demo-token-' + role)
    navigate(role === 'admin' ? '/admin' : '/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 fade-in">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3 diamond-glow">💎</div>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-white/40 text-sm mt-1">Log in to your MLDiamonds account</p>
        </div>

        <div className="card border-white/10">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-white/50 mb-1.5">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-xs text-white/50 mb-1.5">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full justify-center py-3 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? <Spinner size="sm" color="primary" /> : 'Login'}
            </button>
          </form>

          {/* Demo buttons */}
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-xs text-white/30 text-center mb-3">Demo Access</p>
            <div className="flex gap-2">
              <button onClick={() => demoLogin('user')} className="flex-1 btn-outline text-xs py-2">
                User Demo
              </button>
              <button onClick={() => demoLogin('admin')} className="flex-1 btn-outline text-xs py-2 border-gold/30 text-gold/70 hover:text-gold hover:border-gold">
                Admin Demo
              </button>
            </div>
          </div>

          <p className="text-center text-white/40 text-sm mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold hover:text-gold-dark transition-colors">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
