import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { adminAPI, ordersAPI } from '../services/api'
import { PageLoader } from '../components/Spinner'
import Spinner from '../components/Spinner'

const DEMO_STATS = { totalOrders: 1284, pendingOrders: 23, revenue: 8430, totalUsers: 642 }
const DEMO_ORDERS = [
  { id: 1, user: 'Sok Dara', ml_id: '8821001', zone_id: '2301', diamonds: 706, price: '8.00', status: 'Approved', created_at: '2024-01-15T10:30:00Z' },
  { id: 2, user: 'Chea Vuth', ml_id: '1123445', zone_id: '1002', diamonds: 172, price: '2.00', status: 'Pending', created_at: '2024-01-14T08:12:00Z' },
  { id: 3, user: 'Pich Sreylin', ml_id: '4412009', zone_id: '3301', diamonds: 1412, price: '15.00', status: 'Approved', created_at: '2024-01-13T14:55:00Z' },
  { id: 4, user: 'Kim Ratha', ml_id: '9900112', zone_id: '0101', diamonds: 86, price: '1.00', status: 'Rejected', created_at: '2024-01-12T09:00:00Z' },
  { id: 5, user: 'Mao Sitha', ml_id: '7721993', zone_id: '0502', diamonds: 344, price: '4.00', status: 'Pending', created_at: '2024-01-11T11:20:00Z' },
]

function StatusBadge({ status }) {
  const map = { Pending: 'badge-pending', Approved: 'badge-approved', Rejected: 'badge-rejected' }
  return <span className={map[status] || 'badge-pending'}>{status}</span>
}

