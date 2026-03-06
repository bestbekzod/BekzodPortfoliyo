import { useState } from 'react'
import { Github, ExternalLink, Code2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ProjectCard({ project: p }) {
  const [hovered, setHovered] = useState(false)
  const { isDark } = useTheme()

  return (
    <div
      className="relative rounded-2xl overflow-hidden flex flex-col cursor-pointer h-full"
      style={{
        background: isDark ? 'rgba(255,255,255,0.02)' : '#FFFFFF',
        border: `1px solid ${hovered ? p.accent + '60' : isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'}`,
        transition: 'all 0.35s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? `0 20px 60px ${p.accent}30`
          : isDark ? 'none' : '0 1px 3px rgba(0,0,0,0.06)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top gradient banner */}
      <div
        className="h-32 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${p.accent}20, ${p.accent}08)` }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300"
          style={{
            background: p.accent + '20',
            border: `1px solid ${p.accent}40`,
            transform: hovered ? 'scale(1.1) rotate(3deg)' : 'scale(1) rotate(0)',
          }}
        >
          <Code2 size={28} style={{ color: p.accent }} />
        </div>
        {p.featured && (
          <span
            className="absolute top-3 right-3 px-2 py-0.5 rounded-md text-xs font-black"
            style={{ background: p.accent, color: '#000' }}
          >
            ★ Featured
          </span>
        )}
        {/* Shine overlay on hover */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${p.accent}15, transparent 60%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className="font-black text-lg mb-2"
          style={{ color: isDark ? '#FFFFFF' : '#111827' }}
        >
          {p.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 flex-1"
          style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
        >
          {p.desc}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {p.tech.map(t => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-xs font-semibold"
              style={{
                background: p.accent + '15',
                color: p.accent,
                border: `1px solid ${p.accent}30`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold transition-colors duration-200"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            onMouseEnter={e => e.currentTarget.style.color = p.accent}
            onMouseLeave={e => e.currentTarget.style.color = isDark ? '#6B7280' : '#9CA3AF'}
          >
            <Github size={14} /> Source Code
          </a>
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold transition-opacity duration-200 hover:opacity-75"
            style={{ color: p.accent }}
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}
