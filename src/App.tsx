import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Packages from './components/Packages'
import Work from './components/Work'
import {SECTIONS} from './data/profile'

const App = () => (
  <>
    <a className="skip" href="#work">
      Skip to the work
    </a>
    <header className="top">
      <a className="top-name" href="#top">
        Yogesh<span>&nbsp;Solanki</span>
      </a>
      <nav aria-label="Sections">
        {SECTIONS.map(({id, label}) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </header>
    <main>
      <Hero />
      <Work />
      <Packages />
      <About />
    </main>
    <Contact />
  </>
)

export default App
