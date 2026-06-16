import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PackageCard from '../components/PackageCard'
import Spinner from '../components/Spinner'
import { packagesAPI, ordersAPI } from '../services/api'

const FALLBACK_PACKAGES = [
  { id: 1, title: 'Starter', diamonds: 86, price: '1.00' },
  { id: 2, title: 'Basic', diamonds: 172, price: '2.00' },
  { id: 3, title: 'Standard', diamonds: 257, price: '3.00' },
  { id: 4, title: 'Plus', diamonds: 344, price: '4.00' },
  { id: 5, title: 'Popular', diamonds: 706, price: '8.00' },
  { id: 6, title: 'Premium', diamonds: 1412, price: '15.00' },
]

const PAYMENT_METHODS = ['ABA Bank', 'Wing Money', 'TrueMoney', 'KHQR', 'Pi Pay']

export default function Topup() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const fileRef = useRef(null)

  const [packages, setPackages] = useState(FALLBACK_PACKAGES)
  const [selectedPkg, setSelectedPkg] = useState(location.state?.selectedPackage || null)
  const [form, setForm] = useState({ mlId: '', zoneId: '', payment: 'ABA Bank' })
  const [slip, setSlip] = useState(null)
  const [slipPreview, setSlipPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    packagesAPI.getAll()
      .then(res => setPackages(res.data))
      .catch(() => {})
  }, [])

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setSlip(file)
    const reader = new FileReader()
    reader.onload = () => setSlipPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const validate = () => {
    const e = {}
    if (!form.mlId.trim()) e.mlId = 'User ID is required'
    if (!form.zoneId.trim()) e.zoneId = 'Zone ID is required'
    if (!selectedPkg) e.pkg = 'Please select a package'
    if (!slip) e.slip = 'Please upload payment slip'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!user) { navigate('/login'); return }
    if (!validate()) return
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('ml_id', form.mlId)
      fd.append('zone_id', form.zoneId)
      fd.append('package_id', selectedPkg.id)
      fd.append('payment_method', form.payment)
      fd.append('payment_slip', slip)
      await ordersAPI.create(fd)
      setSuccess(true)
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Order failed. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 fade-in">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Order Placed!</h2>
          <p className="text-white/50 text-sm mb-6">
            Your order for <span className="text-gold font-semibold">{selectedPkg?.diamonds} Diamonds</span> has been received.
            We'll verify your payment and deliver within 5 minutes.
          </p>
          <div className="card text-left mb-6 text-sm space-y-2">
            <div className="flex justify-between"><span className="text-white/40">ML ID</span><span>{form.mlId} / {form.zoneId}</span></div>
            <div className="flex justify-between"><span className="text-white/40">Package</span><span className="text-gold">{selectedPkg?.diamonds} 💎</span></div>
            <div className="flex justify-between"><span className="text-white/40">Amount</span><span>${parseFloat(selectedPkg?.price).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-white/40">Status</span><span className="badge-pending">Pending</span></div>
          </div>
          <button onClick={() => navigate('/history')} className="btn-gold w-full justify-center py-3 rounded-lg">
            View Order History
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Top Up Diamonds</h1>
        <p className="text-white/40 text-sm">Enter your MLBB info and choose a package</p>
      </div>

      {/* Step 1: Account Info */}
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">1</div>
          <h2 className="text-sm font-semibold text-white">Account Info</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-white/50 mb-1.5">User ID</label>
            <input
              className={`input-field ${errors.mlId ? 'border-red-500/50' : ''}`}
              placeholder="e.g. 123456789"
              value={form.mlId}
              onChange={e => { setForm({ ...form, mlId: e.target.value }); setErrors({ ...errors, mlId: '' }) }}
            />
            {errors.mlId && <p className="text-red-400 text-xs mt-1">{errors.mlId}</p>}
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1.5">Zone ID</label>
            <input
              className={`input-field ${errors.zoneId ? 'border-red-500/50' : ''}`}
              placeholder="e.g. 1234"
              value={form.zoneId}
              onChange={e => { setForm({ ...form, zoneId: e.target.value }); setErrors({ ...errors, zoneId: '' }) }}
            />
            {errors.zoneId && <p className="text-red-400 text-xs mt-1">{errors.zoneId}</p>}
          </div>
        </div>
        <p className="text-xs text-white/30 mt-3 flex items-center gap-1">
          ℹ️ Find your User ID & Zone ID in MLBB → Profile
        </p>
      </div>

      {/* Step 2: Package */}
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">2</div>
          <h2 className="text-sm font-semibold text-white">Select Package</h2>
        </div>
        {errors.pkg && <p className="text-red-400 text-xs mb-3">{errors.pkg}</p>}
        <div className="grid grid-cols-3 gap-2">
          {packages.map(pkg => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              selected={selectedPkg?.id === pkg.id}
              onSelect={(p) => { setSelectedPkg(p); setErrors({ ...errors, pkg: '' }) }}
            />
          ))}
        </div>
      </div>

      {/* Step 3: Payment */}
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">3</div>
          <h2 className="text-sm font-semibold text-white">Payment</h2>
        </div>
        <div className="mb-4">
          <label className="block text-xs text-white/50 mb-2">Payment Method</label>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map(m => (
              <button
                key={m}
                onClick={() => setForm({ ...form, payment: m })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  form.payment === m
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-white/10 text-white/50 hover:border-white/20'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs text-white/50 mb-2">Upload Payment Slip</label>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          {slipPreview ? (
            <div className="relative">
              <img src={slipPreview} alt="Payment slip" className="w-full max-h-48 object-contain rounded-lg border border-white/10" />
              <button
                onClick={() => { setSlip(null); setSlipPreview(null) }}
                className="absolute top-2 right-2 bg-red-500/80 text-white text-xs px-2 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ) : (
            <div
              onClick={() => fileRef.current.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                errors.slip ? 'border-red-500/40' : 'border-white/10 hover:border-gold/40'
              }`}
            >
              <div className="text-3xl mb-2">📷</div>
              <p className="text-white/40 text-sm">Click to upload slip</p>
              <p className="text-white/20 text-xs mt-1">JPG, PNG, HEIC · max 5MB</p>
            </div>
          )}
          {errors.slip && <p className="text-red-400 text-xs mt-1">{errors.slip}</p>}
        </div>
      </div>

      {/* Order Summary */}
      {selectedPkg && (
        <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 mb-4 text-sm space-y-2">
          <p className="text-gold font-semibold text-xs uppercase tracking-wide mb-3">Order Summary</p>
          <div className="flex justify-between"><span className="text-white/50">Account</span><span>{form.mlId || '—'} {form.zoneId && `/ ${form.zoneId}`}</span></div>
          <div className="flex justify-between"><span className="text-white/50">Package</span><span>{selectedPkg.diamonds} 💎</span></div>
          <div className="flex justify-between"><span className="text-white/50">Payment</span><span>{form.payment}</span></div>
          <div className="flex justify-between pt-2 border-t border-gold/15 font-semibold text-gold">
            <span>Total</span><span>${parseFloat(selectedPkg.price).toFixed(2)}</span>
          </div>
        </div>
      )}

      {errors.submit && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg mb-4">
          {errors.submit}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="btn-gold w-full justify-center py-4 rounded-xl text-base shadow-lg shadow-gold/20 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? <Spinner size="sm" /> : '⚡ Place Order'}
      </button>

      {!user && (
        <p className="text-center text-white/30 text-xs mt-3">
          You'll be redirected to login before placing order
        </p>
      )}
    </div>
  )
}
