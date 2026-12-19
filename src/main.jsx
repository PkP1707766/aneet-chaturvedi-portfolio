import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

let root
const start = (data = {}) => {
  root ??= createRoot(document.getElementById('root'))
  root.render(<App initial={data || {}} />)
}

// claude.hot keeps typed form values when the hosted preview reloads; harmless elsewhere.
const hot = window.claude?.hot
hot?.ready ? hot.ready(start) : start(hot?.data ?? {})
