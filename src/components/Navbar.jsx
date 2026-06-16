import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  return (
    <nav className="bg-primary/95 backdrop-blur border-b border-gold/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl diamond-glow">💎</span>
          <span className="text-gold font-semibold text-lg tracking-tight">MLDiamonds</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" active={isActive('/')}>Home</NavLink>
          <NavLink to="/topup" active={isActive('/topup')}>Top Up</NavLink>
          {user && <NavLink to="/history" active={isActive('/history')}>History</NavLink>}
          {isAdmin && <NavLink to="/admin" active={isActive('/admin')}>Admin</NavLink>}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-gold text-xs font-semibold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn-outline text-sm px-3 py-1.5">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-outline text-sm px-4 py-2">Login</Link>
              <Link to="/register" className="btn-gold text-sm px-4 py-2">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white/60 hover:text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-secondary border-t border-white/5 px-4 py-3 flex flex-col gap-2">
          <MobileNavLink to="/" onClick={() => setMenuOpen(false)}>Home</MobileNavLink>
          <MobileNavLink to="/topup" onClick={() => setMenuOpen(false)}>Top Up</MobileNavLink>
          {user && <MobileNavLink to="/history" onClick={() => setMenuOpen(false)}>History</MobileNavLink>}
          {isAdmin && <MobileNavLink to="/admin" onClick={() => setMenuOpen(false)}>Admin</MobileNavLink>}
          <div className="border-t border-white/5 pt-2 mt-1 flex gap-2">
            {user ? (
              <button onClick={handleLogout} className="btn-outline w-full text-sm text-center">Logout</button>
            ) : (
              <>
                <Link to="/login" className="btn-outline flex-1 text-sm text-center py-2" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" className="btn-gold flex-1 text-sm text-center py-2 rounded-lg" onClick={() => setMenuOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLink({ to, active, children }) {
  return (
    <Link
      to={to}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
        active ? 'text-gold bg-gold/10' : 'text-white/60 hover:text-white hover:bg-white/5'
      }`}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ to, onClick, children }) {
  return (
    <Link to={to} onClick={onClick} className="text-white/70 hover:text-white text-sm py-2 px-3 rounded-lg hover:bg-white/5 transition-colors">
      {children}
    </Link>
  )
}
