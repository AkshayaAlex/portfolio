import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { PROFILE } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    document.title = PROFILE.siteTitle || `${PROFILE.name} — ${PROFILE.displayRole}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && PROFILE.siteDescription) {
      metaDesc.setAttribute('content', PROFILE.siteDescription)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-alabaster text-carbon">
        {/* Keyboard skip link */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-carbon focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-alabaster"
        >
          Skip to content
        </a>

        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
