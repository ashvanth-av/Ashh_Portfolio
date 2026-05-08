import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/portfolio';

const featured = projects.slice(0, 4);

export default function GitHubSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="github" className="section-wrapper py-24 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Open Source</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">GitHub</h2>
        </motion.div>

        {/* Contribution graph style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8 overflow-hidden"
        >
          <p className="text-slate-400 text-sm mb-4">Contribution Activity</p>
          <div className="flex gap-1 flex-wrap">
            {Array.from({ length: 52 * 7 }).map((_, i) => {
              const intensity = Math.random();
              let bg = 'bg-white/5';
              if (intensity > 0.85) bg = 'bg-indigo-500';
              else if (intensity > 0.7) bg = 'bg-indigo-600/70';
              else if (intensity > 0.5) bg = 'bg-indigo-700/50';
              else if (intensity > 0.3) bg = 'bg-indigo-900/40';
              return (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-sm ${bg} transition-all duration-200 hover:scale-125`}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
            <span>Less</span>
            {['bg-white/5', 'bg-indigo-900/40', 'bg-indigo-700/50', 'bg-indigo-600/70', 'bg-indigo-500'].map((c, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
            ))}
            <span>More</span>
          </div>
        </motion.div>

        {/* Featured repos */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {featured.map((repo, i) => (
            <motion.a
              key={repo.title}
              href="https://github.com/ashvanth-av"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass glass-hover card-shine rounded-xl p-5 flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 group-hover:text-indigo-400 transition-colors">
                  <FiGithub size={16} />
                  <span className="font-semibold text-sm">{repo.title}</span>
                </div>
                <FiExternalLink size={14} className="text-slate-600 group-hover:text-indigo-400 transition-colors" />
              </div>
              <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{repo.description}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <FiStar size={12} />
                  {Math.floor(Math.random() * 20 + 2)}
                </span>
                <span className="flex items-center gap-1">
                  <FiGitBranch size={12} />
                  {Math.floor(Math.random() * 8 + 1)}
                </span>
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: repo.color }}
                />
                <span>{repo.tech[0]}</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Profile button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <motion.a
            href="https://github.com/ashvanth-av"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-semibold text-white"
          >
            <FiGithub size={20} />
            View GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
