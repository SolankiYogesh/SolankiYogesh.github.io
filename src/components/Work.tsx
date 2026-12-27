/** Four apps shown large, their screens fanning out as they arrive. The rest as a list. */
import {ArrowRight} from 'lucide-react'
import {useEffect, useRef} from 'react'

import apps, {type App} from '../data/apps'
import {clamp01, onFrame, reducedMotion} from '../lib/scroll'

const LARGE = ['alfa-pte', 'brainshield', 'share-app', 'klipzy']
const large = LARGE.map((id) => apps.find((a) => a.id === id)).filter((a) => a !== undefined)
const rest = apps.filter((a) => !LARGE.includes(a.id))
const firstSentence = (s: string) => (s.match(/^.*?[.](?=\s|$)/) ?? [s])[0]

type Props = {onOpen: (app: App, from: HTMLElement) => void}

const Work = ({onOpen}: Props) => {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current || reducedMotion()) {
      return
    }
    const panels = Array.from(root.current.querySelectorAll<HTMLElement>('.panel'))
    const seen = panels.map(() => -1)
    return onFrame(() => {
      const vh = window.innerHeight
      const tops = panels.map((p) => p.getBoundingClientRect().top)
      tops.forEach((top, i) => {
        const p = clamp01((vh - top) / (vh * 0.85))
        if (Math.abs(p - seen[i]) > 0.001) {
          seen[i] = p
          panels[i].style.setProperty('--p', p.toFixed(4))
        }
      })
    })
  }, [])

  return (
    <div className="wrap work" ref={root}>
      <h2>Apps people have on their phones</h2>
      {large.map((app) => {
        const shots = app.shots.filter((s) => !s.wide).slice(0, 3)
        return (
          <article
            key={app.id}
            className="panel"
            style={{'--tint': app.light} as React.CSSProperties}
          >
            <div className="panel-copy">
              <h3>{app.name}</h3>
              <p>{app.description}</p>
              <button
                type="button"
                className="button"
                onClick={(e) => {
                  const shot = e.currentTarget.closest('.panel')?.querySelector('.fan button')
                  onOpen(app, shot as HTMLElement)
                }}
              >
                Open {app.name}
              </button>
            </div>
            <div className="fan" data-count={shots.length} aria-hidden>
              {shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  tabIndex={-1}
                  style={{'--at': i - (shots.length - 1) / 2, zIndex: 3 - i} as React.CSSProperties}
                  onClick={(e) => onOpen(app, e.currentTarget)}
                >
                  <img src={s.src} alt="" loading="lazy" draggable={false} />
                </button>
              ))}
            </div>
          </article>
        )
      })}

      <ul className="rows">
        {rest.map((app) => (
          <li key={app.id} style={{'--tint': app.light} as React.CSSProperties}>
            <button
              type="button"
              onClick={(e) =>
                onOpen(app, e.currentTarget.querySelector('.row-icon') as HTMLElement)
              }
            >
              <span className="row-icon">
                <img src={app.icon} alt="" width={192} height={192} loading="lazy" />
              </span>
              <strong>{app.name}</strong>
              <span className="row-text">{firstSentence(app.description)}</span>
              <ArrowRight size={26} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Work
