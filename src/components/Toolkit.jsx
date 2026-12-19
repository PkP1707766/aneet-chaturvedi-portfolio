import { useEffect, useRef } from 'react'
import { TOOLS } from '../data.js'
import { reduceMotion } from './media.jsx'

// App-style icons drawn in code (no image files needed)
const ADOBE = {
  pr: { t: 'Pr', fg: '#ea77ff', bg: '#2a0634' },
  ae: { t: 'Ae', fg: '#9999ff', bg: '#00005b' },
  au: { t: 'Au', fg: '#00e4bb', bg: '#00271f' },
  ps: { t: 'Ps', fg: '#31a8ff', bg: '#001e36' },
}
export const GLOW = { pr: '#ea77ff', ae: '#9999ff', au: '#00e4bb', ps: '#31a8ff', resolve: '#ff8a3d', capcut: '#ffffff' }

export function ToolIcon({ icon }) {
  const a = ADOBE[icon]
  if (a) {
    return (
      <span className="tk-icon" style={{ background: a.bg, color: a.fg, boxShadow: `inset 0 0 0 2px ${a.fg}` }} aria-hidden="true">
        {a.t}
      </span>
    )
  }
  if (icon === 'resolve') {
    return (
      <span className="tk-icon tk-resolve" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="16" r="9" fill="#ff5a36" />
          <circle cx="15" cy="31" r="9" fill="#2ec4ff" />
          <circle cx="33" cy="31" r="9" fill="#ffc53d" />
          <circle cx="24" cy="26" r="4.2" fill="#14151a" />
        </svg>
      </span>
    )
  }
  return (
    <span className="tk-icon tk-capcut" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 15l28 18M10 33l28-18" />
        <path d="M10 15v18M38 15v18" />
      </svg>
    </span>
  )
}

// Desktop: the section pins while you scroll and the glass cards slide sideways.
// Phones / reduced motion: a normal swipeable row.
export default function Toolkit() {
  const sec = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const pinned = () => window.matchMedia('(min-width: 900px)').matches && !reduceMotion()
    let raf = 0
    const update = () => {
      raf = 0
      const s = sec.current, t = track.current
      if (!s || !t) return
      if (!pinned()) { t.style.transform = ''; s.style.setProperty('--p', 0); return }
      const r = s.getBoundingClientRect()
      const p = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1)
      const dist = t.scrollWidth - t.parentElement.clientWidth
      t.style.transform = `translate3d(${-p * Math.max(dist, 0)}px,0,0)`
      s.style.setProperty('--p', p.toFixed(4))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  // Mouse tilt + light that follows the pointer
  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || reduceMotion()) return
    const c = e.currentTarget, r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    c.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
    c.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
    c.style.setProperty('--mx', `${x * 100}%`)
    c.style.setProperty('--my', `${y * 100}%`)
  }
  const reset = (e) => { const c = e.currentTarget; c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') }

  return (
    <section className="toolkit" id="toolkit" ref={sec}>
      <div className="tk-sticky">
        <span className="tk-orb tk-orb-1" aria-hidden="true" />
        <span className="tk-orb tk-orb-2" aria-hidden="true" />
        <span className="tk-orb tk-orb-3" aria-hidden="true" />
        <span className="tk-word" aria-hidden="true">Toolkit</span>
        <div className="wrap tk-head">
          <h2>The software behind every cut</h2>
          <p>Each part of an edit happens in the tool built for it. Scroll or swipe through the kit.</p>
        </div>
        <div className="tk-viewport">
          <ul className="tk-track" ref={track}>
            {TOOLS.map((t, i) => (
              <li key={t.name} className="tk-card" style={{ '--glow': GLOW[t.icon] }} onPointerMove={tilt} onPointerLeave={reset}>
                <span className="tk-shine" aria-hidden="true" />
                <ToolIcon icon={t.icon} />
                <span className="tk-n tnum">{String(i + 1).padStart(2, '0')} / {String(TOOLS.length).padStart(2, '0')}</span>
                <h3>{t.name}</h3>
                <p>{t.use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap tk-progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  )
}
