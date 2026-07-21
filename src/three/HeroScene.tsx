/* eslint-disable react/no-unknown-property -- react-three-fiber uses three.js props */
/**
 * HeroScene — a spiral galaxy rendered as ~12k additively-blended particles.
 * Points wind along spiral arms, colored from a warm core through the accent
 * lime out to violet edges, with a glowing core sprite and a slow spin.
 * The canvas spans the whole hero; on wide screens the galaxy parks in the
 * right column, and the whole rig eases toward the pointer for depth.
 */
import {Sparkles} from '@react-three/drei'
import {Canvas, useFrame, useThree} from '@react-three/fiber'
import {Suspense, useMemo, useRef} from 'react'
import {AdditiveBlending, CanvasTexture, Color, type Group, type Points} from 'three'

const ACCENT = '#c8ff3e'

const GALAXY = {
  count: 12000,
  radius: 3.6,
  branches: 4,
  spin: 1.35,
  randomness: 0.3,
  randomnessPower: 2.6,
  thickness: 0.55
}

/** Soft radial-gradient disc texture (used for both particles and the core glow) */
const makeGlowTexture = (stops: Array<[number, string]>) => {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    stops.forEach(([offset, color]) => g.addColorStop(offset, color))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  return new CanvasTexture(canvas)
}

const generateGalaxy = () => {
  const positions = new Float32Array(GALAXY.count * 3)
  const colors = new Float32Array(GALAXY.count * 3)

  const core = new Color('#fff3c4')
  const mid = new Color(ACCENT)
  const edge = new Color('#8b7bff')

  for (let i = 0; i < GALAXY.count; i++) {
    const i3 = i * 3
    const r = Math.pow(Math.random(), 1.6) * GALAXY.radius
    const t = r / GALAXY.radius
    const branchAngle = ((i % GALAXY.branches) / GALAXY.branches) * Math.PI * 2
    const spinAngle = r * GALAXY.spin

    const rand = () =>
      Math.pow(Math.random(), GALAXY.randomnessPower) *
      (Math.random() < 0.5 ? 1 : -1) *
      GALAXY.randomness *
      r

    positions[i3] = Math.cos(branchAngle + spinAngle) * r + rand()
    positions[i3 + 1] = rand() * GALAXY.thickness * (1.4 - t)
    positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + rand()

    const color =
      t < 0.3 ? core.clone().lerp(mid, t / 0.3) : mid.clone().lerp(edge, (t - 0.3) / 0.7)
    colors[i3] = color.r
    colors[i3 + 1] = color.g
    colors[i3 + 2] = color.b
  }

  return {positions, colors}
}

const Galaxy = () => {
  const pointsRef = useRef<Points>(null)
  const {positions, colors} = useMemo(generateGalaxy, [])
  const particleTexture = useMemo(
    () =>
      makeGlowTexture([
        [0, 'rgba(255,255,255,1)'],
        [0.3, 'rgba(255,255,255,0.45)'],
        [1, 'rgba(255,255,255,0)']
      ]),
    []
  )
  const coreTexture = useMemo(
    () =>
      makeGlowTexture([
        [0, 'rgba(255,248,220,0.9)'],
        [0.2, 'rgba(220,255,140,0.35)'],
        [0.5, 'rgba(160,140,255,0.12)'],
        [1, 'rgba(139,123,255,0)']
      ]),
    []
  )

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.045
    }
  })

  return (
    // Tilted so the disk reads in 3/4 perspective
    <group rotation={[-0.95, 0, 0.3]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          sizeAttenuation
          map={particleTexture}
          vertexColors
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
      {/* Glowing galactic core */}
      <sprite scale={[2.4, 2.4, 1]}>
        <spriteMaterial
          map={coreTexture}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </sprite>
    </group>
  )
}

const Rig = () => {
  const groupRef = useRef<Group>(null)
  const {viewport} = useThree()

  // Wide screens: park the galaxy in the free right column; small screens:
  // keep it centered behind the copy, scaled down to fit.
  const wide = viewport.aspect > 1.15
  const offsetX = wide ? viewport.width / 4.8 : 0
  const scale = wide ? 1 : 0.6

  useFrame((state) => {
    if (!groupRef.current) {
      return
    }
    // Ease the whole scene toward the pointer
    groupRef.current.rotation.y += (state.pointer.x * 0.25 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.x += (-state.pointer.y * 0.18 - groupRef.current.rotation.x) * 0.04
  })

  return (
    <group ref={groupRef}>
      <group position={[offsetX, 0.15, 0]} scale={scale}>
        <Galaxy />
      </group>
      {/* Star field spans the full canvas so it never has a hard edge */}
      <Sparkles count={140} scale={[16, 8, 6]} size={1.5} speed={0.3} color={ACCENT} opacity={0.5} />
      <Sparkles count={70} scale={[18, 9, 7]} size={2} speed={0.18} color="#ffffff" opacity={0.28} />
    </group>
  )
}

const HeroScene = () => (
  <Canvas
    dpr={[1, 1.75]}
    camera={{position: [0, 0, 7.5], fov: 45}}
    gl={{antialias: true, alpha: true, powerPreference: 'high-performance'}}
    style={{background: 'transparent'}}
  >
    <Suspense fallback={null}>
      <Rig />
    </Suspense>
  </Canvas>
)

export default HeroScene
