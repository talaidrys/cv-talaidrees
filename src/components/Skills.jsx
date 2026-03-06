import { motion } from 'framer-motion'
import { SectionReveal } from './SectionReveal'
import { SkillIcon } from './SkillIcon'

const proficiencyColors = {
  Beginner: 'bg-amber-500/20 text-amber-600 dark:text-amber-400',
  Intermediate: 'bg-sky-500/20 text-sky-600 dark:text-sky-400',
  Advanced: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400',
}

export function Skills({ skills }) {
  if (!skills?.length) return null

  return (
    <SectionReveal id="skills" className="py-20 px-6 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Skills
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.li
              key={skill.name}
              className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
            >
              <span className="flex-shrink-0 text-slate-600 dark:text-slate-400">
                <SkillIcon name={skill.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900 dark:text-white truncate">
                  {skill.name}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${proficiencyColors[skill.proficiency] || proficiencyColors.Beginner}`}
                >
                  {skill.proficiency}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionReveal>
  )
}
