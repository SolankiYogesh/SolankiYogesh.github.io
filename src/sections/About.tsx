/**
 * About — parallax portrait with orbit ring, bio paragraphs that fade up per
 * line, and a 2×2 quality grid with hover lift.
 */
import {useGSAP} from '@gsap/react'
import {BarChart3, Code2, Lightbulb, MapPin, Rocket, Sparkle} from 'lucide-react'
import {useRef} from 'react'

import SectionHeading from '../components/SectionHeading'
import AboutData from '../data/AboutData'
import getExperience from '../helpers/getExperience'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const QUALITY_ICONS = {
  Rocket: Rocket,
  Code: Code2,
  Lightbulb: Lightbulb,
  BarChart3: BarChart3
} as const

const About = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) {
        return
      }

      gsap.fromTo(
        '.about-para',
        {opacity: 0, y: 34},
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {trigger: '.about-bio', start: 'top 80%', once: true}
        }
      )

      gsap.fromTo(
        '.about-card',
        {opacity: 0, y: 40, scale: 0.94},
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {trigger: '.about-grid', start: 'top 82%', once: true}
        }
      )

      // Portrait parallax drift
      gsap.fromTo(
        '.about-portrait',
        {y: 60},
        {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      )
    },
    {scope: sectionRef}
  )

  return (
    <section ref={sectionRef} id="about" className="relative py-28 md:py-40 overflow-hidden">
      <div className="pointer-events-none absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-violet/6 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading index="01" eyebrow="Who I Am" title="About Me" strokeWord={2} />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="about-portrait relative mx-auto w-64 sm:w-72 lg:w-80">
              <div className="animate-spin-slow absolute -inset-6 rounded-full border border-dashed border-accent/30" />
              <div className="absolute -inset-3 rounded-full border border-line" />
              <img
                src="https://avatars.githubusercontent.com/u/70507671"
                alt="Yogesh Solanki"
                className="relative aspect-square w-full rounded-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
              />
              <div className="absolute -right-2 bottom-4 flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px] text-ink shadow-xl">
                <Sparkle size={12} className="text-accent" />
                {getExperience()}+ yrs
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-8">
              {AboutData.details.map((d) => (
                <div key={d.label} className="text-center">
                  <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                    {d.label === 'Location' && <MapPin size={11} className="text-accent" />}
                    {d.label}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-ink">{d.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bio + qualities */}
          <div className="lg:col-span-7">
            <div className="about-bio space-y-5">
              {AboutData.bio.map((para) => (
                <p key={para.slice(0, 24)} className="about-para text-base leading-relaxed text-muted sm:text-lg">
                  {para}
                </p>
              ))}
            </div>

            <div className="about-grid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AboutData.qualities.map((q) => {
                const Icon = QUALITY_ICONS[q.icon as keyof typeof QUALITY_ICONS] ?? Rocket
                return (
                  <div
                    key={q.title}
                    className="about-card group rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
                    data-cursor
                  >
                    <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={20} />
                    </div>
                    <h3 className="mb-1.5 font-semibold text-ink">{q.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{q.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
