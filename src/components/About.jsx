import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiShieldCheck, HiCode, HiLightningBolt, HiAcademicCap, HiServer, HiOutlineViewGrid } from 'react-icons/hi'

const highlights = [
  {
    icon: <HiCode className="text-2xl" />,
    title: 'Full Stack Development',
    desc: 'Building end-to-end web applications using Java, Spring Boot, React.js and modern development technologies.',
  },
  {
    icon: <HiServer className="text-2xl" />,
    title: 'Backend Engineering',
    desc: 'Developing REST APIs, secure authentication, database integration and maintainable backend architectures.',
  },
  {
    icon: <HiOutlineViewGrid className="text-2xl" />,
    title: 'System Design & Architecture',
    desc: 'Exploring scalable architectures, distributed systems, design principles and software engineering best practices.',
  },
  {
    icon: <HiLightningBolt className="text-2xl" />,
    title: 'Problem Solving',
    desc: 'Applying data structures, algorithms and analytical thinking to solve complex programming challenges.',
  },
  {
    icon: <HiShieldCheck className="text-2xl" />,
    title: 'Secure Software Development',
    desc: 'Integrating authentication, authorization, encryption and security principles into software applications.',
  },
  {
    icon: <HiAcademicCap className="text-2xl" />,
    title: 'Continuous Learner',
    desc: 'Continuously expanding my technical knowledge through hands-on projects, certifications and emerging technologies.',
  },
]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card p-8 md:p-10">
              <p className="text-slate-300 leading-relaxed text-lg mb-6">
                I&apos;m <span className="text-neon-blue font-semibold">Garima Singh</span>, a Computer Science and Engineering student at Lovely Professional University and an aspiring Software Development Engineer passionate about building scalable, secure and reliable software applications.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                My primary expertise lies in <span className="text-slate-200 font-medium">Java Full Stack Development</span>, with hands-on experience in Java, Spring Boot, React.js, REST APIs, Hibernate/JPA and relational databases. I enjoy transforming complex problems into practical software solutions through clean code and maintainable architecture.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Through projects such as TaskFlow, ResumeX-AI, LinuxOps Manager, WealthBridge and SecureVault Pro, I have gained practical experience in backend engineering, frontend development, API integration, authentication, database management and application security.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                With a strong foundation in <span className="text-slate-200 font-medium">Data Structures &amp; Algorithms, Object-Oriented Programming and System Design</span>, I continuously explore software architecture, distributed systems, cloud computing and modern engineering practices.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My goal is to grow as a software engineer who builds meaningful, high-quality technology solutions while continuously learning, solving challenging problems and contributing to impactful products.
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/5">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">5+</div>
                  <div className="text-sm text-slate-500 mt-1">Projects</div>
                </div>
                <div className="text-center min-w-0">
                  <div className="text-2xl font-bold gradient-text">3+</div>
                  <div className="text-sm text-slate-500 mt-1 break-words">Programming Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">10+</div>
                  <div className="text-sm text-slate-500 mt-1">Certifications</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card p-6 group h-full hover:-translate-y-1 hover:border-neon-blue/30 hover:shadow-[0_8px_24px_rgba(34,211,238,0.1)] transition-all duration-300 motion-reduce:transform-none"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-neon-blue mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
