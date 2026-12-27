import {ArrowUpRight} from 'lucide-react'
import {useEffect, useRef, useState} from 'react'

import portrait from '../assets/portrait.webp'
import apps, {type App} from '../data/apps'
import {bringIntoView} from '../lib/view'
import Listed from './Listed'

const list = new Intl.ListFormat('en')
const upright = (app: App) => app.shots.filter((s) => !s.wide)

const load = (src: string) => {
  const img = new Image()
  img.src = src
  return img.decode().catch(() => undefined)
}

const Apps = () => {
  const [app, setApp] = useState(apps[0])
  const wanted = useRef(app)
  const show = useRef<HTMLDivElement>(null)

  // Fetch the rest once the page has settled, so every app is ready when asked for.
  useEffect(() => {
    const timer = setTimeout(() => apps.flatMap(upright).forEach((s) => load(s.src)), 1200)
    return () => clearTimeout(timer)
  }, [])

  const choose = async (next: App) => {
    wanted.current = next
    await Promise.all(upright(next).map((s) => load(s.src)))
    if (wanted.current === next) {
      setApp(next)
      bringIntoView(show.current)
    }
  }

  return (
    <section aria-label="Apps">
      <div className="say">
        <h1>
          <img className="me" src={portrait} alt="" width={460} height={460} />
          I’m Yogesh Solanki, a React Native team lead in Rajkot, India.
        </h1>{' '}
        I’ve worked on{' '}
        {apps.map((a, i) => (
          <Listed key={a.id} index={i} count={apps.length}>
            <button type="button" aria-pressed={a === app} onClick={() => choose(a)}>
              <img
                src={a.icon}
                alt=""
                width={192}
                height={192}
                style={{'--n': i + 1} as React.CSSProperties}
              />
              {a.name}
            </button>
          </Listed>
        ))}
      </div>
      <div className="show" ref={show}>
        <div className="words" aria-live="polite">
          <h2>{app.name}</h2>
          <p>{app.description}</p>
          <p className="soft">{list.format(app.tech)}</p>
          {app.link && (
            <p className="links">
              <a className="link" href={app.link} target="_blank" rel="noopener noreferrer">
                Google Play <ArrowUpRight size={18} aria-hidden />
              </a>
            </p>
          )}
        </div>
        <div className="screens" key={app.id}>
          {upright(app).map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              style={{'--n': i, backgroundColor: app.ground} as React.CSSProperties}
            />
          ))}
          {upright(app).length === 0 && (
            <div className="logo" style={{'--n': 0, background: app.ground} as React.CSSProperties}>
              <img src={app.icon} alt={`${app.name} logo`} width={192} height={192} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Apps
