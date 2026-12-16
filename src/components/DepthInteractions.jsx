import { useEffect } from 'react'

// One delegated pointer handler serves every depth surface without React renders.
export default function DepthInteractions() {
  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let current = null
    let frame = 0
    let point = null

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      if (current) {
        current.style.removeProperty('--depth-x')
        current.style.removeProperty('--depth-y')
      }
      current = null
    }
    const move = (event) => {
      if (!pointer.matches || reduced.matches || event.pointerType !== 'mouse') return
      const surface = event.target.closest('[data-depth]')
      if (!surface) { reset(); return }
      if (surface !== current) { reset(); current = surface }
      point = { x: event.clientX, y: event.clientY }
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (!current || !point) return
        const rect = current.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const x = Math.max(-0.5, Math.min(0.5, (point.x - rect.left) / rect.width - 0.5))
        const y = Math.max(-0.5, Math.min(0.5, (point.y - rect.top) / rect.height - 0.5))
        current.style.setProperty('--depth-x', `${(-y * 6).toFixed(2)}deg`)
        current.style.setProperty('--depth-y', `${(x * 6).toFixed(2)}deg`)
      })
    }
    const leave = (event) => {
      if (current && (!event.relatedTarget || !current.contains(event.relatedTarget))) reset()
    }
    const visibility = () => { if (document.hidden) reset() }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    reduced.addEventListener('change', reset)
    return () => {
      reset()
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
      document.removeEventListener('visibilitychange', visibility)
      reduced.removeEventListener('change', reset)
    }
  }, [])
  return null
}
