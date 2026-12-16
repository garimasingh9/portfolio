import { useCallback, useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiShieldCheck, HiCode, HiLightningBolt, HiAcademicCap, HiServer, HiOutlineViewGrid } from 'react-icons/hi'
import AboutDialog from './AboutDialog'

const highlights = [
  {
    icon: <HiCode className="text-2xl" />,
    title: 'Full Stack Development',
    desc: 'Building end-to-end applications using Java, Spring Boot and React.',
  },
  {
    icon: <HiServer className="text-2xl" />,
    title: 'Backend Engineering',
    desc: 'Developing secure REST APIs and maintainable backend services.',
  },
  {
    icon: <HiOutlineViewGrid className="text-2xl" />,
    title: 'System Design & Architecture',
    desc: 'Exploring scalable architectures and software design principles.',
  },
  {
    icon: <HiLightningBolt className="text-2xl" />,
    title: 'Problem Solving',
    desc: 'Applying data structures, algorithms and analytical thinking.',
  },
  {
    icon: <HiShieldCheck className="text-2xl" />,
    title: 'Secure Software Development',
    desc: 'Implementing authentication, authorization and application security.',
  },
  {
    icon: <HiAcademicCap className="text-2xl" />,
    title: 'Continuous Learner',
    desc: 'Expanding technical knowledge through projects and continuous learning.',
  },
]

function AchievementCount({ value, inView }) {
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState(value)

  useEffect(() => {
    if (!inView || reducedMotion) return
    const animation = animate(0, value, { duration: 0.65, onUpdate: (number) => setCount(Math.round(number)) })
    return () => animation.stop()
  }, [inView, reducedMotion, value])

  return <div className="text-2xl font-bold gradient-text tabular-nums" aria-label={`${value} plus`}><span aria-hidden="true">{count}+</span></div>
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [dialogOpen, setDialogOpen] = useState(false)
  const closeDialog = useCallback(() => setDialogOpen(false), [])

  return (
    <section id="about" className="relative py-16 xl:py-20">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] gap-8 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div data-depth className="glass-card depth-card p-6 md:p-8">
              <h2 className="about-heading">About <span>Me</span></h2>
              <p className="text-slate-300 leading-relaxed text-lg mb-6">I&apos;m Garima Singh, a Java Full Stack Developer passionate about building secure, scalable and user-friendly applications. I enjoy solving real-world problems, designing efficient systems and continuously improving my technical skills.</p>
              <button type="button" className="btn-primary" onClick={() => setDialogOpen(true)} aria-haspopup="dialog"><span>Know More About Me <span aria-hidden="true">→</span></span></button>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/5">
                <div className="text-center">
                  <AchievementCount value={5} inView={inView} />
                  <div className="text-sm text-slate-500 mt-1">Projects</div>
                </div>
                <div className="text-center min-w-0">
                  <AchievementCount value={3} inView={inView} />
                  <div className="text-sm text-slate-500 mt-1 break-words">Programming Languages</div>
                </div>
                <div className="text-center">
                  <AchievementCount value={10} inView={inView} />
                  <div className="text-sm text-slate-500 mt-1">Certifications</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div>
          <h3 className="about-expertise-heading">My Expertise</h3>
          <div className="expertise-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card p-4 xl:p-5 group h-full hover:-translate-y-1 hover:border-neon-blue/30 transition-transform duration-200 motion-reduce:transform-none"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-neon-blue mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-white font-semibold text-base leading-snug mb-2">{item.title}</h4>
                <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </div>
      <AboutDialog open={dialogOpen} onClose={closeDialog} />
    </section>
  )
}
