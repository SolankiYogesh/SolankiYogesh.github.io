/**
 * AnimatedSection — wraps any block with a scroll-triggered reveal.
 * Uses react-intersection-observer for the trigger + CSS transitions.
 * Much lighter than a GSAP ScrollTrigger per element when used at scale.
 */
import type {CSSProperties, ReactNode} from 'react'
import {useInView} from 'react-intersection-observer'

type Props = {
  children: ReactNode
  className?: string
  delay?: number // stagger delay in ms
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale'
  style?: CSSProperties
}

const TRANSFORMS: Record<string, string> = {
  up: 'translateY(40px)',
  down: 'translateY(-40px)',
  left: 'translateX(50px)',
  right: 'translateX(-50px)',
  scale: 'scale(0.92)'
}

const AnimatedSection = ({children, className = '', delay = 0, direction = 'up', style}: Props) => {
  const {ref, inView} = useInView({triggerOnce: true, threshold: 0.12})

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: inView || reducedMotion ? 1 : 0,
        transform: inView || reducedMotion ? 'none' : TRANSFORMS[direction],
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  )
}

export default AnimatedSection
