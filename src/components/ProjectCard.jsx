import { motion } from 'framer-motion'
import { GithubIcon } from './BrandIcons'

const swissEase = [0.16, 1, 0.3, 1]

export default function ProjectCard({ project, index, onInspect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: swissEase }}
      className="group border-b border-hairline transition-colors duration-300 hover:bg-putty"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onInspect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onInspect(project)
          }
        }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start py-8 sm:py-10 px-2 sm:px-4 cursor-pointer"
        aria-label={`Inspect ${project.title} details`}
      >
        {/* Index + Category / Year */}
        <div className="lg:col-span-2 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
          <span className="font-mono text-xs font-medium text-vermilion">
            {project.index}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
            {project.category} · {project.year}
          </span>
        </div>

        {/* Bold Project Title */}
        <div className="lg:col-span-4">
          <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-[1.15] tracking-[-0.03em] text-carbon transition-colors group-hover:text-vermilion">
            {project.title}
          </h3>
        </div>

        {/* Description + Tech tags */}
        <div className="lg:col-span-4 space-y-3">
          <p className="text-[15px] leading-[1.68] text-stone">
            {project.shortDescription}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-carbon/70">
            {project.tech.join(' · ')}
          </p>
        </div>

        {/* Actions + Shifting Arrow */}
        <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-5 pt-1">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-stone transition-colors hover:text-carbon"
            aria-label={`${project.title} on GitHub`}
          >
            <GithubIcon size={14} />
            <span>GitHub</span>
          </a>

          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline-strong font-mono text-base text-carbon transition-all duration-300 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-alabaster group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </div>
      </div>
    </motion.article>
  )
}
