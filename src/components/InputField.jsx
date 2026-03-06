import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function InputField({ label, placeholder, value, onChange, type = 'text', required }) {
  const [focused, setFocused] = useState(false)
  const { isDark } = useTheme()

  return (
    <div>
      <label
        className="block text-xs font-bold tracking-widest uppercase mb-2"
        style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
      >
        {label} {required && <span className="text-amber-400">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
        style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
          border: focused
            ? '1px solid rgba(245,158,11,0.6)'
            : isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
          color: isDark ? '#FFFFFF' : '#111827',
          boxShadow: focused ? '0 0 0 3px rgba(245,158,11,0.1)' : 'none',
        }}
      />
    </div>
  )
}
