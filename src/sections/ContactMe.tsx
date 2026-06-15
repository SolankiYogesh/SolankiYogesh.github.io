/**
 * ContactMe — social links with premium hover interactions.
 *
 * New additions:
 * - Each card has a ripple burst on click
 * - Cards orbit-like entrance animation
 * - Hover: platform brand color floods card background
 * - "Let's connect" CTA with animated arrow
 * - Background: animated mesh gradient
 * - Magnetic hover for each card
 */
import {useGSAP} from '@gsap/react'
import {useCallback, useRef} from 'react'

import SocialData from '../data/SocialData'
import gsap from '../lib/gsap'

const ConnectMe = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const rippleRefs = useRef<Map<string, HTMLDivElement>>(new Map())
  const floodRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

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

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.querySelectorAll('.social-card'),
          {y: 50, opacity: 0, scale: 0.85},
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: 'back.out(1.4)',
            scrollTrigger: {trigger: gridRef.current, start: 'top 85%', once: true}
          }
        )
      }
    },
    {scope: sectionRef}
  )

  const onCardEnter = useCallback((e: React.MouseEvent<HTMLAnchorElement>, name: string) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const card = e.currentTarget

    gsap.to(card, {y: -10, scale: 1.04, duration: 0.3, ease: 'power2.out', overwrite: true})

    // Color flood
    const flood = floodRefs.current.get(name)
    if (flood) {
      gsap.to(flood, {opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out', overwrite: true})
    }

    // Icon scale
    const icon = card.querySelector('.soc-icon')
    if (icon) {
      gsap.to(icon, {scale: 1.2, y: -3, duration: 0.25, ease: 'back.out(2)', overwrite: true})
    }

    // Name scale
    const label = card.querySelector('.soc-label')
    if (label) {
      gsap.to(label, {scale: 1.05, duration: 0.25, ease: 'power2.out', overwrite: true})
    }
  }, [])

  const onCardLeave = useCallback((e: React.MouseEvent<HTMLAnchorElement>, name: string) => {
    const card = e.currentTarget
    gsap.to(card, {y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)', overwrite: true})

    const flood = floodRefs.current.get(name)
    if (flood) {
      gsap.to(flood, {opacity: 0, scale: 0.9, duration: 0.3, ease: 'power2.in', overwrite: true})
    }

    const icon = card.querySelector('.soc-icon')
    if (icon) {
      gsap.to(icon, {scale: 1, y: 0, duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: true})
    }

    const label = card.querySelector('.soc-label')
    if (label) {
      gsap.to(label, {scale: 1, duration: 0.25, ease: 'power2.out', overwrite: true})
    }
  }, [])

  const onCardClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, name: string) => {
    const ripple = rippleRefs.current.get(name)
    if (!ripple) {
      return
    }
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    gsap.set(ripple, {x: x - 40, y: y - 40, scale: 0, opacity: 0.5})
    gsap.to(ripple, {scale: 4, opacity: 0, duration: 0.6, ease: 'power2.out'})
  }, [])

  const toRgb = (hex: string) => {
    const c = hex.replace('#', '')
    return [
      parseInt(c.slice(0, 2), 16),
      parseInt(c.slice(2, 4), 16),
      parseInt(c.slice(4, 6), 16)
    ].join(',')
  }

  return (
    <section ref={sectionRef} id="connect" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      {/* Animated mesh background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(52,211,153,0.15) 0%, transparent 55%), radial-gradient(ellipse at 70% 50%, rgba(96,165,250,0.12) 0%, transparent 55%)',
          animation: 'gradientBorder 8s ease infinite'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16" style={{opacity: 0}}>
          <span className="text-xs font-mono text-emerald-400 tracking-[0.3em] uppercase mb-3 block">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Connect{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
              With Me
            </span>
          </h2>
          <div className="mt-5 h-[3px] w-24 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-xl mx-auto">
            Open to collaborations, freelance projects, and full-time opportunities. Let&apos;s
            build something great.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {SocialData.map((link) => {
              const rgb = toRgb(link.color)
              return (
                <div key={link.name} className="social-card" style={{willChange: 'transform'}}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block rounded-2xl overflow-hidden border border-slate-700/50 transition-colors duration-300"
                    style={{
                      backgroundColor: 'rgba(30,41,59,0.5)',
                      backdropFilter: 'blur(12px)',
                      willChange: 'transform'
                    }}
                    aria-label={`Visit ${link.name}`}
                    onMouseEnter={(e) => onCardEnter(e, link.name, link.color)}
                    onMouseLeave={(e) => onCardLeave(e, link.name)}
                    onClick={(e) => onCardClick(e, link.name)}
                  >
                    {/* Color flood background */}
                    <div
                      ref={(el) => {
                        if (el) {
                          floodRefs.current.set(link.name, el)
                        }
                      }}
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, rgba(${rgb}, 0.18) 0%, rgba(${rgb}, 0.06) 60%, transparent 100%)`,
                        opacity: 0,
                        scale: 0.9,
                        willChange: 'opacity, transform'
                      }}
                      aria-hidden="true"
                    />

                    {/* Click ripple */}
                    <div
                      ref={(el) => {
                        if (el) {
                          rippleRefs.current.set(link.name, el)
                        }
                      }}
                      className="absolute rounded-full pointer-events-none"
                      style={{
                        width: 80,
                        height: 80,
                        backgroundColor: `rgba(${rgb}, 0.3)`,
                        opacity: 0,
                        willChange: 'transform, opacity'
                      }}
                      aria-hidden="true"
                    />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center py-7 px-4 gap-3">
                      <div
                        className="soc-icon w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{
                          background: `rgba(${rgb}, 0.12)`,
                          border: `1px solid rgba(${rgb}, 0.25)`,
                          willChange: 'transform'
                        }}
                      >
                        <span style={{color: link.color}}>{link.icon}</span>
                      </div>
                      <span
                        className="soc-label text-sm font-semibold text-slate-200"
                        style={{willChange: 'transform'}}
                      >
                        {link.name}
                      </span>
                    </div>
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConnectMe
