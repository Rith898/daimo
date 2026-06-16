import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PackageCard from '../components/PackageCard'
import { packagesAPI } from '../services/api'

const FALLBACK_PACKAGES = [
  { id: 1, title: 'Starter', diamonds: 86, price: '1.00' },
  { id: 2, title: 'Basic', diamonds: 172, price: '2.00' },
  { id: 3, title: 'Standard', diamonds: 257, price: '3.00' },
  { id: 4, title: 'Plus', diamonds: 344, price: '4.00' },
  { id: 5, title: 'Popular', diamonds: 706, price: '8.00' },
  { id: 6, title: 'Premium', diamonds: 1412, price: '15.00' },
]

const STEPS = [
  { icon: '🎮', label: 'Enter your MLBB User ID & Zone ID' },
  { icon: '💎', label: 'Choose your Diamond package' },
  { icon: '💳', label: 'Upload your payment slip' },
  { icon: '⚡', label: 'Receive diamonds instantly' },
]

const TESTIMONIALS = [
  { name: 'Sok Dara', text: 'Fast and legit! Got my 706 diamonds in 2 minutes.', stars: 5 },
  { name: 'Chea Vuth', text: 'Best price in Cambodia. Buying here every month.', stars: 5 },
  { name: 'Kim Sreyla', text: 'Super easy to use. Recommend to all MLBB players!', stars: 5 },
]

export default function Home() {
  const [packages, setPackages] = useState(FALLBACK_PACKAGES)
  const navigate = useNavigate()

  useEffect(() => {
    packagesAPI.getAll()
      .then(res => setPackages(res.data))
      .catch(() => {}) // use fallback
  }, [])

  const handleBuy = (pkg) => {
    navigate('/topup', { state: { selectedPackage: pkg } })
  }

  return (
    <div className="fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue/5 via-transparent to-gold/5 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-20 text-center relative">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 text-gold text-xs font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-gold rounded-full pulse-gold" />
            Instant Delivery · 99% Success Rate
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Buy <span className="text-gold">MLBB Diamonds</span><br />
            Fast &amp; Secure
          </h1>
          <p className="text-white/50 text-lg max-w-lg mx-auto mb-10">
            Top up your Mobile Legends account instantly. Trusted by 50,000+ players across Cambodia.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/topup" className="btn-gold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-gold/20">
              💎 Top Up Now
            </Link>
            <Link to="/register" className="btn-outline text-base px-8 py-3.5">
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-secondary/50">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-3 md:grid-cols-3 gap-4 text-center">
          {[
            { num: '50K+', label: 'Orders Completed' },
            { num: '99%', label: 'Success Rate' },
            { num: '< 5min', label: 'Delivery Time' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-bold text-gold">{s.num}</div>
              <div className="text-xs md:text-sm text-white/40 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-2xl">💎</span>
          <div>
            <h2 className="text-xl font-semibold text-white">Diamond Packages</h2>
            <p className="text-white/40 text-sm">Choose the best package for you</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {packages.map(pkg => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              showBuy
              onSelect={handleBuy}
            />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-semibold text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="text-xs text-gold font-medium mb-1">Step {i + 1}</div>
                <p className="text-sm text-white/60 leading-relaxed">{step.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-xl font-semibold text-center mb-8">What Players Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card">
              <div className="flex text-gold text-sm mb-3">{'★'.repeat(t.stars)}</div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
                  {t.name.charAt(0)}
                </div>
                <span className="text-sm text-white/60">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="card bg-gradient-to-r from-gold/8 to-blue/8 border-gold/20 text-center py-12">
          <div className="text-4xl mb-4">💎</div>
          <h2 className="text-2xl font-bold mb-2">Ready to Top Up?</h2>
          <p className="text-white/50 text-sm mb-6">Join 50,000+ players. Safe, fast, affordable.</p>
          <Link to="/topup" className="btn-gold inline-flex px-10 py-3.5 rounded-xl text-base shadow-lg shadow-gold/20">
            Top Up Now
          </Link>
        </div>
      </section>
    </div>
  )
}
