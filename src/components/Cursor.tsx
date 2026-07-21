/**
 * Cursor — accent dot with a lagging ring. Ring expands over interactive
 * elements (links, buttons, [data-cursor]). Self-disables on touch devices.
 */
import {useEffect, useRef} from 'react'

import {isTouchDevice, prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) {
      return
    }
    document.documentElement.classList.add('custom-cursor-active')

    const dotX = gsap.quickTo(dotRef.current, 'x', {duration: 0.08, ease: 'power2.out'})
    const dotY = gsap.quickTo(dotRef.current, 'y', {duration: 0.08, ease: 'power2.out'})
    const ringX = gsap.quickTo(ringRef.current, 'x', {duration: 0.45, ease: 'power3.out'})
    const ringY = gsap.quickTo(ringRef.current, 'y', {duration: 0.45, ease: 'power3.out'})

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }

    const isInteractive = (el: EventTarget | null) =>
      el instanceof Element && !!el.closest('a, button, [data-cursor]')

    const onOver = (e: MouseEvent) => {
      if (isInteractive(e.target)) {
        gsap.to(ringRef.current, {scale: 2.2, opacity: 0.9, duration: 0.3, overwrite: 'auto'})
        gsap.to(dotRef.current, {scale: 0.4, duration: 0.3, overwrite: 'auto'})
      }
    }
    const onOut = (e: MouseEvent) => {
      if (isInteractive(e.target)) {
        gsap.to(ringRef.current, {scale: 1, opacity: 0.5, duration: 0.3, overwrite: 'auto'})
        gsap.to(dotRef.current, {scale: 1, duration: 0.3, overwrite: 'auto'})
      }
    }

    window.addEventListener('mousemove', onMove, {passive: true})
    document.addEventListener('mouseover', onOver, {passive: true})
    document.addEventListener('mouseout', onOut, {passive: true})

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  if (typeof window !== 'undefined' && (isTouchDevice() || prefersReducedMotion())) {
    return null
  }

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent pointer-events-none"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99] size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70 opacity-50 pointer-events-none"
      />
    </>
  )
}

export default Cursor
