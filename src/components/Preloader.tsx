/**
 * Preloader — counts 0→100 in mono type, then splits open like a curtain.
 * Calls onComplete once the reveal finishes so the hero can start animating.
 */
import {useGSAP} from '@gsap/react'
import {useRef, useState} from 'react'

import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

type Props = {
  onComplete: () => void
}

const Preloader = ({onComplete}: Props) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion()) {
      setDone(true)
      onComplete()
      return
    }

    const count = {value: 0}
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true)
        onComplete()
      }
    })

    tl.fromTo(
      labelRef.current,
      {y: 24, opacity: 0},
      {y: 0, opacity: 1, duration: 0.5, ease: 'power3.out'}
    )
      .to(count, {
        value: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(count.value)).padStart(3, '0')
          }
        }
      })
      .to([labelRef.current, counterRef.current], {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in'
      })
      .to(topRef.current, {yPercent: -100, duration: 0.9, ease: 'power4.inOut'}, 'open')
      .to(bottomRef.current, {yPercent: 100, duration: 0.9, ease: 'power4.inOut'}, 'open')
  }, [])

  if (done) {
    return null
  }

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100]" aria-hidden="true">
      <div ref={topRef} className="absolute inset-x-0 top-0 h-1/2 bg-bg" />
      <div ref={bottomRef} className="absolute inset-x-0 bottom-0 h-1/2 bg-bg" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <div ref={labelRef} className="font-mono text-xs tracking-[0.4em] uppercase text-muted">
          Yogesh Solanki — Portfolio
        </div>
        <span ref={counterRef} className="font-mono text-6xl md:text-8xl font-bold text-accent">
          000
        </span>
      </div>
    </div>
  )
}

export default Preloader
