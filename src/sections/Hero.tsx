/**
 * Hero — full-viewport intro. 3D scene on the right (background on mobile),
 * giant staggered name reveal, typewriter roles, GSAP count-up stats and a
 * role marquee along the bottom edge.
 */
import {useGSAP} from '@gsap/react'
import {ArrowDownToLine, ArrowRight} from 'lucide-react'
import {lazy, Suspense, useEffect, useRef, useState} from 'react'

import Magnetic from '../components/Magnetic'
import Marquee from '../components/Marquee'
import getExperience from '../helpers/getExperience'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const HeroScene = lazy(() => import('../three/HeroScene'))

const ROLES = ['Mobile App Developer', 'React Native Engineer', 'Open Source Author']

const MARQUEE_ITEMS = ['React Native', 'React', 'TypeScript', 'Kotlin', 'Flutter', 'Node.js']

const STATS = [
  {value: Number(getExperience()), suffix: '+', label: 'Years Experience', decimals: 1},
  {value: 20, suffix: '+', label: 'Apps Shipped', decimals: 0},
  {value: 10, suffix: '', label: 'NPM Packages', decimals: 0}
]

type Props = {
  ready: boolean
  onNavigate: (id: string) => void
}

const Hero = ({ready, onNavigate}: Props) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [typed, setTyped] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Typewriter loop
  useEffect(() => {
    if (!ready || prefersReducedMotion()) {
      setTyped(ROLES[0])
      return
    }
    const role = ROLES[roleIdx]
    const delay = deleting ? 30 : charIdx === role.length ? 2200 : 55
    const t = setTimeout(() => {
      if (!deleting && charIdx === role.length) {
        setDeleting(true)
      } else if (deleting && charIdx === 0) {
        setDeleting(false)
        setRoleIdx((i) => (i + 1) % ROLES.length)
      } else {
        const next = deleting ? charIdx - 1 : charIdx + 1
        setCharIdx(next)
        setTyped(role.slice(0, next))
      }
    }, delay)
    return () => clearTimeout(t)
  }, [ready, charIdx, deleting, roleIdx])

  // Entrance + stats count-up
  useGSAP(
    () => {
      if (!ready || !sectionRef.current) {
        return
      }
      if (prefersReducedMotion()) {
        gsap.set('.hero-in', {opacity: 1, y: 0})
        gsap.set('.hero-line', {yPercent: 0})
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(
        '.hero-line',
        {yPercent: 115},
        {yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out'},
        0.1
      )
      tl.fromTo(
        '.hero-in',
        {opacity: 0, y: 26},
        {opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out'},
        '-=0.5'
      )

      // Count-up stats
      gsap.utils.toArray<HTMLElement>('.hero-stat').forEach((el) => {
        const end = Number(el.dataset.value)
        const decimals = Number(el.dataset.decimals)
        const suffix = el.dataset.suffix ?? ''
        const obj = {v: 0}
        gsap.to(obj, {
          v: end,
          duration: 2,
          delay: 1,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = obj.v.toFixed(decimals) + suffix
          }
        })
      })

      // Parallax the 3D canvas + heading on scroll away
      gsap.to('.hero-copy', {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    },
    {dependencies: [ready], scope: sectionRef}
  )

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-24 pb-28"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 right-0 h-[34rem] w-[34rem] rounded-full bg-accent/6 blur-3xl" />
        <div className="absolute bottom-0 -left-32 h-[28rem] w-[28rem] rounded-full bg-violet/8 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(242,242,245,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(242,242,245,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px'
          }}
        />
      </div>

      {/* 3D scene — spans the whole hero; blob parks right on desktop */}
      {!prefersReducedMotion() && (
        <div className="absolute inset-0 opacity-50 lg:opacity-100" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
      )}

      <div className="hero-copy relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="hero-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-accent opacity-0">
            <span className="animate-ping-ring size-1.5 rounded-full bg-accent" />
            Available for opportunities
          </div>

          <h1 className="text-[15vw] leading-[0.9] font-bold tracking-tight uppercase sm:text-7xl md:text-8xl lg:text-[6.5rem]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block will-change-transform">Yogesh</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line text-stroke block will-change-transform">Solanki</span>
            </span>
          </h1>

          <div className="hero-in mt-5 flex h-8 items-center font-mono text-base text-muted opacity-0 sm:text-lg">
            <span className="mr-3 text-accent">{'>'}</span>
            {typed}
            <span className="animate-caret ml-1 inline-block h-5 w-[2px] bg-accent" />
          </div>

          <p className="hero-in mt-5 max-w-xl text-base leading-relaxed text-muted opacity-0 sm:text-lg">
            {getExperience()}+ years shipping React, React Native &amp; TypeScript apps — from idea
            to Play Store. I obsess over performance, clean architecture, and delightful UX.
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-4 opacity-0">
            <Magnetic>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('projects')
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-bg transition-transform duration-300 hover:scale-105"
              >
                View Work
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`${import.meta.env.BASE_URL}Yogesh_Solanki_Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Resume
                <ArrowDownToLine size={16} />
              </a>
            </Magnetic>
          </div>

          <div className="hero-in mt-12 flex flex-wrap gap-10 opacity-0">
            {STATS.map((s) => (
              <div key={s.label}>
                <div
                  className="hero-stat text-3xl font-bold text-ink tabular-nums sm:text-4xl"
                  data-value={s.value}
                  data-decimals={s.decimals}
                  data-suffix={s.suffix}
                >
                  0{s.suffix}
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute inset-x-0 bottom-0 border-t border-line/60 bg-bg/60 py-3.5 backdrop-blur-sm">
        <Marquee duration={26}>
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={item}
              className="mx-6 flex items-center gap-6 font-mono text-xs tracking-[0.3em] uppercase text-muted"
            >
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

export default Hero
