/**
 * Projects — sticky stacked deck. Each card pins near the top and scales
 * away as the next one slides over it. The showcase panel presents the app
 * icon on a branded tile with a glow pulled from the app's brand color,
 * a giant watermark index, and a 3D cursor tilt on desktop.
 */
import {useGSAP} from '@gsap/react'
import {ArrowUpRight, Play, Smartphone} from 'lucide-react'
import {useCallback, useRef} from 'react'

import SectionHeading from '../components/SectionHeading'
import ProjectData from '../data/ProjectData'
import {isTouchDevice, prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) {
        return
      }
      const cards = gsap.utils.toArray<HTMLElement>('.proj-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) {
          return
        }
        // As the next card slides over, tuck this one up and away: it shrinks
        // from its top edge and drifts up slightly. No dimming — depth comes
        // from the scale change and the shadow the incoming card casts.
        gsap.to(card, {
          scale: 0.94,
          y: -30,
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top 85%',
            end: 'top 18%',
            scrub: 0.4
          }
        })
      })
    },
    {scope: sectionRef}
  )

  const onTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) {
      return
    }
    const el = e.currentTarget.querySelector('.proj-tilt')
    if (!el) {
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(el, {
      rotateY: nx * 22,
      rotateX: -ny * 18,
      transformPerspective: 700,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }, [])

  const onTiltReset = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget.querySelector('.proj-tilt')
    if (!el) {
      return
    }
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.9,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto'
    })
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 md:py-40">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading index="02" eyebrow="Selected Work" title="Featured Projects" strokeWord={1} />

        <div className="flex flex-col gap-10 md:gap-16">
          {ProjectData.map((project, i) => (
            <div
              key={project.id}
              className="proj-card md:sticky md:top-24 will-change-transform"
              style={{zIndex: i + 1}}
            >
              <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_-24px_60px_-12px_rgba(0,0,0,0.65)] md:grid-cols-5">
                {/* Showcase panel */}
                <div
                  className="relative flex min-h-72 items-center justify-center overflow-hidden border-b border-line p-10 md:col-span-2 md:min-h-[26rem] md:border-r md:border-b-0"
                  onMouseMove={onTilt}
                  onMouseLeave={onTiltReset}
                >
                  {/* Brand glow + dot grid backdrop */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${project.bgColor}33 0%, transparent 65%)`
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, rgba(148,163,184,0.9) 1px, transparent 1px)',
                      backgroundSize: '22px 22px'
                    }}
                  />
                  {/* Watermark index */}
                  <span
                    className="text-stroke pointer-events-none absolute -bottom-8 -left-2 text-[11rem] leading-none font-bold opacity-25 select-none md:text-[13rem]"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* App icon tile */}
                  <div className="proj-tilt animate-float-y relative will-change-transform">
                    <div
                      className="pointer-events-none absolute -inset-6 rounded-[3rem] opacity-50 blur-2xl"
                      style={{background: project.bgColor}}
                    />
                    <div
                      className="relative flex size-36 items-center justify-center overflow-hidden rounded-[2.2rem] p-4 shadow-2xl ring-1 ring-white/15 md:size-44"
                      style={{background: project.bgColor}}
                    >
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} app icon`}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="absolute -right-3 -bottom-3 flex size-10 items-center justify-center rounded-full border border-line bg-bg text-accent shadow-lg">
                      <Smartphone size={16} />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center p-7 md:col-span-3 md:p-12">
                  <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-accent">
                    {String(i + 1).padStart(2, '0')}
                    <span className="h-px w-8 bg-accent/40" />
                    {project.type.toUpperCase()} · MOBILE APP
                  </div>
                  <h3 className="mb-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted md:text-base">
                    {project.description}
                  </p>
                  <div className="mb-8 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-bg px-3.5 py-1.5 font-mono text-[11px] text-muted transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-accent/40 px-6 py-3 text-sm font-semibold text-accent transition-colors duration-300 hover:bg-accent hover:text-bg"
                  >
                    <Play size={15} className="fill-current" />
                    Get it on Google Play
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
