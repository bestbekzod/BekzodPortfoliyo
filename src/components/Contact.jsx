import { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle, XCircle, Github, Linkedin, Twitter } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SOCIALS } from '../data'
import FadeIn from './FadeIn'
import InputField from './InputField'

function Toast({ status, onClose }) {
  if (!status) return null
  const isSuccess = status === 'sent'

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl transition-all duration-300"
      style={{
        background: isSuccess ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
        border: isSuccess ? '1px solid rgba(16,185,129,0.4)' : '1px solid rgba(239,68,68,0.4)',
        backdropFilter: 'blur(16px)',
        animation: 'fadeSlideUp 0.4s ease both',
      }}
    >
      {isSuccess
        ? <CheckCircle size={20} className="text-emerald-400 shrink-0" />
        : <XCircle size={20} className="text-red-400 shrink-0" />
      }
      <p className="text-sm font-semibold" style={{ color: isSuccess ? '#6EE7B7' : '#FCA5A5' }}>
        {isSuccess ? 'Message sent! I\'ll reply within 24 hours. 🎉' : 'Failed to send. Please try again.'}
      </p>
      <button onClick={onClose} className="ml-2 text-gray-400 hover:text-white transition-colors">
        <XCircle size={16} />
      </button>
    </div>
  )
}

const ICONS_MAP = { github: Github, linkedin: Linkedin, twitter: Twitter, mail: Mail }

export default function Contact() {
  const { isDark } = useTheme()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Message too short (min 10 chars)'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    // Simulate 90% success
    const success = Math.random() > 0.1
    setStatus(success ? 'sent' : 'error')
    if (success) setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus(null), 5000)
  }

  const bg = isDark ? '#0D0D12' : '#F9FAFB'
  const cardBg = isDark ? 'rgba(255,255,255,0.02)' : '#FFFFFF'
  const cardBorder = isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'

  return (
    <section id="contact" className="py-32 relative overflow-hidden" style={{ background: bg }}>
      {/* Glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <FadeIn className="mb-16">
          <p className="text-xs font-bold tracking-widest uppercase mb-3 text-amber-400">
            04 / Contact
          </p>
          <h2
            className="font-black leading-none"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: isDark ? '#FFFFFF' : '#111827', letterSpacing: '-0.03em' }}
          >
            Let's build something{' '}
            <span style={{ WebkitTextStroke: `2px #F59E0B`, color: 'transparent' }}>great.</span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <FadeIn delay={100} className="lg:col-span-2 flex flex-col gap-6">
            <p className="text-base leading-relaxed" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
              Whether you have a project in mind, want to collaborate, or just want to say hello — my inbox is always open.
            </p>

            {[
              { icon: Mail,    label: 'Email',         value: 'bekzod@example.com', href: 'mailto:bekzod@example.com' },
              { icon: MapPin,  label: 'Location',      value: 'Tashkent, Uzbekistan', href: null },
              { icon: Clock,   label: 'Response Time', value: 'Within 24 hours', href: null },
            ].map(item => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: cardBg, border: cardBorder }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-amber-400" style={{ background: 'rgba(245,158,11,0.1)' }}>
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}>
                    {item.label}
                  </p>
                  {item.href
                    ? <a href={item.href} className="text-sm font-semibold hover:text-amber-400 transition-colors" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>{item.value}</a>
                    : <p className="text-sm font-semibold" style={{ color: isDark ? '#FFFFFF' : '#111827' }}>{item.value}</p>
                  }
                </div>
              </div>
            ))}

            {/* Socials */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}>
                Follow Me
              </p>
              <div className="flex gap-3">
                {SOCIALS.map(s => {
                  const Icon = ICONS_MAP[s.icon]
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5"
                      style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', color: '#F59E0B' }}
                    >
                      {Icon && <Icon size={16} />}
                      <span className="hidden sm:inline">{s.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={200} className="lg:col-span-3">
            <div className="rounded-2xl p-8" style={{ background: cardBg, border: cardBorder }}>
              <div className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <InputField label="Your Name" placeholder="John Doe" value={form.name} onChange={v => { setForm({ ...form, name: v }); setErrors({ ...errors, name: '' }) }} required />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <InputField label="Email Address" type="email" placeholder="john@example.com" value={form.email} onChange={v => { setForm({ ...form, email: v }); setErrors({ ...errors, email: '' }) }} required />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <InputField label="Subject" placeholder="Project Inquiry" value={form.subject} onChange={v => setForm({ ...form, subject: v })} />

                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-2" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
                    Message <span className="text-amber-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={e => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: '' }) }}
                    className="w-full rounded-xl px-4 py-3 text-sm resize-none outline-none transition-all duration-200"
                    style={{
                      background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                      border: errors.message ? '1px solid rgba(239,68,68,0.5)' : isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                      color: isDark ? '#FFFFFF' : '#111827',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'}
                    onBlur={e => e.target.style.borderColor = errors.message ? 'rgba(239,68,68,0.5)' : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                {/* Character count */}
                <p className="text-xs -mt-3" style={{ color: isDark ? '#4B5563' : '#D1D5DB' }}>
                  {form.message.length} characters {form.message.length < 10 && form.message.length > 0 ? `(${10 - form.message.length} more needed)` : ''}
                </p>

                <button
                  onClick={handleSubmit}
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-black text-black transition-all duration-200 hover:scale-[1.02] hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{ background: 'linear-gradient(135deg,#F59E0B,#F97316)', boxShadow: '0 0 24px rgba(245,158,11,0.25)' }}
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin-slow" />
                      Sending...
                    </>
                  ) : (
                    <>Send Message <Send size={16} /></>
                  )}
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <Toast status={status} onClose={() => setStatus(null)} />
    </section>
  )
}
