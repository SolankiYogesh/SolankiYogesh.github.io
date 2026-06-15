/**
 * MobileHeader — full-screen mobile nav overlay.
 *
 * Animations (GSAP):
 * - Overlay fades in
 * - Links stagger in from right with elastic overshoot
 * - Links stagger out to right on close
 * - Active link gets gradient underline indicator
 */
import {useEffect, useRef} from 'react'

import Links from '../data/Links'
import gsap from '../lib/gsap'

type MobileNavBarProps = {
  menuOpen: boolean
  activeSection: string
  setMenuOpen: (menuOpen: boolean) => void
}

const MobileNavBar = ({menuOpen, activeSection, setMenuOpen}: MobileNavBarProps) => {
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const linksContainer = linksRef.current
    if (!overlay || !linksContainer) {
      return
    }

    const links = linksContainer.querySelectorAll('a')

    if (menuOpen) {
      // Show overlay
      gsap.set(overlay, {display: 'flex', pointerEvents: 'auto'})
      gsap.fromTo(overlay, {opacity: 0}, {opacity: 1, duration: 0.3, ease: 'power2.out'})
      // Stagger links from right
      gsap.fromTo(
        links,
        {x: 60, opacity: 0},
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: 'back.out(1.5)',
          delay: 0.1
        }
      )
    } else {
      // Stagger out
      gsap.to(links, {
        x: 40,
        opacity: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: 'power2.in'
      })
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.3,
        delay: 0.15,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(overlay, {display: 'none', pointerEvents: 'none'})
        }
      })
    }
  }, [menuOpen])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-40 lg:hidden"
      style={{display: 'none', pointerEvents: 'none'}}
      aria-hidden={!menuOpen}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/97 backdrop-blur-lg" />

      {/* Decorative blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Links */}
      <div
        ref={linksRef}
        className="relative h-full flex flex-col items-center justify-center z-10 space-y-8"
      >
        {Links.map((link) => (
          <a
            key={link.href}
            href={`#${link.href}`}
            onClick={() => setMenuOpen(false)}
            className={`relative text-3xl font-medium transition-colors duration-300 hover:text-blue-400 ${
              activeSection === link.href ? 'text-blue-400 font-semibold' : 'text-slate-200'
            }`}
            style={{willChange: 'transform'}}
          >
            {link.label}
            {activeSection === link.href && (
              <span
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                style={{background: 'linear-gradient(90deg, #60a5fa, #a855f7)'}}
              />
            )}
          </a>
        ))}
      </div>
    </div>
  )
}

export default MobileNavBar
