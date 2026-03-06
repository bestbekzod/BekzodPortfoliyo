import { Heart } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SOCIALS, NAV_ITEMS } from '../data'
import SocialIcon from './SocialIcon'

export default function Footer() {
  const { isDark } = useTheme()

  const bg = isDark ? '#0A0A0E' : '#F3F4F6'
  const border = isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'
  const textMuted = isDark ? '#374151' : '#D1D5DB'

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="py-10 border-t" style={{ background: bg, borderColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-black font-black text-sm"
              style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)' }}
            >
              BM
            </div>
            <span className="font-black tracking-widest text-sm uppercase" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
              Bekzod Mirodilov
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex gap-6">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-xs font-semibold tracking-widest uppercase transition-colors hover:text-amber-400"
                style={{ color: isDark ? '#4B5563' : '#9CA3AF' }}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-2">
            {SOCIALS.map(s => <SocialIcon key={s.label} social={s} size={16} />)}
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-2" style={{ borderTop: border }}>
          <p className="text-xs flex items-center gap-1" style={{ color: textMuted }}>
            © {new Date().getFullYear()} Bekzod Mirodilov. Built with
            <Heart size={10} className="text-amber-400 inline mx-0.5" />
            React & Tailwind CSS.
          </p>
          <p className="text-xs" style={{ color: textMuted }}>
            Tashkent, Uzbekistan 🇺🇿
          </p>
        </div>
      </div>
    </footer>
  )
}
