/**
 * ScrollProgress — thin top bar that fills as user scrolls.
 * GPU-accelerated scaleX transform (avoids reflow).
 */
import {useEffect, useRef} from 'react'

import {gsap, ScrollTrigger} from '../lib/gsap'

const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!barRef.current) {
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const bar = barRef.current

    // Use ScrollTrigger's native scroll listener for performance
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(bar, {scaleX: self.progress, transformOrigin: 'left center'})
      }
    })

    return () => trigger.kill()
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 w-full z-[100] h-[2px] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{
          background: 'linear-gradient(90deg, #60a5fa, #a855f7)',
          scaleX: 0,
          willChange: 'transform'
        }}
      />
    </div>
  )
}

export default ScrollProgress
