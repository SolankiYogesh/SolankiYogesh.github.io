/**
 * HomePage — Awwwards-grade hero section.
 *
 * Features added on top of previous version:
 * - tsParticles constellation network in background
 * - Animated stats bar with CountUp
 * - "Available for work" pulse badge
 * - Horizontal scroll-velocity skew on the heading
 * - Enhanced mouse parallax with depth layers
 * - Noise texture overlay
 * - Profile avatar with orbit ring animation
 * - Gradient mesh background that shifts on mouse
 */
import {useGSAP} from '@gsap/react'
import {ArrowRight, ChevronDown, Zap} from 'lucide-react'
import {lazy, Suspense, useCallback, useEffect, useRef, useState} from 'react'

import {Button} from '../components'
import StatsBar from '../components/StatsBar'
import getExperience from '../helpers/getExperience'
import isMinimal from '../helpers/isMinimal'
import gsap, {ScrollTrigger} from '../lib/gsap'

const ThreeDModel = isMinimal
  ? () => null
  : lazy(() => import('../components/ThreeDModel').then((m) => ({default: m.default})))

const ParticleBackground = isMinimal
  ? () => null
  : lazy(() => import('../components/ParticleBackground').then((m) => ({default: m.default})))

type HomeProps = {
  onConnectClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void
  ready?: boolean
}

const TYPING_TEXTS = [
  'Crafting seamless mobile experiences',
  'Building scalable React Native apps',
  'Turning ideas into polished products'
]

const Data = {
  greeting: "Hi, I'm",
  name: 'Yogesh Solanki',
  description: `${getExperience()}+ years shipping React, React Native & TypeScript apps — from idea to Play Store. I obsess over performance, clean architecture, and delightful UX.`,
  scrollText: 'Scroll to explore'
}

