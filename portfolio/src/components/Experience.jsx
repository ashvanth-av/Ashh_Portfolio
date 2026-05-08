import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import { experience, education } from '../data/portfolio';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-wrapper py-24 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">My Journey</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Experience & Education</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2"
            >
              <FiBriefcase className="text-indigo-400" />
              Work Experience
            </motion.h3>

            <div className="relative pl-6 border-l border-indigo-500/20 space-y-8">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[29px] w-3 h-3 rounded-full border-2 border-indigo-500 top-1.5"
                    style={{ background: exp.color }}
                  />

                  <div className="glass glass-hover card-shine rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-bold text-slate-100">{exp.company}</h4>
                    </div>
                    <p className="text-indigo-400 text-sm font-medium mb-1">{exp.role}</p>
                    <p className="text-slate-500 text-xs flex items-center gap-1 mb-3">
                      <FiCalendar size={11} />
                      {exp.duration}
                    </p>
                    <ul className="space-y-1">
                      {exp.points.map((pt, j) => (
                        <li key={j} className="text-slate-400 text-sm flex gap-2">
                          <span className="text-indigo-500 mt-1 shrink-0">▸</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2"
            >
              <span className="text-indigo-400">🎓</span>
              Education
            </motion.h3>

            <div className="relative pl-6 border-l border-purple-500/20 space-y-8">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-purple-500 border-2 border-purple-400 top-1.5" />

                  <div className="glass glass-hover card-shine rounded-2xl p-5">
                    <div className="text-2xl mb-2">{edu.icon}</div>
                    <h4 className="font-bold text-slate-100 text-sm mb-1">{edu.institution}</h4>
                    <p className="text-purple-400 text-sm mb-1">{edu.degree}</p>
                    <p className="text-slate-500 text-xs flex items-center gap-1">
                      <FiCalendar size={11} />
                      {edu.year}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
