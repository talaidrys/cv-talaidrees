import { useMemo } from 'react'
import portfolioData from '../data/data.json'

/**
 * Resolves asset paths for GitHub Pages (handles base URL).
 * Use for images and PDFs from public folder.
 */
export function getAssetUrl(path) {
  if (!path || path.startsWith('http')) return path
  const base = import.meta.env.BASE_URL || '/'
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${base}${normalized}`
}

export function usePortfolioData() {
  const data = useMemo(() => portfolioData, [])
  return { data, loading: false, error: null }
}
