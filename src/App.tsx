import Lenis from 'lenis'
import {useCallback, useEffect, useRef, useState} from 'react'

import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import {prefersReducedMotion} from './helpers/motion'
import gsap, {ScrollTrigger} from './lib/gsap'
import About from './sections/About'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Packages from './sections/Packages'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

const App = () => {
  const [ready, setReady] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const lenisRef = useRef<Lenis | null>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  // Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if (prefersReducedMotion()) {
      return
    }
    const lenis = new Lenis({autoRaf: false, lerp: 0.11})
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Scroll progress bar + active section tracking
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      }
      let current = 'home'
      document.querySelectorAll('main section[id]').forEach((section) => {
        if (window.scrollY >= (section as HTMLElement).offsetTop - window.innerHeight * 0.4) {
          current = section.id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, {passive: true})
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) {
      return
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {offset: id === 'home' ? 0 : -60, duration: 1.4})
    } else {
      el.scrollIntoView({behavior: 'smooth'})
    }
  }, [])

  return (
    <div className="grain bg-bg text-ink">
      <Cursor />
      <Preloader onComplete={() => setReady(true)} />

      {/* Scroll progress */}
      <div
        ref={progressRef}
        className="fixed top-0 inset-x-0 z-[80] h-0.5 origin-left bg-accent"
        style={{transform: 'scaleX(0)'}}
      />

      <Nav activeSection={activeSection} onNavigate={navigate} ready={ready} />

      <main>
        <Hero ready={ready} onNavigate={navigate} />
        <About />
        <Projects />
        <Packages />
        <Skills />
        <Contact />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  )
}

export default App
