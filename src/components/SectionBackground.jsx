import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const sections = ['hero', 'about', 'skills', 'coding-profiles', 'projects', 'education', 'certifications', 'contact', 'footer']
const line = { fill: 'none', stroke: 'var(--bronze-primary)', strokeOpacity: .28, strokeWidth: 1.3 }

function Signal({ path, running, duration = '10s', begin = '0s', secondary = false }) {
  return running ? <circle className={secondary ? 'background-secondary-detail' : undefined} r="2.7" fill="var(--data-signal)" opacity=".9"><animateMotion dur={duration} begin={begin} repeatCount="indefinite" path={path} /></circle> : null
}

function Node({ x, y, running, begin = '0s', duration = '10s', radius = 3 }) {
  return <circle cx={x} cy={y} r={radius} fill="var(--circuit-node)" opacity=".38">{running && <animate attributeName="opacity" values=".38;.85;.38;.38" keyTimes="0;.025;.07;1" begin={begin} dur={duration} repeatCount="indefinite" />}</circle>
}

function Circuit({ running }) {
  const a = 'M 60 170 H 250 V 250 H 480 V 130 H 720'
  const b = 'M 1140 500 H 940 V 410 H 760 V 540 H 550'
  return <>
    <g {...line}><path d={a} /><path d={b} /><path d="M 250 250 V 350 H 365 M 480 130 H 580 V 60 M 940 410 V 305 H 1060 M 760 540 V 635 H 650" /></g>
    {[[250,170],[250,250],[480,250],[480,130],[940,500],[940,410],[760,410],[760,540]].map(([x,y], i) => <Node key={i} x={x} y={y} running={running} begin={`${[2.21,3.14,5.81,7.21,8.47,9.58,1.8,3.4][i]}s`} />)}
    <Signal path={a} running={running} /><Signal path={b} running={running} begin="-4s" secondary />
  </>
}

function Constellation({ running }) {
  const qualities = [
    ['Curiosity', 880, 95], ['Creativity', 1060, 170], ['Ambition', 1120, 330],
    ['Discipline', 1040, 550], ['Growth', 850, 625], ['Innovation', 760, 430],
  ]
  const spokes = qualities.map(([,x,y]) => `M 955 340 L ${x} ${y}`)
  const orbit = 'M 855 340 A 100 68 0 1 0 1055 340 A 100 68 0 1 0 855 340'
  return <>
    <g {...line} strokeOpacity=".2"><path d={orbit} /><ellipse cx="955" cy="340" rx="67" ry="105" transform="rotate(22 955 340)" />{spokes.map((path) => <path key={path} d={path} />)}<path d="M 880 95 L 1060 170 L 1120 330 L 1040 550 L 850 625 L 760 430" /></g>
    <text x="955" y="347" textAnchor="middle" fill="var(--bronze-light)" opacity=".2" fontFamily="Outfit, sans-serif" fontSize="27" fontWeight="700">GS.</text>
    {qualities.map(([name,x,y], i) => <g key={name}><Node x={x} y={y} running={running} begin={`${i * 1.5}s`} duration="12s" /><text x={x + (x > 1000 ? -12 : 12)} y={y - 9} textAnchor={x > 1000 ? 'end' : 'start'} fill="var(--bronze-light)" opacity=".21" fontSize="13" fontFamily="Inter, sans-serif">{name}{running && <animate attributeName="opacity" values=".21;.4;.21;.21" keyTimes="0;.025;.07;1" begin={`${i * 1.5}s`} dur="12s" repeatCount="indefinite" />}</text></g>)}
    <Signal path={orbit} running={running} duration="14s" /><Signal path={spokes[0]} running={running} duration="12s" secondary /><Signal path={spokes[3]} running={running} duration="13s" begin="-6s" secondary />
  </>
}

function Technology({ running }) {
  const nodes = [['Languages',105,130],['Java',310,240],['Spring Boot',535,125],['REST API',650,340],['Databases',940,180],['React',315,500],['Git',680,585],['Tools',1030,500]]
  const paths = ['M 105 130 Q 195 150 310 240 T 535 125 Q 680 110 650 340 T 940 180', 'M 315 500 Q 470 425 650 340 Q 750 460 680 585 Q 875 590 1030 500']
  return <><g {...line}>{paths.map((p) => <path key={p} d={p} />)}</g>{nodes.map(([name,x,y], i) => <g key={name}><circle cx={x} cy={y} r="18" {...line} /><Node x={x} y={y} running={running} begin={`${i}s`} /><text x={x} y={y + 35} textAnchor="middle" fill="var(--bronze-light)" opacity=".2" fontSize="12" fontFamily="JetBrains Mono, monospace">{name}</text></g>)}<Signal path={paths[0]} running={running} /><Signal path={paths[1]} running={running} begin="-4s" secondary /></>
}

