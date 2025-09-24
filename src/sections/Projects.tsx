import {AnimatePresence, motion} from 'framer-motion'
import {Download, ExternalLink, Github, Globe, Play, Smartphone} from 'lucide-react'
import {useState} from 'react'

import {Button} from '../components'
import ProjectData from '../data/ProjectData'

const Projects: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: {opacity: 0, y: 30},
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  const getTagColor = (tag: string) => {
    const tagColors: Record<string, string> = {
      'React Native': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/20',
      'React JS': 'bg-sky-500/20 text-sky-300 border-sky-500/20',
      'Vite JS': 'bg-purple-500/20 text-purple-300 border-purple-500/20',
      TypeScript: 'bg-blue-600/20 text-blue-300 border-blue-600/20',
      Kotlin: 'bg-orange-500/20 text-orange-300 border-orange-500/20',
      'Graph QL': 'bg-pink-500/20 text-pink-300 border-pink-500/20',
      'Turbo Modules': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/20',
      iOS: 'bg-gray-500/20 text-gray-300 border-gray-500/20',
      Android: 'bg-green-500/20 text-green-300 border-green-500/20',
      Template: 'bg-amber-500/20 text-amber-300 border-amber-500/20',
      CLI: 'bg-rose-500/20 text-rose-300 border-rose-500/20',
      Utility: 'bg-teal-500/20 text-teal-300 border-teal-500/20',
      'UI Component': 'bg-violet-500/20 text-violet-300 border-violet-500/20',
      Animation: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/20',
      React: 'bg-blue-500/20 text-blue-300 border-blue-500/20',
      Tailwind: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/20',
      Flutter: 'bg-blue-400/20 text-blue-300 border-blue-400/20',
      Frontend: 'bg-blue-500/20 text-blue-300 border-blue-500/20',
      Backend: 'bg-green-500/20 text-green-300 border-green-500/20',
      Mobile: 'bg-purple-500/20 text-purple-300 border-purple-500/20',
      default: 'bg-slate-600/20 text-slate-300 border-slate-600/20'
    }
    return tagColors[tag] || tagColors.default
  }

  const getProjectButtonConfig = (liveLink: string) => {
    if (!liveLink) {
      return null
    }

    // Detect project type based on URL
    if (liveLink.includes('play.google.com')) {
      return {
        label: 'Play Store',
        icon: <Play size={14} />,
        color: 'from-green-500 to-emerald-500',
        hoverColor: 'from-green-400 to-emerald-400',
        bgColor: 'bg-green-500/20',
        borderColor: 'border-green-500/30'
      }
    } else if (liveLink.includes('apps.apple.com') || liveLink.includes('itunes.apple.com')) {
      return {
        label: 'App Store',
        icon: <Download size={14} />,
        color: 'from-blue-500 to-cyan-500',
        hoverColor: 'from-blue-400 to-cyan-400',
        bgColor: 'bg-blue-500/20',
        borderColor: 'border-blue-500/30'
      }
    } else if (liveLink.includes('github.com')) {
      return {
        label: 'GitHub',
        icon: <Github size={14} />,
        color: 'from-gray-500 to-slate-600',
        hoverColor: 'from-gray-400 to-slate-500',
        bgColor: 'bg-gray-500/20',
        borderColor: 'border-gray-500/30'
      }
    } else {
      // Default web app
      return {
        label: 'Live App',
        icon: <Globe size={14} />,
        color: 'from-purple-500 to-pink-500',
        hoverColor: 'from-purple-400 to-pink-400',
        bgColor: 'bg-purple-500/20',
        borderColor: 'border-purple-500/30'
      }
    }
  }

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute -right-20 top-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-12"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.6}}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Projects
            </span>
          </h2>
          <div className="mt-6 h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          <p className="mt-8 text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore my portfolio of innovative applications and solutions. Each project represents
            unique challenges solved with modern technologies and user-centered design principles.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-100px'}}
        >
          <AnimatePresence mode="wait">
            {ProjectData.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className={`relative bg-slate-800/40 backdrop-blur-sm rounded-3xl overflow-hidden border-2 transition-all duration-500 h-full flex flex-col group
                  ${
                    hoveredProject === project.id
                      ? 'border-blue-500/60 shadow-2xl shadow-blue-500/20 translate-y-[-8px] scale-105'
                      : 'border-slate-700/30 shadow-xl shadow-black/10'
                  }`}
                >
                  {/* Project Image */}
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      style={{backgroundColor: project.bgColor}}
                      className="object-contain w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-white leading-tight">
                        {project.title}
                      </h3>
                      {project.type && (
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-medium">
                          {project.type}
                        </span>
                      )}
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-1 text-xs rounded-full border ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-1 text-xs text-slate-400 bg-slate-700/50 rounded-full border border-slate-600/50">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                      {project.liveLink && (
                        <motion.a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative group/button overflow-hidden"
                          whileHover={{scale: 1.05}}
                          whileTap={{scale: 0.95}}
                        >
                          <div className="relative z-10">
                            {(() => {
                              const buttonConfig = getProjectButtonConfig(project.liveLink)
                              if (!buttonConfig) {
                                return null
                              }

                              return (
                                <div
                                  className={`flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-sm transition-all duration-300 group-hover/button:shadow-lg ${buttonConfig.bgColor} ${buttonConfig.borderColor}`}
                                >
                                  {buttonConfig.icon}
                                  <span className="text-sm font-medium text-white">
                                    {buttonConfig.label}
                                  </span>
                                  <motion.div
                                    className="w-0 group-hover/button:w-3 h-px bg-white transition-all duration-300"
                                    initial={{width: 0}}
                                    whileHover={{width: 12}}
                                  />
                                </div>
                              )
                            })()}
                          </div>

                          {/* Animated Gradient Background */}
                          <div
                            className={`absolute inset-0 rounded-full bg-gradient-to-r ${getProjectButtonConfig(project.liveLink)?.color} opacity-0 group-hover/button:opacity-100 transition-opacity duration-300 blur-sm -z-10`}
                          />

                          {/* Pulse Animation */}
                          <motion.div
                            className={`absolute inset-0 rounded-full bg-gradient-to-r ${getProjectButtonConfig(project.liveLink)?.color}`}
                            initial={{scale: 1, opacity: 0}}
                            whileHover={{
                              scale: [1, 1.2, 1],
                              opacity: [0, 0.3, 0]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatType: 'loop'
                            }}
                          />
                        </motion.a>
                      )}
                      <div className="text-slate-400 text-xs">
                        {project.tags.length} technologies
                      </div>
                    </div>
                  </div>

                  {/* Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10`}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          className="mt-16 text-center"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{delay: 0.3}}
        >
          <Button
            href="https://github.com/SolankiYogesh"
            label="Explore More Projects"
            icon={<Github size={18} />}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            iconType="default"
            className="inline-flex"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
