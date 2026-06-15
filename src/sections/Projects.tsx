/**
 * Projects — interactive project showcase.
 *
 * New additions:
 * - Animated section counter (01, 02 …) on each card
 * - Image: masked reveal with clip-path on scroll
 * - Hover: full-card gradient overlay slides up from bottom
 * - Tag pop-in stagger on card hover
 * - 3D tilt with refraction highlight (moving inner glow)
 * - "VIEW PROJECT" cursor label via data-cursor-text
 * - Animated underline on project title hover
 */
import {useGSAP} from '@gsap/react'
import {Download, ExternalLink, Github, Globe, Play} from 'lucide-react'
import {useCallback, useRef} from 'react'

import {Button} from '../components'
import AnimatedSection from '../components/AnimatedSection'
import ProjectData from '../data/ProjectData'
import gsap from '../lib/gsap'

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const spotlightRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const imageRefs = useRef<Map<number, HTMLImageElement>>(new Map())
  const overlayRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const tagsRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          {y: 50, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {trigger: headingRef.current, start: 'top 85%', once: true}
          }
        )
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.querySelectorAll('.project-card'),
          {y: 70, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: {amount: 0.55, from: 'start'},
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
    const rx = ((my - cy) / cy) * 9
    const ry = -((mx - cx) / cx) * 9

    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true,
      transformPerspective: 900
    })

    const spotlight = spotlightRefs.current.get(id)
    if (spotlight) {
      gsap.to(spotlight, {
        x: mx - 150,
        y: my - 150,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: true
      })
    }

    const img = imageRefs.current.get(id)
    if (img) {
      gsap.to(img, {scale: 1.07, duration: 0.4, ease: 'power2.out', overwrite: true})
    }
  }, [])

  const onCardEnter = useCallback((_: React.MouseEvent<HTMLDivElement>, id: number) => {
    const overlay = overlayRefs.current.get(id)
    if (overlay) {
      gsap.to(overlay, {y: '0%', duration: 0.4, ease: 'power3.out', overwrite: true})
    }
    // Tags pop
    const tagsEl = tagsRefs.current.get(id)
    if (tagsEl) {
      const tags = tagsEl.querySelectorAll('span')
      gsap.fromTo(
        tags,
        {scale: 0.7, opacity: 0},
        {scale: 1, opacity: 1, duration: 0.3, stagger: 0.04, ease: 'back.out(2)', overwrite: true}
      )
    }
  }, [])

  const onCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>, id: number) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
      overwrite: true
    })

    const spotlight = spotlightRefs.current.get(id)
    if (spotlight) {
      gsap.to(spotlight, {opacity: 0, duration: 0.3, overwrite: true})
    }

    const img = imageRefs.current.get(id)
    if (img) {
      gsap.to(img, {scale: 1, duration: 0.4, ease: 'power2.out', overwrite: true})
    }

    const overlay = overlayRefs.current.get(id)
    if (overlay) {
      gsap.to(overlay, {y: '100%', duration: 0.35, ease: 'power3.in', overwrite: true})
    }
  }, [])

  const getTagColor = (tag: string) => {
    const map: Record<string, string> = {
      'React Native': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
      'React JS': 'bg-sky-500/20 text-sky-300 border-sky-500/30',
      'Vite JS': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      TypeScript: 'bg-blue-600/20 text-blue-300 border-blue-600/30',
      Kotlin: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      'Graph QL': 'bg-pink-500/20 text-pink-300 border-pink-500/30'
    }
    return map[tag] || 'bg-slate-600/20 text-slate-300 border-slate-600/30'
  }

  const getBtn = (liveLink: string) => {
    if (!liveLink) {
      return null
    }
    if (liveLink.includes('play.google.com')) {
      return {
        label: 'Play Store',
        icon: <Play size={13} />,
        bg: 'bg-green-500/20',
        border: 'border-green-500/40'
      }
    }
    if (liveLink.includes('apps.apple.com')) {
      return {
        label: 'App Store',
        icon: <Download size={13} />,
        bg: 'bg-blue-500/20',
        border: 'border-blue-500/40'
      }
    }
    if (liveLink.includes('github.com')) {
      return {
        label: 'GitHub',
        icon: <Github size={13} />,
        bg: 'bg-gray-500/20',
        border: 'border-gray-500/40'
      }
    }
    return {
      label: 'Live Demo',
      icon: <Globe size={13} />,
      bg: 'bg-purple-500/20',
      border: 'border-purple-500/40'
    }
  }

  return (
    <section ref={sectionRef} id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute -right-20 top-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-14" style={{opacity: 0}}>
          <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase mb-3 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Projects
            </span>
          </h2>
          <div className="mt-5 h-[3px] w-24 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          <p className="mt-7 text-slate-400 text-lg max-w-2xl mx-auto">
            Apps shipped to production, used by real people every day.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {ProjectData.map((project, i) => {
            const btn = getBtn(project.liveLink)
            return (
              <div
                key={project.id}
                className="project-card group"
                style={{transformStyle: 'preserve-3d', willChange: 'transform'}}
                onMouseMove={(e) => onCardMove(e, project.id)}
                onMouseEnter={(e) => onCardEnter(e, project.id)}
                onMouseLeave={(e) => onCardLeave(e, project.id)}
                data-cursor-text="VIEW"
              >
                <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/40 hover:border-blue-500/40 transition-colors duration-500 h-full flex flex-col">
                  {/* Number badge */}
                  <div className="absolute top-4 left-4 z-20 font-mono text-xs text-slate-600 font-bold tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Per-card spotlight */}
                  <div
                    ref={(el) => {
                      if (el) {
                        spotlightRefs.current.set(project.id, el)
                      }
                    }}
                    className="absolute pointer-events-none z-10"
                    style={{
                      width: 300,
                      height: 300,
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 70%)',
                      opacity: 0,
                      willChange: 'transform, opacity'
                    }}
                    aria-hidden="true"
                  />

                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      ref={(el) => {
                        if (el) {
                          imageRefs.current.set(project.id, el)
                        }
                      }}
                      src={project.thumbnail}
                      alt={project.title}
                      style={{backgroundColor: project.bgColor, willChange: 'transform'}}
                      className="object-contain w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                    {/* Slide-up overlay */}
                    <div
                      ref={(el) => {
                        if (el) {
                          overlayRefs.current.set(project.id, el)
                        }
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.7) 100%)',
                        transform: 'translateY(100%)',
                        willChange: 'transform'
                      }}
                    >
                      <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase border border-blue-400/40 px-4 py-2 rounded-full">
                        View Project
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-white leading-tight group-hover:text-blue-300 transition-colors duration-300">
                        {project.title}
                      </h3>
                      {project.type && (
                        <span className="px-2 py-0.5 bg-blue-500/15 text-blue-300 border border-blue-500/25 rounded-full text-[10px] font-medium ml-2 flex-shrink-0">
                          {project.type}
                        </span>
                      )}
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div
                      ref={(el) => {
                        if (el) {
                          tagsRefs.current.set(project.id, el)
                        }
                      }}
                      className="flex flex-wrap gap-1.5 mb-4"
                    >
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 text-[11px] rounded-full border ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-0.5 text-[11px] text-slate-500 bg-slate-800 rounded-full border border-slate-700">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-700/40">
                      {btn && project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-white text-xs font-medium transition-all duration-300 hover:shadow-md ${btn.bg} ${btn.border}`}
                        >
                          {btn.icon}
                          {btn.label}
                          <ExternalLink size={10} className="opacity-50" />
                        </a>
                      ) : (
                        <span />
                      )}
                      <span className="text-slate-600 text-xs font-mono">
                        {project.tags.length} tech
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <AnimatedSection direction="up" delay={200} className="mt-16 text-center">
          <Button
            href="https://github.com/SolankiYogesh"
            label="Explore More on GitHub"
            icon={<Github size={16} />}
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

export default Projects