function Algorithms({ running }) {
  const nodes = [[360,110],[245,225],[475,225],[185,355],[305,355],[415,355],[535,355]]
  const list = 'M 700 205 H 790 H 880 H 970 H 1060'
  return <>
    <g {...line}><path d="M 360 110 L 245 225 L 185 355 M 245 225 L 305 355 M 360 110 L 475 225 L 415 355 M 475 225 L 535 355" /><path d={list} /><path d="M 690 425 L 770 340 L 875 395 L 945 315 L 1050 415 L 945 510 L 810 500 Z M 770 340 L 810 500 M 875 395 L 1050 415" /></g>
    {nodes.map(([x,y], i) => <g key={i}><circle cx={x} cy={y} r="17" {...line} /><Node x={x} y={y} running={running} begin={`${i * 1.2}s`} duration="9s" /></g>)}
    {[700,790,880,970,1060].map((x,i) => <g key={x}><rect x={x-18} y="190" width="36" height="30" rx="5" {...line} /><Node x={x} y={205} running={running} begin={`${i * 1.4}s`} /></g>)}
    <Signal path={list} running={running} duration="9s" />
    <g {...line} className="background-secondary-detail">{[0,1,2,3].map((i) => <rect key={i} x={180+i*45} y="535" width="34" height="60" rx="3" />)}</g>
    <g fill="var(--bronze-primary)" opacity=".3" className="background-secondary-detail">
      <rect x="188" y="565" width="18" height="22" /><rect x="323" y="535" width="18" height="52" />
      <rect x="233" y="541" width="18" height="46">{running && <animate attributeName="x" values="233;233;278;278;233" keyTimes="0;.25;.4;.85;1" dur="12s" repeatCount="indefinite" />}</rect>
      <rect x="278" y="551" width="18" height="36">{running && <animate attributeName="x" values="278;278;233;233;278" keyTimes="0;.25;.4;.85;1" dur="12s" repeatCount="indefinite" />}</rect>
    </g>
  </>
}

function Architecture({ running }) {
  const names = ['Frontend', 'REST API', 'Security', 'Controller', 'Service', 'Repository', 'Database']
  const xs = [90,260,430,600,770,940,1110]
  const request = 'M 90 280 H 1110'
  const response = 'M 1110 280 V 430 H 90 V 280'
  return <><g {...line}><path d={request} /><path d={response} strokeDasharray="5 9" />{xs.map((x) => <rect key={x} x={x-55} y="250" width="110" height="60" rx="8" />)}</g>{names.map((name,i) => <g key={name}><text x={xs[i]} y="286" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="var(--bronze-light)" opacity=".24">{name}</text><Node x={xs[i]} y={250} running={running} begin={`${i * 1.3}s`} /></g>)}<Signal path={request} running={running} duration="9s" /><Signal path={response} running={running} duration="11s" begin="-5s" secondary /></>
}

function Learning({ running }) {
  const path = 'M 90 590 H 260 V 485 H 440 V 380 H 620 V 275 H 800 V 170 H 1090'
  const nodes = [[260,590],[260,485],[440,380],[620,275],[800,170],[1090,170]]
  return <><g {...line}><path d={path} /><path d="M 75 635 H 1120 M 170 620 V 580 M 350 620 V 470 M 530 620 V 365 M 710 620 V 260 M 890 620 V 155" strokeDasharray="3 12" /><path d="M 930 90 l 30 -12 30 12 -30 12 z M 945 98 v 12 q 15 12 30 0 V 98" /></g>{nodes.map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="12" {...line} /><Node x={x} y={y} running={running} begin={`${i*1.3}s`} /></g>)}<Signal path={path} running={running} duration="12s" /></>
}

function Documents({ running }) {
  return <><g {...line}><rect x="135" y="95" width="265" height="360" rx="8" /><path d="M 170 165 H 360 M 170 205 H 330 M 170 245 H 350 M 170 285 H 300 M 170 370 H 275" /><rect x="800" y="235" width="265" height="360" rx="8" /><path d="M 835 305 H 1025 M 835 345 H 995 M 835 385 H 1015 M 835 425 H 965" /><path d="M 400 320 H 580 L 660 415 H 800" /></g>
    <g stroke="var(--bronze-light)" strokeOpacity=".45" strokeWidth="1.2">{[[150,385,120,430],[815,1050,260,570]].map(([x1,x2,top,bottom],i) => <line key={i} x1={x1} x2={x2} y1={top} y2={top}>{running && <><animate attributeName="y1" values={`${top};${bottom};${top}`} dur="11s" begin={`${-i*5}s`} repeatCount="indefinite" /><animate attributeName="y2" values={`${top};${bottom};${top}`} dur="11s" begin={`${-i*5}s`} repeatCount="indefinite" /></>}</line>)}</g>
    {[[400,320],[580,320],[660,415],[800,415]].map(([x,y],i) => <Node key={i} x={x} y={y} running={running} begin={`${i*1.5}s`} />)}
  </>
}

