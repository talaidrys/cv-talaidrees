import { motion } from 'framer-motion'
import { SectionReveal } from './SectionReveal'
import { getAssetUrl } from '../hooks/usePortfolioData'
import { Briefcase, GraduationCap } from 'lucide-react'

function TimelineItem({ item, index, isLast }) {
  const isWork = item.type === 'work'

  return (
    <motion.li
      className="relative flex gap-6 pb-10"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {!isLast && (
        <span
          className="absolute left-5 top-10 bottom-0 w-px bg-slate-200 dark:bg-slate-700"
          aria-hidden
        />
      )}
      <span className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
        {isWork ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
      </span>
      <div className="flex-1 min-w-0 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          {item.institutionLogo && (
            <img
              src={getAssetUrl(item.institutionLogo)}
              alt=""
              className="h-8 w-auto object-contain"
              onError={(e) => (e.target.style.display = 'none')}
            />
          )}
          <h3 className="font-semibold text-slate-900 dark:text-white">
            {item.name}
          </h3>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mt-0.5">{item.role}</p>
        {item.description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {item.description}
          </p>
        )}
        {item.gpa && (
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
            GPA: {item.gpa}
          </p>
        )}
        <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
          {item.startDate} — {item.endDate}
        </p>
      </div>
    </motion.li>
  )
}

export function Experience({ experience, education }) {
  const items = [
    ...(experience || []).map((e) => ({ ...e, type: 'work' })),
    ...(education || []).map((e) => ({ ...e, type: 'education' })),
  ].sort((a, b) => (b.endDate || '').localeCompare(a.endDate || ''))

  if (!items.length) return null

  return (
    <SectionReveal id="experience" className="py-20 px-6 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Experience & Education
        </h2>
        <ul className="relative">
          {items.map((item, i) => (
            <TimelineItem
              key={`${item.name}-${item.role}-${i}`}
              item={item}
              index={i}
              isLast={i === items.length - 1}
            />
          ))}
        </ul>
      </div>
    </SectionReveal>
  )
}
