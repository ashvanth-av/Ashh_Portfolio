import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiCpu, FiGlobe, FiZap } from 'react-icons/fi';

const highlights = [
  { icon: <FiCode />, label: 'Full Stack Dev', desc: 'MERN stack & Spring Boot' },
  { icon: <FiCpu />, label: 'AI Enthusiast', desc: 'GenAI & Computer Vision' },
  { icon: <FiGlobe />, label: 'IoT Builder', desc: 'ESP32 & embedded systems' },
  { icon: <FiZap />, label: 'Problem Solver', desc: 'DSA & system design' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-wrapper py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left – text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass rounded-2xl p-8 space-y-5">
              <p className="text-slate-300 leading-relaxed text-lg">
                I'm a <span className="text-indigo-400 font-semibold">final year B.Tech CSBS student</span> at{' '}
                <span className="text-purple-400 font-semibold">PSG Institute of Technology and Applied Research</span>,
                Coimbatore.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Passionate about building impactful real-world applications at the intersection of
                AI, full-stack development, and IoT. I love turning complex problems into elegant,
                scalable solutions.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My core interests lie in the <span className="text-cyan-400">MERN stack</span>,{' '}
                <span className="text-indigo-400">AI/GenAI systems</span>, and{' '}
                <span className="text-purple-400">scalable backend architecture</span>. I'm always
                exploring new technologies and pushing the boundaries of what's possible.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {['Coimbatore, India', 'B.Tech CSBS', 'Final Year', 'Open to Work'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs glass rounded-full text-indigo-300 border border-indigo-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right – highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="glass glass-hover card-shine rounded-2xl p-6 flex flex-col gap-3 cursor-default"
              >
                <div className="text-2xl text-indigo-400">{item.icon}</div>
                <div>
                  <p className="font-semibold text-slate-200">{item.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
