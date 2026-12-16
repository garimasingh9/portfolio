import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiExternalLink } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'TaskFlow – Smart Task Management & Productivity Platform',
    subtitle: 'Full Stack Development',
    description: 'A full-stack task management and productivity application that enables users to organize daily activities, schedule tasks, track progress and improve productivity through a personalized dashboard.',
    status: 'Completed – Deployment Pending',
    features: ['Secure registration and login with JWT and Google Sign-In', 'Task creation, editing, deletion and status management', 'Personalized dashboard, calendar and scheduling', 'Productivity analytics and optional image attachments', 'Profile settings, light and dark themes, and responsive UI'],
    highlights: ['Layered Spring Boot backend with REST APIs and CRUD operations', 'PostgreSQL integration, protected routes and React Context API', 'Multipart request handling and reusable frontend components'],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'REST APIs', 'Hibernate/JPA', 'Google Authentication'],
    gradient: 'from-green-500 to-emerald-400',
    emoji: '📋',
    github: 'https://github.com/garimasingh9/TaskFlow',
  },
  {
    title: 'ResumeX-AI – AI-Powered Resume Analysis Platform',
    subtitle: 'Artificial Intelligence & Full Stack Development',
    description: 'An intelligent resume analysis platform that helps job seekers evaluate their resumes against job descriptions, identify skill gaps and receive personalized AI-generated career recommendations.',
    status: 'Completed',
    features: ['Resume upload and validation', 'Job description matching and compatibility analysis', 'Skill-gap identification and AI-generated career recommendations', 'User-specific analysis history and structured results'],
    highlights: ['Spring Boot REST services and DTO-based data transfer', 'File and request validation, centralized exception handling and Hibernate/JPA persistence', 'Reusable frontend components and structured API communication'],
    tech: ['Java', 'Spring Boot', 'React.js', 'TypeScript', 'REST APIs', 'Hibernate/JPA'],
    gradient: 'from-red-500 to-orange-400',
    emoji: '📄',
    github: 'https://github.com/garimasingh9/ResumeX-AI',
  },
  {
    title: 'LinuxOps Manager – Linux Server Management Platform',
    subtitle: 'Backend Development & System Administration',
    description: 'A centralized Linux server management platform designed to simplify server administration, configuration management and operational monitoring through a secure and maintainable backend architecture.',
    features: ['Server configuration and credential management', 'SSH connections, remote command execution and command history', 'Process and service management', 'System monitoring and interactive API documentation'],
    highlights: ['Controller, service and repository layers with transactional business logic', 'PostgreSQL persistence, validation and centralized exception handling', 'Swagger/OpenAPI documentation'],
    tech: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'Hibernate/JPA', 'REST APIs', 'Swagger/OpenAPI', 'Linux', 'SSH'],
    gradient: 'from-cyan-500 to-blue-500',
    emoji: '🐧',
    github: 'https://github.com/garimasingh9/linuxops-manager',
  },
  {
    title: 'WealthBridge – Personal Finance Management Platform',
    subtitle: 'FinTech & Full Stack Development',
    description: 'A comprehensive personal finance management platform that helps users track income, manage savings, set financial goals and make informed financial decisions through interactive financial tools and visualizations.',
    status: 'Live & Deployed',
    features: ['Income and savings tracking and financial goal management', 'SIP, fixed deposit, EMI and inflation calculators', 'Tax estimation, financial health score and personalized financial roadmap', 'Interactive financial visualizations and secure authentication'],
    highlights: ['Spring Security and JWT authentication with Spring Boot REST APIs', 'Hibernate/JPA, MySQL and H2 persistence with request validation', 'Frontend-backend integration, financial calculations and visualization'],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'Tailwind CSS', 'MySQL', 'H2', 'Hibernate/JPA', 'REST APIs'],
    gradient: 'from-blue-500 to-purple-500',
    emoji: '💰',
    github: 'https://github.com/garimasingh9/WealthBridge',
    live: 'https://wealth-bridge-nine.vercel.app/',
  },
  {
    title: 'SecureVault Pro – Secure Password Management System',
    subtitle: 'Cybersecurity & Backend Development',
    description: 'A security-focused password management application designed to protect sensitive credentials using encryption, secure authentication and controlled access mechanisms.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'AES', 'RSA', 'BCrypt', 'PostgreSQL', 'REST APIs'],
    gradient: 'from-red-500 to-orange-400',
    emoji: '🛡️',
    github: 'https://github.com/garimasingh9/SecureVault-Pro',
  },
]

