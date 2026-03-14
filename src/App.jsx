import { usePortfolioData } from './hooks/usePortfolioData'
import { ThemeProvider } from './context/ThemeContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Tools } from './components/Tools'

function PortfolioContent() {
  const { data, loading, error } = usePortfolioData()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-600 dark:text-slate-400">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-red-600 dark:text-red-400">Failed to load portfolio data.</p>
      </div>
    )
  }

  if (!data) return null

  return (
    <>
      <Header />
      <main>
        <Hero hero={data.hero} />
        <About about={data.about} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience experience={data.experience} education={data.education} />
        {data.tools?.length > 0 && <Tools tools={data.tools} />}
        <Contact contact={data.contact} />
      </main>
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  )
}
