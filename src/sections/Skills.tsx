/**
 * Skills — categories as sticky label + chip cloud rows. Chips pop in with a
 * stagger and lift with a colored glow (per-technology brand color) on hover.
 */
import {useGSAP} from '@gsap/react'
import {useRef} from 'react'

import Marquee from '../components/Marquee'
import SectionHeading from '../components/SectionHeading'
import SkillData from '../data/SkillData'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) {
        return
      }
      gsap.utils.toArray<HTMLElement>('.skill-row').forEach((row) => {
        gsap.fromTo(
          row.querySelectorAll('.skill-chip'),
          {opacity: 0, y: 26, scale: 0.9},
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'back.out(1.6)',
            scrollTrigger: {trigger: row, start: 'top 85%', once: true}
          }
        )
      })
    },
    {scope: sectionRef}
  )

  return (
    <section id="skills" ref={sectionRef} className="relative py-28 md:py-40 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading index="04" eyebrow="Toolbox" title="Tech Stack" strokeWord={2} />

        <div className="flex flex-col divide-y divide-line border-y border-line">
          {SkillData.map((group) => (
            <div key={group.category} className="skill-row grid grid-cols-1 gap-6 py-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <div className="font-mono text-xs tracking-[0.35em] uppercase text-accent md:sticky md:top-28">
                  {group.category}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 md:col-span-9">
                {group.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="skill-chip group flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 transition-all duration-300 hover:-translate-y-1"
                    style={{['--glow' as string]: tech.color}}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = tech.color
                      e.currentTarget.style.boxShadow = `0 8px 30px -10px ${tech.color}66`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = ''
                      e.currentTarget.style.boxShadow = ''
                    }}
                    data-cursor
                  >
                    <img
                      src={tech.icon}
                      alt=""
                      loading="lazy"
                      className="size-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-[8deg]"
                    />
                    <span className="text-sm font-medium text-ink">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Giant scrolling strip */}
      <div className="mt-24 -rotate-1">
        <Marquee duration={38} className="border-y border-line bg-surface/50 py-4">
          {['Performance', 'Clean Architecture', 'Delightful UX', 'Ship Fast', 'Open Source'].map(
            (item) => (
              <span
                key={item}
                className="mx-8 flex items-center gap-8 text-2xl font-bold tracking-tight uppercase md:text-3xl"
              >
                <span className="text-stroke">{item}</span>
                <span className="text-accent text-xl">✦</span>
              </span>
            )
          )}
        </Marquee>
      </div>
    </section>
  )
}

export default Skills
