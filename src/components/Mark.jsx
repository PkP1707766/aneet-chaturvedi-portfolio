// Aneet's monogram: an "A" whose crossbar is a play button, with a REC light.
export const A_PATH = 'M20 6 34 34h-5.8L20 17.4 11.8 34H6z'
export const PLAY_PATH = 'M17.3 24.6 23.9 28.4l-6.6 3.8z'

export function Glyph({ rec = true }) {
  return (
    <svg className="glyph" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path className="g-a" d={A_PATH} />
      <path className="g-play" d={PLAY_PATH} />
      {rec && <circle className="g-rec" cx="32.6" cy="8" r="2.7" />}
    </svg>
  )
}

export default function BrandMark() {
  return <span className="brand-mark"><Glyph /></span>
}
