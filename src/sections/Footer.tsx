/**
 * Footer — animated footer with back-to-top button.
 */
import {useGSAP} from '@gsap/react'
import {ArrowUp} from 'lucide-react'
import {useCallback, useRef} from 'react'

import gsap from '../lib/gsap'

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }
      gsap.fromTo(
        footerRef.current,
        {opacity: 0, y: 20},
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {trigger: footerRef.current, start: 'top 96%', once: true}
        }
      )
    },
    {scope: footerRef}
  )

  const onBtnEnter = useCallback(() => {
    gsap.to(btnRef.current, {
      y: -4,
      scale: 1.1,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: true
    })
  }, [])

  const onBtnLeave = useCallback(() => {
    gsap.to(btnRef.current, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: 'elastic.out(1, 0.5)',
      overwrite: true
    })
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({top: 0, behavior: 'smooth'})
  }, [])

  return (
    <footer
      ref={footerRef}
      className="py-10 px-4 border-t border-slate-800 relative"
      style={{opacity: 0}}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()}{' '}
            <span className="text-white font-medium">Yogesh Solanki</span>. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs mt-1">Designed & built with ❤️ using React + GSAP</p>
        </div>

        {/* Back to top */}
        <button
          ref={btnRef}
          onClick={scrollToTop}
          onMouseEnter={onBtnEnter}
          onMouseLeave={onBtnLeave}
          aria-label="Back to top"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/60 border border-slate-700/60 text-slate-400 hover:text-white hover:border-blue-500/40 text-xs font-medium transition-colors duration-300"
          style={{willChange: 'transform'}}
        >
          <ArrowUp size={13} />
          Back to top
        </button>
      </div>
    </footer>
  )
}

export default Footer
