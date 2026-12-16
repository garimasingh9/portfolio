import { Node, Signal } from './BackgroundPrimitives'

const outline = { fill: 'none', stroke: 'var(--bronze-primary)', strokeOpacity: .28, strokeWidth: 1.3 }
const label = { fill: 'var(--bronze-light)', opacity: .24, fontFamily: 'JetBrains Mono, monospace', fontSize: 10 }

// Phone-sized illustrations share the desktop controller and animation primitives.
export default function MobileBackground({ scene, running }) {
  let paths = []
  let points = []
  let details = null
  let signal = ''

  switch (scene) {
    case 'hero':
      paths = ['M 12 145 H 62 V 210 H 112 V 265 H 30', 'M 348 430 H 300 V 485 H 250 V 560 H 345']
      points = [[62,145],[62,210],[112,265],[300,430],[300,485],[250,560]]
      break
    case 'about':
      paths = ['M 43 132 L 105 205 L 35 300 L 95 405 L 45 555', 'M 315 145 L 257 225 L 325 330 L 270 445 L 320 565', 'M 105 205 Q 180 245 257 225']
      points = [[43,132],[105,205],[35,300],[315,145],[257,225],[270,445]]
      details = <><text x="180" y="230" textAnchor="middle" {...label} fontSize="20">GS.</text><text x="45" y="120" {...label}>Curiosity</text><text x="260" y="133" {...label}>Creativity</text><text x="38" y="320" {...label}>Ambition</text><text x="260" y="355" {...label}>Discipline</text><text x="45" y="575" {...label}>Growth</text><text x="265" y="585" {...label}>Innovation</text></>
      break
    case 'skills':
      paths = ['M 45 100 L 100 205 L 40 310 L 105 415 L 45 550', 'M 315 120 L 260 230 L 320 340 L 255 455 L 315 585']
      points = [[45,100],[100,205],[105,415],[315,120],[260,230],[255,455]]
      details = <>{points.map(([x,y],i) => <circle key={i} cx={x} cy={y} r="13" {...outline} />)}<text x="15" y="85" {...label}>Java</text><text x="264" y="105" {...label}>React</text><text x="20" y="535" {...label}>Tools</text></>
      break
    case 'coding-profiles':
      paths = ['M 65 130 L 30 210 M 65 130 L 110 210 M 30 210 L 15 285 M 30 210 L 55 285 M 110 210 L 90 285 M 110 210 L 130 285', 'M 225 420 L 300 370 L 335 460 L 270 520 Z M 300 370 L 270 520']
      points = [[65,130],[30,210],[110,210],[55,285],[225,420],[300,370],[335,460]]
      details = <g {...outline}>{[0,1,2,3].map((i) => <rect key={i} x={210+i*33} y="180" width="28" height="28" rx="3" />)}</g>
      signal = 'M 65 130 L 30 210 L 55 285'
      break
    case 'projects': {
      const names = ['Frontend', 'REST API', 'Security', 'Controller', 'Service', 'Repository', 'Database']
      paths = ['M 55 80 V 640', 'M 305 640 V 80']
      points = names.map((_,i) => [55, 100+i*85])
      details = <>{names.map((name,i) => <g key={name}><rect x="30" y={80+i*85} width="90" height="40" rx="6" {...outline} /><text x="75" y={104+i*85} textAnchor="middle" {...label}>{name}</text></g>)}</>
      signal = 'M 55 80 V 640'
      break
    }
    case 'education':
      paths = ['M 35 620 V 520 H 85 V 420 H 35 V 320 H 85 V 220 H 35 V 120', 'M 320 620 V 120']
      points = [[35,520],[85,420],[35,320],[85,220],[35,120]]
      details = <g {...outline}>{points.map(([x,y],i) => <circle key={i} cx={x} cy={y} r="10" />)}</g>
      break
    case 'certifications':
      paths = ['M 115 230 H 165 L 200 330 H 250']
      details = <><g {...outline}><rect x="15" y="105" width="100" height="145" rx="6" /><path d="M 27 140 H 100 M 27 160 H 90 M 27 180 H 100 M 27 205 H 75" /><rect x="245" y="420" width="100" height="145" rx="6" /><path d="M 257 455 H 330 M 257 475 H 320 M 257 495 H 330 M 257 520 H 305" /></g><line x1="20" x2="110" y1="115" y2="115" stroke="var(--bronze-light)" strokeOpacity=".45" strokeWidth="1.2">{running && <><animate attributeName="y1" values="115;240;115" dur="11s" repeatCount="indefinite" /><animate attributeName="y2" values="115;240;115" dur="11s" repeatCount="indefinite" /></>}</line></>
      points = [[115,230],[165,230],[200,330],[250,330]]
      break
    case 'contact':
      paths = ['M 30 125 Q 120 175 45 320 T 40 575', 'M 330 140 Q 240 205 315 340 T 320 590', 'M 45 320 Q 180 260 315 340']
      points = [[30,125],[45,320],[40,575],[330,140],[315,340],[320,590]]
      details = <g {...outline}><rect x="12" y="90" width="38" height="25" rx="3" /><path d="M 12 93 L 31 108 L 50 93 M 310 565 h 38 v 25 h -38 z M 310 568 l 19 15 19 -15" /></g>
      break
    default:
      paths = ['M 15 360 H 95 L 120 335 H 240 L 265 360 H 345']
      points = [[95,360],[120,335],[240,335],[265,360]]
  }

  return <><g {...outline}>{paths.map((path) => <path key={path} d={path} />)}</g>{details}{points.map(([x,y],i) => <Node key={`${x}-${y}`} x={x} y={y} running={running} begin={`${i}s`} />)}<Signal path={signal || paths[0]} running={running} duration="12s" /></>
}
