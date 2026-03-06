import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'
import { useTheme } from '../context/ThemeContext'

export default function StatCard({ value, label, icon: Icon }) {
  const [ref, visible] = useInView(0.5)
  const count = useCountUp(value, 1800, visible)
  const { isDark } = useTheme()

  return (
    <div
      ref={ref}
      className="rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{
        background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
        border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)',
      }}
    >
      <div className="mb-3 text-amber-400">
        <Icon size={20} />
      </div>
      <div
        className="font-black text-3xl mb-1 animate-countUp"
        style={{
          color: isDark ? '#FFFFFF' : '#111827',
          letterSpacing: '-0.03em',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        {count}
      </div>
      <div className="text-sm" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>{label}</div>
    </div>
  )
}
