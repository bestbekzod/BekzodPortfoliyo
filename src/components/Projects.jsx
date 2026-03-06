import { useState, useMemo } from 'react'
import { Github, Search, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { PROJECTS } from '../data'
import FadeIn from './FadeIn'
import ProjectCard from './ProjectCard'

const FILTERS = ['All', 'Featured', 'Open Source']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const { isDark } = useTheme()

  const filtered = useMemo(() => {
    let list = PROJECTS
    if (filter === 'Featured') list = list.filter(p => p.featured)
    else if (filter === 'Open Source') list = list.filter(p => p.category === 'Open Source')
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tech.some(t => t.toLowerCase().includes(q))
      )
    }
    return list
  }, [filter, search])

  const bg = isDark ? '#0A0A0E' : '#FAFAFA'
  const inputBg = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'
  const inputBorder = isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'

  return (
    <section id="projects" className="py-32" style={{ background: bg }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <FadeIn className="mb-6">
          <p className="text-xs font-bold tracking-widest uppercase mb-3 text-amber-400">
            03 / Projects
          </p>
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <h2
              className="font-black leading-none"
              style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: isDark ? '#FFFFFF' : '#111827', letterSpacing: '-0.03em' }}
            >
              Selected{' '}
              <span style={{ WebkitTextStroke: `2px #F59E0B`, color: 'transparent' }}>
                work.
              </span>
            </h2>
          </div>
        </FadeIn>

        {/* Controls */}
        <FadeIn delay={100}>
          <div className="flex flex-col sm:flex-row gap-4 mb-12 mt-8">
            {/* Filter tabs */}
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200 hover:scale-105"
                  style={
                    filter === f
                      ? { background: 'linear-gradient(135deg,#F59E0B,#F97316)', color: '#000' }
                      : {
                          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                          color: isDark ? '#6B7280' : '#9CA3AF',
                          background: 'transparent',
                        }
                  }
                >
                  {f} {f === 'All' ? `(${PROJECTS.length})` : `(${PROJECTS.filter(p => f === 'Featured' ? p.featured : p.category === f).length})`}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative sm:ml-auto">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6B7280' }} />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-9 py-2 rounded-lg text-sm outline-none transition-all duration-200 w-full sm:w-56"
                style={{
                  background: inputBg,
                  border: inputBorder,
                  color: isDark ? '#FFFFFF' : '#111827',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.5)'}
                onBlur={e => e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-400"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <FadeIn key={p.title} delay={i * 80}>
                <ProjectCard project={p} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-6xl mb-4">🔍</p>
            <p className="font-bold text-lg" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
              No projects found for "{search}"
            </p>
            <button
              onClick={() => { setSearch(''); setFilter('All') }}
              className="mt-4 text-sm text-amber-400 underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* CTA */}
        <FadeIn className="text-center mt-16">
          <a
            href="https://github.com/bekzod"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-105"
            style={{
              border: '1px solid rgba(245,158,11,0.4)',
              color: '#F59E0B',
              background: 'transparent',
            }}
          >
            View all on GitHub <Github size={16} />
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
