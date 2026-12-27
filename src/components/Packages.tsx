import {ArrowUpRight, Check, Copy} from 'lucide-react'
import {useRef, useState} from 'react'

import packages, {type Package} from '../data/packages'
import {bringIntoView} from '../lib/view'
import demos from './demos'
import Listed from './Listed'

const CopyInstall = ({command}: {command: string}) => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard access was refused. The npm link still has the command.
    }
  }
  return (
    <button type="button" className="link" onClick={copy}>
      {copied ? 'Copied' : 'Copy install'}
      {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
    </button>
  )
}

const Packages = () => {
  const [pkg, setPkg] = useState(packages[0])
  const show = useRef<HTMLDivElement>(null)
  const Demo = pkg.demo && demos[pkg.demo]
  const command = `npm install ${pkg.npm}`

  const choose = (next: Package) => {
    setPkg(next)
    bringIntoView(show.current)
  }

  return (
    <section aria-label="Packages">
      <p className="say">
        When React Native is missing something, I write it in Kotlin, Java or Swift and put it on
        npm. So far that’s{' '}
        {packages.map((p, i) => (
          <Listed key={p.npm} index={i} count={packages.length}>
            <button type="button" aria-pressed={p === pkg} onClick={() => choose(p)}>
              {p.label}
            </button>
          </Listed>
        ))}
      </p>
      <div className="show" ref={show}>
        <div className="words" aria-live="polite">
          <h2>{pkg.npm}</h2>
          <p>{pkg.description}</p>
          <p className="soft">
            {pkg.runs}
            {Demo && '. Try the browser version here.'}
          </p>
          <div className="links">
            <CopyInstall key={pkg.npm} command={command} />
            <a
              className="link"
              href={`https://www.npmjs.com/package/${pkg.npm}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              npm <ArrowUpRight size={18} aria-hidden />
            </a>
            <a
              className="link"
              href={`https://github.com/SolankiYogesh/${pkg.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </div>
        <div className="demo" key={pkg.npm}>
          {Demo ? <Demo /> : <p className="command">{command}</p>}
        </div>
      </div>
    </section>
  )
}

export default Packages
