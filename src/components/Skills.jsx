import { motion } from 'framer-motion'
import { SKILL_CATEGORIES, SKILLS_META } from '../data/portfolioData'

const swissEase = [0.16, 1, 0.3, 1]

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-hairline py-24 md:py-32">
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
              <span className="text-vermilion">02 / SKILLS</span>
              <span className="text-stone">Capabilities</span>
            </div>

            <h2 className="mt-8 font-display text-2xl sm:text-3xl font-bold leading-[1.18] tracking-[-0.03em] text-carbon">
              {SKILLS_META.heading}
            </h2>
          </motion.div>

          {/* Right structured Editorial Matrix / Architectural Grid */}
          <div className="lg:col-span-8 border-t border-hairline">
            {SKILL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: swissEase }}
                className="border-b border-hairline py-9 first:pt-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-vermilion">
                        {category.index}
                      </span>
                      <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-carbon">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-[1.68] text-stone max-w-xs">
                      {category.description}
                    </p>
                  </div>

                  <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t sm:border-t-0 border-hairline">
                    {category.skills.map((skill) => (
                      <div
                        key={`${category.index}-${skill.name}`}
                        className="border-b border-hairline py-3.5 sm:odd:pr-5 sm:even:pl-5 sm:even:border-l sm:even:border-hairline transition-colors hover:bg-putty/60 px-2 -mx-2 sm:mx-0"
                      >
                        <div className="text-[15px] font-medium text-carbon">
                          {skill.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-stone">
                          {skill.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
