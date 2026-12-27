import {ArrowUpRight, Check, Copy} from 'lucide-react'
import {useState} from 'react'

import packages, {type Package} from '../data/packages'
import demos from './demos'

const Details = ({pkg}: {pkg: Package}) => {
  const [copied, setCopied] = useState(false)
  const command = `npm install ${pkg.npm}`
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
    <>
      <h3>{pkg.npm}</h3>
      <p>{pkg.description}</p>
      <p className="soft">{pkg.runs}</p>
      <div className="links">
        <button type="button" className="link" onClick={copy}>
          {copied ? 'Copied' : 'Copy install'}
          {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
        </button>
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
    </>
  )
}

const Packages = () => (
  <section id="packages" className="wrap">
    <h2>Packages</h2>
    <p className="lead">
      I’ve published ten npm packages for React Native. Four of them have a browser version here to
      try.
    </p>
    <div className="demos">
      {packages.map((pkg) => {
        const Demo = pkg.demo && demos[pkg.demo]
        return (
          Demo && (
            <article key={pkg.npm}>
              <div className="demo">
                <Demo />
              </div>
              <Details pkg={pkg} />
            </article>
          )
        )
      })}
    </div>
    <ul className="others">
      {packages
        .filter((pkg) => !pkg.demo)
        .map((pkg) => (
          <li key={pkg.npm}>
            <Details pkg={pkg} />
          </li>
        ))}
    </ul>
  </section>
)

export default Packages
