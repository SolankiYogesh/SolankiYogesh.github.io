/**
 * PageLoader — premium cinematic intro.
 *
 * Visual sequence:
 * 1. Black screen with counter ticking 0→100 (hacker aesthetic)
 * 2. Scanline sweep across screen
 * 3. Logo appears with glitch flash
 * 4. Curtain splits top+bottom → page revealed
 */
import {useEffect, useRef, useState} from 'react'

import {gsap} from '../lib/gsap'

type PageLoaderProps = {
  onComplete: () => void
}

const PageLoader = ({onComplete}: PageLoaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const scanlineRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const [counter, setCounter] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    // Animate counter 0 → 100
    let val = 0
    const totalDuration = 1200 // ms
    const interval = setInterval(() => {
      val += Math.floor(Math.random() * 8) + 3
      if (val >= 100) {
        val = 100
        clearInterval(interval)
      }
      setCounter(val)
    }, totalDuration / 25)

    const tl = gsap.timeline({onComplete: () => onComplete()})

    gsap.set([topRef.current, bottomRef.current], {yPercent: 0})
    gsap.set(logoRef.current, {opacity: 0, scale: 0.8})
    gsap.set(scanlineRef.current, {y: '-100%'})

    tl
      // Scanline sweeps down
      .to(scanlineRef.current, {y: '100vh', duration: 0.6, ease: 'none'}, 0.3)
      // Logo appears with glitch
      .to(logoRef.current, {opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)'}, 0.5)
      .to(logoRef.current, {x: -4, duration: 0.04}, 0.76)
      .to(logoRef.current, {x: 4, duration: 0.04}, 0.8)
      .to(logoRef.current, {x: 0, duration: 0.04}, 0.84)
      // Hold
      .to({}, {duration: 0.35})
      // Counter fades out + kill scanline before curtain moves
      .to([counterRef.current, logoRef.current], {
        opacity: 0,
        y: -12,
        duration: 0.3,
        ease: 'power2.in'
      })
      .set(scanlineRef.current, {opacity: 0})
      // Split curtain
      .to(topRef.current, {yPercent: -100, duration: 0.85, ease: 'expo.inOut'}, '-=0.05')
      .to(bottomRef.current, {yPercent: 100, duration: 0.85, ease: 'expo.inOut'}, '<')
      // Remove from DOM entirely so nothing bleeds through after exit
      .set(containerRef.current, {display: 'none'})

    return () => {
      clearInterval(interval)
      tl.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Top panel */}
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2 flex items-end justify-center pb-6"
        style={{backgroundColor: '#020617', willChange: 'transform'}}
      >
        {/* Scanline effect */}
        <div
          ref={scanlineRef}
          className="absolute inset-x-0 h-[2px] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.8), transparent)',
            boxShadow: '0 0 20px 4px rgba(96,165,250,0.3)',
            top: 0
          }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(96,165,250,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative flex flex-col items-center gap-4 pb-2">
          {/* Logo */}
          <div ref={logoRef} className="select-none" style={{opacity: 0}}>
            <div className="flex items-center gap-1">
              <span className="font-mono text-blue-400 text-3xl font-light">{'{'}</span>
              <span className="text-white text-3xl font-bold tracking-[0.15em]">SY</span>
              <span className="font-mono text-blue-400 text-3xl font-light">{'}'}</span>
            </div>
            <p className="text-slate-500 text-xs tracking-widest text-center mt-1 font-mono uppercase">
              Portfolio
            </p>
          </div>
        </div>
      </div>

      {/* Bottom panel */}
      <div
        ref={bottomRef}
        className="absolute inset-x-0 bottom-0 h-1/2 flex items-start justify-center pt-6"
        style={{backgroundColor: '#020617', willChange: 'transform'}}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(96,165,250,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div ref={counterRef} className="relative font-mono text-slate-500 text-sm tracking-widest">
          <span className="text-blue-400">{String(counter).padStart(3, '0')}</span>
          <span className="text-slate-700">%</span>
        </div>
      </div>
    </div>
  )
}

export default PageLoader
