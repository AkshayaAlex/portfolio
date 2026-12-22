import { motion } from 'framer-motion'
import { EDUCATION_META, TIMELINE } from '../data/portfolioData'

const swissEase = [0.16, 1, 0.3, 1]

export default function Education() {
  return (
    <section id="education" className="relative border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky left section index */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: swissEase }}
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            <div className="border-t border-hairline pt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-vermilion">04 / EDUCATION</span>
              <span className="text-stone">Timeline</span>
            </div>

            <h2 className="mt-8 font-display text-2xl sm:text-3xl font-bold leading-[1.18] tracking-[-0.03em] text-carbon">
              {EDUCATION_META.heading}
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-stone">
              {EDUCATION_META.subtitle}
            </p>
          </motion.div>

          {/* Right structured chronological entries */}
          <div className="lg:col-span-8">
            <ol className="border-t border-hairline divide-y divide-hairline">
              {TIMELINE.map((entry, idx) => (
                <motion.li
                  key={`${entry.type}-${idx}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: swissEase }}
                  className="py-9 first:pt-8 last:pb-0"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                    <div className="md:col-span-4 space-y-1">
                      <div className="font-mono text-xs font-medium text-vermilion">
                        {entry.period}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                        {entry.type}
                      </div>
                    </div>

                    <div className="md:col-span-8">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-carbon">
                        {entry.title}
                      </h3>
                      <div className="mt-1 font-mono text-xs text-stone">
                        {entry.institution}
                      </div>
                      <p className="mt-4 text-[15px] leading-[1.75] text-stone max-w-2xl">
                        {entry.description}
                      </p>

                      {entry.tags && entry.tags.length > 0 && (
                        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-carbon/70">
                          {entry.tags.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
