import {Menu, X} from 'lucide-react'
import {useCallback, useEffect, useState} from 'react'

import {AboutMe, ConnectMe, Footer, Header, HomePage, Packages, Projects, Skills} from './sections'
import MobileNavBar from './sections/MobileHeader'

const App = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      let currentSection = 'home'

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY
        if (window.scrollY >= sectionTop - 200) {
          currentSection = section.id
        }
      })

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }, [])

  const handleSectionNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      e.preventDefault()
      scrollToSection(sectionId)
      setMenuOpen(false)
    },
    [scrollToSection]
  )

  if (!mounted) {
    return null
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen text-gray-200">
      <div className="fixed top-3.5 right-6 z-50 lg:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
          className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-full text-gray-100 shadow-lg border border-gray-700/50"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <Header onSectionNav={handleSectionNav} activeSection={activeSection} />

      <MobileNavBar menuOpen={menuOpen} activeSection={activeSection} setMenuOpen={setMenuOpen} />

      <main>
        <HomePage
          onConnectClick={(e) => {
            handleSectionNav(e, 'connect')
          }}
        />
        <AboutMe />
        <Projects />
        <Packages />
        <Skills />
        <ConnectMe />
      </main>

      <Footer />
    </div>
  )
}
export default App
