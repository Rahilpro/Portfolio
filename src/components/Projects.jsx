import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiDatabase } from 'react-icons/fi'
import { projects, profile } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-panel/40">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-14"
        >
          <div className="section-tag justify-center flex">04 · Projects</div>
          <h2 className="section-title">Things I've Built</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            End-to-end pipelines and analytics products spanning ingestion, transformation, and reporting.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} github={profile.github} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, github }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -6, y: px * 6 })
  }
  const reset = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="group relative card p-7 transition-shadow duration-300 hover:shadow-glow hover:border-accent/40"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/0 via-transparent to-accent2/0 opacity-0 group-hover:opacity-100 group-hover:from-accent/10 group-hover:to-accent2/10 transition-opacity duration-500 pointer-events-none" />

      <div className="relative flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent2 text-white shadow-glow">
          <FiDatabase size={20} />
        </div>
        <span className="text-xs font-medium text-slate-500">{project.period}</span>
      </div>

      <h3 className="relative mt-4 font-display text-lg font-bold text-white">{project.title}</h3>

      <ul className="relative mt-3 space-y-2 text-sm text-slate-300">
        {project.bullets.map((b, bi) => (
          <li key={bi} className="leading-relaxed">{b}</li>
        ))}
      </ul>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span key={s} className="chip !py-1 !text-xs">{s}</span>
        ))}
      </div>

      <div className="relative mt-5 flex gap-4 border-t border-white/10 pt-4">
        <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
          <FiGithub size={15} /> Code
        </a>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
            <FiExternalLink size={15} /> Live
          </a>
        )}
      </div>
    </motion.div>
  )
}
