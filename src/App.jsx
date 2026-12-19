import { useCallback, useEffect, useRef, useState } from 'react'
import Nav, { Cursor } from './components/Nav.jsx'
import Hero, { Loader } from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Reel from './components/Reel.jsx'
import Grade from './components/Grade.jsx'
import Toolkit from './components/Toolkit.jsx'
import { Marquee, About, Services, Process } from './components/Services.jsx'
import Packages, { DEFAULT_QUOTE } from './components/Packages.jsx'
import { Faq, Contact, Footer, Fab, DEFAULT_FORM } from './components/Contact.jsx'

export default function App({ initial = {} }) {
  const [quote, setQuote] = useState({ ...DEFAULT_QUOTE, ...initial.quote })
  const [form, setForm] = useState({ ...DEFAULT_FORM, ...initial.form })
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  const state = useRef({ quote, form })
  state.current = { quote, form }
  useEffect(() => { window.claude?.hot?.snapshot?.(() => state.current) }, [])

  return (
    <>
      {!ready && <Loader onDone={done} />}
      <a className="skip" href="#work">Skip to work</a>
      <Nav />
      <Hero ready={ready} />
      <Marquee />
      <main>
        <About />
        <Work />
        <Reel />
        <Grade />
        <Services />
        <Toolkit />
        <Packages quote={quote} setQuote={setQuote} />
        <Process />
        <Faq />
        <Contact form={form} setForm={setForm} />
      </main>
      <Footer />
      <Fab />
      <Cursor />
    </>
  )
}
