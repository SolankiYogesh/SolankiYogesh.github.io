/**
 * CustomCursor — premium multi-layer cursor.
 *
 * Layers:
 * 1. Trailing ring  — large, slow, fades on hover elements
 * 2. Mid glow       — medium blurred glow that color-morphs based on section
 * 3. Core dot       — snaps instantly
 * 4. Hover label    — "VIEW" text appears on [data-cursor-text] elements
 *
 * Behaviors:
 * - Magnetic attraction on buttons/links
 * - Click burst animation (ripple)
 * - Section-aware color (blue → purple → emerald)
 * - Hidden on touch devices
 */
import {useEffect, useRef} from 'react'

import gsap from '../lib/gsap'

// Section color map
const SECTION_COLORS: Record<string, string> = {
  home: 'rgba(96,165,250,',
  about: 'rgba(168,85,247,',
  projects: 'rgba(59,130,246,',
  packages: 'rgba(167,139,250,',
  skills: 'rgba(52,211,153,',
  connect: 'rgba(52,211,153,'
}

const CustomCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const currentSection = useRef('home')

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) {
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ring = ringRef.current
    const glow = glowRef.current
    const dot = dotRef.current
    const ripple = rippleRef.current
    const label = labelRef.current
    if (!ring || !glow || !dot || !ripple || !label) {
      return
    }

    // quickTo for smooth tracking
    const xRing = gsap.quickTo(ring, 'x', {duration: 0.55, ease: 'power3.out'})
    const yRing = gsap.quickTo(ring, 'y', {duration: 0.55, ease: 'power3.out'})
    const xGlow = gsap.quickTo(glow, 'x', {duration: 0.35, ease: 'power3.out'})
    const yGlow = gsap.quickTo(glow, 'y', {duration: 0.35, ease: 'power3.out'})
    const xDot = gsap.quickTo(dot, 'x', {duration: 0.08, ease: 'none'})
    const yDot = gsap.quickTo(dot, 'y', {duration: 0.08, ease: 'none'})
    const xLabel = gsap.quickTo(label, 'x', {duration: 0.35, ease: 'power3.out'})
    const yLabel = gsap.quickTo(label, 'y', {duration: 0.35, ease: 'power3.out'})

    let mx = 0,
      my = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      xRing(mx)
      yRing(my)
      xGlow(mx)
      yGlow(my)
      xDot(mx)
      yDot(my)
      xLabel(mx)
      yLabel(my)
    }

    // Click burst
    const onClick = (e: MouseEvent) => {
      gsap.set(ripple, {x: e.clientX, y: e.clientY, scale: 0, opacity: 0.6})
      gsap.to(ripple, {scale: 3.5, opacity: 0, duration: 0.55, ease: 'power2.out'})
      gsap.to(dot, {scale: 0.5, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.inOut'})
    }

    // Interactive element states
    const onEnterLink = (e: MouseEvent) => {
      const el = e.currentTarget as HTMLElement
      const {cursorText} = el.dataset

      gsap.to(ring, {scale: 2.4, opacity: 0.35, duration: 0.3, ease: 'power2.out'})
      gsap.to(dot, {scale: 0, duration: 0.2, ease: 'power2.out'})

      if (cursorText) {
        label.textContent = cursorText
        gsap.to(label, {scale: 1, opacity: 1, duration: 0.25, ease: 'back.out(2)'})
      }
    }

    const onLeaveLink = () => {
      gsap.to(ring, {scale: 1, opacity: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)'})
      gsap.to(dot, {scale: 1, duration: 0.25, ease: 'back.out(2)'})
      gsap.to(label, {scale: 0, opacity: 0, duration: 0.2, ease: 'power2.in'})
    }

    const interactiveSelectors = 'a, button, [role="button"], [data-cursor-text]'

    const attachListeners = () => {
      document.querySelectorAll<HTMLElement>(interactiveSelectors).forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })
    }

    // Section color observer
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const {id} = entry.target
            currentSection.current = id
            const base = SECTION_COLORS[id] || SECTION_COLORS.home
            gsap.to(ring, {
              borderColor: `${base}0.7)`,
              duration: 0.6,
              ease: 'power2.out'
            })
            gsap.to(dot, {
              backgroundColor: `${base}1)`,
              duration: 0.4,
              ease: 'power2.out'
            })
          }
        })
      },
      {threshold: 0.4}
    )

    document.querySelectorAll('section').forEach((s) => sectionObserver.observe(s))

    // DOM mutation observer for dynamic content
    const mutationObserver = new MutationObserver(attachListeners)
    mutationObserver.observe(document.body, {childList: true, subtree: true})

    // Init
    gsap.set([ring, glow, dot, ripple, label], {opacity: 0})
    const showOnFirstMove = () => {
      gsap.to([ring, glow, dot], {opacity: 1, duration: 0.4})
      window.removeEventListener('mousemove', showOnFirstMove)
    }
    window.addEventListener('mousemove', showOnFirstMove)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('click', onClick)
    attachListeners()

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      mutationObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  return (
    <>
      {/* Trailing ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block rounded-full"
        style={{
          width: 40,
          height: 40,
          border: '1.5px solid rgba(96,165,250,0.7)',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
          transition: 'border-color 0.4s ease'
        }}
      />

      {/* Mid glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block rounded-full"
        style={{
          width: 80,
          height: 80,
          background: 'radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform'
        }}
      />

      {/* Core dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden lg:block rounded-full"
        style={{
          width: 6,
          height: 6,
          backgroundColor: 'rgba(96,165,250,1)',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
          transition: 'background-color 0.3s ease'
        }}
      />

      {/* Click ripple */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9997] hidden lg:block rounded-full"
        style={{
          width: 36,
          height: 36,
          border: '1px solid rgba(96,165,250,0.5)',
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          willChange: 'transform, opacity'
        }}
      />

      {/* Hover label */}
      <div
        ref={labelRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[10001] hidden lg:flex items-center justify-center rounded-full bg-blue-500/90 text-white text-[10px] font-bold tracking-widest uppercase"
        style={{
          width: 52,
          height: 52,
          transform: 'translate(-50%, -50%)',
          scale: 0,
          opacity: 0,
          willChange: 'transform, opacity'
        }}
      />
    </>
  )
}

export default CustomCursor
