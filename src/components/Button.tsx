/**
 * Button — magnetic shimmer button.
 *
 * - Primary: gradient bg + shimmer sweep on hover + pulse ring
 * - Secondary: glass morph border + lift
 * - Outline: animated border draw + text color shift
 * - All: magnetic hover (GSAP), scale on press, elastic release
 */
import type {FC} from 'react'
import {useCallback, useRef} from 'react'

import gsap from '../lib/gsap'

type ButtonProps = {
  href: string
  label: string
  icon: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  target?: React.HTMLAttributeAnchorTarget
  rel?: string
  iconType?: 'arrow' | 'default'
  className?: string
}

const Button: FC<ButtonProps> = ({
  href,
  label,
  icon,
  variant = 'primary',
  onClick,
  target,
  rel,
  iconType = 'default',
  className = ''
}) => {
  const ref = useRef<HTMLAnchorElement>(null)
  const shimmerRef = useRef<HTMLSpanElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  const base =
    'relative overflow-hidden group px-6 py-3 rounded-full font-medium inline-flex items-center justify-center select-none'

  const variantClass: Record<string, string> = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20',
    secondary:
      'bg-slate-800/60 text-white backdrop-blur-sm border border-slate-700 hover:border-blue-500/40 shadow-lg',
    outline: 'text-white border border-slate-600 hover:border-blue-500/60'
  }

  // Magnetic
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const el = ref.current
    if (!el) {
      return
    }
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.35
    const dy = (e.clientY - cy) * 0.35
    gsap.to(el, {x: dx, y: dy, duration: 0.25, ease: 'power2.out', overwrite: true})
  }, [])

  const onMouseLeave = useCallback(() => {
    gsap.to(ref.current, {x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', overwrite: true})
    // Reset icon
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: 'elastic.out(1, 0.5)',
        overwrite: true
      })
    }
  }, [])

  const onMouseEnter = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    // Shimmer sweep
    if (shimmerRef.current && variant === 'primary') {
      gsap.fromTo(
        shimmerRef.current,
        {x: '-100%', opacity: 0.6},
        {x: '160%', opacity: 0, duration: 0.55, ease: 'power2.out'}
      )
    }
    // Icon movement
    if (iconRef.current) {
      if (iconType === 'arrow') {
        gsap.to(iconRef.current, {x: 5, duration: 0.25, ease: 'power2.out', overwrite: true})
      } else {
        gsap.to(iconRef.current, {
          rotate: 15,
          scale: 1.2,
          duration: 0.25,
          ease: 'back.out(2)',
          overwrite: true
        })
      }
    }
  }, [variant, iconType])

  const onMouseDown = useCallback(() => {
    gsap.to(ref.current, {scale: 0.94, duration: 0.1, ease: 'power2.out', overwrite: true})
  }, [])

  const onMouseUp = useCallback(() => {
    gsap.to(ref.current, {scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)', overwrite: true})
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`${base} ${variantClass[variant]} ${className}`}
      style={{willChange: 'transform'}}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={onMouseEnter}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
    >
      {/* Shimmer layer (primary only) */}
      {variant === 'primary' && (
        <span
          ref={shimmerRef}
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.22) 50%, transparent 60%)',
            transform: 'translateX(-100%)'
          }}
          aria-hidden="true"
        />
      )}

      {/* Pulse ring for primary */}
      {variant === 'primary' && (
        <span
          className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100"
          style={{
            boxShadow: '0 0 0 0 rgba(96,165,250,0.4)',
            animation: 'group-hover:pulse-ring 1.2s ease-out infinite'
          }}
          aria-hidden="true"
        />
      )}

      <span className="relative flex items-center gap-2 z-10">
        <span>{label}</span>
        <span ref={iconRef} className="inline-flex" style={{willChange: 'transform'}}>
          {icon}
        </span>
      </span>
    </a>
  )
}

export default Button
