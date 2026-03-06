import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
      style={{
        background: 'linear-gradient(135deg,#F59E0B,#F97316)',
        boxShadow: '0 8px 32px rgba(245,158,11,0.4)',
        animation: 'fadeSlideUp 0.3s ease both',
      }}
    >
      <ChevronUp size={20} color="#000" strokeWidth={3} />
    </button>
  )
}
