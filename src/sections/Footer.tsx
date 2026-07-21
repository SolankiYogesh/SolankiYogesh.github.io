import {ArrowUp} from 'lucide-react'

import Magnetic from '../components/Magnetic'

type Props = {
  onNavigate: (id: string) => void
}

const Footer = ({onNavigate}: Props) => (
  <footer className="border-t border-line">
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
      <div className="font-mono text-lg font-bold">
        <span className="text-accent">Y</span>S<span className="text-accent">.</span>
      </div>
      <p className="font-mono text-xs text-muted">
        © {new Date().getFullYear()} Yogesh Solanki — Built with React, Three.js &amp; GSAP
      </p>
      <Magnetic>
        <button
          onClick={() => onNavigate('home')}
          aria-label="Back to top"
          className="flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          <ArrowUp size={18} />
        </button>
      </Magnetic>
    </div>
  </footer>
)

export default Footer
