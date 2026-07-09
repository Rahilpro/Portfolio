import { motion } from 'framer-motion'
import { skills } from '../data'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-panel/40">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-14"
        >
          <div className="section-tag justify-center flex">02 · Skills</div>
          <h2 className="section-title">Tools of the Trade</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A full-stack data toolkit — from orchestrating pipelines to shipping the dashboard that tells the story.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: gi * 0.08, duration: 0.5 }}
              className="card p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow"
            >
              <h3 className="font-display font-semibold text-white mb-4">{group.category}</h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((s) => (
                  <motion.span key={s} variants={item} className="chip">
                    {s}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
