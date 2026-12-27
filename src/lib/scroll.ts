import Lenis from 'lenis'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null
const tickers = new Set<(time: number) => void>()

/** Runs `fn` once a frame, after the scroll position has been updated. */
export const onFrame = (fn: (time: number) => void) => {
  tickers.add(fn)
  return () => {
    tickers.delete(fn)
  }
}

export const startScroll = () => {
  if (!reducedMotion()) {
    lenis = new Lenis({lerp: 0.09})
  }
  let raf = requestAnimationFrame(function loop(time) {
    lenis?.raf(time)
    tickers.forEach((fn) => fn(time))
    raf = requestAnimationFrame(loop)
  })
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export const scrollToY = (y: number, {immediate = false, duration = 0.9} = {}) => {
  if (lenis) {
    lenis.scrollTo(y, {
      immediate,
      duration,
      force: true,
      easing: (t) => 1 - Math.pow(1 - t, 4)
    })
  } else {
    window.scrollTo({top: y, behavior: 'instant'})
  }
}

export const scrollToSection = (id: string) => {
  const marker = document.getElementById(id)
  if (!marker) {
    return
  }
  scrollToY(marker.getBoundingClientRect().top + window.scrollY, {duration: 1.2})
}

export const lockScroll = (locked: boolean) => {
  if (locked) {
    lenis?.stop()
  } else {
    lenis?.start()
  }
  document.documentElement.classList.toggle('is-locked', locked)
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
