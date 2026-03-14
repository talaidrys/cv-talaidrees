import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { SectionReveal } from './SectionReveal'
import { getAssetUrl } from '../hooks/usePortfolioData'

export function Projects({ projects }) {
  const scrollRef = useRef(null)

  if (!projects?.length) return null

  return (
    <SectionReveal id="projects" className="py-20 px-6 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Projects
        </h2>
        <div
          ref={scrollRef}
          className="overflow-x-auto overflow-y-hidden pb-4 -mx-6 px-6 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600"
          style={{ scrollbarWidth: 'thin' }}
        >
          <motion.ul
            className="flex gap-6 min-w-max"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
          >
            {projects.map((project, i) => (
              <motion.li
                key={project.name}
                className="flex-shrink-0 w-[280px] sm:w-[320px]"
                variants={{
                  hidden: { opacity: 0, x: 40 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <motion.div
                    className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all duration-300"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="aspect-video bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                      <img
                        src={getAssetUrl(project.image)}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling?.classList.remove('hidden')
                        }}
                      />
                      <div className="hidden absolute inset-0 bg-gradient-to-br from-slate-400 to-slate-600 dark:from-slate-600 dark:to-slate-800 items-center justify-center text-white text-4xl font-bold">
                        {project.name.charAt(0)}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-slate-900 dark:text-white truncate">
                          {project.name}
                        </span>
                        <Github className="w-5 h-5 flex-shrink-0 text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white" />
                      </div>
                      {project.description && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                          {project.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </SectionReveal>
  )
}
