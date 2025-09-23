import {motion} from 'framer-motion'
import {ExternalLink} from 'lucide-react'
import {useState} from 'react'

import Github from '../assets/svgs/Github'
import {Button} from '../components'
import ProjectData from '../data/ProjectData'

const projects = ProjectData

const Projects: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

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
      React: 'bg-blue-500/20 text-blue-300 border-blue-500/20', // fallback
      Tailwind: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/20',
      Flutter: 'bg-blue-400/20 text-blue-300 border-blue-400/20',
      default: 'bg-gray-600/20 text-gray-300 border-gray-600/20'
    }

    return tagColors[tag] || tagColors.default
  }

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute -right-20 top-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />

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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Projects
            </span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-slate-300 max-w-2xl mx-auto">
            Here's a selection of projects that showcase my skills and passion for building
            exceptional digital experiences across different platforms.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-100px'}}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group h-full"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`bg-slate-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border transition-all duration-500 h-full flex flex-col
                ${
                  hoveredProject === project.id
                    ? 'border-blue-500/50 shadow-xl shadow-blue-500/10 translate-y-[-5px]'
                    : 'border-slate-700/50 shadow-lg shadow-black/20'
                }`}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    style={{
                      backgroundColor: project.bgColor
                    }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain transition-transform duration-700 size-full"
                  />
                </div>

                <div className="p-6 pt-4 flex flex-col flex-grow">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>

                    {project.type && (
                      <div className="inline-flex items-center justify-center bg-blue-500/10 text-blue-300 border-blue-500/20 text-xs font-semibold px-2 py-0.5 rounded-full shadow-inner">
                        {project.type}
                      </div>
                    )}
                  </div>

                  <p className="mt-2 text-slate-300 flex-grow">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 text-xs rounded-full border ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-between items-center">
                    <div className="flex space-x-4">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-slate-300 hover:text-blue-400 transition-colors duration-300"
                          aria-label={`View live demo of ${project.title}`}
                        >
                          <ExternalLink size={18} className="mr-1.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Button
            href="https://github.com/SolankiYogesh"
            label="View More Projects"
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

export default Projects
