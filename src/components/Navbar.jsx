import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX, HiOutlineEye, HiOutlineDownload, HiChevronDown } from 'react-icons/hi'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Coding Profiles', href: '#coding-profiles' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      let active = ''
      for (const link of navLinks) {
        const section = document.querySelector(link.href)
        if (section && section.getBoundingClientRect().top <= 120) active = link.href
      }
      setActiveSection(active)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <motion.nav
      onKeyDown={(event) => { if (event.key === 'Escape') setMobileOpen(false) }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-3 left-3 right-3 max-w-7xl mx-auto z-50 rounded-xl border border-neon-blue/20 bg-dark-800/95 shadow-lg shadow-black/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#hero" className="brand-mark shrink-0" aria-label="Garima Singh, back to introduction">GS<span aria-hidden="true">.</span></a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-7">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              aria-current={activeSection === link.href ? 'location' : undefined}
              className={`nav-link text-sm font-medium tracking-wide whitespace-nowrap ${activeSection === link.href ? '!text-neon-blue after:!w-full' : ''}`}
            >
              {link.name}
            </button>
          ))}
          <div className="relative">
            <button
              onClick={() => setResumeOpen(!resumeOpen)}
              aria-expanded={resumeOpen}
              className="btn-primary text-sm py-2 px-5 group"
            >
              <span>Resume</span>
              <HiChevronDown className={`inline-block ml-1 transition-transform duration-300 ${resumeOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {resumeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-48 bg-dark-900 border border-white/10 rounded-lg shadow-xl shadow-black/50 p-2 flex flex-col gap-1 glass-card"
                >
                  <a
                    href="/resume/garima-CV.pdf?t=20260327"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setResumeOpen(false)}
                    className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white/5 transition-colors duration-200 text-slate-200 hover:text-neon-blue group/item"
                  >
                    <span className="text-sm font-medium">View</span>
                    <HiOutlineEye className="text-lg text-slate-400 group-hover/item:text-neon-blue group-hover/item:scale-110 transition-all" />
                  </a>
                  <a
                    href="/resume/garima-CV.pdf?t=20260327"
                    download
                    onClick={() => setResumeOpen(false)}
                    className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white/5 transition-colors duration-200 text-slate-200 hover:text-neon-blue group/item"
                  >
                    <span className="text-sm font-medium">Download</span>
                    <HiOutlineDownload className="text-lg text-slate-400 group-hover/item:text-neon-blue group-hover/item:scale-110 transition-all" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-menu-toggle lg:hidden inline-flex items-center justify-center w-11 h-11 text-2xl text-slate-300 hover:text-neon-blue transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>{mobileOpen && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mobile-navigation lg:hidden bg-dark-900/95 backdrop-blur-xl rounded-b-2xl border-t border-white/5 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                aria-current={activeSection === link.href ? 'location' : undefined}
                className={`text-left hover:text-neon-blue transition-colors text-base font-medium ${activeSection === link.href ? 'text-neon-blue' : 'text-slate-300'}`}
              >
                {link.name}
              </button>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <div className="flex flex-col gap-3">
              <a
                href="/resume/garima-CV.pdf?t=20260327"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-secondary text-sm py-2.5 px-5 flex justify-center items-center gap-2 rounded-lg transition-colors duration-200"
              >
                <HiOutlineEye className="text-lg" />
                <span>View Resume</span>
              </a>
              <a
                href="/resume/garima-CV.pdf?t=20260327"
                download
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-sm py-2.5 px-5 flex justify-center items-center gap-2 rounded-lg transition-all duration-300 hover:scale-105"
              >
                <HiOutlineDownload className="text-lg" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}</AnimatePresence>
    </motion.nav>
  )
}
