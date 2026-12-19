import { useEffect, useRef, useState } from 'react'
import { src, useInView, reduceMotion } from './media.jsx'

const RAW = 'saturate(.32) contrast(.68) brightness(1.14)'
const LOOKS = [
  { id: 'teal', label: 'Teal & orange', filter: 'saturate(1.35) contrast(1.18)', wash: 'linear-gradient(180deg, rgba(0,150,170,.5), rgba(255,140,40,.4))' },
  { id: 'film', label: 'Warm film', filter: 'sepia(.3) saturate(1.25) contrast(1.12)', wash: 'linear-gradient(180deg, rgba(255,190,120,.4), rgba(120,40,20,.35))' },
  { id: 'noir', label: 'Mono noir', filter: 'grayscale(1) contrast(1.5) brightness(.9)', wash: 'none' },
  { id: 'pop', label: 'Clean & bright', filter: 'saturate(1.55) contrast(1.06) brightness(1.06)', wash: 'linear-gradient(180deg, rgba(120,200,255,.25), transparent)' },
]
const SHOTS = [[43161, 'Travel'], [4332, 'City night'], [40590, 'Wedding']]

export default function Grade() {
  const box = useRef(null)
  const near = useInView(box, '300px')
  const seen = useInView(box, '0px')
  const a = useRef(null)
  const b = useRef(null)
  const [x, setX] = useState(50)
  const [moved, setMoved] = useState(false)
  const drag = useRef(false)
  const swept = useRef(false)

  // One-time hint: the divider sweeps across when the section first appears
  useEffect(() => {
    if (!seen || swept.current || reduceMotion()) return
    swept.current = true
    let raf, t0
    const keys = [[0, 50], [0.35, 18], [0.85, 82], [1.2, 50]]
    const step = (now) => {
      t0 ??= now
      const t = (now - t0) / 1000
      if (drag.current || t > 1.2) { if (!drag.current) setX(50); return }
      const k = keys.findIndex(([kt]) => kt > t)
      const [ta, xa] = keys[k - 1], [tb, xb] = keys[k]
      const e = (t - ta) / (tb - ta), ease = e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2
      setX(xa + (xb - xa) * ease)
      raf = requestAnimationFrame(step)
    }
    const d = setTimeout(() => (raf = requestAnimationFrame(step)), 500)
    return () => { clearTimeout(d); cancelAnimationFrame(raf) }
  }, [seen])

  const fromPointer = (e) => {
    const r = box.current.getBoundingClientRect()
    setX(Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 0), 100))
    setMoved(true)
  }
  const down = (e) => {
    drag.current = true
    box.current.setPointerCapture?.(e.pointerId)
    fromPointer(e)
  }
  const move = (e) => {
    // mouse: the line follows the pointer; touch / pen: drag
    if (drag.current || e.pointerType === 'mouse') fromPointer(e)
  }
  const up = () => (drag.current = false)
  const [look, setLook] = useState(LOOKS[0])
  const [shot, setShot] = useState(SHOTS[0][0])

  useEffect(() => {
    const A = a.current, B = b.current
    if (!A || !B) return
    if (!seen || reduceMotion()) { A.pause(); B.pause(); return }
    A.play().catch(() => {}); B.play().catch(() => {})
    const sync = setInterval(() => { if (Math.abs(A.currentTime - B.currentTime) > 0.08) B.currentTime = A.currentTime }, 400)
    return () => clearInterval(sync)
  }, [seen, shot, near])

  const url = near ? src(shot, 720) : undefined
  return (
    <section className="band grade" id="grading">
      <div className="wrap grade-grid">
        <div className="grade-copy">
          <h2>Flat footage in, cinematic look out</h2>
          <p>Cameras record in log so no detail is lost, which is why raw clips look grey and washed out. Move across the picture, or drag on a phone, to compare the same shot before and after a grade.</p>
          <p className="ctl-label">Look</p>
          <div className="chips">
            {LOOKS.map((l) => <button key={l.id} className={`chip ${look.id === l.id ? 'is-on' : ''}`} aria-pressed={look.id === l.id} onClick={() => setLook(l)}>{l.label}</button>)}
          </div>
          <p className="ctl-label">Shot</p>
          <div className="chips">
            {SHOTS.map(([id, l]) => <button key={id} className={`chip ${shot === id ? 'is-on' : ''}`} aria-pressed={shot === id} onClick={() => setShot(id)}>{l}</button>)}
          </div>
        </div>

        <div
          className={`compare ${moved ? 'is-moved' : ''}`} ref={box}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        >
          <video ref={a} className="cmp-v" src={url} muted loop playsInline preload="auto" style={{ filter: RAW }} />
          <div className="cmp-graded" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
            <video ref={b} className="cmp-v" src={url} muted loop playsInline preload="auto" style={{ filter: look.filter }} />
            <span className="cmp-wash" style={{ background: look.wash }} />
          </div>
          <span className="cmp-tag cmp-tag-l">Log footage</span>
          <span className="cmp-tag cmp-tag-r">{look.label}</span>
          <input className="cmp-range" type="range" min="0" max="100" step="1" value={Math.round(x)} onChange={(e) => { setX(+e.target.value); setMoved(true) }} aria-label="Before and after divider" />
          <span className="cmp-handle" style={{ left: `${x}%` }} aria-hidden="true"><i /></span>
          <span className="cmp-hint" aria-hidden="true">Move across the frame to compare</span>
        </div>
      </div>
    </section>
  )
}
