import {motion} from 'framer-motion'

import {Logo} from '../components'
import Links from '../data/Links'

type NavBarProps = {
  activeSection: string
  onSectionNav: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void
}

const Header = ({activeSection, onSectionNav}: NavBarProps) => {
  const linkVariants = {
    initial: {opacity: 0, y: -10},
    animate: {opacity: 1, y: 0}
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-slate-800/30 backdrop-blur-md border-b border-slate-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <a
              onClick={(e) => onSectionNav(e, 'home')}
              href={window.location.host}
              className="font-medium text-xl tracking-wider text-slate-100"
            >
              <Logo />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-8">
              {Links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={`#${link.href}`}
                  onClick={(e) => onSectionNav(e, link.href)}
                  initial={linkVariants.initial}
                  animate={linkVariants.animate}
                  transition={{
                    duration: 0.2,
                    delay: index * 0.1
                  }}
                  className={`
                    transition-all 
                    duration-300 
                    hover:text-blue-400 
                    ${activeSection === link.href ? 'text-blue-400' : 'text-slate-300'}
                  `}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
