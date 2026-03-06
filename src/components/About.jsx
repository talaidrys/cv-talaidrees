import { SectionReveal } from './SectionReveal'

export function About({ about }) {
  if (!about?.bio) return null

  return (
    <SectionReveal id="about" className="py-20 px-6 bg-white dark:bg-slate-900">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
          About me
        </h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
          {about.bio}
        </p>
      </div>
    </SectionReveal>
  )
}
