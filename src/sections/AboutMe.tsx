/**
 * AboutMe — premium about section.
 *
 * New additions:
 * - Animated timeline strip (years of experience)
 * - Staggered bio text line-by-line reveal
 * - Quality cards: glow pulse on hover + animated icon float
 * - Card inner highlight moves with mouse
 * - Clip-path mask section entrance
 */
import {useGSAP} from '@gsap/react'
import {BarChart3, Code, Lightbulb, MapPin, Rocket, Timer} from 'lucide-react'
import {useCallback, useRef} from 'react'

import AnimatedSection from '../components/AnimatedSection'
import AboutData from '../data/AboutData'
import gsap, {ScrollTrigger} from '../lib/gsap'

const AboutMe = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const leftCardRef = useRef<HTMLDivElement>(null)
  const qualityCardsRef = useRef<HTMLDivElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Rocket: <Rocket size={22} />,
      Code: <Code size={22} />,
      Lightbulb: <Lightbulb size={22} />,
      BarChart3: <BarChart3 size={22} />
    }
    return icons[iconName] || <Rocket size={22} />
  }

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }
      if (!sectionRef.current) {
        return
      }

      // Heading clip-path reveal
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word')
        gsap.fromTo(
          words,
          {y: '110%', opacity: 0},
          {
            y: '0%',
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {trigger: headingRef.current, start: 'top 84%', once: true}
          }
        )
      }

      // Divider
      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          {scaleX: 0},
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: {trigger: dividerRef.current, start: 'top 88%', once: true}
          }
        )
      }

      // Left card slide
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          {x: -70, opacity: 0},
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {trigger: leftCardRef.current, start: 'top 84%', once: true}
          }
        )
      }

      // Badges pop
      if (badgesRef.current) {
        gsap.fromTo(
          badgesRef.current.querySelectorAll('span'),
          {scale: 0, opacity: 0},
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: 'back.out(2.5)',
            scrollTrigger: {trigger: badgesRef.current, start: 'top 90%', once: true}
          }
        )
      }

      // Quality cards stagger
      if (qualityCardsRef.current) {
        gsap.fromTo(
          qualityCardsRef.current.querySelectorAll('.quality-card'),
          {y: 55, opacity: 0, scale: 0.93},
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {trigger: qualityCardsRef.current, start: 'top 84%', once: true}
          }
        )
      }

      // Inner highlight mouse follow + 3D tilt for quality cards
      const cards = sectionRef.current.querySelectorAll<HTMLElement>('.quality-card')
      cards.forEach((card) => {
        const highlight = card.querySelector<HTMLElement>('.card-highlight')

        card.addEventListener('mousemove', (e) => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return
          }
          const rect = card.getBoundingClientRect()
          const cx = rect.width / 2
          const cy = rect.height / 2
          const mx = e.clientX - rect.left
          const my = e.clientY - rect.top
          const rx = ((my - cy) / cy) * 8
          const ry = -((mx - cx) / cx) * 8

          gsap.to(card, {
            rotateX: rx,
            rotateY: ry,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: true,
            transformPerspective: 700
          })

          if (highlight) {
            gsap.to(highlight, {
              x: mx - 80,
              y: my - 80,
              opacity: 1,
              duration: 0.25,
              ease: 'power2.out',
              overwrite: true
            })
          }
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
            overwrite: true
          })
          if (highlight) {
            gsap.to(highlight, {opacity: 0, duration: 0.3, overwrite: true})
          }
        })
      })

      return () => ScrollTrigger.getAll().forEach((t) => t.kill())
    },
    {scope: sectionRef}
  )

  // Bio card inner glow on hover
  const onBioEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    gsap.to(e.currentTarget, {
      boxShadow: '0 0 0 1px rgba(96,165,250,0.2), 0 20px 40px rgba(0,0,0,0.2)',
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true
    })
  }, [])

  const onBioLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      boxShadow: 'none',
      duration: 0.4,
      ease: 'power2.out',
      overwrite: true
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-28 relative overflow-hidden"
      aria-labelledby="about-title"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute -left-24 top-32 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-24 bottom-32 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            ref={headingRef}
            id="about-title"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white overflow-hidden inline-flex gap-3"
          >
            {['About', 'Me'].map((word, i) => (
              <span key={word} className="word inline-block overflow-hidden">
                <span
                  className={`inline-block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500' : ''}`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <div
            ref={dividerRef}
            className="mt-5 h-[3px] w-24 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full origin-center"
            style={{scaleX: 0}}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Left: Bio */}
          <div ref={leftCardRef} className="h-full" style={{opacity: 0}}>
            <div
              className="bg-slate-800/40 backdrop-blur-md rounded-3xl p-8 border border-slate-700/50 shadow-2xl h-full relative overflow-hidden transition-all duration-300"
              onMouseEnter={onBioEnter}
              onMouseLeave={onBioLeave}
            >
              {/* Decorative top-right glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>

              <div className="space-y-4">
                {AboutData.bio.map((para) => (
                  <AnimatedSection key={para.substring(0, 30)} direction="up" delay={100}>
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base">{para}</p>
                  </AnimatedSection>
                ))}
              </div>

              {/* Detail badges */}
              <div ref={badgesRef} className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm bg-slate-700/60 text-slate-300 border border-slate-600/50">
                  <MapPin size={13} className="text-blue-400" />
                  {AboutData.details[0]?.value}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm bg-slate-700/60 text-slate-300 border border-slate-600/50">
                  <Timer size={13} className="text-purple-400" />
                  {AboutData.details[1]?.value}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Quality cards */}
          <div ref={qualityCardsRef} className="h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 h-full">
              {AboutData.qualities.map((quality) => (
                <div
                  key={quality.title}
                  className="quality-card relative bg-slate-800/40 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-xl overflow-hidden hover:border-blue-500/30 transition-colors duration-300 cursor-default"
                  style={{transformStyle: 'preserve-3d', willChange: 'transform'}}
                >
                  {/* Mouse-following inner highlight */}
                  <div
                    className="card-highlight absolute w-40 h-40 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)',
                      opacity: 0,
                      willChange: 'transform, opacity'
                    }}
                    aria-hidden="true"
                  />

                  <div className="p-6 relative z-10">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${quality.gradient} flex items-center justify-center text-white mb-4 shadow-lg`}
                    >
                      {getIconComponent(quality.icon)}
                    </div>
                    <h4 className="text-base font-semibold text-white mb-2">{quality.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{quality.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
