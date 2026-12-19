import { useEffect, useRef, useState } from 'react'
import { REEL } from '../data.js'
import { tc } from './Hero.jsx'
import { reduceMotion, src, useInView } from './media.jsx'

const SEG = 5 // seconds per clip on the timeline
const DURATION = REEL.length * SEG
const FPS = 25
const COLORS = ['#b9a6ff', '#ffb547', '#6fd0ff', '#ff86b4', '#3fe0b0', '#d4ff3a']
const CAPS = ['Wedding', 'Music video', 'Podcast', 'Cinematic', 'Travel', 'Brand ad']
const waveform = Array.from({ length: 160 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 0.9) * 0.45 + Math.sin(i * 0.23) * 0.3))

export default function Reel() {
  const sec = useRef(null)
  const near = useInView(sec, '300px')
  const visible = useInView(sec, '0px')
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(!reduceMotion())
  const vids = useRef([])
  const track = useRef(null)
  const drag = useRef(false)

  const idx = Math.min(Math.floor(t / SEG), REEL.length - 1)
  const local = t - idx * SEG

  // master clock
  useEffect(() => {
    if (!playing || !visible) return
    let raf, last = performance.now()
    const loop = (now) => { setT((v) => (v + (now - last) / 1000) % DURATION); last = now; raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing, visible])

  // keep the active video in step with the clock
  useEffect(() => {
    vids.current.forEach((v, k) => {
      if (!v) return
      if (k !== idx) { if (!v.paused) v.pause(); return }
      if (Math.abs(v.currentTime - local) > 0.35) { try { v.currentTime = local } catch {} }
      if (playing && visible) v.play().catch(() => {})
      else v.pause()
    })
  }, [idx, local, playing, visible])

  const seek = (x) => {
    const r = track.current.getBoundingClientRect()
    setT(Math.min(Math.max((x - r.left) / r.width, 0), 0.9999) * DURATION)
  }
  const step = (d) => setT((v) => Math.min(Math.max(v + d, 0), DURATION - 1 / FPS))
  const onKey = (e) => {
    const k = e.key.toLowerCase()
    if (k === 'arrowright') { setPlaying(false); step(e.shiftKey ? 1 : 1 / FPS) }
    else if (k === 'arrowleft') { setPlaying(false); step(e.shiftKey ? -1 : -1 / FPS) }
    else if (k === ' ') setPlaying((v) => !v)
    else if (k === 'k') setPlaying(false)
    else if (k === 'l') setPlaying(true)
    else if (k === 'j') { setPlaying(false); step(-1) }
    else return
    e.preventDefault()
  }
  const pct = (s) => `${(s / DURATION) * 100}%`

  return (
    <section className="band reel" id="reel" ref={sec}>
      <div className="wrap">
        <div className="sec-head">
          <h2>Scrub through the showreel</h2>
          <p>This is how a sequence looks inside my editor. Drag the red playhead across the timeline to move through the cut, or click it and use J, K and L like in Premiere.</p>
        </div>

        <div className="nle">
          <div className="nle-monitor">
            {REEL.map((r, k) => (
              <video
                key={r.id}
                ref={(el) => (vids.current[k] = el)}
                className={k === idx ? 'is-on' : ''}
                src={near ? src(r.id, 720) : undefined}
                muted
                playsInline
                preload="auto"
              />
            ))}
            <span className="nle-cap" key={idx}>{CAPS[idx]}</span>
            <span className="nle-tc tnum">{tc(t)}</span>
          </div>

          <div className="nle-bar">
            <button className="play" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause showreel' : 'Play showreel'}>
              {playing
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
                : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>}
            </button>
            <span className="tnum">{tc(t)}</span>
            <span className="muted tnum">/ {tc(DURATION)}</span>
            <span className="nle-hint">J K L to shuttle</span>
          </div>

          <div className="tl">
            <div className="tl-labels" aria-hidden="true"><span /><span>V2</span><span>V1</span><span>A1</span></div>
            <div
              className="tl-tracks" ref={track} role="slider" tabIndex={0}
              aria-label="Showreel playhead" aria-valuemin={0} aria-valuemax={DURATION}
              aria-valuenow={Math.round(t * 10) / 10} aria-valuetext={tc(t)}
              onPointerDown={(e) => { drag.current = true; setPlaying(false); e.currentTarget.setPointerCapture(e.pointerId); seek(e.clientX) }}
              onPointerMove={(e) => drag.current && seek(e.clientX)}
              onPointerUp={() => (drag.current = false)}
              onPointerCancel={() => (drag.current = false)}
              onKeyDown={onKey}
              data-cursor="Drag"
            >
              <div className="tl-ruler" aria-hidden="true">
                {REEL.map((_, k) => <span key={k} style={{ left: pct(k * SEG) }}>{tc(k * SEG).slice(3, 8)}</span>)}
              </div>
              <div className="tl-row">
                {REEL.map((r, k) => (
                  <div key={k} className="tl-clip tl-title" style={{ left: pct(k * SEG + 0.6), width: pct(SEG - 1.4) }}><span>{r.word}</span></div>
                ))}
              </div>
              <div className="tl-row tl-v1">
                {REEL.map((r, k) => (
                  <div key={k} className={`tl-clip ${k === idx ? 'is-live' : ''}`} style={{ left: pct(k * SEG), width: pct(SEG), '--cc': COLORS[k] }}>
                    <span>{r.label}</span>
                  </div>
                ))}
              </div>
              <div className="tl-row">
                <div className="tl-clip tl-audio" style={{ left: 0, width: '100%' }}>
                  <svg viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true">
                    {waveform.map((h, k) => <rect key={k} x={k + 0.15} y={10 - h * 9} width=".7" height={h * 18} />)}
                  </svg>
                </div>
              </div>
              <div className="playhead" style={{ left: pct(t) }} aria-hidden="true"><i /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