const HomePage = ({onConnectClick, ready = true}: HomeProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const greetingRef = useRef<HTMLSpanElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const btnsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const modelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const orb3Ref = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const meshRef = useRef<HTMLDivElement>(null)
  const headingWrapRef = useRef<HTMLDivElement>(null)

  const [text, setText] = useState('')
  const [txtIdx, setTxtIdx] = useState(0)
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [loaderDone, setLoaderDone] = useState(false)

  // Mouse parallax + spotlight
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (isMinimal) {
      return
    }
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) {
      return
    }
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    gsap.to(spotlightRef.current, {
      x: x - 220,
      y: y - 220,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: true
    })

    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5

    gsap.to(orb1Ref.current, {
      x: nx * 40,
      y: ny * 25,
      duration: 1.2,
      ease: 'power2.out',
      overwrite: true
    })
    gsap.to(orb2Ref.current, {
      x: -nx * 30,
      y: -ny * 20,
      duration: 1.0,
      ease: 'power2.out',
      overwrite: true
    })
    gsap.to(orb3Ref.current, {
      x: nx * 20,
      y: ny * 30,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: true
    })

    // Mesh gradient shift
    gsap.to(meshRef.current, {
      backgroundPosition: `${50 + nx * 10}% ${50 + ny * 10}%`,
      duration: 1.5,
      ease: 'power1.out',
      overwrite: true
    })

    // Subtle heading skew
    if (headingWrapRef.current) {
      gsap.to(headingWrapRef.current, {
        skewX: nx * 1.2,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true
      })
    }
  }, [])

  const onMouseLeave = useCallback(() => {
    if (headingWrapRef.current) {
      gsap.to(headingWrapRef.current, {
        skewX: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.4)',
        overwrite: true
      })
    }
  }, [])

  // Entrance animation
  useGSAP(
    () => {
      if (!ready) {
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(
          [
            greetingRef.current,
            nameRef.current,
            subtitleRef.current,
            descRef.current,
            btnsRef.current,
            statsRef.current,
            badgeRef.current
          ],
          {opacity: 1, y: 0}
        )
        setLoaderDone(true)
        return
      }

      const tl = gsap.timeline({delay: 0.15})

      // Badge pop in
      tl.fromTo(
        badgeRef.current,
        {scale: 0, opacity: 0},
        {scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)'},
        0
      )

      // Greeting
      tl.fromTo(
        greetingRef.current,
        {opacity: 0, y: 28},
        {opacity: 1, y: 0, duration: 0.55, ease: 'power3.out'},
        0.1
      )

      // Name chars
      if (nameRef.current) {
        const chars = nameRef.current.querySelectorAll('.char')
        tl.fromTo(
          chars,
          {opacity: 0, y: 50, rotateX: -80},
          {opacity: 1, y: 0, rotateX: 0, duration: 0.06, stagger: 0.04, ease: 'back.out(1.2)'},
          '-=0.25'
        )
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        {opacity: 0, y: 18},
        {opacity: 1, y: 0, duration: 0.5, ease: 'power3.out'},
        '-=0.1'
      )

      // Desc
      tl.fromTo(
        descRef.current,
        {opacity: 0, y: 22},
        {opacity: 1, y: 0, duration: 0.55, ease: 'power3.out'},
        '-=0.2'
      )

      // Stats
      tl.fromTo(
        statsRef.current,
        {opacity: 0, y: 18},
        {opacity: 1, y: 0, duration: 0.5, ease: 'power3.out'},
        '-=0.25'
      )

      // Buttons
      if (btnsRef.current) {
        tl.fromTo(
          btnsRef.current.querySelectorAll('a'),
          {opacity: 0, y: 18},
          {opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.1},
          '-=0.3'
        )
      }

      // 3D model
      tl.fromTo(
        modelRef.current,
        {opacity: 0, scale: 0.88},
        {opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out'},
        0.25
      )

      // Scroll indicator
      tl.fromTo(scrollRef.current, {opacity: 0}, {opacity: 1, duration: 0.4}, '-=0.2').then(() => {
        setLoaderDone(true)
        if (scrollRef.current) {
          gsap.to(scrollRef.current, {
            y: 10,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        }
      })

      // Orb float loops
      gsap.to(orb1Ref.current, {
        x: 25,
        y: -35,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
      gsap.to(orb2Ref.current, {
        x: -20,
        y: 28,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
      gsap.to(orb3Ref.current, {
        x: 15,
        y: 20,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })

      // Scroll-velocity skew on heading
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const v = self.getVelocity()
          if (Math.abs(v) > 50 && headingWrapRef.current) {
            gsap.to(headingWrapRef.current, {
              skewY: -v * 0.003,
              duration: 0.4,
              ease: 'power2.out',
              overwrite: true
            })
            gsap.to(headingWrapRef.current, {
              skewY: 0,
              duration: 0.8,
              ease: 'elastic.out(1, 0.4)',
              delay: 0.3,
              overwrite: false
            })
          }
        }
      })
    },
    {dependencies: [ready], scope: sectionRef}
  )

  // Typewriter
  useEffect(() => {
    if (!loaderDone || isMinimal) {
      return
    }
    const phrase = TYPING_TEXTS[phraseIdx]
    if (txtIdx < phrase.length) {
      const t = setTimeout(() => {
        setText((p) => p + phrase[txtIdx])
        setTxtIdx((i) => i + 1)
      }, 50)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setTxtIdx(0)
        setText('')
        setPhraseIdx((p) => (p + 1) % TYPING_TEXTS.length)
      }, 2800)
      return () => clearTimeout(t)
    }
  }, [txtIdx, phraseIdx, loaderDone])

  const nameChars = Data.name.split('').map((c, i) => (
    <span
      key={`${i.toString()}-${c.toString()}`}
      className="char inline-block"
      style={{display: c === ' ' ? 'inline' : 'inline-block'}}
    >
      {c === ' ' ? '\u00A0' : c}
    </span>
  ))

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="min-h-screen w-full flex items-center relative pt-24 lg:pt-16 pb-16 overflow-hidden noise"
    >
      {/* ── Background layers ─────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900" />

        {/* Animated mesh gradient */}
        <div
          ref={meshRef}
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 60% 40%, rgba(96,165,250,0.18) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(168,85,247,0.14) 0%, transparent 55%)',
            backgroundSize: '200% 200%',
            backgroundPosition: '50% 50%',
            willChange: 'background-position'
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(148,163,184,1) 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />

        {/* tsParticles */}
        {!isMinimal && (
          <Suspense fallback={null}>
            <ParticleBackground />
          </Suspense>
        )}

        {/* Spotlight */}
        <div
          ref={spotlightRef}
          className="absolute"
          style={{
            width: 440,
            height: 440,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 70%)',
            willChange: 'transform'
          }}
        />

        {/* Orbs */}
        <div
          ref={orb1Ref}
          className="absolute top-1/4 left-8 w-80 h-80 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)',
            willChange: 'transform'
          }}
        />
        <div
          ref={orb2Ref}
          className="absolute bottom-1/4 right-8 w-72 h-72 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
            willChange: 'transform'
          }}
        />
        <div
          ref={orb3Ref}
          className="absolute top-2/3 left-1/3 w-48 h-48 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 70%)',
            willChange: 'transform'
          }}
        />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full">
          {/* Left column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Available badge */}
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-medium tracking-wide"
              style={{
                background: 'rgba(52,211,153,0.1)',
                border: '1px solid rgba(52,211,153,0.3)',
                color: '#34d399',
                opacity: 0
              }}
            >
              <span
                className="w-2 h-2 rounded-full bg-emerald-400"
                style={{
                  boxShadow: '0 0 0 0 rgba(52,211,153,0.6)',
                  animation: 'pulse-ring 1.8s ease-out infinite'
                }}
              />
              Available for opportunities
              <Zap size={11} />
            </div>

            {/* Heading */}
            <div ref={headingWrapRef} style={{willChange: 'transform', perspective: '600px'}}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-3 leading-[1.08]">
                <span
                  ref={greetingRef}
                  className="text-slate-300 block text-2xl md:text-3xl font-normal mb-1 tracking-widest uppercase"
                  style={{opacity: 0, letterSpacing: '0.18em'}}
                >
                  {Data.greeting}
                </span>
                <span ref={nameRef} className="text-shimmer" style={{perspective: '600px'}}>
                  {nameChars}
                </span>
              </h1>
            </div>

            {/* Typewriter subtitle */}
            <div ref={subtitleRef} className="h-10 mb-6 overflow-hidden" style={{opacity: 0}}>
              <div className="flex items-center justify-center lg:justify-start gap-1 h-full">
                {isMinimal ? (
                  <span className="text-lg text-slate-400">{TYPING_TEXTS[0]}</span>
                ) : (
                  <span className="text-lg text-slate-400">
                    {text}
                    <span
                      className="inline-block w-0.5 h-5 bg-blue-400 ml-0.5 align-middle"
                      style={{animation: 'blink 1s step-end infinite'}}
                    />
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p
              ref={descRef}
              className="text-base md:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed"
              style={{opacity: 0}}
            >
              {Data.description}
            </p>

            {/* Stats */}
            <div ref={statsRef} style={{opacity: 0}}>
              <StatsBar />
            </div>

            {/* CTAs */}
            <div
              ref={btnsRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8"
            >
              <Button
                href="https://github.com/SolankiYogesh/SolankiYogesh/raw/main/resume.pdf"
                label="Download Resume"
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                    />
                  </svg>
                }
                variant="primary"
                iconType="default"
              />
              <Button
                href="#connect"
                label="Let's Connect"
                icon={<ArrowRight size={16} />}
                variant="outline"
                onClick={onConnectClick}
                iconType="arrow"
              />
            </div>
          </div>

          {/* Right column — 3D model */}
          {!isMinimal && (
            <div
              ref={modelRef}
              className="lg:col-span-5 h-[280px] sm:h-[320px] lg:h-[380px] relative mt-4 lg:mt-0"
              style={{opacity: 0}}
            >
              <Suspense fallback={null}>
                <ThreeDModel />
              </Suspense>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-10 bg-gradient-to-t from-slate-900 to-transparent blur-lg pointer-events-none" />
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        style={{opacity: 0}}
        aria-hidden="true"
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">{Data.scrollText}</span>
        <div className="relative w-6 h-9 rounded-full border border-slate-600 flex justify-center pt-1.5">
          <div
            className="w-1 h-1.5 rounded-full bg-blue-400"
            style={{animation: 'blink 1.8s ease-in-out infinite'}}
          />
        </div>
        <ChevronDown size={14} className="text-slate-600" />
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(52,211,153,0.5); }
          100% { box-shadow: 0 0 0 8px rgba(52,211,153,0); }
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  )
}

export default HomePage
