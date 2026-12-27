import portrait from '../assets/portrait.webp'
import apps from '../data/apps'
import {ALSO, JOBS} from '../data/profile'

const users = (tech: string) => apps.filter((a) => a.tech.includes(tech))
const TECH = [...new Set(apps.flatMap((a) => a.tech))].sort(
  (a, b) => users(b).length - users(a).length
)

const About = () => (
  <section id="about" className="wrap about">
    <h2>About</h2>
    <div className="about-top">
      <img
        src={portrait}
        alt="Yogesh Solanki, smiling, in a grey henley shirt"
        width={460}
        height={460}
      />
      <div>
        <p className="statement">
          I lead a team and still write the native side. When a JavaScript library doesn’t cover
          something, I build it and wire it into React Native.
        </p>
        <p className="lead">
          I also run calls with clients abroad, mentor junior developers, and take apps from first
          spec to store release.
        </p>
      </div>
    </div>
    <div className="about-lists">
      <div>
        <h3>Where I’ve worked</h3>
        <ol>
          {JOBS.map((job) => (
            <li key={job.role}>
              <span>
                <strong>{job.role}</strong>
                <span className="soft">{job.place}</span>
              </span>
              <span className="soft">
                {job.from} to {job.to}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3>What the apps are built with</h3>
        <ul>
          {TECH.map((tech) => (
            <li key={tech}>
              <strong>{tech}</strong>
              <span className="used-by">
                {users(tech).map((a) => (
                  <img
                    key={a.id}
                    src={a.icon}
                    alt={a.name}
                    title={a.name}
                    width={192}
                    height={192}
                  />
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="soft">I also use {new Intl.ListFormat('en').format(ALSO)}.</p>
      </div>
    </div>
  </section>
)

export default About
