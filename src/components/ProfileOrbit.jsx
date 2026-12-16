import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import profileImg from '../assets/profile/photo.png'

export default function ProfileOrbit() {
  const { ref, inView } = useInView({ threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  const active = inView && visible && !reducedMotion
  const path = 'M 36 150 A 164 66 -17 1 0 364 150 A 164 66 -17 1 0 36 150'

  return (
    <div ref={ref} className="portrait-stage">
      <svg className="portrait-orbit" viewBox="0 0 400 300" aria-hidden="true">
        <path d={path} fill="none" stroke="var(--ring-metal)" strokeOpacity=".5" strokeWidth="1" />
        {active && <circle r="3" fill="var(--ring-light)"><animateMotion dur="8s" repeatCount="indefinite" path={path} /></circle>}
      </svg>
      <div className="portrait-shell"><div className="portrait-inner"><img src={profileImg} alt="Garima Singh" /></div></div>
    </div>
  )
}
