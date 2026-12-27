import type {ReactNode} from 'react'

type Props = {index: number; count: number; children: ReactNode}

/** One item of a list written as a sentence. Its punctuation never wraps away from it. */
const Listed = ({index, count, children}: Props) => {
  const left = count - 1 - index
  return (
    <>
      <span className="listed">
        {children}
        {left === 0 && '.'}
        {left > 1 && ','}
      </span>
      {left > 1 && ' '}
      {left === 1 && ' and '}
    </>
  )
}

export default Listed
