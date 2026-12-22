import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleIntersect = (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible.length > 0) {
        setActiveSection(visible[0].target.id)
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0.1, 0.25, 0.5],
    })

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 h-16 border-b border-hairline bg-alabaster/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 md:px-10">
          {/* Left: Monogram / Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('home')
            }}
            className="group flex items-center gap-3 text-carbon"
            aria-label="Back to top"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-hairline-strong font-mono text-[11px] font-medium tracking-wider text-carbon transition-colors group-hover:border-vermilion group-hover:text-vermilion">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-carbon">
              {PROFILE.name}
            </span>
          </a>

          {/* Center/Right: Clean uppercase monospace nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.id)
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative py-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-carbon' : 'text-stone hover:text-carbon'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-vermilion origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          {/* Minimal live availability indicator + mobile trigger */}
          <div className="flex items-center gap-4">
            {PROFILE.showNavStatus && (
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('contact')
                }}
                className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-stone transition-colors hover:text-vermilion"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                <span>{PROFILE.navStatus}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center border border-hairline-strong text-carbon transition-colors hover:border-vermilion hover:text-vermilion cursor-pointer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X size={17} strokeWidth={1.75} /> : <Menu size={17} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen architectural drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-alabaster md:hidden flex flex-col justify-between pt-24 pb-10 px-6"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-hairline border-y border-hairline">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(item.id)
                    }}
                    className={`flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-[-0.03em] transition-colors ${
                      isActive ? 'text-vermilion' : 'text-carbon hover:text-vermilion'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-stone">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </motion.a>
                )
              })}
            </nav>

            <div className="flex flex-col gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              <span className="text-carbon">{PROFILE.displayRole}</span>
              <span>{PROFILE.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
