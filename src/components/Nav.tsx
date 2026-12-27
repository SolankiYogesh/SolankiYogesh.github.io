import {Menu, X} from 'lucide-react'
import {useEffect, useRef, useState} from 'react'

import {EMAIL, RESUME, SECTIONS} from '../data/profile'
import {onFrame, scrollToSection} from '../lib/scroll'

const Nav = () => {
  const menu = useRef<HTMLDialogElement>(null)
  const [hidden, setHidden] = useState(false)

  // Out of the way going down, back as soon as you head up.
  useEffect(() => {
    let last = window.scrollY
    let state = false
    return onFrame(() => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) {
        return
      }
      const next = y > last && y > window.innerHeight * 0.5
      last = y
      if (next !== state) {
        state = next
        setHidden(next)
      }
    })
  }, [])

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    menu.current?.close()
    scrollToSection(id)
  }
  const links = SECTIONS.map(({id, label}) => (
    <a key={id} href={`#${id}`} onClick={(e) => go(e, id)}>
      {label}
    </a>
  ))

  return (
    <header className="nav" data-hidden={hidden || undefined}>
      <a className="nav-name" href="#top" onClick={(e) => go(e, 'top')}>
        Yogesh Solanki
      </a>
      <nav aria-label="Sections">{links}</nav>
      <a className="nav-cta" href={`mailto:${EMAIL}`}>
        Email me
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Open menu"
        onClick={() => menu.current?.showModal()}
      >
        <Menu size={22} aria-hidden />
      </button>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button
          type="button"
          className="icon-button"
          aria-label="Close menu"
          onClick={() => menu.current?.close()}
        >
          <X size={22} aria-hidden />
        </button>
        <nav aria-label="Menu">{links}</nav>
        <p className="links">
          <a href={RESUME} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <a href={`mailto:${EMAIL}`}>Email me</a>
        </p>
      </dialog>
    </header>
  )
}

export default Nav
