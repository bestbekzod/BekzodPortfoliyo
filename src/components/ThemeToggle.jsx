import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1F2937, #374151)'
          : 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
        border: isDark ? '1px solid rgba(245,158,11,0.3)' : '1px solid #F59E0B',
        focusRingOffsetColor: isDark ? '#0A0A0E' : '#ffffff',
      }}
    >
      {/* Track icons */}
      <Moon
        size={12}
        className="absolute left-1.5 top-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ color: '#94A3B8', opacity: isDark ? 1 : 0 }}
      />
      <Sun
        size={12}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ color: '#D97706', opacity: isDark ? 0 : 1 }}
      />
      {/* Thumb */}
      <span
        className="absolute top-0.5 w-6 h-6 rounded-full shadow-md transition-all duration-300 flex items-center justify-center"
        style={{
          left: isDark ? 'calc(100% - 1.625rem)' : '0.125rem',
          background: isDark
            ? 'linear-gradient(135deg, #F59E0B, #F97316)'
            : 'linear-gradient(135deg, #FBBF24, #F59E0B)',
        }}
      >
        {isDark
          ? <Moon size={12} color="#000" />
          : <Sun size={12} color="#000" />
        }
      </span>
    </button>
  )
}
