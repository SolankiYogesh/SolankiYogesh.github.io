import {flushSync} from 'react-dom'

import {reducedMotion} from './scroll'

/**
 * Applies `update` inside a view transition, so an element that carries the
 * same `view-transition-name` before and after morphs between the two places.
 * Browsers without the API, and visitors who prefer less motion, get the
 * change straight away.
 */
export const morph = (update: () => void, done?: () => void) => {
  if (!('startViewTransition' in document) || reducedMotion()) {
    flushSync(update)
    done?.()
    return
  }
  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => done?.())
}
