import {
  Code2,
  FileCode,
  Palette,
  Server,
  Layout,
  Database,
  Terminal,
  Zap,
  BarChart,
  Box,
} from 'lucide-react'

const iconMap = {
  Code2,
  FileCode,
  Palette,
  Server,
  Layout,
  Database,
  Terminal,
  Zap,
  BarChart,
}

export function SkillIcon({ name }) {
  const Icon = iconMap[name] || Box
  return <Icon className="w-6 h-6" />
}
