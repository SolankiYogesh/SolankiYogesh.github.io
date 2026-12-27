import {useCallback, useEffect, useRef, useState} from 'react'

import About from './components/About'
import AppPage from './components/AppPage'
import Contact from './components/Contact'
import Nav from './components/Nav'
import Packages from './components/Packages'
import Stack from './components/Stack'
import Wall from './components/Wall'
import Work from './components/Work'
import apps, {type App as AppData} from './data/apps'
import {SECTIONS} from './data/profile'
import {lockScroll, scrollToSection, startScroll} from './lib/scroll'
import {morph} from './lib/transition'

const PREFIX = '#app/'
const appFromHash = () => apps.find((a) => window.location.hash === PREFIX + a.id) ?? null

const App = () => {
  const [open, setOpen] = useState<AppData | null>(appFromHash)
  const source = useRef<HTMLElement | null>(null)
  const openRef = useRef(open)
  openRef.current = open

  useEffect(startScroll, [])
  useEffect(() => {
    lockScroll(open !== null)
  }, [open])
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (SECTIONS.some((s) => s.id === id)) {
      scrollToSection(id)
    }
  }, [])

  const openApp = (app: AppData, from: HTMLElement) => {
    source.current = from
    from.style.viewTransitionName = 'app-screen'
    window.history.pushState({app: true}, '', PREFIX + app.id)
    morph(() => {
      from.style.viewTransitionName = ''
      setOpen(app)
    })
  }

  const hide = useCallback(() => {
    const from = source.current
    morph(
      () => {
        setOpen(null)
        if (from) {
          from.style.viewTransitionName = 'app-screen'
        }
      },
      () => {
        if (from) {
          from.style.viewTransitionName = ''
        }
      }
    )
  }, [])

  // Closing goes through history, so the browser's back button closes an app too.
  const close = () => {
    if (window.history.state?.app) {
      window.history.back()
    } else {
      window.history.replaceState(null, '', window.location.pathname)
      hide()
    }
  }

  const nextApp = (app: AppData) => {
    source.current = null
    window.history.replaceState(window.history.state, '', PREFIX + app.id)
    morph(() => setOpen(app))
  }

  useEffect(() => {
    const onPop = () => {
      const app = appFromHash()
      if (!app && openRef.current) {
        hide()
      } else if (app) {
        source.current = null
        setOpen(app)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [hide])

  return (
    <>
      <a className="skip" href="#apps">
        Skip to the apps
      </a>
      <Nav />
      <main>
        <Wall onOpen={openApp} />
        <section id="apps">
          <Work onOpen={openApp} />
        </section>
        <section id="packages">
          <Packages />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="stack">
          <Stack />
        </section>
      </main>
      <div id="contact" />
      <section className="curtain" aria-label="Contact">
        <Contact />
      </section>
      {open && <AppPage app={open} onClose={close} onNext={nextApp} />}
    </>
  )
}

export default App
