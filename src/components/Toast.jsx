import { useState, useEffect } from 'react'

let toastFn = null

export function useToast() {
  return { toast: toastFn }
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    toastFn = (message, type = 'success') => {
      const id = Date.now()
      setToasts(prev => [...prev, { id, message, type }])
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 3500)
    }
  }, [])

  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
    warning: '⚠',
  }
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  }

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-[100]">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`${colors[t.type]} text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-sm font-medium fade-in min-w-[200px]`}
        >
          <span className="text-base">{icons[t.type]}</span>
          {t.message}
        </div>
      ))}
    </div>
  )
}
