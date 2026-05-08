import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="section-wrapper border-t border-white/5 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-slate-500 text-sm flex items-center gap-1">
          Built with <FiHeart className="text-indigo-500 mx-1" size={14} /> by{' '}
          <span className="gradient-text font-semibold ml-1">Ashvanth A V</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: <FiGithub size={18} />, href: 'https://github.com/ashvanth-av', label: 'GitHub' },
            { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: <FiMail size={18} />, href: 'mailto:ashvanth.av@gmail.com', label: 'Email' },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              className="text-slate-500 hover:text-indigo-400 transition-colors"
              aria-label={s.label}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>

        <p className="text-slate-600 text-xs">© 2026 Ashvanth A V. All rights reserved.</p>
      </div>
    </footer>
  );
}
