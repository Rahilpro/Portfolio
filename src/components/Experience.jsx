import { motion } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <div className="section-tag justify-center flex">03 · Experience</div>
          <h2 className="section-title">Where I've Worked</h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent sm:-translate-x-1/2" />

          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`relative mb-14 last:mb-0 pl-10 sm:pl-0 sm:w-1/2 ${
                i % 2 === 0 ? 'sm:pr-12 sm:text-right sm:ml-0' : 'sm:pl-12 sm:ml-auto'
              }`}
            >
              <span className="absolute left-0 sm:left-auto sm:right-auto top-1.5 h-4 w-4 rounded-full bg-gradient-to-br from-accent to-accent2 shadow-glow ring-4 ring-ink"
                style={i % 2 === 0 ? { right: '-8.5px', left: 'auto' } : { left: '-8.5px' }}
              />

              <div className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                <div className={`flex items-center gap-2 text-accent2 text-xs font-semibold uppercase tracking-wider mb-2 ${i % 2 === 0 ? 'sm:justify-end' : ''}`}>
                  <FiCalendar size={14} /> {job.period}
                </div>
                <h3 className="font-display text-lg font-bold text-white">{job.role}</h3>
                <div className={`mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400 ${i % 2 === 0 ? 'sm:justify-end' : ''}`}>
                  <span className="inline-flex items-center gap-1.5"><FiBriefcase size={13} /> {job.company}</span>
                  <span className="inline-flex items-center gap-1.5"><FiMapPin size={13} /> {job.location}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300 text-left">
                  {job.bullets.map((b, bi) => (
                    <li key={bi} className="leading-relaxed">{b}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
