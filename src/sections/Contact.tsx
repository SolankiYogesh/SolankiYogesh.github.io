/**
 * Contact — giant "Let's build something" CTA with a magnetic email button
 * and social cards that flood with each platform's brand color on hover.
 */
import {useGSAP} from '@gsap/react'
import {ArrowUpRight, Github, Instagram, Linkedin, Mail} from 'lucide-react'
import {useRef} from 'react'

import Magnetic from '../components/Magnetic'
import SectionHeading from '../components/SectionHeading'
import SocialData from '../data/SocialData'
import {prefersReducedMotion} from '../helpers/motion'
import gsap from '../lib/gsap'

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  instagram: Instagram
} as const

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) {
        return
      }
      gsap.fromTo(
        '.contact-cta',
        {opacity: 0, y: 40, scale: 0.96},
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {trigger: '.contact-cta', start: 'top 85%', once: true}
        }
      )
      gsap.fromTo(
        '.contact-social',
        {opacity: 0, y: 44},
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'back.out(1.4)',
          scrollTrigger: {trigger: '.contact-socials', start: 'top 88%', once: true}
        }
      )
    },
    {scope: sectionRef}
  )

  return (
    <section id="connect" ref={sectionRef} className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/6 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Get In Touch"
          title="Let's Build Something"
          strokeWord={3}
          align="center"
        />

        <div className="contact-cta flex flex-col items-center text-center">
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Have a project in mind, a role to fill, or just want to talk mobile apps? My inbox is
            always open — I usually reply within a day.
          </p>

          <Magnetic strength={0.4} className="mt-10">
            <a
              href="mailto:solankiyogesh3500@gmail.com"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-9 py-4.5 text-base font-semibold text-bg transition-transform duration-300 hover:scale-105 sm:px-12 sm:text-lg"
            >
              <Mail size={20} />
              solankiyogesh3500@gmail.com
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </Magnetic>
        </div>

        <div className="contact-socials mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SocialData.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon]
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-2 hover:border-transparent"
                data-cursor
              >
                <div
                  className="absolute inset-0 translate-y-full opacity-90 transition-transform duration-400 ease-out group-hover:translate-y-0"
                  style={{background: social.color}}
                />
                <div className="relative">
                  <Icon
                    size={24}
                    className="mb-6 text-accent transition-colors duration-300 group-hover:text-bg"
                  />
                  <div className="font-semibold text-ink transition-colors duration-300 group-hover:text-bg">
                    {social.name}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-muted transition-colors duration-300 group-hover:text-bg/70">
                    {social.handle}
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Contact
