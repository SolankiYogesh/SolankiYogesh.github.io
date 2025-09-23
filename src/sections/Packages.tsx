import {motion} from 'framer-motion'
import {Copy, ExternalLink, Package as PackageIcon} from 'lucide-react'
import {useState} from 'react'

import Github from '../assets/svgs/Github'
import {Button} from '../components'
import PackageData, {type Package} from '../data/PackageData'

const packages = PackageData

const Packages: React.FC = () => {
  const [hoveredPackage, setHoveredPackage] = useState<number | null>(null)
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null)

  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: {opacity: 0, y: 20},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.6}
    }
  }

  const getTagColor = (tag: string) => {
    const tagColors: Record<string, string> = {
      'React Native': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/20',
      'Turbo Modules': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/20',
      TypeScript: 'bg-blue-600/20 text-blue-300 border-blue-600/20',
      iOS: 'bg-gray-500/20 text-gray-300 border-gray-500/20',
      Android: 'bg-green-500/20 text-green-300 border-green-500/20',
      Utility: 'bg-teal-500/20 text-teal-300 border-teal-500/20',
      'UI Component': 'bg-violet-500/20 text-violet-300 border-violet-500/20',
      Animation: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/20',
      default: 'bg-gray-600/20 text-gray-300 border-gray-600/20'
    }

    return tagColors[tag] || tagColors.default
  }

  const copyToClipboard = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedCommand(command)
      setTimeout(() => setCopiedCommand(null), 2000)
    } catch (_) {
      //
    }
  }

  return (
    <section id="packages" className="py-24 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute -right-20 top-1/3 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.5}}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
              NPM Packages
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-purple-400 to-indigo-500 mx-auto rounded-full" />
          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            A collection of open-source React Native packages I&apos;ve created to solve common
            development challenges and enhance developer productivity.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-100px'}}
        >
          {packages.map((pkg: Package) => (
            <motion.div
              key={pkg.id}
              variants={cardVariants}
              className="group"
              onMouseEnter={() => setHoveredPackage(pkg.id)}
              onMouseLeave={() => setHoveredPackage(null)}
            >
              <div
                className={`bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border transition-all duration-500 h-full
                ${
                  hoveredPackage === pkg.id
                    ? 'border-purple-500/50 shadow-xl shadow-purple-500/10 translate-y-[-5px]'
                    : 'border-gray-700/50 shadow-lg shadow-black/20'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-500/10 rounded-lg">
                        <PackageIcon size={24} className="text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{pkg.title}</h3>
                        <div className="inline-flex items-center justify-center bg-purple-500/10 text-purple-300 border-purple-500/20 text-xs font-semibold px-2 py-0.5 rounded-full shadow-inner mt-1">
                          {pkg.type}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4">{pkg.description}</p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {pkg.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 text-xs rounded-full border ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Installation Command */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Installation
                    </label>
                    <div className="flex items-center bg-gray-900/50 rounded-lg border border-gray-700/50">
                      <code className="flex-1 px-4 py-3 text-sm text-gray-200 font-mono overflow-x-auto">
                        {pkg.installCommand}
                      </code>
                      <button
                        onClick={() => copyToClipboard(pkg.installCommand)}
                        className="p-3 text-gray-400 hover:text-purple-400 transition-colors duration-200"
                        title="Copy to clipboard"
                      >
                        {copiedCommand === pkg.installCommand ? (
                          <span className="text-green-400 text-sm">Copied!</span>
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <a
                      href={pkg.npmLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-300 hover:text-purple-400 transition-colors duration-300"
                    >
                      <PackageIcon size={16} className="mr-1.5" />
                      <span>NPM</span>
                    </a>
                    <a
                      href={pkg.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-300 hover:text-purple-400 transition-colors duration-300"
                    >
                      <ExternalLink size={16} className="mr-1.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Button
            href="https://github.com/SolankiYogesh"
            label="View More Packages"
            icon={<Github width={18} height={18} />}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            iconType="default"
            className="inline-flex"
          />
        </div>
      </div>
    </section>
  )
}

export default Packages
