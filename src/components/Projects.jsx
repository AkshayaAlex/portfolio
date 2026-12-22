import { useState } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS, PROJECTS_META } from '../data/portfolioData'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const swissEase = [0.16, 1, 0.3, 1]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top index header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: swissEase }}
          className="border-t border-hairline pt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          <span className="text-vermilion">03 / PROJECTS</span>
          <span className="text-stone">
            {String(PROJECTS.length).padStart(2, '0')} Selected Works
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: swissEase }}
          className="mt-8 mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] tracking-[-0.035em] text-carbon max-w-2xl">
            {PROJECTS_META.heading}
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
            Select any row to inspect
          </p>
        </motion.div>

        {/* Interactive Editorial Project Index */}
        <div className="border-t border-hairline">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
