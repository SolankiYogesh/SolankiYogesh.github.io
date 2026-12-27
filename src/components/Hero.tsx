import {ArrowDownToLine, ArrowUpRight} from 'lucide-react'
import {useState} from 'react'

import type {App} from '../data/apps'
import {RESUME} from '../data/profile'
import Phone from './Phone'

const Hero = () => {
  const [open, setOpen] = useState<App | null>(null)
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-words">
        <h1>React Native apps, with native code where it counts</h1>
        <p className="lead">
          I’m Yogesh Solanki, a team lead in Rajkot, India. I write the TypeScript, and the Kotlin,
          Java and Swift underneath it.
        </p>
        <div className="actions">
          <a className="button" href="#work">
            See the work
          </a>
          <a className="button line" href={RESUME} target="_blank" rel="noopener noreferrer">
            Resume <ArrowDownToLine size={18} aria-hidden />
          </a>
        </div>
      </div>
      <div className="hero-stage">
        <Phone open={open} onOpen={setOpen} />
        <div className="hero-note" aria-live="polite">
          <h2>{open ? open.name : 'Go on, press an icon'}</h2>
          <p>
            {open ? open.description : 'These are nine apps I’ve worked on. Each one opens here.'}
          </p>
          {open?.link && (
            <a className="link" href={open.link} target="_blank" rel="noopener noreferrer">
              Google Play <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero
