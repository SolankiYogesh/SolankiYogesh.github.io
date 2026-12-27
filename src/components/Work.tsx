import {ArrowUpRight} from 'lucide-react'
import {useEffect, useRef} from 'react'

import apps from '../data/apps'

/** Order on the page, and how much of the row each app takes. */
const LAYOUT: Array<[id: string, size: 'full' | 'half']> = [
  ['alfa-pte', 'full'],
  ['share-app', 'half'],
  ['klipzy', 'half'],
  ['brainshield', 'full'],
  ['handyman', 'half'],
  ['gam-ni-vato', 'half'],
  ['kbc', 'half'],
  ['velodrop', 'half'],
  ['battle-beast', 'full']
]

const list = new Intl.ListFormat('en')

const Work = () => {
  const root = useRef<HTMLDivElement>(null)

  // Screens slide up once, the first time their card is reached. They are never
  // transparent, so a late start can't show as a flash.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            seen.unobserve(e.target)
          }
        })
      },
      {threshold: 0.2}
    )
    root.current?.querySelectorAll('.card').forEach((card) => seen.observe(card))
    return () => seen.disconnect()
  }, [])

  return (
    <section id="work" className="wrap">
      <h2>Work</h2>
      <div className="cards" ref={root}>
        {LAYOUT.map(([id, size]) => {
          const app = apps.find((a) => a.id === id)
          if (!app) {
            return null
          }
          const shots = app.shots.filter((s) => !s.wide)
          return (
            <article
              key={id}
              className={`card ${size}${id === 'brainshield' ? ' dark' : ''}`}
              data-shots={shots.length}
            >
              <div className="card-words">
                <img src={app.icon} alt="" width={192} height={192} />
                <h3>{app.name}</h3>
                <p>{app.description}</p>
                <p className="soft">{list.format(app.tech)}</p>
                {app.link && (
                  <a className="link" href={app.link} target="_blank" rel="noopener noreferrer">
                    Google Play <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">page for {app.name}</span>
                  </a>
                )}
              </div>
              {shots.length > 0 && (
                <div className="card-shots">
                  {shots.map((s, i) => (
                    <img
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      width={600}
                      height={1200}
                      style={{'--n': i, backgroundColor: app.ground} as React.CSSProperties}
                    />
                  ))}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Work
