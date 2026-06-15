/**
 * Logo — animated {SY} wordmark.
 * Brackets slide in from sides, "SY" scales up from center.
 * Hover: subtle wobble.
 */
import {useCallback, useRef} from 'react'

import gsap from '../lib/gsap'

const Logo = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseEnter = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    gsap.to(containerRef.current, {
      rotate: 3,
      scale: 1.05,
      duration: 0.15,
      ease: 'power2.out',
      overwrite: true
    })
    setTimeout(() => {
      gsap.to(containerRef.current, {
        rotate: -2,
        duration: 0.15,
        ease: 'power2.out'
      })
      setTimeout(() => {
        gsap.to(containerRef.current, {
          rotate: 0,
          scale: 1,
          duration: 0.3,
          ease: 'elastic.out(1, 0.5)'
        })
      }, 150)
    }, 150)
  }, [])

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className="flex items-center cursor-pointer space-x-1"
      style={{willChange: 'transform'}}
    >
      <span className="font-mono text-blue-400 text-xl">{'{'}</span>
      <span className="text-l font-bold text-white">SY</span>
      <span className="font-mono text-blue-400 text-xl">{'}'}</span>
    </div>
  )
}

export default Logo
