/**
 * Nav — fixed glass bar with active-section indicator on desktop and a
 * full-screen staggered overlay menu on mobile.
 */
import {useGSAP} from '@gsap/react'
import {Menu, X} from 'lucide-react'
import {useCallback, useEffect, useRef, useState} from 'react'

import Links from '../data/Links'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'
import Magnetic from './Magnetic'

type Props = {
  activeSection: string
  onNavigate: (id: string) => void
  ready: boolean
}

const Nav = ({activeSection, onNavigate, ready}: Props) => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef<HTMLElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Bar entrance
  useGSAP(() => {
    if (!ready || prefersReducedMotion()) {
      return
    }
    gsap.fromTo(
      barRef.current,
      {y: -70, opacity: 0},
      {y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2}
    )
  }, [ready])

  // Overlay open/close
  useGSAP(() => {
    if (!overlayRef.current) {
      return
    }
    const links = overlayRef.current.querySelectorAll('.ov-link')
    if (open) {
      document.body.style.overflow = 'hidden'
      gsap.fromTo(
        overlayRef.current,
        {clipPath: 'circle(0% at calc(100% - 3rem) 3rem)'},
        {clipPath: 'circle(150% at calc(100% - 3rem) 3rem)', duration: 0.7, ease: 'power3.inOut'}
      )
      gsap.fromTo(
        links,
        {y: 60, opacity: 0},
        {y: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.3, ease: 'power3.out'}
      )
    } else {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleClick = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault()
      setOpen(false)
      onNavigate(id)
    },
    [onNavigate]
  )

  return (
    <>
      <header
        ref={barRef}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-bg/70 backdrop-blur-md border-b border-line/60' : ''
        }`}
        style={{opacity: prefersReducedMotion() ? 1 : 0}}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleClick(e, 'home')}
            className="font-mono font-bold text-lg tracking-tight"
          >
            <span className="text-accent">Y</span>S<span className="text-accent">.</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {Links.map((link) => (
              <a
                key={link.href}
                href={`#${link.href}`}
                onClick={(e) => handleClick(e, link.href)}
                className={`relative px-4 py-2 text-sm tracking-wide transition-colors duration-200 ${
                  activeSection === link.href ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {activeSection === link.href && (
                  <span className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 size-1 rounded-full bg-accent" />
                )}
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Magnetic strength={0.3}>
              <a
                href="mailto:solankiyogesh3500@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-5 py-2 text-sm font-medium text-accent transition-colors duration-300 hover:bg-accent hover:text-bg"
              >
                Hire Me
              </a>
            </Magnetic>
          </div>

          {/* Mobile toggle — the overlay renders its own close button */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden flex size-10 items-center justify-center rounded-full border border-line bg-surface/80"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        ref={overlayRef}
        className={`fixed inset-0 z-[60] bg-surface lg:hidden ${open ? '' : 'pointer-events-none invisible'}`}
        style={{clipPath: open ? undefined : 'circle(0% at calc(100% - 3rem) 3rem)'}}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute top-3 right-5 z-10 flex size-10 items-center justify-center rounded-full border border-line bg-bg/70 text-ink"
        >
          <X size={18} />
        </button>
        <div className="flex h-full flex-col justify-center px-8">
          <div className="font-mono text-xs tracking-[0.4em] uppercase text-muted mb-8">Menu</div>
          {Links.map((link, i) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              onClick={(e) => handleClick(e, link.href)}
              className="ov-link group flex items-baseline gap-4 py-3"
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <span
                className={`text-4xl sm:text-5xl font-bold uppercase tracking-tight transition-colors ${
                  activeSection === link.href ? 'text-accent' : 'text-ink group-hover:text-accent'
                }`}
              >
                {link.label}
              </span>
            </a>
          ))}
          <div className="mt-10 font-mono text-xs text-muted">solankiyogesh3500@gmail.com</div>
        </div>
      </div>
    </>
  )
}

export default Nav
