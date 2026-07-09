import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { certifications } from '../data'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-14"
        >
          <div className="section-tag justify-center flex">05 · Certifications</div>
          <h2 className="section-title">Credentials</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="card p-7 relative overflow-hidden transition-all duration-300 hover:border-accent2/40 hover:shadow-glow2"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent2/10 blur-xl" />
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent2 to-accent text-white shadow-glow2 mb-4">
                <FiAward size={22} />
              </div>
              <h3 className="font-display font-bold text-white leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{c.issuer} · {c.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
