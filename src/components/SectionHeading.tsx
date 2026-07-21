/**
 * SectionHeading — numbered eyebrow + giant display title.
 * Words rise in with a clip-mask stagger when scrolled into view.
 */
import {useGSAP} from '@gsap/react'
import {useRef} from 'react'

import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

type Props = {
  index: string
  eyebrow: string
  title: string
  /** Word (counting from 1) rendered as outlined stroke text */
  strokeWord?: number
  align?: 'left' | 'center'
}

const SectionHeading = ({index, eyebrow, title, strokeWord, align = 'left'}: Props) => {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rootRef.current) {
        return
      }
      gsap.fromTo(
        rootRef.current.querySelectorAll('.sh-word'),
        {yPercent: 110},
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {trigger: rootRef.current, start: 'top 85%', once: true}
        }
      )
      gsap.fromTo(
        rootRef.current.querySelector('.sh-eyebrow'),
        {opacity: 0, x: -20},
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {trigger: rootRef.current, start: 'top 85%', once: true}
        }
      )
    },
    {scope: rootRef}
  )

  const words = title.split(' ')
  const centered = align === 'center'

  return (
    <div ref={rootRef} className={`mb-14 md:mb-20 ${centered ? 'text-center' : ''}`}>
      <div
        className={`sh-eyebrow flex items-center gap-3 font-mono text-xs tracking-[0.35em] uppercase text-accent mb-4 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="text-muted">{index}</span>
        <span className="h-px w-10 bg-accent/50" />
        {eyebrow}
      </div>
      <h2 className="text-[13vw] sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight uppercase">
        {words.map((w, i) => (
          <span
            key={`${w}-${i.toString()}`}
            className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
          >
            <span
              className={`sh-word inline-block will-change-transform ${
                strokeWord === i + 1 ? 'text-stroke' : ''
              }`}
            >
              {w}
            </span>
          </span>
        ))}
      </h2>
    </div>
  )
}

export default SectionHeading
