import { motion } from 'framer-motion'
import { ABOUT } from '../data/portfolioData'
import AboutSignalCanvas from './AboutSignalCanvas'

const swissEase = [0.16, 1, 0.3, 1]

export default function About() {
  return (
    <section id="about" className="relative border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky left section index + Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: swissEase }}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-8"
          >
            <div className="border-t border-hairline pt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-vermilion">01 / ABOUT</span>
              <span className="text-stone">Profile</span>
            </div>

            {ABOUT.photoUrl && (
              <div className="border border-hairline bg-putty/50 p-2.5">
                <div className="aspect-[4/4] w-full overflow-hidden">
                  <img
                    src={ABOUT.photoUrl}
                    alt={ABOUT.photoAlt || 'Profile portrait'}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              </div>
            )}

            <div className="border border-hairline bg-putty/40">
              <div className="p-2.5">
                <AboutSignalCanvas />
              </div>
              <div className="flex items-center justify-between border-t border-hairline px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                <span>{ABOUT.canvasLabel}</span>
                <span>{ABOUT.canvasCaption}</span>
              </div>
            </div>
          </motion.div>

          {/* Right column: Narrative, details & stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.06, ease: swissEase }}
            className="lg:col-span-8"
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.035em] text-carbon max-w-3xl">
              {ABOUT.headline}
            </h2>

            <div className="mt-8 space-y-5 text-base sm:text-[17px] leading-[1.78] text-stone max-w-2xl">
              {ABOUT.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Key profile details table */}
            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 border-t border-hairline">
              {ABOUT.details.map((detail) => (
                <div
                  key={detail.label}
                  className="border-b border-hairline py-5 sm:odd:pr-8 sm:even:pl-8 sm:even:border-l sm:even:border-hairline"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                    {detail.label}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-carbon">{detail.value}</dd>
                </div>
              ))}
            </dl>

            {/* Statistics strip */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 border-y border-hairline divide-x divide-y sm:divide-y-0 divide-hairline">
              {ABOUT.stats.map((stat) => (
                <div key={stat.label} className="px-5 py-6 first:pl-0">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-carbon">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
