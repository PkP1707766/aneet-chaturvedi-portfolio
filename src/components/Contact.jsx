import { useState } from 'react'
import { FAQ, PROFILE, waLink, telLink, ESTIMATOR } from '../data.js'
import { Clip } from './media.jsx'

export function Faq() {
  return (
    <section className="band" id="faq">
      <div className="wrap faq-grid">
        <div className="sec-head">
          <h2>Questions clients ask</h2>
          <p>Anything else, just ask on WhatsApp.</p>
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
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setForm({ ...f, [k]: e.target.value })
  const text = [
    `Hi ${PROFILE.name.split(' ')[0]},${f.name ? ` this is ${f.name}.` : ''}`,
    f.kind ? `Project: ${f.kind}` : '',
    f.msg,
  ].filter(Boolean).join('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phoneDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { setCopied(false) }
  }

  const s = PROFILE.socials
  return (
    <section className="band contact" id="contact">
      <Clip clip={4632} res={720} className="contact-bg" />
      <span className="contact-shade" />
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2>Footage ready? Let’s cut it.</h2>
          <p className="contact-lede">Footage bhejo, baaki mujh pe chhodo. Call or WhatsApp with what you shot and when you need it back.</p>
          <a className="big-phone" href={telLink}>{PROFILE.phoneDisplay}</a>
          <div className="cta-row">
            <a className="btn btn-lime" href={waLink(`Hi ${PROFILE.name.split(' ')[0]}, I have a video to edit.`)} target="_blank" rel="noopener">WhatsApp</a>
            <a className="btn btn-glass" href={telLink}>Call now</a>
            <button className="btn btn-glass" onClick={copy}>{copied ? 'Number copied' : 'Copy number'}</button>
          </div>
          {(s.instagram || s.youtube || s.email) && (
            <ul className="socials">
              {s.instagram && <li><a href={s.instagram} target="_blank" rel="noopener">Instagram</a></li>}
              {s.youtube && <li><a href={s.youtube} target="_blank" rel="noopener">YouTube</a></li>}
              {s.email && <li><a href={`mailto:${s.email}`}>{s.email}</a></li>}
            </ul>
          )}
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
      <div className="wrap foot-inner">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a href={telLink}>{PROFILE.phoneDisplay}</a>
        <a href="#top">Back to top</a>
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
