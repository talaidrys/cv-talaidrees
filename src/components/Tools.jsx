import { motion } from 'framer-motion'
import { SectionReveal } from './SectionReveal'
import { Wrench } from 'lucide-react'

export function Tools({ tools }) {
  if (!tools?.length) return null

  return (
    <SectionReveal id="tools" className="py-20 px-6 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Tools & Technologies
        </h2>
        <div className="flex flex-wrap gap-3">
          {tools.map((tool, i) => (
            <motion.span
              key={tool}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.05 }}
            >
              <Wrench className="w-4 h-4 text-slate-500" />
              {tool}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionReveal>
  )
}
