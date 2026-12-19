import { useEffect, useState } from 'react'
import { FAQ, PROFILE, waLink, telLink, ESTIMATOR } from '../data.js'
import { Clip, reduceMotion, spot } from './media.jsx'
import { LOGOS, SocialIcons, channels } from './Social.jsx'

const LINES = [
  'Your wedding, cut like a feature film.',
  'Your podcast, clipped into ten scroll-stopping reels.',
  'Your brand, sold in thirty seconds.',
  'Your travel footage, turned into a story.',
  'Your music, cut on every beat.',
]

// Types each line, pauses, deletes it, moves to the next
function useTyper(lines) {
  const [out, setOut] = useState(lines[0])
  useEffect(() => {
    if (reduceMotion()) return
    let i = 0, n = lines[0].length, deleting = true, t
    const tick = () => {
      if (deleting) {
        n--
        if (n <= 0) { deleting = false; i = (i + 1) % lines.length; n = 0 }
      } else {
        n++
        if (n >= lines[i].length) { setOut(lines[i]); deleting = true; t = setTimeout(tick, 2400); return }
      }
      setOut(lines[i].slice(0, n))
      t = setTimeout(tick, deleting ? 22 : 45)
    }
    t = setTimeout(tick, 2400)
    return () => clearTimeout(t)
  }, [lines])
  return out
}

export function Faq() {
  return (
    <section className="band" id="faq">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <div className="sec-head">
            <h2>Questions clients ask</h2>
            <p>The things people usually want to know before sending footage.</p>
          </div>
          <div className="faq-cta">
            <span className="wa-avatar" aria-hidden="true">A</span>
            <p><strong>Still have a question?</strong> Ask {PROFILE.first} directly on WhatsApp or call {PROFILE.phoneDisplay}.</p>
            <a className="btn btn-lime btn-sm" href={waLink(`Hi ${PROFILE.first}, I have a question before I send my footage.`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        </div>
        <div className="faq">
          {FAQ.map((f, i) => (
            <details key={i} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export const DEFAULT_FORM = { name: '', kind: '', msg: '' }

export function Contact({ form, setForm }) {
  const f = { ...DEFAULT_FORM, ...form }
  const [copied, setCopied] = useState('')
  const typed = useTyper(LINES)
  const set = (k) => (e) => setForm({ ...f, [k]: e.target.value })
  const text = [
    `Hi ${PROFILE.name.split(' ')[0]},${f.name ? ` this is ${f.name}.` : ''}`,
    f.kind ? `Project: ${f.kind}` : '',
    f.msg,
  ].filter(Boolean).join('\n')

  const copy = async (value, id) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(id)
      setTimeout(() => setCopied(''), 1800)
    } catch { setCopied('') }
  }

  return (
    <section className="band contact" id="contact">
      <Clip clip={4632} res={720} className="contact-bg" />
      <span className="contact-shade" />
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="status"><span className="dot" /> Booking new edits</p>
          <h2>You hit record. I’ll make them hit replay.</h2>
          <p className="typer" aria-live="off">
            <span className="typer-text">{typed}</span><span className="typer-caret" aria-hidden="true" />
          </p>
          <p className="contact-lede">Footage bhejo, baaki mujh pe chhodo. Pick whichever way you like to talk.</p>

          <div className="call-card" onPointerMove={spot}>
            <span className="call-icon">{LOGOS.phone}</span>
            <div className="call-body">
              <small>Call or WhatsApp</small>
              <a className="big-phone" href={telLink}>{PROFILE.phoneDisplay}</a>
            </div>
            <button type="button" className="btn btn-glass btn-sm" onClick={() => copy(PROFILE.phoneDisplay, 'phone')}>{copied === 'phone' ? 'Copied' : 'Copy'}</button>
          </div>

          <ul className="chan">
            {channels().map((c) => (
              <li key={c.id} className={`chan-card chan-${c.id}`} onPointerMove={spot}>
                <a className="chan-link" href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})}>
                  <span className="chan-logo">{LOGOS[c.id]}</span>
                  <span className="chan-text">
                    <strong>{c.name}</strong>
                    <span className="chan-handle">{c.handle}</span>
                    <em>{c.action}</em>
                  </span>
                  <svg className="chan-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                </a>
                {c.copy && (
                  <button type="button" className="chan-copy" onClick={() => copy(c.copy, c.id)} aria-label={`Copy ${c.name} address`}>
                    {copied === c.id ? 'Copied' : 'Copy'}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <form className="msg" onSubmit={(e) => e.preventDefault()}>
          <h3>Write your brief</h3>
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" value={f.name} onChange={set('name')} autoComplete="name" />
          <label htmlFor="c-kind">Type of video</label>
          <select id="c-kind" value={f.kind} onChange={set('kind')}>
            <option value="">Choose one</option>
            {ESTIMATOR.types.map((t) => <option key={t.id}>{t.label}</option>)}
            <option>Something else</option>
          </select>
          <label htmlFor="c-msg">About the project</label>
          <textarea id="c-msg" rows="4" value={f.msg} onChange={set('msg')} placeholder="Footage length, deadline, a reference video link…" />
          <div className="wa-preview" aria-live="polite">
            <p className="wa-head"><span className="wa-avatar">A</span><span><strong>{PROFILE.name}</strong><small>Preview of your message</small></span></p>
            <p className="wa-bubble">{text}<span className="wa-meta">now <i aria-hidden="true">✓✓</i></span></p>
          </div>
          <a className="btn btn-lime btn-wide" href={waLink(text)} target="_blank" rel="noopener">Send on WhatsApp</a>
          <p className="form-note">Opens WhatsApp with your message filled in, ready to send.</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-marquee" aria-hidden="true">
        <div className="foot-track">
          {[0, 1].map((k) => <span key={k}>{PROFILE.name}<i>✦</i>Video editor<i>✦</i></span>)}
        </div>
      </div>
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <a className="brand" href="#top"><span className="brand-mark">A</span>{PROFILE.name}</a>
          <p>Reels, YouTube, podcasts, wedding films, ads and music videos, edited with care for pacing, colour and sound.</p>
        </div>
        <nav className="foot-links" aria-label="Footer">
          <a href="#work">Work</a><a href="#reel">Showreel</a><a href="#services">Services</a><a href="#packages">Pricing</a><a href="#faq">FAQ</a>
        </nav>
        <div className="foot-contact">
          <a className="foot-phone" href={telLink}>{PROFILE.phoneDisplay}</a>
          <SocialIcons />
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a className="foot-top" href="#top">
          Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </a>
      </div>
    </footer>
  )
}

export function Fab() {
  return (
    <a className="fab" href={waLink('Hi Aneet, I have a video to edit.')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
        <path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1.2-1.1 1.8.9-.4 1.6c-3.5.3-7.4-3.6-7.1-7.1l1.6-.4.9 1.8z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
