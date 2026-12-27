import Apps from './components/Apps'
import Listed from './components/Listed'
import Packages from './components/Packages'
import {EMAIL, RESUME, SOCIALS} from './data/profile'

const App = () => (
  <main>
    <Apps />
    <Packages />
    <section aria-label="Contact">
      <p className="say">
        I lead the React Native and web team at Arrcus Inc. Before that I was at Bitnet Infoway,
        first as a junior engineer, then a senior one. It’s all in my{' '}
        <a href={RESUME} target="_blank" rel="noopener noreferrer">
          resume
        </a>
        .
      </p>
      <p className="say">
        Have an app in mind? Write to{' '}
        <a className="mail" href={`mailto:${EMAIL}`}>
          {EMAIL.split('@')[0]}
          <wbr />@{EMAIL.split('@')[1]}
        </a>
        , or find me on{' '}
        {SOCIALS.map((s, i) => (
          <Listed key={s.name} index={i} count={SOCIALS.length}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
          </Listed>
        ))}
      </p>
    </section>
  </main>
)

export default App
