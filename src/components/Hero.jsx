import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { getAssetUrl } from '../hooks/usePortfolioData'

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((s) => s[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function Hero({ hero }) {
  const [avatarError, setAvatarError] = useState(false)
  if (!hero) return null

  const avatarUrl = getAssetUrl(hero.profilePicture)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <motion.div
        className="flex flex-col items-center text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-4 ring-slate-200 dark:ring-slate-700 shadow-xl mb-6 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-2xl sm:text-3xl font-semibold text-slate-600 dark:text-slate-300"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {!avatarError ? (
            <img
              src={avatarUrl}
              alt={hero.fullName}
              className="w-full h-full object-cover"
              onError={() => setAvatarError(true)}
            />
          ) : (
            <span>{getInitials(hero.fullName)}</span>
          )}
        </motion.div>
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {hero.fullName}
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {hero.welcomeMessage}
        </motion.p>
        <motion.a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:opacity-90 transition-opacity"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View my work
          <ChevronDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <ChevronDown className="w-8 h-8 text-slate-400 animate-bounce" />
      </motion.div>
    </section>
  )
}
