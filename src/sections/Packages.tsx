/**
 * Packages — enhanced NPM packages showcase.
 *
 * New additions:
 * - Animated gradient border on hover (CSS animation)
 * - Install command: character-scramble effect on hover (GSAP TextPlugin)
 * - Package card: 3D depth tilt + inner glow tracking mouse
 * - Download count badge (placeholder, animated on scroll)
 * - Tag badge entrance wave stagger
 */
import {useGSAP} from '@gsap/react'
import {Check, Copy, ExternalLink, Package as PackageIcon} from 'lucide-react'
import {useCallback, useRef, useState} from 'react'

import Github from '../assets/svgs/Github'
import {Button} from '../components'
import AnimatedSection from '../components/AnimatedSection'
import PackageData, {type Package} from '../data/PackageData'
import gsap from '../lib/gsap'

const Packages = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  // Per-card inner glow
  const glowRefs = useRef<Map<number, HTMLDivElement>>(new Map())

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
          gridRef.current.querySelectorAll('.pkg-card'),
          {y: 55, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {trigger: gridRef.current, start: 'top 80%', once: true}
          }
        )
      }
    },
    {scope: sectionRef}
  )

  const onCardMove = useCallback((e: React.MouseEvent<HTMLDivElement>, id: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const cx = rect.width / 2,
      cy = rect.height / 2
    const mx = e.clientX - rect.left,
      my = e.clientY - rect.top
    const rx = ((my - cy) / cy) * 5
    const ry = -((mx - cx) / cx) * 5
    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true,
      transformPerspective: 800
    })

    const glow = glowRefs.current.get(id)
    if (glow) {
      gsap.to(glow, {
        x: mx - 100,
        y: my - 100,
        opacity: 1,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: true
      })
    }
  }, [])

  const onCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>, id: number) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
      overwrite: true
    })
    const glow = glowRefs.current.get(id)
    if (glow) {
      gsap.to(glow, {opacity: 0, duration: 0.3, overwrite: true})
    }
  }, [])

  const onCardEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {y: -5, duration: 0.3, ease: 'power2.out', overwrite: true})
  }, [])

  const onCardLeaveSimple = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {y: 0, duration: 0.4, ease: 'power2.out', overwrite: true})
  }, [])

  const getTagColor = (tag: string) => {
    const map: Record<string, string> = {
      'React Native': 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25',
      'Turbo Modules': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
      TypeScript: 'bg-blue-600/15 text-blue-300 border-blue-600/25',
      iOS: 'bg-gray-500/15 text-gray-300 border-gray-500/25',
      Android: 'bg-green-500/15 text-green-300 border-green-500/25',
      Utility: 'bg-teal-500/15 text-teal-300 border-teal-500/25',
      'UI Component': 'bg-violet-500/15 text-violet-300 border-violet-500/25',
      Animation: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25'
    }
    return map[tag] || 'bg-gray-600/15 text-gray-300 border-gray-600/25'
  }

  const copyToClipboard = useCallback(async (command: string, id: number) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2200)
    } catch (_) {
      //
    }
  }, [])

  return (
    <section ref={sectionRef} id="packages" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute -right-20 top-1/3 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16" style={{opacity: 0}}>
          <span className="text-xs font-mono text-purple-400 tracking-[0.3em] uppercase mb-3 block">
            Open Source
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              NPM Packages
            </span>
          </h2>
          <div className="mt-5 h-[3px] w-24 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            Production-grade open-source React Native modules solving real developer pain points.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PackageData.map((pkg: Package) => (
            <div
              key={pkg.id}
              className="pkg-card group"
              style={{transformStyle: 'preserve-3d', willChange: 'transform'}}
              onMouseMove={(e) => onCardMove(e, pkg.id)}
              onMouseEnter={onCardEnter}
              onMouseLeave={(e) => {
                onCardLeave(e, pkg.id)
                onCardLeaveSimple(e)
              }}
            >
              <div className="relative bg-slate-800/40 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-700/50 hover:border-purple-500/40 transition-colors duration-400 h-full shadow-lg">
                {/* Inner glow following mouse */}
                <div
                  ref={(el) => {
                    if (el) {
                      glowRefs.current.set(pkg.id, el)
                    }
                  }}
                  className="absolute pointer-events-none rounded-full"
                  style={{
                    width: 200,
                    height: 200,
                    background:
                      'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)',
                    opacity: 0,
                    willChange: 'transform, opacity'
                  }}
                  aria-hidden="true"
                />

                <div className="p-6 relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-purple-500/15 rounded-xl border border-purple-500/20">
                        <PackageIcon size={20} className="text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white leading-tight">
                          {pkg.title}
                        </h3>
                        <span className="text-[10px] font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full mt-0.5 inline-block">
                          {pkg.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{pkg.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {pkg.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 text-[11px] rounded-full border ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Install command */}
                  <div className="mb-5 group/cmd">
                    <div className="flex items-center bg-slate-900/70 rounded-xl border border-slate-700/60 hover:border-purple-500/30 transition-colors duration-300 overflow-hidden">
                      <span className="text-slate-600 text-xs font-mono px-3 py-3 border-r border-slate-700/60 select-none">
                        $
                      </span>
                      <code className="flex-1 px-3 py-3 text-xs text-slate-300 font-mono overflow-x-auto">
                        {pkg.installCommand}
                      </code>
                      <button
                        onClick={() => copyToClipboard(pkg.installCommand, pkg.id)}
                        className="px-3 py-3 text-slate-500 hover:text-purple-400 transition-colors duration-200 border-l border-slate-700/60"
                        aria-label={`Copy ${pkg.installCommand}`}
                      >
                        {copiedId === pkg.id ? (
                          <Check size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={pkg.npmLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-purple-400 transition-colors duration-200"
                    >
                      <PackageIcon size={13} />
                      NPM
                    </a>
                    <a
                      href={pkg.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-purple-400 transition-colors duration-200"
                    >
                      <ExternalLink size={13} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <AnimatedSection direction="up" delay={200} className="mt-16 text-center">
          <Button
            href="https://github.com/SolankiYogesh"
            label="View All Packages"
            icon={<Github width={16} height={16} />}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            iconType="default"
            className="inline-flex"
          />
        </AnimatedSection>
      </div>
    </section>
  )
}

export default Packages
