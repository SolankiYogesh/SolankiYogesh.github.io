/** One app, opened over the page. The screen you pressed grows into its place here. */
import {ArrowRight, ArrowUpRight, X} from 'lucide-react'
import {useEffect, useLayoutEffect, useRef} from 'react'

import apps, {type App} from '../data/apps'

const list = new Intl.ListFormat('en')

type Props = {app: App; onClose: () => void; onNext: (app: App) => void}

const AppPage = ({app, onClose, onNext}: Props) => {
  const ref = useRef<HTMLDialogElement>(null)
  const next = apps[(apps.indexOf(app) + 1) % apps.length]
  const shots = app.shots.length ? app.shots : [{src: app.icon, alt: `${app.name} logo`}]

  useLayoutEffect(() => {
    if (ref.current && !ref.current.open) {
      ref.current.showModal()
    }
  }, [])
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
  }, [app])

  return (
    <dialog
      ref={ref}
      className="app-page"
      aria-labelledby="app-title"
      data-lenis-prevent
      style={{'--tint': app.light} as React.CSSProperties}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <button type="button" className="icon-button app-close" aria-label="Close" onClick={onClose}>
        <X size={22} aria-hidden />
      </button>
      <div className="app-head">
        <h2 id="app-title">{app.title}</h2>
        <div>
          <p className="lead">{app.description}</p>
          <p className="soft">Built with {list.format(app.tech)}.</p>
          <div className="actions">
            {app.link && (
              <a className="button" href={app.link} target="_blank" rel="noopener noreferrer">
                Get it on Google Play <ArrowUpRight size={18} aria-hidden />
              </a>
            )}
            <button type="button" className="button quiet" onClick={() => onNext(next)}>
              Next: {next.name} <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <div className="app-shots" key={app.id}>
        {shots.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            className={'wide' in s && s.wide ? 'wide' : app.shots.length ? undefined : 'logo'}
            style={
              {'--n': i, viewTransitionName: i ? undefined : 'app-screen'} as React.CSSProperties
            }
          />
        ))}
      </div>
    </dialog>
  )
}

export default AppPage