function ProjectLink({ url, title, live = false }) {
  const [opening, setOpening] = useState(false)
  const [pulse, setPulse] = useState(0)
  const timer = useRef(null)
  const reducedMotion = useReducedMotion()
  const Icon = live ? HiExternalLink : FaGithub

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleClick = () => {
    setOpening(true)
    setPulse((value) => value + 1)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpening(false), 1200)
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}: ${live ? 'Live Demo' : 'View Code'} (opens in a new tab)`}
      onClick={handleClick}
      initial="rest"
      whileHover={reducedMotion ? undefined : 'hover'}
      whileFocus={reducedMotion ? undefined : 'hover'}
      whileTap={reducedMotion ? undefined : { scale: 0.96, y: 0 }}
      variants={{ rest: { y: 0, scale: 1 }, hover: { y: -2, scale: 1.025 } }}
      transition={{ duration: 0.25 }}
      className={`relative z-50 overflow-hidden px-4 py-2 rounded-lg border border-white/10 inline-flex items-center gap-2 text-slate-300 text-sm font-medium cursor-pointer pointer-events-auto transition-[color,background-color,border-color,box-shadow] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue ${live ? 'hover:text-neon-purple hover:border-neon-purple/60 hover:bg-neon-purple/10 hover:shadow-[0_0_18px_rgba(168,85,247,0.25)]' : 'hover:text-neon-blue hover:border-neon-blue/60 hover:bg-neon-blue/10 hover:shadow-[0_0_18px_rgba(34,211,238,0.25)]'}`}
    >
      {!reducedMotion && <motion.span aria-hidden="true" className="absolute inset-y-0 w-1/2 pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]" variants={{ rest: { x: '-200%', opacity: 0 }, hover: { x: '300%', opacity: 1 } }} transition={{ duration: 0.4 }} />}
      {!reducedMotion && pulse > 0 && <motion.span key={pulse} aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-lg border border-current" initial={{ opacity: 0.6, scale: 0.8 }} animate={{ opacity: 0, scale: 1.2 }} transition={{ duration: 0.35 }} />}
      <motion.span aria-hidden="true" className="relative text-lg pointer-events-none" variants={reducedMotion ? {} : { rest: { x: 0, y: 0 }, hover: { x: 2, y: live ? -2 : -1 } }} transition={{ duration: 0.25 }}><Icon /></motion.span>
      <span className="relative pointer-events-none" aria-hidden="true">{opening ? (live ? 'Launching Live Demo...' : 'Opening GitHub...') : (live ? 'Live Demo' : 'View Code')}</span>
      <span className="sr-only" role="status" aria-live="polite">{opening ? (live ? 'Launching Live Demo' : 'Opening GitHub') : ''}</span>
    </motion.a>
  )
}

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="glass-card glow-border overflow-hidden group flex flex-col relative z-20 pointer-events-auto"
    >
      {/* Gradient top bar */}
      <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

      <div className="p-8 md:p-10 flex flex-col flex-1">
        {/* Header */}
        <div className="flex flex-col mb-6 relative z-30">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{project.emoji}</span>
            <div>
              <h3 className="text-2xl font-display font-bold text-white group-hover:text-neon-blue transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-slate-400">{project.subtitle}</p>
              {project.status && <p className="text-xs font-mono text-neon-blue mt-2">{project.status}</p>}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 mt-2 relative z-50">
            {project.github && <ProjectLink url={project.github} title={project.title} />}
            {project.live && <ProjectLink url={project.live} title={project.title} live />}
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 leading-relaxed mb-6">{project.description}</p>

        {/* Features */}
        {project.features?.length > 0 && <details className="mb-6">
          <summary className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 cursor-pointer hover:text-neon-blue transition-colors">Project details</summary>
          <h4 className="text-sm font-semibold text-slate-400 mb-3">Key Features</h4>
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="flex items-start gap-2 text-sm text-slate-400"
              >
                <span className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                {feature}
              </motion.li>
            ))}
          </ul>
          {project.highlights?.length > 0 && <>
            <h4 className="text-sm font-semibold text-slate-400 mt-5 mb-3">Technical Highlights</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {project.highlights.map((highlight) => <li key={highlight} className="flex items-start gap-2"><span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />{highlight}</li>)}
            </ul>
          </>}
        </details>}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono text-slate-300 bg-white/5 border border-white/5 rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="relative py-24 md:py-32 z-10 pointer-events-auto">
      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world applications built with passion and precision
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6 relative z-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
