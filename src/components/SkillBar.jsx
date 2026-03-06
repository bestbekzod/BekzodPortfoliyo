import { useInView } from '../hooks/useInView'
import { useTheme } from '../context/ThemeContext'

export default function SkillBar({ name, level, color }) {
  const [ref, visible] = useInView(0.3)
  const { isDark } = useTheme()

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-sm font-semibold"
          style={{ color: isDark ? '#E5E7EB' : '#374151' }}
        >
          {name}
        </span>
        <span className="text-xs font-bold text-amber-400">{level}%</span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}, #F97316)`,
            transitionDelay: '200ms',
          }}
        />
      </div>
    </div>
  )
}
