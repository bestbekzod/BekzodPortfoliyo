import { Briefcase, GraduationCap, MapPin, Award, Layers } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SKILLS, EXPERIENCE, EDUCATION, CERTIFICATIONS, SOCIALS } from '../data'
import FadeIn from './FadeIn'
import SkillBar from './SkillBar'
import SocialIcon from './SocialIcon'

function TimelineItem({ item, isDark }) {
  return (
    <div className="relative">
      <div
        className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full border-2"
        style={{ background: '#F59E0B', borderColor: isDark ? '#0D0D12' : '#F3F4F6' }}
      />
      <p className="font-black text-sm" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>
        {item.role || item.degree}
      </p>
      <div className="flex items-center gap-2 mt-0.5 mb-2">
        <span className="text-xs font-bold text-amber-400">{item.company || item.school}</span>
        <span className="text-xs" style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}>{item.period}</span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
        {item.desc}
      </p>
    </div>
  )
}

export default function About() {
  const { isDark } = useTheme()

  const bg = isDark ? '#0D0D12' : '#F9FAFB'
  const cardBg = isDark ? 'rgba(255,255,255,0.02)' : '#FFFFFF'
  const cardBorder = isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'
  const timelineLine = isDark ? 'rgba(245,158,11,0.2)' : 'rgba(245,158,11,0.3)'

  return (
    <section id="about" className="py-32" style={{ background: bg }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <FadeIn className="mb-20">
          <p className="text-xs font-bold tracking-widest uppercase mb-3 text-amber-400">
            02 / About
          </p>
          <h2
            className="font-black leading-none"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: isDark ? '#FFFFFF' : '#111827', letterSpacing: '-0.03em' }}
          >
            Crafting code with{' '}
            <span style={{ WebkitTextStroke: `2px #F59E0B`, color: 'transparent' }}>
              intention.
            </span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Bio Card */}
          <FadeIn delay={100} className="lg:col-span-1">
            <div className="rounded-2xl p-8 h-full" style={{ background: cardBg, border: cardBorder }}>
              {/* Avatar */}
              <div
                className="w-24 h-24 rounded-2xl mb-6 flex items-center justify-center font-black text-2xl text-black shadow-lg"
                style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)' }}
              >
                BM
              </div>
              <h3 className="font-black text-xl mb-1" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>
                Bekzod Mirodilov
              </h3>
              <p className="text-sm mb-1 text-amber-400 font-semibold">Frontend Developer</p>
              <p className="text-sm mb-5 flex items-center gap-1" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
                <MapPin size={12} /> Tashkent, Uzbekistan
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: isDark ? '#9CA3AF' : '#6B7280' }}>
                I'm a Frontend Developer passionate about building fast, beautiful, and accessible web experiences.
                I love the intersection of engineering precision and design craft — great UI should feel effortless.
              </p>
              <div className="flex gap-3 flex-wrap">
                {SOCIALS.map(s => <SocialIcon key={s.label} social={s} size={18} />)}
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Skills */}
            <FadeIn delay={150}>
              <div className="rounded-2xl p-8" style={{ background: cardBg, border: cardBorder }}>
                <h3 className="font-black text-lg mb-6 flex items-center gap-2" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>
                  <Layers size={18} className="text-amber-400" /> Skills
                </h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  {SKILLS.map(sk => (
                    <SkillBar key={sk.name} name={sk.name} level={sk.level} color={sk.color} />
                  ))}
                </div>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Experience */}
              <FadeIn delay={200}>
                <div className="rounded-2xl p-8 h-full" style={{ background: cardBg, border: cardBorder }}>
                  <h3 className="font-black text-lg mb-6 flex items-center gap-2" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>
                    <Briefcase size={18} className="text-amber-400" /> Experience
                  </h3>
                  <div className="relative pl-5">
                    <div className="absolute left-0 top-2 bottom-2 w-px" style={{ background: timelineLine }} />
                    <div className="flex flex-col gap-7">
                      {EXPERIENCE.map((e, i) => (
                        <TimelineItem key={i} item={e} isDark={isDark} />
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Education + Certs */}
              <FadeIn delay={250}>
                <div className="rounded-2xl p-8 h-full" style={{ background: cardBg, border: cardBorder }}>
                  <h3 className="font-black text-lg mb-6 flex items-center gap-2" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>
                    <GraduationCap size={18} className="text-amber-400" /> Education
                  </h3>
                  <div className="relative pl-5">
                    <div className="absolute left-0 top-2 bottom-2 w-px" style={{ background: timelineLine }} />
                    <div className="flex flex-col gap-7">
                      {EDUCATION.map((e, i) => (
                        <TimelineItem key={i} item={e} isDark={isDark} />
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mt-8 pt-6" style={{ borderTop: cardBorder }}>
                    <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}>
                      Certifications
                    </p>
                    {CERTIFICATIONS.map(c => (
                      <div key={c} className="flex items-center gap-2 mb-2">
                        <Award size={12} className="text-amber-400 shrink-0" />
                        <span className="text-xs" style={{ color: isDark ? '#9CA3AF' : '#6B7280' }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
