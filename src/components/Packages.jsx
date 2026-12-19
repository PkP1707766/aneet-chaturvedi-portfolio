import { useEffect, useRef, useState } from 'react'
import { ESTIMATOR, PACKAGES, waLink } from '../data.js'
import { reduceMotion, spot } from './media.jsx'

// Number that rolls to its new value
function Roll({ value, format }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    if (reduceMotion()) { setShown(value); from.current = value; return }
    const a = from.current, t0 = performance.now()
    let raf
    const step = (now) => {
      const k = Math.min((now - t0) / 450, 1), e = 1 - (1 - k) ** 3
      const v = a + (value - a) * e
      setShown(v); from.current = v
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <span className="tnum">{format(shown)}</span>
}

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const round = (n) => Math.round(n / 100) * 100
const fmtLen = (m) => (m < 1 ? `${Math.round(m * 60)} seconds` : `${m} minute${m === 1 ? '' : 's'}`)

export const DEFAULT_QUOTE = { type: 'yt', len: 6, deadline: 'std', addons: ['subs'] }

export default function Packages({ quote, setQuote }) {
  const q = { ...DEFAULT_QUOTE, ...quote }
  const type = ESTIMATOR.types.find((t) => t.id === q.type) || ESTIMATOR.types[0]
  const dl = ESTIMATOR.deadlines.find((d) => d.id === q.deadline) || ESTIMATOR.deadlines[0]
  const minutes = ESTIMATOR.lengths[q.len] ?? 1
  const chosen = ESTIMATOR.addons.filter((a) => q.addons.includes(a.id))
  const price = (type.base + type.perMin * minutes) * dl.mult + chosen.reduce((s, a) => s + a.price, 0)
  const low = round(price * 0.9)
  const high = round(price * 1.15)

  const set = (patch) => setQuote({ ...q, ...patch })
  const toggle = (id) => set({ addons: q.addons.includes(id) ? q.addons.filter((a) => a !== id) : [...q.addons, id] })

  const brief = [
    'Hi Aneet, I need a video edited.',
    `Type: ${type.label}`,
    `Final length: about ${fmtLen(minutes)}`,
    `Deadline: ${dl.label}`,
    chosen.length ? `Add-ons: ${chosen.map((a) => a.label).join(', ')}` : '',
    `Estimate on your site: ${inr(low)}–${inr(high)}`,
  ].filter(Boolean).join('\n')

  return (
    <section className="band" id="packages">
      <div className="wrap">
        <div className="sec-head">
          <h2>Packages</h2>
          <p>Fixed prices for the most common jobs. Bigger or unusual projects get a custom quote.</p>
        </div>
        <div className="pkgs">
          {PACKAGES.map((p) => (
            <article key={p.name} className={`pkg ${p.featured ? 'is-featured' : ''}`} onPointerMove={spot}>
              {p.featured && <span className="pkg-flag">Most booked</span>}
              <h3>{p.name}</h3>
              <p className="pkg-for">{p.for}</p>
              <p className="pkg-price"><small>from</small> {inr(p.price)}</p>
              <p className="pkg-terms">{p.delivery}, {p.revisions}</p>
              <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={`btn ${p.featured ? 'btn-lime' : 'btn-glass'}`} href={waLink(`Hi Aneet, I'm interested in the ${p.name} package (${p.for}).`)} target="_blank" rel="noopener">
                Book {p.name}
              </a>
            </article>
          ))}
        </div>

        <div className="est" id="quote">
          <div className="est-form">
            <h3>Work out your price</h3>
            <fieldset>
              <legend>Video type</legend>
              <div className="chips">
                {ESTIMATOR.types.map((t) => (
                  <button key={t.id} type="button" className={`chip ${q.type === t.id ? 'is-on' : ''}`} aria-pressed={q.type === t.id} onClick={() => set({ type: t.id })}>{t.label}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Final video length: <strong>{fmtLen(minutes)}</strong></legend>
              <input
                id="est-len" type="range" min="0" max={ESTIMATOR.lengths.length - 1} step="1" value={q.len}
                onChange={(e) => set({ len: +e.target.value })}
                aria-valuetext={fmtLen(minutes)}
              />
              <div className="range-ends"><span>15 s</span><span>60 min</span></div>
            </fieldset>
            <fieldset>
              <legend>Deadline</legend>
              <div className="chips">
                {ESTIMATOR.deadlines.map((d) => (
                  <button key={d.id} type="button" className={`chip ${q.deadline === d.id ? 'is-on' : ''}`} aria-pressed={q.deadline === d.id} onClick={() => set({ deadline: d.id })}>{d.label}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Add-ons</legend>
              <div className="checks">
                {ESTIMATOR.addons.map((a) => (
                  <label key={a.id} className="check">
                    <input type="checkbox" checked={q.addons.includes(a.id)} onChange={() => toggle(a.id)} />
                    <span>{a.label}</span>
                    <em>+{inr(a.price)}</em>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <aside className="est-out">
            <span className="sr-only" aria-live="polite">Estimated price {inr(low)} to {inr(high)}</span>
            <p>Estimated price</p>
            <p className="est-price"><Roll value={low} format={inr} /><span>to</span><Roll value={high} format={inr} /></p>
            <p className="est-note">The final price depends on how much raw footage there is. Send the brief and you’ll get an exact quote.</p>
            <a className="btn btn-lime btn-wide" href={waLink(brief)} target="_blank" rel="noopener">Send this brief on WhatsApp</a>
          </aside>
        </div>
      </div>
    </section>
  )
}
