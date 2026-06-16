export default function PackageCard({ pkg, onSelect, selected = false, showBuy = false }) {
  const isPopular = pkg.diamonds === 706

  return (
    <div
      onClick={() => onSelect?.(pkg)}
      className={`pkg-card-shine relative rounded-xl border p-4 text-center cursor-pointer transition-all duration-200 group
        ${selected
          ? 'border-gold bg-gold/8 shadow-lg shadow-gold/10'
          : 'border-white/8 bg-secondary hover:border-gold/40 hover:bg-white/3'
        }
      `}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-primary text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
          🔥 POPULAR
        </div>
      )}

      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-gold rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      <div className={`text-3xl mb-2 transition-transform duration-200 group-hover:scale-110 ${isPopular ? 'diamond-glow' : ''}`}>
        💎
      </div>
      <div className="text-xl font-bold text-white mb-0.5">{pkg.diamonds.toLocaleString()}</div>
      <div className="text-xs text-white/40 mb-3">Diamonds</div>
      <div className={`text-lg font-semibold mb-3 ${selected ? 'text-gold' : 'text-gold'}`}>
        ${parseFloat(pkg.price).toFixed(2)}
      </div>

      {showBuy && (
        <button className="w-full bg-blue text-white text-xs font-medium py-2 rounded-lg hover:bg-blue-dark transition-colors">
          Buy Now
        </button>
      )}
    </div>
  )
}
