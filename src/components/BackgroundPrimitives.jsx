export function Signal({ path, running, duration = '10s', begin = '0s', secondary = false }) {
  return running ? <circle className={secondary ? 'background-secondary-detail' : undefined} r="2.7" fill="var(--data-signal)" opacity=".9"><animateMotion dur={duration} begin={begin} repeatCount="indefinite" path={path} /></circle> : null
}

export function Node({ x, y, running, begin = '0s', duration = '10s', radius = 3 }) {
  return <circle cx={x} cy={y} r={radius} fill="var(--circuit-node)" opacity=".38">{running && <animate attributeName="opacity" values=".38;.85;.38;.38" keyTimes="0;.025;.07;1" begin={begin} dur={duration} repeatCount="indefinite" />}</circle>
}
