import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import DiabetesPreview from './DiabetesPreview'

const swissEase = [0.16, 1, 0.3, 1]

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/50 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.32, ease: swissEase }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl border border-hairline-strong bg-alabaster text-carbon overflow-hidden my-auto shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4 bg-putty/60">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                {project.index} / {project.category} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center border border-hairline-strong text-carbon transition-colors hover:border-vermilion hover:text-vermilion cursor-pointer"
                aria-label="Close project details"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>

            {/* Preview visual */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-putty">
              {project.customPreview === 'diabetes' ? (
                <DiabetesPreview />
              ) : (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Details body */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-carbon"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-[15.5px] leading-[1.75] text-stone">
                {project.fullDescription}
              </p>

              {/* Key engineering highlights */}
              <div className="mt-6 border-t border-hairline pt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-3.5">
                  Key Highlights
                </div>
                <ul className="space-y-2.5 text-sm text-carbon">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack + Actions */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-t border-hairline pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                  {project.tech.join(' · ')}
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-hairline-strong bg-putty/50 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-carbon transition-colors hover:border-vermilion hover:bg-vermilion hover:text-alabaster"
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
