import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-wrap flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & a lot of coffee.
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
            <FiGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} className="text-slate-500 hover:text-white transition-colors">
            <FiMail size={18} />
          </a>
        </div>
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-600">
        Made with <FiHeart className="text-accent3" size={12} /> in Buffalo, NY
      </p>
    </footer>
  )
}
