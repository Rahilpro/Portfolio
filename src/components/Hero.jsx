import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import AnimatedBackground from './AnimatedBackground'
import useTypewriter from '../hooks/useTypewriter'
import { profile, stats } from '../data'

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28 pb-16">
      <AnimatedBackground />
      <div className="section-wrap w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Data Analyst / Data Engineer roles
          </motion.div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-white leading-tight">
            Hi, I'm {profile.name.split(' ')[0]} <span className="inline-block animate-floaty">👋</span>
          </h1>

          <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold">
            <span className="gradient-text">{typed}</span>
            <span className="ml-1 inline-block w-[3px] h-7 sm:h-8 align-middle bg-accent2 animate-pulse" />
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-400">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">
              View My Work
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-ghost">
              <FiDownload /> Get Resume
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors hover:-translate-y-1 duration-300 inline-block" aria-label="GitHub">
              <FiGithub size={22} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors hover:-translate-y-1 duration-300 inline-block" aria-label="LinkedIn">
              <FiLinkedin size={22} />
            </a>
            <a href={`mailto:${profile.email}`} className="text-slate-400 hover:text-white transition-colors hover:-translate-y-1 duration-300 inline-block" aria-label="Email">
              <FiMail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="card px-4 py-5 text-center transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40">
              <div className="font-display text-2xl sm:text-3xl font-bold gradient-text">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-accent2"
        aria-label="Scroll down"
      >
        <FiArrowDown size={22} />
      </motion.a>
    </section>
  )
}
