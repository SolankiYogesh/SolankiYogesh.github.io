/**
 * Packages — open-source npm packages rendered as terminal windows with a
 * copyable install command. Cards flip up with a stagger on scroll.
 */
import {useGSAP} from '@gsap/react'
import {Check, Copy, ExternalLink, Github, Package} from 'lucide-react'
import {useCallback, useRef, useState} from 'react'

import SectionHeading from '../components/SectionHeading'
import PackageData from '../data/PackageData'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const Packages = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) {
        return
      }
      gsap.fromTo(
        '.pkg-card',
        {opacity: 0, y: 56, rotateX: -8},
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {trigger: '.pkg-grid', start: 'top 82%', once: true}
        }
      )
    },
    {scope: sectionRef}
  )

  const copyCommand = useCallback((id: number, command: string) => {
    navigator.clipboard.writeText(command).then(() => {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1800)
    })
  }, [])

  return (
    <section id="packages" ref={sectionRef} className="relative py-28 md:py-40 overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading index="03" eyebrow="Open Source" title="NPM Packages" strokeWord={2} />

        <div className="pkg-grid grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3" style={{perspective: '1200px'}}>
          {PackageData.map((pkg) => (
            <div
              key={pkg.id}
              className="pkg-card group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_20px_50px_-20px_rgba(200,255,62,0.15)]"
              data-cursor
            >
              {/* Terminal chrome */}
              <div className="flex items-center gap-1.5 border-b border-line bg-bg/60 px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[11px] text-muted">~ {pkg.title.toLowerCase().replaceAll(' ', '-')}</span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Package size={18} className="text-accent" />
                  <h3 className="font-semibold text-ink">{pkg.title}</h3>
                </div>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">{pkg.description}</p>

                {/* Install command */}
                <button
                  onClick={() => copyCommand(pkg.id, pkg.installCommand)}
                  className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-line bg-bg px-4 py-3 text-left font-mono text-xs text-ink transition-colors duration-300 hover:border-accent/50"
                >
                  <span className="truncate">
                    <span className="mr-2 text-accent">$</span>
                    {pkg.installCommand}
                  </span>
                  {copiedId === pkg.id ? (
                    <Check size={14} className="shrink-0 text-accent" />
                  ) : (
                    <Copy size={14} className="shrink-0 text-muted" />
                  )}
                </button>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {pkg.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-bg px-2.5 py-1 font-mono text-[10px] text-muted">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 border-t border-line pt-4 text-sm">
                  <a
                    href={pkg.npmLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                  >
                    <ExternalLink size={14} />
                    npm
                  </a>
                  <a
                    href={pkg.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages
