import { useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useScrolled } from '../hooks/useScrolled'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'
import { NAV_ITEMS } from '../data'

export default function Navbar({ active, setActive }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const { isDark } = useTheme()

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setOpen(false)
  }

  const bg = isDark
    ? scrolled ? 'rgba(10,10,14,0.92)' : 'transparent'
    : scrolled ? 'rgba(255,255,255,0.92)' : 'transparent'

  const border = scrolled
    ? isDark ? '1px solid rgba(245,158,11,0.15)' : '1px solid rgba(245,158,11,0.25)'
    : 'none'

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ background: bg, backdropFilter: scrolled ? 'blur(16px)' : 'none', borderBottom: border }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo('Home')} className="flex items-center gap-2.5 group">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-black font-black text-sm shadow-lg group-hover:scale-105 transition-transform"
            style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)' }}
          >
            BM
          </div>
          <span
            className="font-black tracking-widest text-sm uppercase transition-colors"
            style={{ color: isDark ? '#FFFFFF' : '#111827' }}
          >
            Bekzod
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className="relative text-sm font-semibold tracking-widest uppercase transition-colors duration-200"
                style={{ color: active === item ? '#F59E0B' : isDark ? '#9CA3AF' : '#6B7280' }}
              >
                {item}
                {active === item && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-amber-400" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => scrollTo('Contact')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-black text-sm font-bold tracking-wider transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)' }}
          >
            Hire Me <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            style={{ color: isDark ? '#ffffff' : '#111827' }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? '320px' : '0',
          background: isDark ? 'rgba(10,10,14,0.98)' : 'rgba(255,255,255,0.98)',
          borderTop: open ? (isDark ? '1px solid rgba(245,158,11,0.1)' : '1px solid rgba(245,158,11,0.2)') : 'none',
        }}
      >
        <div className="px-6 py-5 flex flex-col gap-4">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-left text-sm font-semibold tracking-widest uppercase transition-colors"
              style={{ color: active === item ? '#F59E0B' : isDark ? '#9CA3AF' : '#6B7280' }}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollTo('Contact')}
            className="w-fit px-5 py-2.5 rounded-lg text-black text-sm font-bold"
            style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)' }}
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  )
}
