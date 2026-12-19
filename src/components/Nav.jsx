import { useEffect, useRef, useState } from 'react'
import { PROFILE, waLink } from '../data.js'
import BrandMark from './Mark.jsx'

const LINKS = [['#work', 'Work'], ['#reel', 'Showreel'], ['#grading', 'Colour'], ['#services', 'Services'], ['#packages', 'Pricing'], ['#contact', 'Contact']]

export default function Nav() {
  const [progress, setProgress] = useState(0)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? Math.min(scrollY / max, 1) : 0)
      setSolid(scrollY > 40)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <nav className={`nav ${solid || open ? 'is-solid' : ''}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top"><BrandMark />{PROFILE.name}</a>
        <ul className={`nav-links ${open ? 'is-open' : ''}`}>
          {LINKS.map(([h, l]) => <li key={h}><a href={h} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
        <a className="btn btn-lime btn-sm nav-cta" href={waLink(`Hi ${PROFILE.first}, I have a video to edit.`)} target="_blank" rel="noopener">Hire me</a>
        <button className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
        </button>
      </div>
      <span className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </nav>
  )
}

// Circle cursor that grows with a label over [data-cursor] elements (mouse only)
export function Cursor() {
  const dot = useRef(null)
  const [label, setLabel] = useState('')
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY; setOn(true)
      const t = e.target.closest?.('[data-cursor]')
      setLabel(t ? t.dataset.cursor : '')
    }
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22
      if (dot.current) dot.current.style.transform = `translate(${cx}px, ${cy}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', () => setOn(false))
    raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div ref={dot} className={`cursor ${on ? 'is-on' : ''} ${label ? 'is-big' : ''}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}
