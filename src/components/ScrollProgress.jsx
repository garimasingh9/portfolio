import { useEffect, useState } from 'react'
import { HiArrowUp } from 'react-icons/hi'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const currentProgress = totalHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)) : 0
      setProgress(currentProgress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div id="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      {progress > 3 && <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-dark-800 border border-white/10 text-neon-blue shadow-lg flex items-center justify-center hover:text-white hover:bg-dark-600 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-blue">
        <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" /><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="131.95" strokeDashoffset={131.95 * (1 - progress / 100)} /></svg>
        <HiArrowUp className="text-xl" />
      </button>}
    </>
  )
}