function MetricCard({ icon, value, label, color }) {
  const colors = {
    gold: 'bg-gold/10 text-gold',
    blue: 'bg-blue/10 text-blue',
    green: 'bg-green-400/10 text-green-400',
    red: 'bg-red-400/10 text-red-400',
  }
  return (
    <div className="card">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${colors[color]}`}>
        {icon}
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
    </div>
  )
}

export default function Admin() {
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('dashboard')
  const [stats, setStats] = useState(DEMO_STATS)
  const [orders, setOrders] = useState(DEMO_ORDERS)
  const [loading, setLoading] = useState(false)
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    if (!isAdmin) { navigate('/'); return }
    adminAPI.getStats().then(r => setStats(r.data)).catch(() => {})
    ordersAPI.getAll().then(r => setOrders(r.data)).catch(() => {})
  }, [])

  const updateStatus = async (id, status) => {
    setUpdatingId(id)
    try {
      await ordersAPI.updateStatus(id, status)
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    } catch {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o)) // demo
    } finally {
      setUpdatingId(null)
    }
  }

  const TABS = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'orders', icon: '📋', label: 'Orders' },
    { id: 'packages', icon: '💎', label: 'Packages' },
    { id: 'users', icon: '👥', label: 'Users' },
    { id: 'reports', icon: '📈', label: 'Reports' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-white/40 text-sm">Manage orders, packages, and users</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/40">
          <span className="w-2 h-2 bg-green-400 rounded-full pulse-gold" />
          System Online
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              tab === t.id ? 'bg-primary text-gold shadow' : 'text-white/50 hover:text-white'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Dashboard */}
      {tab === 'dashboard' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <MetricCard icon="💎" value={stats.totalOrders?.toLocaleString()} label="Total Orders" color="gold" />
            <MetricCard icon="⏳" value={stats.pendingOrders} label="Pending" color="blue" />
            <MetricCard icon="💵" value={`$${stats.revenue?.toLocaleString()}`} label="Revenue" color="green" />
            <MetricCard icon="👥" value={stats.totalUsers?.toLocaleString()} label="Users" color="red" />
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold mb-4 text-white/80">Recent Orders</h3>
            <OrderTable orders={orders.slice(0, 5)} onUpdate={updateStatus} updatingId={updatingId} />
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === 'orders' && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/80">All Orders ({orders.length})</h3>
            <div className="flex gap-2">
              {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
                <button key={f} className="text-xs btn-outline px-3 py-1">{f}</button>
              ))}
            </div>
          </div>
          <OrderTable orders={orders} onUpdate={updateStatus} updatingId={updatingId} />
        </div>
      )}

      {/* Packages */}
      {tab === 'packages' && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/80">Diamond Packages</h3>
            <button className="btn-gold text-xs px-4 py-2 rounded-lg">+ Add Package</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/30 text-xs border-b border-white/5">
                <th className="text-left pb-3">Package</th>
                <th className="text-left pb-3">Diamonds</th>
                <th className="text-left pb-3">Price</th>
                <th className="text-left pb-3">Orders</th>
                <th className="text-left pb-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {[
                { title: 'Starter', diamonds: 86, price: '$1.00', orders: 128 },
                { title: 'Basic', diamonds: 172, price: '$2.00', orders: 204 },
                { title: 'Standard', diamonds: 257, price: '$3.00', orders: 97 },
                { title: 'Plus', diamonds: 344, price: '$4.00', orders: 312 },
                { title: 'Popular', diamonds: 706, price: '$8.00', orders: 481 },
                { title: 'Premium', diamonds: 1412, price: '$15.00', orders: 159 },
              ].map((p, i) => (
                <tr key={i} className="hover:bg-white/2 transition-colors">
                  <td className="py-3 font-medium">{p.title}</td>
                  <td className="py-3 text-gold">{p.diamonds} 💎</td>
                  <td className="py-3">{p.price}</td>
                  <td className="py-3 text-white/50">{p.orders}</td>
                  <td className="py-3">
                    <button className="text-xs btn-outline px-3 py-1">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-white/80 mb-4">All Users</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/30 text-xs border-b border-white/5">
                <th className="text-left pb-3">Name</th>
                <th className="text-left pb-3">Email</th>
                <th className="text-left pb-3">Orders</th>
                <th className="text-left pb-3">Spent</th>
                <th className="text-left pb-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {[
                { name: 'Sok Dara', email: 'dara@gmail.com', orders: 12, spent: '$64', role: 'user' },
                { name: 'Chea Vuth', email: 'vuth@gmail.com', orders: 5, spent: '$22', role: 'user' },
                { name: 'Pich Sreylin', email: 'sreylin@gmail.com', orders: 8, spent: '$87', role: 'user' },
                { name: 'Admin', email: 'admin@ml.shop', orders: '—', spent: '—', role: 'admin' },
              ].map((u, i) => (
                <tr key={i} className="hover:bg-white/2 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
                        {u.name.charAt(0)}
                      </div>
                      {u.name}
                    </div>
                  </td>
                  <td className="py-3 text-white/50">{u.email}</td>
                  <td className="py-3">{u.orders}</td>
                  <td className="py-3 text-gold">{u.spent}</td>
                  <td className="py-3">
                    <span className={u.role === 'admin' ? 'badge-pending' : 'badge-approved'}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reports */}
      {tab === 'reports' && (
        <div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <MetricCard icon="📅" value="$1,240" label="This Week" color="gold" />
            <MetricCard icon="📈" value="$8,430" label="This Month" color="green" />
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-white/80 mb-4">Sales by Package</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/30 text-xs border-b border-white/5">
                  <th className="text-left pb-3">Package</th>
                  <th className="text-left pb-3">Orders</th>
                  <th className="text-left pb-3">Revenue</th>
                  <th className="text-left pb-3">Share</th>
                  <th className="text-left pb-3">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {[
                  { pkg: '706 💎', orders: 481, revenue: '$3,848', share: '46%', trend: '+12%', up: true },
                  { pkg: '1412 💎', orders: 159, revenue: '$2,385', share: '28%', trend: '+8%', up: true },
                  { pkg: '344 💎', orders: 312, revenue: '$1,248', share: '15%', trend: '-2%', up: false },
                  { pkg: '172 💎', orders: 204, revenue: '$408', share: '5%', trend: '0%', up: null },
                  { pkg: '86 💎', orders: 128, revenue: '$128', share: '2%', trend: '-1%', up: false },
                ].map((r, i) => (
                  <tr key={i} className="hover:bg-white/2 transition-colors">
                    <td className="py-3 font-medium text-gold">{r.pkg}</td>
                    <td className="py-3">{r.orders}</td>
                    <td className="py-3">{r.revenue}</td>
                    <td className="py-3 text-white/50">{r.share}</td>
                    <td className={`py-3 font-medium ${r.up === true ? 'text-green-400' : r.up === false ? 'text-red-400' : 'text-white/30'}`}>
                      {r.trend}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function OrderTable({ orders, onUpdate, updatingId }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr className="text-white/30 text-xs border-b border-white/5">
            <th className="text-left pb-3">User</th>
            <th className="text-left pb-3">ML ID</th>
            <th className="text-left pb-3">Package</th>
            <th className="text-left pb-3">Amount</th>
            <th className="text-left pb-3">Status</th>
            <th className="text-left pb-3">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/4">
          {orders.map(o => (
            <tr key={o.id} className="hover:bg-white/2 transition-colors">
              <td className="py-3 font-medium">{o.user || o.user_name || '—'}</td>
              <td className="py-3 text-white/50 text-xs">{o.ml_id} / {o.zone_id}</td>
              <td className="py-3 text-gold">{o.diamonds || o.package?.diamonds} 💎</td>
              <td className="py-3">${parseFloat(o.price || o.package?.price || 0).toFixed(2)}</td>
              <td className="py-3">
                <span className={{Pending:'badge-pending',Approved:'badge-approved',Rejected:'badge-rejected'}[o.status]}>
                  {o.status}
                </span>
              </td>
              <td className="py-3">
                {o.status === 'Pending' && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => onUpdate(o.id, 'Approved')}
                      disabled={updatingId === o.id}
                      className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded hover:bg-green-500/20 transition-colors disabled:opacity-50"
                    >
                      {updatingId === o.id ? '...' : '✓'}
                    </button>
                    <button
                      onClick={() => onUpdate(o.id, 'Rejected')}
                      disabled={updatingId === o.id}
                      className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded hover:bg-red-500/20 transition-colors disabled:opacity-50"
                    >
                      ✗
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
