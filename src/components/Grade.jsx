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
          <p>Cameras record in log so no detail is lost, which is why raw clips look grey and washed out. Drag the line to compare the same shot before and after a grade.</p>
          <p className="ctl-label">Look</p>
          <div className="chips">
            {LOOKS.map((l) => <button key={l.id} className={`chip ${look.id === l.id ? 'is-on' : ''}`} aria-pressed={look.id === l.id} onClick={() => setLook(l)}>{l.label}</button>)}
          </div>
          <p className="ctl-label">Shot</p>
          <div className="chips">
            {SHOTS.map(([id, l]) => <button key={id} className={`chip ${shot === id ? 'is-on' : ''}`} aria-pressed={shot === id} onClick={() => setShot(id)}>{l}</button>)}
          </div>
        </div>

        <div className="compare" ref={box} data-cursor="Drag">
          <video ref={a} className="cmp-v" src={url} muted loop playsInline preload="auto" style={{ filter: RAW }} />
          <div className="cmp-graded" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
            <video ref={b} className="cmp-v" src={url} muted loop playsInline preload="auto" style={{ filter: look.filter }} />
            <span className="cmp-wash" style={{ background: look.wash }} />
          </div>
          <span className="cmp-tag cmp-tag-l">Log footage</span>
          <span className="cmp-tag cmp-tag-r">{look.label}</span>
          <input type="range" min="0" max="100" step="0.5" value={x} onChange={(e) => setX(+e.target.value)} aria-label="Before and after divider" />
          <span className="cmp-handle" style={{ left: `${x}%` }} aria-hidden="true"><i /></span>
        </div>
      </div>
    </section>
  )
}
