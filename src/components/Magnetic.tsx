/**
 * Magnetic — wraps a child element and pulls it toward the cursor while
 * hovered, snapping back with an elastic ease on leave.
 */
import {type ReactNode,useCallback, useRef} from 'react'

import {isTouchDevice, prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

type Props = {
  children: ReactNode
  strength?: number
  className?: string
}

const Magnetic = ({children, strength = 0.35, className}: Props) => {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouchDevice() || prefersReducedMotion() || !ref.current) {
        return
      }
      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - (rect.left + rect.width / 2)
      const y = e.clientY - (rect.top + rect.height / 2)
      gsap.to(ref.current, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    },
    [strength]
  )

  const onLeave = useCallback(() => {
    if (!ref.current) {
      return
    }
    gsap.to(ref.current, {x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)', overwrite: 'auto'})
  }, [])

  return (
    <div ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}

export default Magnetic
