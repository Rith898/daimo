import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ordersAPI } from '../services/api'
import { PageLoader } from '../components/Spinner'

const DEMO_ORDERS = [
  { id: 1, ml_id: '8821001', zone_id: '2301', diamonds: 706, price: '8.00', status: 'Approved', created_at: '2024-01-15T10:30:00Z' },
  { id: 2, ml_id: '8821001', zone_id: '2301', diamonds: 172, price: '2.00', status: 'Pending', created_at: '2024-01-14T08:12:00Z' },
  { id: 3, ml_id: '8821001', zone_id: '2301', diamonds: 1412, price: '15.00', status: 'Approved', created_at: '2024-01-10T14:55:00Z' },
  { id: 4, ml_id: '8821001', zone_id: '2301', diamonds: 86, price: '1.00', status: 'Rejected', created_at: '2024-01-05T09:00:00Z' },
]

function StatusBadge({ status }) {
  const map = {
    Pending: 'badge-pending',
    Approved: 'badge-approved',
    Rejected: 'badge-rejected',
  }
  return <span className={map[status] || 'badge-pending'}>{status}</span>
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function History() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersAPI.getMyOrders()
      .then(res => setOrders(res.data))
      .catch(() => setOrders(DEMO_ORDERS))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Order History</h1>
          <p className="text-white/40 text-sm mt-1">{orders.length} orders total</p>
        </div>
        <Link to="/topup" className="btn-gold text-sm px-5 py-2.5 rounded-lg">
          + Top Up
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-5xl mb-4">💎</div>
          <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
          <p className="text-white/40 text-sm mb-6">Your first top-up is just a click away</p>
          <Link to="/topup" className="btn-gold inline-flex px-6 py-2.5 rounded-lg">
            Top Up Now
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map(order => (
            <div key={order.id} className="card hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    💎
                  </div>
                  <div>
                    <div className="font-semibold text-white text-lg">
                      {order.diamonds || order.package?.diamonds} Diamonds
                    </div>
                    <div className="text-white/40 text-xs mt-0.5">
                      ML ID: {order.ml_id} / {order.zone_id}
                    </div>
                    <div className="text-white/30 text-xs mt-0.5">
                      {formatDate(order.created_at)}
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-gold font-semibold mb-1.5">
                    ${parseFloat(order.price || order.package?.price || 0).toFixed(2)}
                  </div>
                  <StatusBadge status={order.status} />
                </div>
              </div>

              {order.status === 'Rejected' && (
                <div className="mt-3 pt-3 border-t border-white/5 text-xs text-red-400/70">
                  ✗ Order was rejected. Please contact support or try again.
                </div>
              )}
              {order.status === 'Pending' && (
                <div className="mt-3 pt-3 border-t border-white/5 text-xs text-yellow-400/70">
                  ⏳ Verifying payment. Diamonds will be delivered within 5 minutes.
                </div>
              )}
              {order.status === 'Approved' && (
                <div className="mt-3 pt-3 border-t border-white/5 text-xs text-green-400/70">
                  ✓ Diamonds delivered successfully.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
