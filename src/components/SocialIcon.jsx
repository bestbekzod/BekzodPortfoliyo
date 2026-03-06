import { Github, Linkedin, Twitter, Mail } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const ICONS = { github: Github, linkedin: Linkedin, twitter: Twitter, mail: Mail }

export default function SocialIcon({ social, size = 20 }) {
  const { isDark } = useTheme()
  const Icon = ICONS[social.icon]

  return (
    <a
      href={social.href}
      aria-label={social.label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:scale-110 hover:-translate-y-0.5"
      style={{
        border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
        color: isDark ? '#6B7280' : '#9CA3AF',
        background: 'transparent',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(245,158,11,0.5)'
        e.currentTarget.style.color = '#F59E0B'
        e.currentTarget.style.background = 'rgba(245,158,11,0.08)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
        e.currentTarget.style.color = isDark ? '#6B7280' : '#9CA3AF'
        e.currentTarget.style.background = 'transparent'
      }}
    >
      {Icon && <Icon size={size} />}
    </a>
  )
}
