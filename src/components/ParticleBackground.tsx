/**
 * ParticleBackground — tsParticles v4 constellation effect.
 */
import type {Container, Engine, ISourceOptions} from '@tsparticles/engine'
import {Particles, ParticlesProvider} from '@tsparticles/react'
import {loadSlim} from '@tsparticles/slim'
import {useCallback, useMemo} from 'react'

const particleOptions: ISourceOptions = {
  fullScreen: {enable: false},
  background: {color: {value: 'transparent'}},
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: {enable: true, mode: 'grab'},
      resize: {enable: true}
    },
    modes: {
      grab: {distance: 130, links: {opacity: 0.35}}
    }
  },
  particles: {
    color: {value: ['#60a5fa', '#a855f7', '#818cf8']},
    links: {color: '#60a5fa', distance: 120, enable: true, opacity: 0.1, width: 1},
    move: {
      direction: 'none',
      enable: true,
      outModes: {default: 'bounce'},
      random: true,
      speed: 0.5,
      straight: false
    },
    number: {density: {enable: true, area: 900}, value: 50},
    opacity: {value: {min: 0.08, max: 0.35}},
    shape: {type: 'circle'},
    size: {value: {min: 1, max: 2.5}}
  },
  detectRetina: true
}

async function initEngine(engine: Engine) {
  await loadSlim(engine)
}

const Inner = () => {
  const onLoaded = useCallback((_container?: Container) => {}, [])
  return (
    <Particles
      id="hero-particles"
      className="absolute inset-0 pointer-events-none"
      options={particleOptions}
      particlesLoaded={onLoaded}
    />
  )
}

const ParticleBackground = () => {
  const providerOptions = useMemo(() => ({init: initEngine}), [])
  return (
    <ParticlesProvider options={providerOptions}>
      <Inner />
    </ParticlesProvider>
  )
}

export default ParticleBackground
