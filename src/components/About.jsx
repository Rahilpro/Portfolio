import { motion } from 'framer-motion'
import { FiMapPin, FiBookOpen } from 'react-icons/fi'
import { profile, education } from '../data'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <div className="section-tag justify-center flex">01 · About Me</div>
          <h2 className="section-title">Turning Raw Data Into Decisions</h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-5 items-start">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="lg:col-span-3 card p-8 sm:p-10"
          >
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">{profile.summary}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <FiMapPin className="text-accent2" /> {profile.location}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2 card p-8"
          >
            <div className="flex items-center gap-2 text-white font-display font-semibold mb-5">
              <FiBookOpen className="text-accent" /> Education
            </div>
            <div className="space-y-6">
              {education.map((e, i) => (
                <div key={i} className="relative pl-5 border-l border-white/10">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-accent to-accent2" />
                  <p className="font-semibold text-white text-sm">{e.school}</p>
                  <p className="text-sm text-slate-400 mt-0.5">{e.degree}</p>
                  <p className="text-xs text-slate-500 mt-1">{e.location} · {e.period}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
