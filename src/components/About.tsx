/** The statement inks in word by word as it is read. */
import {useEffect, useRef} from 'react'

import portrait from '../assets/portrait.webp'
import {JOBS} from '../data/profile'
import {clamp01, onFrame, reducedMotion} from '../lib/scroll'

const STATEMENT =
  'I lead a team and still write the native side. When a JavaScript library doesn’t cover something, I build it in Kotlin, Java or Swift and wire it into React Native.'
const words = STATEMENT.split(' ').map((word, i) => ({word, key: `${i}-${word}`}))

const About = () => {
  const text = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = text.current
    if (!el || reducedMotion()) {
      return
    }
    const spans = Array.from(el.children) as HTMLElement[]
    let last = -1
    return onFrame(() => {
      const box = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = clamp01((vh * 0.85 - box.top) / (vh * 0.4 + box.height))
      if (Math.abs(p - last) < 0.001) {
        return
      }
      last = p
      spans.forEach((s, i) => {
        s.style.opacity = String(0.2 + 0.8 * clamp01(p * (words.length + 5) - i))
      })
    })
  }, [])

  return (
    <div className="wrap about">
      <h2 className="sr-only">About Yogesh</h2>
      <p className="statement" ref={text}>
        {words.map(({word, key}) => (
          <span key={key}>{word} </span>
        ))}
      </p>
      <div className="about-grid">
        <img
          src={portrait}
          alt="Yogesh Solanki, smiling, in a grey henley shirt"
          width={460}
          height={460}
          loading="lazy"
        />
        <div>
          <p className="lead">
            I also run calls with clients abroad, mentor junior developers, and take apps from first
            spec to store release.
          </p>
          <ol className="jobs">
            {JOBS.map((job) => (
              <li key={job.role}>
                <strong>{job.role}</strong>
                <span>{job.place}</span>
                <span className="years">
                  {job.from} to {job.to}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default About
