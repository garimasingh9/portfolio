import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HiX } from 'react-icons/hi'

const expertise = ['Java and Spring Boot Development', 'Full Stack Development', 'Backend Engineering', 'REST API Development', 'Database Design and Integration', 'System Design and Architecture', 'Secure Software Development', 'Data Structures and Algorithms']

export default function AboutDialog({ open, onClose }) {
  const dialog = useRef(null)
  const close = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    const handleKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key !== 'Tab' || !dialog.current) return
      const items = [...dialog.current.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')]
      if (!items.length) { event.preventDefault(); return }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog.current.contains(document.activeElement))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.current.contains(document.activeElement))) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKey)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', handleKey); previousFocus?.focus() }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(<AnimatePresence>{open && <motion.div className="about-dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .22 }} onClick={onClose}>
    <motion.div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="about-dialog-title" className="about-dialog" initial={reducedMotion ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: .97 }} transition={{ duration: reducedMotion ? 0 : .22 }} onClick={(event) => event.stopPropagation()}>
      <button ref={close} type="button" onClick={onClose} aria-label="Close About Me dialog" className="about-dialog-close"><HiX aria-hidden="true" /></button>
      <div className="about-dialog-content" tabIndex="0">
        <h2 id="about-dialog-title">More About Me</h2>
        <p>Hello, I&apos;m Garima Singh, a B.Tech Computer Science and Engineering student at Lovely Professional University with a strong interest in software development, backend engineering and system design.</p>
        <p>I enjoy understanding how software applications work beyond their user interfaces, including how APIs communicate, how backend services process requests, how databases manage information and how security mechanisms protect applications.</p>
        <p>My primary technical stack includes Java, Spring Boot, React.js, REST APIs, Spring Security, JPA, Hibernate and relational databases such as PostgreSQL and MySQL.</p>
        <p>Through projects such as TaskFlow, WealthBridge, LinuxOps Manager, ResumeX-AI and SecureVault Pro, I have gained practical experience in building full-stack applications, implementing authentication, designing backend architectures and integrating databases.</p>
        <p>I am particularly interested in developing secure, scalable and maintainable software solutions while strengthening my understanding of data structures, algorithms, software architecture and distributed systems.</p>
        <p>I believe in continuous learning, practical implementation and improving through real-world challenges. My goal is to grow as a Software Development Engineer and contribute to meaningful products while working with experienced engineering teams.</p>
        <h3>My Technical Expertise</h3>
        <ul className="about-dialog-tags">{expertise.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </motion.div>
  </motion.div>}</AnimatePresence>, document.body)
}
