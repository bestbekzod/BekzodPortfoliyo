import { Briefcase, FolderOpen, Globe, Star, ChevronDown, Zap, Download, ArrowRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SOCIALS, STATS, TECH_STACK } from '../data'
import StatCard from './StatCard'
import SocialIcon from './SocialIcon'

const ICON_MAP = { briefcase: Briefcase, folder: FolderOpen, globe: Globe, star: Star }

export default function Home() {
  const { isDark } = useTheme()

  const bg = isDark ? '#0A0A0E' : '#FAFAFA'
  const textMain = isDark ? '#FFFFFF' : '#111827'
  const textMuted = isDark ? '#6B7280' : '#9CA3AF'
  const gridColor = isDark ? 'rgba(245,158,11,0.04)' : 'rgba(245,158,11,0.06)'

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: bg }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(${gridColor} 1px, transparent 1px),
            linear-gradient(90deg, ${gridColor} 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Amber glow */}
      <div
        className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${isDark ? 'rgba(245,158,11,0.1)' : 'rgba(245,158,11,0.06)'} 0%, transparent 70%)`,
          filter: 'blur(80px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 animate-fadeSlideDown"
              style={{
                border: '1px solid rgba(245,158,11,0.35)',
                color: '#F59E0B',
                background: 'rgba(245,158,11,0.08)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-ring"
                style={{ background: '#22C55E', display: 'inline-block' }}
              />
              Available for Work
            </div>

            {/* Headline */}
            <h1
              className="font-black leading-none mb-6 animate-fadeSlideUp delay-100"
              style={{ fontSize: 'clamp(3rem,7vw,5.5rem)', color: textMain, letterSpacing: '-0.03em' }}
            >
              Frontend
              <br />
              <span style={{ WebkitTextStroke: `2px #F59E0B`, color: 'transparent' }}>
                Developer
              </span>
              <br />
              & Creator
            </h1>

            <p
              className="text-lg leading-relaxed mb-10 max-w-lg animate-fadeSlideUp delay-200"
              style={{ color: textMuted }}
            >
              I build fast, beautiful, and accessible digital products. Based in{' '}
              <span className="text-amber-400 font-semibold">Tashkent, Uzbekistan</span>{' '}
              — crafting pixel-perfect UIs with React, Next.js, and TypeScript.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10 animate-fadeSlideUp delay-300">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-black transition-all duration-200 hover:scale-105 hover:shadow-amber-400/30 hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)', boxShadow: '0 0 24px rgba(245,158,11,0.25)' }}
              >
                View Projects <ArrowRight size={16} />
              </button>
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 hover:scale-105"
                style={{ border: '1px solid rgba(245,158,11,0.4)', color: '#F59E0B', background: 'transparent' }}
              >
                <Download size={16} /> Download CV
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 animate-fadeSlideUp delay-400">
              {SOCIALS.map(s => <SocialIcon key={s.label} social={s} />)}
            </div>
          </div>

          {/* Right — Stats */}
          <div className="animate-fadeSlideUp delay-300">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <StatCard key={i} value={s.value} label={s.label} icon={ICON_MAP[s.icon]} />
              ))}

              {/* Tech stack card */}
              <div
                className="col-span-2 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
                  border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)',
                }}
              >
                <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: isDark ? '#4B5563' : '#9CA3AF' }}>
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECH_STACK.map(t => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-semibold transition-transform hover:scale-105 cursor-default"
                      style={{
                        background: 'rgba(245,158,11,0.1)',
                        border: '1px solid rgba(245,158,11,0.2)',
                        color: '#D97706',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 flex flex-col items-center gap-1.5 animate-floatBounce"
          style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </section>
  )
}
