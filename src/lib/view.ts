/** On small screens the thing a name points at can be below the fold. */
export const bringIntoView = (el: HTMLElement | null) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (el && el.getBoundingClientRect().top > window.innerHeight * 0.6) {
    el.scrollIntoView({block: 'end', behavior: still ? 'instant' : 'smooth'})
  }
}
