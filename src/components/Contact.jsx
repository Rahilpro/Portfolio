import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiDownload, FiSend } from 'react-icons/fi'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* no-op */
    }
  }

  const cards = [
    { icon: <FiMail size={20} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, action: copyEmail },
    { icon: <FiPhone size={20} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, '')}` },
    { icon: <FiLinkedin size={20} />, label: 'LinkedIn', value: 'rahil-shakir-shaikh', href: profile.linkedin },
    { icon: <FiGithub size={20} />, label: 'GitHub', value: 'View Repositories', href: profile.github },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-14"
        >
          <div className="section-tag justify-center flex">07 · Contact</div>
          <h2 className="section-title">Let's Build Something With Data</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Open to Data Analyst and Data Engineer opportunities. Reach out, or grab a copy of my resume.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 max-w-3xl mx-auto mb-10">
          {cards.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              onClick={c.action ? (e) => { e.preventDefault(); c.action() } : undefined}
              target={c.href?.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="card flex items-center gap-4 p-5 transition-colors duration-300 hover:border-accent/40 hover:shadow-glow"
            >
              <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent2 text-white">
                {c.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wide text-slate-500">{c.label}</p>
                <p className="truncate text-sm font-medium text-slate-200">
                  {c.label === 'Email' && copied ? 'Copied to clipboard!' : c.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {profile.resumes.map((r) => (
            <a key={r.label} href={r.file} download className="btn-ghost">
              <FiDownload /> {r.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <FiSend /> Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  )
}
