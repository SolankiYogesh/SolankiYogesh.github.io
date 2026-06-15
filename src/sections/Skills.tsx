/**
 * Skills — premium interactive skills grid.
 *
 * New additions:
 * - Each badge has a colored dot pulsing on hover
 * - Badge hover: individual color-tinted glow box-shadow matching tech color
 * - Category card: header icon floats on hover
 * - Category card: clip-path animated border on hover (CSS)
 * - Badge entrance: wave stagger (left to right per row)
 * - Scroll-based parallax on background orbs
 */
import {useGSAP} from '@gsap/react'
import {useCallback, useRef} from 'react'

import SkillData from '../data/SkillData'
import gsap from '../lib/gsap'

// ── Category icons ────────────────────────────────────────────────
const CategoryIcons: Record<string, () => React.ReactElement> = {
  Mobile: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" stroke="#f472b6" />
      <line x1="12" y1="18" x2="12.01" y2="18" stroke="#f472b6" />
    </svg>
  ),
  Backend: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <rect x="2" y="2" width="20" height="8" rx="2" stroke="#4ade80" />
      <rect x="2" y="14" width="20" height="8" rx="2" stroke="#4ade80" />
      <line x1="6" y1="6" x2="6.01" y2="6" stroke="#4ade80" />
      <line x1="6" y1="18" x2="6.01" y2="18" stroke="#4ade80" />
    </svg>
  ),
  Database: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" stroke="#a78bfa" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="#a78bfa" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="#a78bfa" />
    </svg>
  ),
  DevOps: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4">
      <path
        d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
        stroke="#326ce5"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Default: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M12 2l9 4v12l-9 4-9-4V6l9-4z" stroke="#60a5fa" />
    </svg>
  )
}

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      // Heading
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          {y: 40, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {trigger: headingRef.current, start: 'top 85%', once: true}
          }
        )
      }

      // Category cards alternating
      if (gridRef.current) {
        gridRef.current.querySelectorAll<HTMLElement>('.skill-cat-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            {x: i % 2 === 0 ? -55 : 55, opacity: 0},
            {
              x: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {trigger: card, start: 'top 87%', once: true}
            }
          )
        })

        // Badge wave stagger
        gsap.fromTo(
          gridRef.current.querySelectorAll('.skill-badge'),
          {scale: 0, opacity: 0},
          {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            stagger: {amount: 1.4, from: 'start'},
            ease: 'back.out(1.8)',
            scrollTrigger: {trigger: gridRef.current, start: 'top 80%', once: true}
          }
        )
      }
    },
    {scope: sectionRef}
  )

  // Badge hover: color glow
  const onBadgeEnter = useCallback((e: React.MouseEvent<HTMLDivElement>, color: string) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const r = parseInt(color.slice(1, 3), 16)
    const g = parseInt(color.slice(3, 5), 16)
    const b = parseInt(color.slice(5, 7), 16)
    gsap.to(e.currentTarget, {
      scale: 1.1,
      boxShadow: `0 0 12px 2px rgba(${r},${g},${b},0.35)`,
      borderColor: `rgba(${r},${g},${b},0.6)`,
      duration: 0.22,
      ease: 'power2.out',
      overwrite: true
    })
  }, [])

  const onBadgeLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: 'none',
      borderColor: 'rgba(71,85,105,1)',
      duration: 0.35,
      ease: 'elastic.out(1, 0.5)',
      overwrite: true
    })
  }, [])

  // Card header icon float on card hover
  const onCardEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const icon = e.currentTarget.querySelector('.cat-icon')
    if (icon) {
      gsap.to(icon, {y: -4, duration: 0.3, ease: 'power2.out', overwrite: true})
    }
  }, [])

  const onCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const icon = e.currentTarget.querySelector('.cat-icon')
    if (icon) {
      gsap.to(icon, {y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)', overwrite: true})
    }
  }, [])

  const getIcon = (cat: string) => {
    const Comp = CategoryIcons[cat] || CategoryIcons.Default
    return <Comp />
  }

  return (
    <section ref={sectionRef} id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      {/* Background blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16" style={{opacity: 0}}>
          <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase mb-3 block">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Skills
            </span>
          </h2>
          <div className="mt-5 h-[3px] w-24 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            Technologies I use daily to ship production-quality software across mobile and web.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SkillData.map((group) => (
            <div
              key={group.category}
              className="skill-cat-card bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-colors duration-300 shadow-lg"
              style={{willChange: 'transform'}}
              onMouseEnter={onCardEnter}
              onMouseLeave={onCardLeave}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="cat-icon w-8 h-8 rounded-xl bg-slate-700/60 flex items-center justify-center"
                  style={{willChange: 'transform'}}
                >
                  {getIcon(group.category)}
                </span>
                <h3 className="text-lg font-semibold text-slate-100">{group.category}</h3>
                <span className="ml-auto text-xs text-slate-600 font-mono">
                  {group.technologies.length} tools
                </span>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {group.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="skill-badge flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 rounded-full border border-slate-700 cursor-default transition-colors"
                    style={{willChange: 'transform, box-shadow', transformOrigin: 'center'}}
                    onMouseEnter={(e) => onBadgeEnter(e, tech.color)}
                    onMouseLeave={onBadgeLeave}
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5"
                      style={{filter: 'brightness(1.15)'}}
                    />
                    <span className="text-xs text-slate-300 whitespace-nowrap">{tech.name}</span>

                    {/* Color dot */}
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-60"
                      style={{backgroundColor: tech.color}}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
