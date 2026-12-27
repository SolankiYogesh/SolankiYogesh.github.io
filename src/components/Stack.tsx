/** Which app uses what. Pointing at a cell lights its row and column. */
import {Check} from 'lucide-react'
import {useState} from 'react'

import apps from '../data/apps'
import {ALSO} from '../data/profile'

const count = (t: string) => apps.filter((a) => a.tech.includes(t)).length
const TECH = [...new Set(apps.flatMap((a) => a.tech))].sort((a, b) => count(b) - count(a))

const Stack = () => {
  const [at, setAt] = useState({row: -1, col: -1})
  return (
    <div className="wrap stack">
      <h2>What each one is built with</h2>
      {/* Focusable so the table can be scrolled sideways from the keyboard. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Technologies by app">
        <table onPointerLeave={() => setAt({row: -1, col: -1})}>
          <thead>
            <tr>
              <td />
              {apps.map((a, col) => (
                <th key={a.id} scope="col" data-on={at.col === col || undefined}>
                  <img src={a.icon} alt="" width={192} height={192} loading="lazy" />
                  <span>{a.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TECH.map((t, row) => (
              <tr key={t} data-on={at.row === row || undefined}>
                <th scope="row">{t}</th>
                {apps.map((a, col) => (
                  <td
                    key={a.id}
                    data-on={at.col === col || undefined}
                    onPointerEnter={() => setAt({row, col})}
                  >
                    {a.tech.includes(t) && (
                      <i>
                        <Check size={18} strokeWidth={3} aria-label="Yes" />
                      </i>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="soft">Also at work in {new Intl.ListFormat('en').format(ALSO)}.</p>
    </div>
  )
}

export default Stack
