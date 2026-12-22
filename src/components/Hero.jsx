import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

const swissEase = [0.16, 1, 0.3, 1]

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 md:pt-28 border-b border-hairline"
    >
      {/* Giant edge-to-edge architectural display name */}
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 pb-8 md:pb-12">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, ease: swissEase }}
            className="font-display text-[clamp(3.15rem,11.2vw,10rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-carbon uppercase"
          >
            {PROFILE.name}
          </motion.h1>
        </div>
      </div>

      {/* Crisp 1px horizontal divider + 3-column asymmetric Swiss grid */}
      <div className="flex-1 border-t border-hairline">
        <div className="mx-auto h-full max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
          {/* Col 1: Role & short manifesto/bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: swissEase }}
            className="lg:col-span-4 flex flex-col justify-between p-6 md:p-10"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                Discipline
              </div>
              <p className="mt-3 font-serif italic text-2xl sm:text-[1.75rem] leading-[1.2] text-carbon">
                {PROFILE.displayRole}
              </p>
            </div>

            <p className="mt-8 text-[15.5px] leading-[1.75] text-stone max-w-md">
              {PROFILE.heroSummary}
            </p>
          </motion.div>

          {/* Col 2: Framed 3D sculptural centerpiece on light canvas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.22, ease: swissEase }}
            className="lg:col-span-4 flex flex-col justify-between p-6 md:p-8"
          >
            <div className="flex-1 flex flex-col border border-hairline bg-putty/55">
              <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                <span>{PROFILE.heroModelLabel}</span>
                <span className="text-vermilion">00</span>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <Suspense
                  fallback={
                    <div
                      aria-hidden="true"
                      className="flex h-[260px] sm:h-[300px] w-full items-center justify-center"
                    >
                      <div className="h-32 w-32 rounded-full border border-hairline-strong" />
                    </div>
                  }
                >
                  <HeroScene3D />
                </Suspense>
              </div>
            </div>
          </motion.div>

          {/* Col 3: Minimal text-link actions + Location/IST metadata */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: swissEase }}
            className="lg:col-span-4 flex flex-col justify-between p-6 md:p-10"
          >
            <div className="space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone mb-4">
                Actions
              </div>

              <div className="border-t border-hairline">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="group relative flex w-full items-center justify-between border-b border-hairline py-4 text-left font-display text-lg font-semibold tracking-[-0.02em] text-carbon transition-colors hover:text-vermilion cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <span className="font-mono text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-vermilion origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="group relative flex w-full items-center justify-between border-b border-hairline py-4 font-display text-lg font-semibold tracking-[-0.02em] text-carbon transition-colors hover:text-vermilion"
                >
                  <span>Download Resume</span>
                  <span className="font-mono text-base transition-transform duration-300 group-hover:translate-y-0.5">
                    ↓
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-vermilion origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              </div>
            </div>

            {/* Location & Availability metadata */}
            <div className="mt-10 space-y-2 border-t border-hairline pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              <div className="flex items-center justify-between gap-4">
                <span>Location</span>
                <span className="text-carbon text-right">{PROFILE.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Status</span>
                <span className="text-carbon text-right">{PROFILE.availability}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
