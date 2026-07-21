/**
 * Marquee — infinite horizontal ticker. Content is duplicated once and the
 * track translates -50% on loop, so any children work.
 */
import type {ReactNode} from 'react'

type Props = {
  children: ReactNode
  duration?: number
  reverse?: boolean
  className?: string
}

const Marquee = ({children, duration = 30, reverse = false, className = ''}: Props) => (
  <div className={`overflow-hidden whitespace-nowrap marquee-paused ${className}`}>
    <div
      className="animate-marquee inline-flex items-center will-change-transform"
      style={{
        ['--marquee-duration' as string]: `${duration.toString()}s`,
        animationDirection: reverse ? 'reverse' : 'normal'
      }}
    >
      <div className="inline-flex items-center shrink-0">{children}</div>
      <div className="inline-flex items-center shrink-0" aria-hidden="true">
        {children}
      </div>
    </div>
  </div>
)

export default Marquee