function Communication({ running }) {
  const paths = ['M 160 170 Q 420 130 600 360 Q 810 80 1060 190', 'M 120 530 Q 400 580 600 360 Q 850 630 1100 520', 'M 600 360 Q 790 300 930 360']
  return <><g {...line}>{paths.map((path) => <path key={path} d={path} />)}<circle cx="600" cy="360" r="85" /><ellipse cx="600" cy="360" rx="36" ry="85" /><path d="M 515 360 H 685 M 530 320 H 670 M 530 400 H 670" /><rect x="118" y="145" width="58" height="38" rx="4" /><path d="M 118 149 L 147 170 L 176 149 M 1030 499 H 1088 V 537 H 1030 Z M 1030 503 L 1059 524 L 1088 503" /></g>{[[160,170],[600,360],[1060,190],[120,530],[1100,520],[930,360]].map(([x,y],i) => <Node key={i} x={x} y={y} running={running} begin={`${i}s`} />)}<Signal path={paths[0]} running={running} duration="12s" /><Signal path={paths[1]} running={running} duration="11s" begin="-5s" secondary /></>
}

function FooterCircuit({ running }) {
  const path = 'M 70 360 H 350 L 395 315 H 805 L 850 360 H 1130'
  return <><path d={path} {...line} />{[[350,360],[395,315],[805,315],[850,360]].map(([x,y],i) => <Node key={i} x={x} y={y} running={running} begin={`${i*2}s`} />)}<Signal path={path} running={running} duration="14s" /></>
}

const scenes = { hero: Circuit, about: Constellation, skills: Technology, 'coding-profiles': Algorithms, projects: Architecture, education: Learning, certifications: Documents, contact: Communication, footer: FooterCircuit }

export default function SectionBackground() {
  const [active, setActive] = useState('hero')
  const [outgoing, setOutgoing] = useState(null)
  const [visible, setVisible] = useState(true)
  const activeRef = useRef('hero')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    let frame = 0
    let timer = 0
    let observer
    const update = () => {
      frame = 0
      const items = sections.map((id) => document.getElementById(id)).filter(Boolean)
      if (!items.length) return
      const nav = document.querySelector('nav')
      const navBottom = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0
      const anchor = navBottom + Math.max(0, window.innerHeight - navBottom) * .5
      let next = items[0]
      for (const item of items) if (item.getBoundingClientRect().top <= anchor) next = item
      const footer = document.getElementById('footer')
      if (footer) {
        const bounds = footer.getBoundingClientRect()
        if (bounds.top <= window.innerHeight - Math.min(bounds.height * .6, window.innerHeight * .25)) next = footer
      }
      if (next.id === activeRef.current) return
      clearTimeout(timer)
      setOutgoing(reducedMotion ? null : activeRef.current)
      activeRef.current = next.id
      setActive(next.id)
      if (!reducedMotion) timer = window.setTimeout(() => setOutgoing(null), 550)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observe = () => {
      observer?.disconnect()
      if (typeof IntersectionObserver !== 'undefined') {
        const margin = Math.floor(window.innerHeight * .3)
        observer = new IntersectionObserver(schedule, { rootMargin: `-${margin}px 0px -${margin}px 0px` })
        sections.forEach((id) => { const element = document.getElementById(id); if (element) observer.observe(element) })
      }
      schedule()
    }
    const visibility = () => { setVisible(!document.hidden); if (!document.hidden) schedule() }
    observe()
    visibility()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', observe)
    window.addEventListener('hashchange', schedule)
    document.addEventListener('visibilitychange', visibility)
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', observe); window.removeEventListener('hashchange', schedule); document.removeEventListener('visibilitychange', visibility) }
  }, [reducedMotion])

  return <div className="section-background" aria-hidden="true">{sections.map((id) => {
    const Scene = scenes[id]
    const running = visible && !reducedMotion && (active === id || outgoing === id)
    return <svg key={id} className={`background-motif ${active === id ? 'is-active' : ''}`} viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid meet"><Scene running={running} /></svg>
  })}</div>
}
