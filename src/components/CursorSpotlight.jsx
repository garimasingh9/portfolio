import { useEffect, useRef } from 'react'

export default function CursorSpotlight() {
  const spotlight = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const handleMouseMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!spotlight.current) return
        spotlight.current.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(0,212,255,.5), rgba(168,85,247,.25) 40%, transparent 70%)`
        spotlight.current.style.opacity = '0.08'
      })
    }

    const handleMouseLeave = () => { if (spotlight.current) spotlight.current.style.opacity = '0' }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      className="cursor-spotlight"
      ref={spotlight}
      style={{ opacity: 0 }}
      aria-hidden="true"
    />
  )
}
