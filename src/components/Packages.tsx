/** Names on the left, the chosen package on a bench that stays in view. */
import {ArrowUpRight, Check, Copy} from 'lucide-react'
import {useRef, useState} from 'react'

import packages, {type Package} from '../data/packages'
import {scrollToY} from '../lib/scroll'
import {morph} from '../lib/transition'
import demos from './demos'

const Install = ({name}: {name: string}) => {
  const [copied, setCopied] = useState(false)
  const command = `npm install ${name}`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard access was refused. The command stays selectable.
    }
  }
  return (
    <div className="install">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label={copied ? 'Copied' : `Copy ${command}`}>
        {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      </button>
    </div>
  )
}

const Packages = () => {
  const [pkg, setPkg] = useState(packages[0])
  const card = useRef<HTMLDivElement>(null)
  const Demo = pkg.demo && demos[pkg.demo]

  const pick = (next: Package) => {
    if (next !== pkg) {
      morph(() => setPkg(next))
    }
    // On narrow screens the card sits above the list and may be out of view.
    const box = card.current?.getBoundingClientRect()
    if (box && box.top < 0) {
      scrollToY(window.scrollY + box.top - 88)
    }
  }

  return (
    <div className="wrap packages">
      <h2>Ten npm packages. Four run right here.</h2>
      <div className="bench">
        <ul>
          {packages.map((p) => (
            <li key={p.npm}>
              <button type="button" aria-pressed={p === pkg} onClick={() => pick(p)}>
                <span>{p.npm}</span>
                {p.demo && <small>Demo</small>}
              </button>
            </li>
          ))}
        </ul>
        <div className="bench-card" ref={card} aria-live="polite">
          {Demo && (
            <div className="bench-demo">
              <Demo />
            </div>
          )}
          <div className="bench-copy">
            <h3>{pkg.npm}</h3>
            <p className="lead">{pkg.description}</p>
            <p className="soft">
              Runs on {pkg.runs}.{Demo && ' The demo above is a browser version of the same idea.'}
            </p>
            <Install name={pkg.npm} />
            <p className="links">
              <a
                href={`https://www.npmjs.com/package/${pkg.npm}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                npm <ArrowUpRight size={16} aria-hidden />
              </a>
              <a
                href={`https://github.com/SolankiYogesh/${pkg.repo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={16} aria-hidden />
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Packages
