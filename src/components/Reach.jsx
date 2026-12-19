import { useRef, useState } from 'react'
import { PROFILE, telLink } from '../data.js'
import { reduceMotion } from './media.jsx'
import { LOGOS, channels } from './Social.jsx'
import { Glyph } from './Mark.jsx'

// 3D tilt + pointer light for every tile (mouse only)
function tilt(e) {
  if (e.pointerType !== 'mouse' || reduceMotion()) return
  const c = e.currentTarget, r = c.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
  c.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
  c.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
  c.style.setProperty('--mx', `${x * 100}%`)
  c.style.setProperty('--my', `${y * 100}%`)
}
function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}
const ext = (c) => (c.ext ? { target: '_blank', rel: 'noopener' } : {})
const Go = () => <svg className="rt-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>

// Drag the knob to the end to call; a plain click also calls
function SlideToCall() {
  const track = useRef(null)
  const [x, setX] = useState(0)
  const [drag, setDrag] = useState(false)
  const start = useRef(null)
  const max = () => (track.current ? track.current.clientWidth - 56 : 200)
  const down = (e) => { start.current = { x: e.clientX, moved: false }; setDrag(true); e.currentTarget.setPointerCapture?.(e.pointerId) }
  const move = (e) => {
    if (!start.current) return
    const dx = Math.min(Math.max(e.clientX - start.current.x, 0), max())
    if (dx > 4) start.current.moved = true
    setX(dx)
  }
  const up = () => {
    const done = x > max() * 0.8
    const moved = start.current?.moved
    start.current = null; setDrag(false)
    if (done || !moved) { setX(max()); window.location.href = telLink; setTimeout(() => setX(0), 900) }
    else setX(0)
  }
  const p = Math.min(x / max(), 1)
  return (
    <div className="stc" ref={track} style={{ '--p': p }}>
      <span className="stc-label" aria-hidden="true">Slide to call</span>
      <button
        type="button" className={`stc-knob ${drag ? 'is-drag' : ''}`} style={{ transform: `translateX(${x}px)` }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { start.current = null; setDrag(false); setX(0) }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.location.href = telLink } }}
        aria-label={`Call ${PROFILE.phoneDisplay}`}
      >
        {LOGOS.phone}
      </button>
    </div>
  )
}

export default function Reach({ copy, copied }) {
  const ch = Object.fromEntries(channels().map((c) => [c.id, c]))
  const s = PROFILE.socials || {}
  const tileProps = { onPointerMove: tilt, onPointerLeave: untilt }

  return (
    <div className="reach">
      {/* Incoming call */}
      <div className="rt rt-call" {...tileProps}>
        <span className="rt-light" aria-hidden="true" />
        <div className="call-top">
          <span className="call-avatar" aria-hidden="true"><i /><i /><i /><Glyph rec={false} /></span>
          <div className="call-who">
            <small>Incoming call</small>
            <strong>{PROFILE.name}</strong>
            <a className="call-num tnum" href={telLink}>{PROFILE.phoneDisplay}</a>
          </div>
          <button type="button" className="rt-chip" onClick={() => copy(PROFILE.phoneDisplay, 'phone')}>{copied === 'phone' ? 'Copied' : 'Copy number'}</button>
        </div>
        <SlideToCall />
      </div>

      {/* WhatsApp: mini chat */}
      {ch.whatsapp && (
        <a className="rt rt-wa" href={ch.whatsapp.href} {...ext(ch.whatsapp)} {...tileProps}>
          <span className="rt-light" aria-hidden="true" />
          <span className="rt-head">
            <span className="rt-logo">{LOGOS.whatsapp}</span>
            <span><strong>WhatsApp</strong><small>{ch.whatsapp.handle}</small></span>
            <Go />
          </span>
          <span className="rt-vis wa-chat" aria-hidden="true">
            <span className="b b-in">Hi! Can you edit my wedding film?</span>
            <span className="b b-typing"><i /><i /><i /></span>
            <span className="b b-out">Sure, send the footage link here.</span>
          </span>
          <span className="rt-foot"><span className="rt-cta">Start a chat</span></span>
        </a>
      )}

      {/* Instagram: profile card */}
      {ch.instagram && (
        <a className="rt rt-ig" href={ch.instagram.href} {...ext(ch.instagram)} {...tileProps}>
          <span className="rt-light" aria-hidden="true" />
          <span className="rt-head">
            <span className="rt-logo">{LOGOS.instagram}</span>
            <span><strong>Instagram</strong><small>{ch.instagram.handle}</small></span>
            <Go />
          </span>
          <span className="rt-vis ig-profile" aria-hidden="true">
            <span className="ig-ring"><span><Glyph rec={false} /></span></span>
            <span className="ig-grid"><i /><i /><i /></span>
          </span>
          <span className="rt-foot"><span className="rt-cta">See the latest reels</span></span>
        </a>
      )}

      {/* X */}
      {ch.x && (
        <a className="rt rt-x" href={ch.x.href} {...ext(ch.x)} {...tileProps}>
          <span className="rt-light" aria-hidden="true" />
          <span className="x-mark" aria-hidden="true">{LOGOS.x}</span>
          <span className="rt-head">
            <span className="rt-logo">{LOGOS.x}</span>
            <span><strong>X (Twitter)</strong><small>@{s.x}</small></span>
            <Go />
          </span>
          <span className="rt-vis x-post" aria-hidden="true">
            <span className="x-av"><Glyph rec={false} /></span>
            <span className="x-body">
              <span className="x-who"><b>{PROFILE.name}</b> <small>@{s.x}</small></span>
              <span className="x-text">New edits, before and after grades, and how each cut was made.</span>
            </span>
          </span>
          <span className="rt-foot"><span className="rt-cta">Follow along</span></span>
        </a>
      )}

      {/* Email: envelope opens on hover */}
      {ch.email && (
        <div className="rt rt-mail" {...tileProps}>
          <span className="rt-light" aria-hidden="true" />
          <a className="rt-cover" href={ch.email.href} aria-label={`Email ${ch.email.handle}`} />
          <span className="rt-head">
            <span className="rt-logo">{LOGOS.email}</span>
            <span><strong>Email</strong><small>{ch.email.handle}</small></span>
            <Go />
          </span>
          <span className="rt-vis env-stage" aria-hidden="true">
            <span className="env">
              <span className="env-letter"><b>Video edit enquiry</b><i /><i /></span>
              <span className="env-front" />
              <span className="env-flap" />
            </span>
          </span>
          <span className="rt-foot">
            <span className="rt-cta">Send footage links</span>
            <button type="button" className="rt-chip" onClick={() => copy(ch.email.copy, 'email')}>{copied === 'email' ? 'Copied' : 'Copy'}</button>
          </span>
        </div>
      )}
    </div>
  )
}
