/**
 * Header — premium animated navbar.
 *
 * Animations:
 * - Initial stagger entrance of nav links from y:-20 (GSAP, runs once after loader)
 * - Logo slides in from left
 * - Active indicator pill smoothly slides between links (GSAP quickTo)
 * - Each link has a magnetic hover effect (mouse offset tracking)
 * - Header shrinks + gains stronger blur on scroll (ScrollTrigger)
 */
import {useGSAP} from '@gsap/react'
import {useCallback, useRef} from 'react'

import {Logo} from '../components'
import Links from '../data/Links'
import gsap, {ScrollTrigger} from '../lib/gsap'

type NavBarProps = {
  activeSection: string
  onSectionNav: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void
  /** Set to true once the page loader finishes so entrance animation fires */
  ready?: boolean
}

const Header = ({activeSection, onSectionNav, ready = true}: NavBarProps) => {
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const linkEls = useRef<Map<string, HTMLAnchorElement>>(new Map())

  // Move the active indicator to the current link
  const moveIndicator = useCallback((href: string) => {
    const el = linkEls.current.get(href)
    const indicator = indicatorRef.current
    if (!el || !indicator) {
      return
    }

    const linkRect = el.getBoundingClientRect()
    const navRect = el.closest('nav')?.getBoundingClientRect()
    if (!navRect) {
      return
    }

    const left = linkRect.left - navRect.left
    const {width} = linkRect

    gsap.to(indicator, {
      x: left,
      width,
      opacity: 1,
      duration: 0.4,
      ease: 'power3.out'
    })
  }, [])

  // Entrance + scroll shrink
  useGSAP(
    () => {
      if (!ready) {
        return
      }
      const nav = navRef.current
      const logo = logoRef.current
      const linksContainer = linksRef.current
      if (!nav || !logo || !linksContainer) {
        return
      }

      // Entrance
      const links = linksContainer.querySelectorAll('a')
      gsap.fromTo(logo, {x: -24, opacity: 0}, {x: 0, opacity: 1, duration: 0.7, ease: 'power3.out'})
      gsap.fromTo(
        links,
        {y: -16, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.07,
          delay: 0.2
        }
      )

      // Scroll shrink
      ScrollTrigger.create({
        start: 80,
        end: 'max',
        onEnter: () =>
          gsap.to(nav, {
            paddingTop: 0,
            paddingBottom: 0,
            backdropFilter: 'blur(24px)',
            backgroundColor: 'rgba(15,23,42,0.85)',
            duration: 0.4,
            ease: 'power2.out'
          }),
        onLeaveBack: () =>
          gsap.to(nav, {
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(30,41,59,0.3)',
            duration: 0.4,
            ease: 'power2.out'
          })
      })

      // Initial indicator position
      setTimeout(() => moveIndicator(activeSection), 100)
    },
    {dependencies: [ready], scope: navRef}
  )

  // Update indicator when activeSection changes
  useGSAP(
    () => {
      moveIndicator(activeSection)
    },
    {dependencies: [activeSection, moveIndicator]}
  )

  // Magnetic link hover
  const handleLinkMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.3
    const dy = (e.clientY - cy) * 0.3
    gsap.to(el, {x: dx, y: dy, duration: 0.3, ease: 'power2.out', overwrite: true})
  }, [])

  const handleLinkMouseLeave = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.4)',
      overwrite: true
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-40 border-b border-slate-700/30"
      style={{
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(30,41,59,0.3)',
        willChange: 'background-color'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div ref={logoRef} className="flex-shrink-0" style={{opacity: 0}}>
            <a
              onClick={(e) => onSectionNav(e, 'home')}
              href={window.location.host}
              className="font-medium text-xl tracking-wider text-slate-100"
              aria-label="Go to home"
            >
              <Logo />
            </a>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:block relative" ref={linksRef}>
            {/* Sliding active indicator */}
            <div
              ref={indicatorRef}
              className="absolute bottom-0 h-0.5 rounded-full pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, #60a5fa, #a855f7)',
                opacity: 0,
                willChange: 'transform, width'
              }}
            />

            <div className="ml-10 flex items-center space-x-8">
              {Links.map((link) => (
                <a
                  key={link.href}
                  ref={(el) => {
                    if (el) {
                      linkEls.current.set(link.href, el)
                    }
                  }}
                  href={`#${link.href}`}
                  onClick={(e) => onSectionNav(e, link.href)}
                  onMouseMove={handleLinkMouseMove}
                  onMouseLeave={handleLinkMouseLeave}
                  style={{opacity: 0, willChange: 'transform', display: 'inline-block'}}
                  className={`relative pb-1 text-sm font-medium transition-colors duration-300 ${
                    activeSection === link.href
                      ? 'text-blue-400'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
