import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 mb-4">Please log in to view your profile</p>
          <Link to="/login" className="btn-gold px-6 py-2.5 rounded-lg">Login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10 fade-in">
      <h1 className="text-2xl font-bold mb-8">My Profile</h1>

      <div className="card mb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gold/20 border border-gold/30 flex items-center justify-center text-2xl font-bold text-gold">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-white/40 text-sm">{user.email}</p>
            <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${
              user.role === 'admin' ? 'badge-pending' : 'badge-approved'
            }`}>
              {user.role === 'admin' ? 'Admin' : 'Player'}
            </span>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-white/40">Account ID</span>
            <span>#{user.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Role</span>
            <span className="capitalize">{user.role}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Link to="/history" className="card flex items-center justify-between hover:border-white/15 transition-colors">
          <div className="flex items-center gap-3">
            <span className="text-xl">📋</span>
            <span className="text-sm font-medium">Order History</span>
          </div>
          <span className="text-white/30">→</span>
        </Link>
        <Link to="/topup" className="card flex items-center justify-between hover:border-white/15 transition-colors">
          <div className="flex items-center gap-3">
            <span className="text-xl">💎</span>
            <span className="text-sm font-medium">Top Up Now</span>
          </div>
          <span className="text-white/30">→</span>
        </Link>
        {user.role === 'admin' && (
          <Link to="/admin" className="card flex items-center justify-between hover:border-gold/20 border-gold/10 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl">⚙️</span>
              <span className="text-sm font-medium text-gold">Admin Dashboard</span>
            </div>
            <span className="text-gold/40">→</span>
          </Link>
        )}
      </div>

      <button
        onClick={handleLogout}
        className="w-full mt-6 border border-red-500/20 text-red-400 hover:bg-red-500/10 py-3 rounded-xl text-sm font-medium transition-colors"
      >
        Logout
      </button>
    </div>
  )
}
