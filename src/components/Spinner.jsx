export default function Spinner({ size = 'md', color = 'gold' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  const colors = { gold: 'border-gold', white: 'border-white', blue: 'border-blue' }
  return (
    <div className={`${sizes[size]} border-2 ${colors[color]} border-t-transparent rounded-full animate-spin`} />
  )
}

export function PageLoader() {
  return (
    <div className="min-h-[400px] flex flex-col items-center justify-center gap-3">
      <Spinner size="lg" />
      <p className="text-white/40 text-sm">Loading...</p>
    </div>
  )
}
