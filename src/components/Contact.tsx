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
    <div className="wrap contact">
      <h2>Tell me about your app</h2>
      <div className="contact-main">
        <p className="lead">
          A project in mind, a role to fill, or just mobile apps to talk about. I usually reply
          within a day.
        </p>
        <div className="contact-mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="actions">
            <button type="button" className="button" onClick={copy}>
              {copied ? 'Copied' : 'Copy address'}
              {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            </button>
            <a className="button quiet" href={RESUME} target="_blank" rel="noopener noreferrer">
              Resume <ArrowDownToLine size={18} aria-hidden />
            </a>
          </div>
        </div>
      </div>
      <footer>
        <p>© {new Date().getFullYear()} Yogesh Solanki</p>
        <p className="links">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
              {s.name} <ArrowUpRight size={16} aria-hidden />
            </a>
          ))}
        </p>
      </footer>
    </div>
  )
}

export default Contact
