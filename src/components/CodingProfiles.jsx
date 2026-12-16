import { useEffect, useRef, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiExternalLink } from 'react-icons/hi'
import { SiLeetcode, SiHackerrank, SiGeeksforgeeks } from 'react-icons/si'

const profiles = [
  {
    name: 'LeetCode', icon: SiLeetcode, color: '#FFA116',
    category: 'Data Structures & Algorithms',
    description: 'Solved 200+ coding problems, strengthening my understanding of data structures, algorithms, logical thinking and efficient problem-solving techniques.',
    url: 'https://leetcode.com/u/user4626ur/', achievement: true,
  },
  {
    name: 'HackerRank', icon: SiHackerrank, color: '#2EC866',
    category: 'Programming & Problem Solving',
    description: 'Strengthening programming fundamentals and technical proficiency through coding challenges and problem-solving exercises.',
    url: 'https://www.hackerrank.com/profile/garima_singh17s1',
  },
  {
    name: 'GeeksforGeeks', icon: SiGeeksforgeeks, color: '#2F8D46',
    category: 'DSA & Computer Science Fundamentals',
    description: 'Exploring data structures, algorithms, computer science fundamentals and optimized problem-solving approaches.',
    url: 'https://www.geeksforgeeks.org/profile/garimasinkpgv',
  },
]

function Achievement({ inView, reducedMotion }) {
  const [count, setCount] = useState(reducedMotion ? 200 : 0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setCount(200)
      return
    }
    const controls = animate(0, 200, { duration: 1.2, onUpdate: (value) => setCount(Math.round(value)) })
    return () => controls.stop()
  }, [inView, reducedMotion])

  return <p className="mb-5 text-amber-400 font-display font-bold text-lg" aria-label="200 plus problems solved"><span aria-hidden="true">{count}+ Problems Solved</span></p>
}

function ProfileLink({ profile, reducedMotion }) {
  const [opening, setOpening] = useState(false)
  const [pulse, setPulse] = useState(0)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const handleClick = () => {
    setOpening(true)
    setPulse((value) => value + 1)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpening(false), 1200)
  }

  return (
    <motion.a href={profile.url} target="_blank" rel="noopener noreferrer" onClick={handleClick}
      aria-label={`${profile.name} profile (opens in a new tab)`}
      initial="rest" whileHover={reducedMotion ? undefined : 'hover'} whileFocus={reducedMotion ? undefined : 'hover'}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }} transition={{ duration: 0.25 }}
      className="relative overflow-hidden inline-flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-lg border border-white/10 text-sm font-medium text-slate-300 hover:text-neon-blue hover:border-neon-blue/50 hover:bg-neon-blue/5 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue">
      {!reducedMotion && <motion.span aria-hidden="true" className="absolute inset-y-0 w-1/2 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" variants={{ rest: { x: '-200%', opacity: 0 }, hover: { x: '300%', opacity: 1 } }} transition={{ duration: 0.4 }} />}
      {!reducedMotion && pulse > 0 && <motion.span key={pulse} aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-lg border border-neon-blue" initial={{ opacity: 0.7, scale: 0.8 }} animate={{ opacity: 0, scale: 1.2 }} transition={{ duration: 0.35 }} />}
      <span aria-hidden="true">{opening ? 'Opening Profile...' : 'View Profile'}</span>
      <motion.span aria-hidden="true" variants={reducedMotion ? {} : { rest: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }} transition={{ duration: 0.25 }}><HiExternalLink /></motion.span>
      <span className="sr-only" role="status" aria-live="polite">{opening ? 'Opening Profile' : ''}</span>
    </motion.a>
  )
}

export default function CodingProfiles() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="coding-profiles" className="relative py-24 md:py-32 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <h2 className="section-title"><span className="gradient-text">Coding Profiles</span></h2>
          <p className="section-subtitle">Sharpening my problem-solving skills through consistent coding practice, data structures and algorithms.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile, index) => {
            const Icon = profile.icon
            return (
              <motion.article key={profile.name} initial={reducedMotion ? false : { opacity: 0, y: 35 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.12 }}
                className="glass-card group overflow-hidden flex flex-col h-full hover:border-[var(--profile-color)] hover:shadow-[0_12px_36px_color-mix(in_srgb,var(--profile-color)_20%,transparent)] motion-reduce:hover:transform-none"
                style={{ '--profile-color': profile.color }}>
                <div className="h-1 bg-gradient-to-r from-[var(--profile-color)] via-neon-blue/50 to-neon-purple/50" />
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-3xl motion-safe:group-hover:scale-110 transition-transform duration-300" style={{ color: profile.color }}><Icon aria-hidden="true" /></div>
                    <div><h3 className="text-xl font-display font-bold text-white">{profile.name}</h3><p className="text-sm text-slate-400 mt-1">{profile.category}</p></div>
                  </div>
                  {profile.achievement && <Achievement inView={inView} reducedMotion={reducedMotion} />}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{profile.description}</p>
                  <div className="mt-auto"><ProfileLink profile={profile} reducedMotion={reducedMotion} /></div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
