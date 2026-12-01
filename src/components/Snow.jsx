import { useMemo } from 'react'
export default function Snow() {
  const flakes = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    i, left: Math.random() * 100, size: 8 + Math.random() * 10, dur: 12 + Math.random() * 14,
    delay: -Math.random() * 20, dx: Math.round(-40 + Math.random() * 80)
  })), [])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {flakes.map((f) => (
        <span key={f.i} className="flake" style={{ left: `${f.left}%`, fontSize: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--dx': `${f.dx}px` }}>❄</span>
      ))}
    </div>
  )
}
