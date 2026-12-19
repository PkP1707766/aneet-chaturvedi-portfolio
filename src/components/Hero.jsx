import { useEffect, useRef, useState } from 'react'
import { PROFILE, REEL, waLink, telLink } from '../data.js'
import { reduceMotion, src } from './media.jsx'

const FPS = 25
export const tc = (sec) => {
  const p = (n) => String(n).padStart(2, '0')
  const s = Math.floor(sec)
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(Math.floor((sec % 1) * FPS))}`
}

// Film-leader countdown shown once on load
export function Loader({ onDone }) {
  const [n, setN] = useState(3)
  const [out, setOut] = useState(false)
  useEffect(() => {
    if (reduceMotion()) { onDone(); return }
    const ts = [
      setTimeout(() => setN(2), 520),
      setTimeout(() => setN(1), 1040),
      setTimeout(() => setOut(true), 1560),
      setTimeout(onDone, 2200),
    ]
    return () => ts.forEach(clearTimeout)
  }, [onDone])
  return (
    <div className={`loader ${out ? 'is-out' : ''}`} onClick={onDone} role="presentation">
      <div className="leader" key={n}>
        <span className="leader-sweep" />
        <span className="leader-n">{n}</span>
      </div>
      <p className="loader-name">{PROFILE.name}</p>
    </div>
  )
}

function LiveTC() {
  const ref = useRef(null)
  useEffect(() => {
    let raf, start = performance.now()
    const loop = (now) => { if (ref.current) ref.current.textContent = tc((now - start) / 1000); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <span ref={ref} className="tnum">00:00:00:00</span>
}

const CUT = 3.4 // seconds per shot in the hero montage

export default function Hero({ ready }) {
  const [i, setI] = useState(0)
  const small = useRef(window.matchMedia?.('(max-width: 700px)').matches)
  const res = small.current ? 360 : 720

  useEffect(() => {
    if (reduceMotion()) return
    const t = setInterval(() => setI((v) => (v + 1) % REEL.length), CUT * 1000)
    return () => clearInterval(t)
  }, [])

  const next = (i + 1) % REEL.length
  return (
    <header className={`hero ${ready ? 'is-ready' : ''}`} id="top">
      <div className="hero-bg" aria-hidden="true">
        {REEL.map((r, k) => (k === i || k === next) && (
          <video
            key={r.id}
            className={k === i ? 'is-on' : ''}
            src={src(r.id, res)}
            autoPlay={!reduceMotion()}
            muted
            loop
            playsInline
            preload="auto"
          />
        ))}
        <span className="hero-shade" />
      </div>
      <span className="bar bar-top" aria-hidden="true" />
      <span className="bar bar-bot" aria-hidden="true" />

      <div className="vf" aria-hidden="true">
        <i className="c c-tl" /><i className="c c-tr" /><i className="c c-bl" /><i className="c c-br" />
        <span className="hud hud-l"><b className="rec-dot" /> REC <LiveTC /></span>
        <span className="hud hud-r">4K 25p</span>
        <span className="hud hud-b">{REEL[i].label}</span>
      </div>

      <div className="wrap hero-inner">
        {PROFILE.available && <p className="status"><span className="dot" /> {PROFILE.availabilityText}</p>}
        <h1 className="hero-name">{PROFILE.name}</h1>
        <p className="hero-role">
          Video editor for <span className="swap" aria-live="polite"><span key={i}>{REEL[i].word}</span></span>
        </p>
        <p className="hero-lede">
          Reels, YouTube, podcasts, wedding films and ads, cut with the pacing, colour and sound that keep people watching till the end.
        </p>
        <div className="cta-row">
          <a className="btn btn-lime" href={waLink(`Hi ${PROFILE.first}, I'd like to discuss a video edit.`)} target="_blank" rel="noopener">Chat on WhatsApp</a>
          <a className="btn btn-glass" href="#work" data-cursor="View">See my work</a>
        </div>
        <p className="hero-phone">or call <a href={telLink}>{PROFILE.phoneDisplay}</a></p>
      </div>

      <div className="hero-dots wrap" aria-hidden="true">
        {REEL.map((r, k) => <span key={r.id} className={k === i ? 'is-on' : ''}><i style={{ animationDuration: `${CUT}s` }} /></span>)}
      </div>
    </header>
  )
}
