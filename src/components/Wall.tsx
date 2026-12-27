/**
 * The opening: a tilted wall of real screens. Scrolling stands it upright until
 * it fills the view, with its columns sliding past each other.
 */
import {ArrowDownToLine} from 'lucide-react'
import {useEffect, useRef} from 'react'

import apps, {type App} from '../data/apps'
import {RESUME} from '../data/profile'
import {clamp01, onFrame, reducedMotion, scrollToSection} from '../lib/scroll'

const COLUMNS = 6
const ROWS = 5
const tiles = apps.flatMap((app) =>
  app.shots.filter((s) => !s.wide).map((s) => ({app, src: s.src}))
)
// A stride of seven keeps screens of the same app apart.
const columns = Array.from({length: COLUMNS}, (_, c) => ({
  id: `column-${c}`,
  tiles: Array.from({length: ROWS}, (_, r) => ({
    ...tiles[((c * ROWS + r) * 7) % tiles.length],
    id: `tile-${c}-${r}`,
    order: c + r
  }))
}))
const ease = (t: number) => t * t * (3 - 2 * t)

const Wall = ({onOpen}: {onOpen: (app: App, from: HTMLElement) => void}) => {
  const root = useRef<HTMLElement>(null)
  const plane = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    const sheet = plane.current
    if (!el || !sheet || !words.current) {
      return
    }
    const text = words.current
    const cols = Array.from(sheet.children) as HTMLElement[]
    const still = reducedMotion()
    let lastKey = ''

    return onFrame((time) => {
      const box = el.getBoundingClientRect()
      if (box.bottom < 0) {
        return
      }
      const vw = window.innerWidth
      const vh = window.innerHeight
      const p = still ? 0 : clamp01(-box.top / (box.height - vh))
      const drift = still ? 0 : time / 1000
      const key = `${p.toFixed(4)}${vw}${vh}${still ? '' : Math.round(time)}`
      if (key === lastKey) {
        return
      }
      lastKey = key

      const t = ease(clamp01(p / 0.72))
      const upright = vw < vh * 0.9
      const x = (upright ? 0.12 : 0.27) * vw * (1 - t)
      const y = (upright ? (vh < 720 ? 0.42 : 0.32) : 0.04) * vh * (1 - t)
      sheet.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotateX(${48 * (1 - t)}deg) rotateZ(${-32 * (1 - t)}deg) scale(${1 - 0.06 * (1 - t) + p * 0.12})`
      cols.forEach((col, i) => {
        const way = i % 2 ? 1 : -1
        const slide = way * (Math.sin(drift * 0.16 + i) * 26 + (p - 0.4) * vh * 0.42)
        col.style.transform = `translate3d(0, ${slide}px, 0)`
      })

      const leave = clamp01(p / 0.3)
      text.style.opacity = String(1 - leave)
      text.style.transform = `translate3d(0, ${-leave * 90}px, 0)`
      text.style.visibility = leave === 1 ? 'hidden' : 'visible'
      el.style.setProperty('--veil', String(1 - leave))
    })
  }, [])

  return (
    <section id="top" ref={root} className="wall" aria-label="Introduction">
      <div className="wall-view">
        <div className="wall-space" aria-hidden>
          <div className="wall-plane" ref={plane}>
            {columns.map((col) => (
              <div className="wall-column" key={col.id}>
                {col.tiles.map(({app, src, id, order}) => (
                  <button
                    key={id}
                    type="button"
                    tabIndex={-1}
                    style={{'--n': order} as React.CSSProperties}
                    onClick={(e) => onOpen(app, e.currentTarget)}
                  >
                    <img src={src} alt="" draggable={false} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="wall-words" ref={words}>
          <h1>
            {['I build mobile', 'apps, down to', 'the native code'].map((line, i) => (
              <span className="mask" key={line}>
                <span style={{'--n': i} as React.CSSProperties}>{line}</span>
              </span>
            ))}
          </h1>
          <p>
            I’m Yogesh, a React Native team lead in Rajkot, India. These are screens from the apps
            I’ve worked on.
          </p>
          <div className="actions">
            <button type="button" className="button" onClick={() => scrollToSection('apps')}>
              See the work
            </button>
            <a className="button quiet" href={RESUME} target="_blank" rel="noopener noreferrer">
              Resume <ArrowDownToLine size={18} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Wall
