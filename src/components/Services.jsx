import { SERVICES, TOOLS, PROCESS, PROMISES, PROFILE, waLink } from '../data.js'
import { Clip } from './media.jsx'

export function Marquee() {
  const items = ['Reels & Shorts', 'Wedding films', 'Podcasts', 'YouTube videos', 'Music videos', 'Brand ads', 'Colour grading', 'Sound design', 'Motion graphics']
  const row = items.map((t) => <span key={t}>{t}<i aria-hidden="true">✦</i></span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{row}{row}</div>
    </div>
  )
}

export function About() {
  return (
    <section className="band about" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <Clip clip={34403} res={720} className="about-clip" />
          <span className="about-badge">Behind the edit</span>
        </div>
        <div className="about-copy">
          <h2>Hi, I’m {PROFILE.first}. I turn raw footage into videos people finish.</h2>
          <p>
            I edit for creators, couples, podcasters and brands. You send the footage and the idea;
            I handle the story, pacing, colour, sound and captions, and deliver every size you need to post.
          </p>
          <ul className="promises">
            {PROMISES.map((p) => <li key={p.t}><strong>{p.t}</strong><span>{p.d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <div className="sec-head">
          <h2>What I edit</h2>
          <p>Every edit includes pacing, music, colour correction and a clean audio mix. Turnaround is typical for one video.</p>
        </div>
        <ul className="svc">
          {SERVICES.map((s) => (
            <li key={s.name} className="svc-card">
              <Clip clip={s.clip} hover className="svc-bg" />
              <span className="svc-shade" />
              <div className="svc-body">
                <span className="svc-time">{s.time}</span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <a href={waLink(`Hi Aneet, I need help with ${s.name.toLowerCase()}.`)} target="_blank" rel="noopener" className="svc-link">Ask about {s.name.toLowerCase()}</a>
              </div>
            </li>
          ))}
        </ul>
        <div className="tools">
          <p>Software I work in</p>
          <ul>{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  const total = PROCESS.reduce((a, s) => a + s.days, 0)
  let at = 0
  const rows = PROCESS.map((s) => { const r = { ...s, start: at }; at += s.days; return r })
  const dayLabel = (d) => (d < 1 ? 'Half a day' : `${d} day${d === 1 ? '' : 's'}`)
  return (
    <section className="band" id="process">
      <div className="wrap">
        <div className="sec-head">
          <h2>How a project runs</h2>
          <p>A typical YouTube edit from brief to delivery, laid out like a timeline: about {Math.ceil(total)} working days.</p>
        </div>
        <ol className="steps">
          {rows.map((s, i) => (
            <li key={s.step}>
              <h3><span>{i + 1}</span>{s.step}</h3>
              <div className="step-track">
                <div className="step-bar" style={{ left: `${(s.start / total) * 100}%`, width: `${(s.days / total) * 100}%` }}>{dayLabel(s.days)}</div>
              </div>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
