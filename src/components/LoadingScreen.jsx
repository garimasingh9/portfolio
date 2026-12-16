import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen pointer-events-none"
      aria-hidden="true"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
    >
      <div className="w-80 max-w-[85vw] rounded-xl border border-white/10 bg-dark-800 p-6 shadow-2xl font-mono">
        <div className="flex gap-2 mb-5"><span className="w-2 h-2 rounded-full bg-neon-pink" /><span className="w-2 h-2 rounded-full bg-neon-purple" /><span className="w-2 h-2 rounded-full bg-neon-blue" /></div>
        <p className="text-sm text-slate-400">&gt; Initializing Portfolio...</p>
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="text-2xl font-display font-bold gradient-text mt-3">Garima Singh</motion.h2>
        <div className="h-1 rounded-full bg-white/10 mt-5 overflow-hidden"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }} className="h-full origin-left bg-gradient-to-r from-neon-blue to-neon-purple" /></div>
      </div>
    </motion.div>
  )
}
