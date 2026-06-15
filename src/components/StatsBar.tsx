/**
 * StatsBar — animated counters row shown in the hero section.
 * Numbers count up when they enter the viewport using react-countup + IntersectionObserver.
 */
import CountUp from 'react-countup'
import {useInView} from 'react-intersection-observer'

import getExperience from '../helpers/getExperience'

const stats = [
  {value: Number(getExperience()), suffix: '+', label: 'Years Experience', decimals: 1},
  {value: 20, suffix: '+', label: 'Apps Shipped', decimals: 0},
  {value: 6, suffix: '', label: 'NPM Packages', decimals: 0},
  {value: 100, suffix: '%', label: 'Passion', decimals: 0}
]

const StatsBar = () => {
  const {ref, inView} = useInView({triggerOnce: true, threshold: 0.3})

  return (
    <div ref={ref} className="flex flex-wrap gap-6 sm:gap-10 justify-center lg:justify-start mt-10">
      {stats.map((s) => (
        <div key={s.label} className="stat-card text-center lg:text-left px-4 py-2">
          <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
            {inView ? (
              <CountUp
                start={0}
                end={s.value}
                duration={2.2}
                decimals={s.decimals}
                suffix={s.suffix}
                useEasing
                enableScrollSpy={false}
              />
            ) : (
              <span>0{s.suffix}</span>
            )}
          </div>
          <div className="text-xs text-slate-400 mt-1 tracking-wide">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

export default StatsBar
