import { useEffect, useRef, useState } from 'react'
import { mk } from '../data.js'

export const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
export const src = (clip, res) => (typeof clip === 'number' ? mk(clip, res) : clip)

export function useInView(ref, margin = '200px') {
  const [v, setV] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margin])
  return v
}

// Muted looping clip that loads only near the viewport and plays only while visible.
// `hover`: on fine pointers, play only while hovered (shows the first frame otherwise).
export function Clip({ clip, res = 360, className = '', hover = false, active = true, filter }) {
  const box = useRef(null)
  const vid = useRef(null)
  const near = useInView(box, '400px')
  const seen = useInView(box, '0px')
  const [hovered, setHovered] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const fine = useRef(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches)

  useEffect(() => {
    const v = vid.current
    if (!v || !loaded) return
    const want = active && seen && !reduceMotion() && (!hover || !fine.current || hovered)
    if (want) v.play().catch(() => {})
    else v.pause()
  }, [active, seen, hovered, hover, loaded])

  return (
    <span
      ref={box}
      className={`clip-media ${loaded ? 'is-loaded' : ''} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {(near || loaded) && (
        <video
          ref={vid}
          src={`${src(clip, res)}#t=0.5`}
          muted
          loop
          playsInline
          preload="metadata"
          style={filter ? { filter } : undefined}
          onLoadedData={() => setLoaded(true)}
        />
      )}
    </span>
  )
}

// Pointer spotlight: sets --mx / --my on the element (mouse only)
export function spot(e) {
  if (e.pointerType !== 'mouse') return
  const c = e.currentTarget, r = c.getBoundingClientRect()
  c.style.setProperty('--mx', `${e.clientX - r.left}px`)
  c.style.setProperty('--my', `${e.clientY - r.top}px`)
}
