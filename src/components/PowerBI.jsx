import { motion } from 'framer-motion'
import { FiBarChart2, FiMaximize2 } from 'react-icons/fi'
import { profile } from '../data'

export default function PowerBI() {
  return (
    <section id="powerbi" className="relative py-24 sm:py-32 bg-panel/40">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <div className="section-tag justify-center flex">06 · Live Dashboards</div>
          <h2 className="section-title">Power BI in Action</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A live, interactive Power BI report embedded directly from the Power BI Service. Scroll, filter, and drill in.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent via-accent2 to-accent3 opacity-40 blur-md" />
          <div className="relative card overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <FiBarChart2 className="text-accent2" /> Interactive Report
              </div>
              <a
                href={profile.powerbi}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <FiMaximize2 size={13} /> Open Full Screen
              </a>
            </div>
            <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
              <iframe
                title="Power BI Dashboard"
                src={profile.powerbi}
                className="absolute inset-0 h-full w-full"
                frameBorder="0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
