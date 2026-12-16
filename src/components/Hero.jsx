import { motion, useReducedMotion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail, HiCode } from 'react-icons/hi'
import ProfileOrbit from './ProfileOrbit'

const socials = [
  { name: 'GitHub', url: 'https://github.com/garimasingh9', icon: FaGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/garima-singh-a5b369298/', icon: FaLinkedin },
  { name: 'Email', url: 'mailto:garima.singh17sep@gmail.com', icon: HiMail },
]

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })

  return (
    <section id="hero" className="hero-layout relative min-h-screen overflow-hidden">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grid relative z-10 max-w-7xl mx-auto px-6">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="hero-copy">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neon-blue/20 bg-neon-blue/5 mb-5 text-sm text-slate-300"><span className="w-2 h-2 rounded-full bg-neon-blue" />Available for opportunities</div>
          <h1 className="hero-title">Hi, I&apos;m<br /><span className="gradient-text hero-name">Garima Singh.</span></h1>
          <div className="hero-role">Java Full Stack Developer</div>
          <p className="hero-description">I build full-stack applications using Java, Spring Boot and React, with a focus on backend engineering, system design and secure software development.</p>
          <div className="hero-actions flex flex-wrap gap-4">
            <button onClick={() => scrollTo('#projects')} className="btn-primary"><span className="flex items-center gap-2"><HiCode className="text-lg" />View Projects</span></button>
            <button onClick={() => scrollTo('#contact')} className="btn-secondary">Contact Me</button>
          </div>
          <div className="hero-socials">{socials.map(({ name, url, icon: Icon }) => <a key={name} href={url} aria-label={name} target={url.startsWith('mailto:') ? undefined : '_blank'} rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}><Icon aria-hidden="true" /></a>)}</div>
        </motion.div>
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}><ProfileOrbit /></motion.div>
      </div>
    </section>
  )
}
