/** A phone that works: press an icon and the app opens out of it. */
import {ChevronLeft, ChevronRight} from 'lucide-react'
import {useEffect, useRef, useState} from 'react'

import apps, {type App} from '../data/apps'

const COLUMNS = 3
const ROWS = 3

const clock = () => new Date().toLocaleTimeString(undefined, {hour: 'numeric', minute: '2-digit'})

const Clock = () => {
  const [time, setTime] = useState(clock)
  useEffect(() => {
    const timer = setInterval(() => setTime(clock()), 5000)
    return () => clearInterval(timer)
  }, [])
  return <p className="phone-clock">{time}</p>
}

type Props = {open: App | null; onOpen: (app: App | null) => void}

const Phone = ({open, onOpen}: Props) => {
  // Kept while closing, so the app is still there to shrink back into its icon.
  const [shown, setShown] = useState<App>(apps[0])
  const [page, setPage] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const home = useRef<HTMLButtonElement>(null)
  const icons = useRef<Array<HTMLButtonElement | null>>([])

  const index = apps.indexOf(shown)
  const shots = shown.shots.filter((s) => !s.wide)
  const origin = {
    '--x': `${((index % COLUMNS) + 0.5) * (100 / COLUMNS)}%`,
    '--y': `${34 + (Math.floor(index / COLUMNS) + 0.5) * (54 / ROWS)}%`
  } as React.CSSProperties

  const launch = async (app: App) => {
    // Decode first, so the app never opens onto an empty screen.
    const first = app.shots.find((s) => !s.wide)
    if (first) {
      const img = new Image()
      img.src = first.src
      await img.decode().catch(() => undefined)
    }
    setShown(app)
    setPage(0)
    track.current?.scrollTo({left: 0, behavior: 'instant'})
    onOpen(app)
    requestAnimationFrame(() => home.current?.focus({preventScroll: true}))
  }

  const goHome = () => {
    onOpen(null)
    requestAnimationFrame(() => icons.current[index]?.focus({preventScroll: true}))
  }

  const turn = (to: number) => {
    const el = track.current
    el?.scrollTo({left: to * el.clientWidth, behavior: 'smooth'})
  }

  return (
    <div
      className="phone"
      data-open={open ? '' : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          goHome()
        }
      }}
    >
      <div className="phone-screen">
        <div className="phone-home" inert={open !== null}>
          <Clock />
          <ul>
            {apps.map((app, i) => (
              <li key={app.id}>
                <button
                  type="button"
                  ref={(el) => {
                    icons.current[i] = el
                  }}
                  style={{'--n': i} as React.CSSProperties}
                  onClick={() => launch(app)}
                >
                  <img src={app.icon} alt="" width={192} height={192} />
                  <span>{app.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="phone-app" style={origin} inert={open === null}>
          <div
            className="phone-track"
            ref={track}
            tabIndex={-1}
            onScroll={(e) => {
              const el = e.currentTarget
              setPage(Math.round(el.scrollLeft / el.clientWidth))
            }}
          >
            {shots.map((s) => (
              <img key={s.src} src={s.src} alt={s.alt} draggable={false} />
            ))}
            {shots.length === 0 && (
              <div className="phone-logo" style={{background: shown.ground}}>
                <img src={shown.icon} alt={`${shown.name} logo`} width={192} height={192} />
              </div>
            )}
          </div>
          <div className="phone-bar">
            <button
              type="button"
              aria-label="Previous screen"
              disabled={page === 0}
              onClick={() => turn(page - 1)}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" ref={home} className="phone-back" onClick={goHome}>
              Home
            </button>
            <button
              type="button"
              aria-label="Next screen"
              disabled={page >= shots.length - 1}
              onClick={() => turn(page + 1)}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Phone
