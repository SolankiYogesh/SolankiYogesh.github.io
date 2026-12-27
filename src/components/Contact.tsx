import {ArrowDownToLine, ArrowUpRight, Check, Copy} from 'lucide-react'
import {useState} from 'react'

import {EMAIL, RESUME, SOCIALS} from '../data/profile'

const Contact = () => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Have an app in mind? Write to me.</h2>
        <p className="lead">
          A project, a role, or just mobile apps to talk about. I usually reply within a day.
        </p>
        <a className="mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="actions">
          <button type="button" className="button" onClick={copy}>
            {copied ? 'Copied' : 'Copy address'}
            {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
          </button>
          <a className="button line" href={RESUME} target="_blank" rel="noopener noreferrer">
            Resume <ArrowDownToLine size={18} aria-hidden />
          </a>
        </div>
        <div className="foot">
          <p>© {new Date().getFullYear()} Yogesh Solanki</p>
          <div className="links">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                className="link"
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.name} <ArrowUpRight size={18} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Contact
