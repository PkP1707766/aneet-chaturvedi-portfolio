import { useCallback, useEffect, useRef, useState } from 'react'
import { CATEGORIES, PROJECTS, SAMPLE_CONTENT, waLink } from '../data.js'
import { Clip, src } from './media.jsx'

const ratioClass = (r) => `r-${r.replace(':', 'x')}`

function Lightbox({ list, index, onClose, onNav }) {
  const p = list[index]
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose, onNav])

  let player
  if (p.youtube) player = <iframe src={`https://www.youtube-nocookie.com/embed/${p.youtube}?autoplay=1&rel=0`} title={p.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
  else if (p.vimeo) player = <iframe src={`https://player.vimeo.com/video/${p.vimeo}?autoplay=1`} title={p.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
  else player = <video key={p.id} src={src(p.full || p.clip, 720)} controls autoPlay muted loop playsInline />

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lb-panel" ref={ref} tabIndex={-1}>
        <div className={`lb-player ${ratioClass(p.ratio)}`}>{player}</div>
        <div className="lb-info">
          <p className="lb-cat">{p.cat}</p>
          <h3>{p.title}</h3>
          <dl>
            <div><dt>Client</dt><dd>{p.client}</dd></div>
            <div><dt>Length</dt><dd>{p.length}</dd></div>
            <div><dt>Format</dt><dd>{p.ratio}</dd></div>
          </dl>
          <h4>What I did</h4>
          <ul className="ticks">{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className="lb-tools">Edited in {p.tools.join(' and ')}</p>
          <a className="btn btn-lime" href={waLink(`Hi Aneet, I saw "${p.title}" on your site. I want something similar.`)} target="_blank" rel="noopener">Get a video like this</a>
          <div className="lb-nav">
            <button className="btn btn-glass btn-sm" onClick={() => onNav(-1)}>Previous</button>
            <button className="btn btn-glass btn-sm" onClick={() => onNav(1)}>Next</button>
          </div>
        </div>
        <button className="lb-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  )
}

export default function Work() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(-1)
  const list = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)
  const close = useCallback(() => setOpen(-1), [])
  const nav = useCallback((d) => setOpen((i) => (i + d + list.length) % list.length), [list.length])
  const count = (c) => (c === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length)

  return (
    <section className="band" id="work">
      <div className="wrap">
        <div className="sec-head sec-head-row">
          <div>
            <h2>Selected work</h2>
            <p>Short-form, long-form, weddings and brand films. Hover to preview, click to watch and see what went into the edit.</p>
          </div>
        </div>
        <div className="chips" role="tablist" aria-label="Filter projects">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-on' : ''}`} onClick={() => setCat(c)}>
              {c} <span>{count(c)}</span>
            </button>
          ))}
        </div>
        <div className="grid">
          {list.map((p, i) => (
            <button key={p.id} className={`card ${ratioClass(p.ratio)}`} onClick={() => setOpen(i)}>
              <span className="card-media">
                <Clip clip={p.clip} hover />
                <span className="card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5l11 6.5-11 6.5z" /></svg></span>
                <span className="card-bar" aria-hidden="true" />
                <span className="card-len tnum">{p.length}</span>
                <span className="card-ratio">{p.ratio}</span>
              </span>
              <span className="card-meta">
                <strong>{p.title}</strong>
                <span>{p.cat}</span>
              </span>
            </button>
          ))}
        </div>
        {SAMPLE_CONTENT && <p className="sample-note">Placeholder footage from Mixkit’s free stock library, shown until Aneet’s own projects are added.</p>}
      </div>
      {open > -1 && list[open] && <Lightbox list={list} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}
