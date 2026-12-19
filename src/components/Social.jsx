import { PROFILE, waLink, telLink } from '../data.js'

// Brand marks drawn as inline SVG
export const LOGOS = {
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.15-1.35A9.93 9.93 0 1 0 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.23 8.23 0 1 1 6.93 3.82z" />
      <path fill="currentColor" d="M16.56 13.98c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.74 6.74 0 0 1-3.37-2.95c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.78 2.78 0 0 0-.87 2.07 4.83 4.83 0 0 0 1.01 2.56 11.05 11.05 0 0 0 4.24 3.74c1.57.68 2.19.74 2.98.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M18.9 2.2h3.4l-7.4 8.45L23.6 21.8h-6.8l-5.33-6.97-6.1 6.97H2l7.9-9.03L1.6 2.2h6.97l4.82 6.37zm-1.2 17.6h1.88L7.43 4.1H5.41z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" strokeLinecap="round" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 3.5h3.2l1.6 4.2-2.2 1.5a11.5 11.5 0 0 0 7.2 7.2l1.5-2.2 4.2 1.6V19a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 3 5.6a2 2 0 0 1 2-2.1z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.4 3.1z" />
    </svg>
  ),
}

// Every way to reach Aneet, built from PROFILE (empty handles are skipped)
export function channels() {
  const s = PROFILE.socials || {}
  const first = PROFILE.name.split(' ')[0]
  return [
    { id: 'whatsapp', name: 'WhatsApp', handle: PROFILE.phoneDisplay, action: 'Start a chat', href: waLink(`Hi ${first}, I have a video to edit.`), ext: true },
    s.instagram && { id: 'instagram', name: 'Instagram', handle: `@${s.instagram}`, action: 'See the latest reels', href: `https://instagram.com/${s.instagram}`, ext: true },
    s.x && { id: 'x', name: 'X (Twitter)', handle: `@${s.x}`, action: 'Follow along', href: `https://x.com/${s.x}`, ext: true },
    s.email && { id: 'email', name: 'Email', handle: s.email, action: 'Send footage links', href: `mailto:${s.email}?subject=${encodeURIComponent('Video edit enquiry')}`, copy: s.email },
    s.youtube && { id: 'youtube', name: 'YouTube', handle: 'Channel', action: 'Watch long-form work', href: s.youtube, ext: true },
  ].filter(Boolean)
}

export function SocialIcons({ className = '' }) {
  return (
    <ul className={`soc-icons ${className}`}>
      {channels().map((c) => (
        <li key={c.id}>
          <a className={`soc-i soc-${c.id}`} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})} aria-label={`${c.name}: ${c.handle}`}>
            {LOGOS[c.id]}
          </a>
        </li>
      ))}
      <li><a className="soc-i soc-phone" href={telLink} aria-label={`Call ${PROFILE.phoneDisplay}`}>{LOGOS.phone}</a></li>
    </ul>
  )
}

const SHORT = { x: 'X', email: 'Email' }

// Footer dock: brand-coloured app tiles that magnify like a desktop dock
export function SocialDock() {
  const items = [...channels(), { id: 'phone', name: 'Call', handle: PROFILE.phoneDisplay, href: telLink }]
  return (
    <ul className="dock" aria-label="Social links">
      {items.map((c) => (
        <li key={c.id} className="dock-li">
          <a className={`dock-i dock-${c.id}`} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})} aria-label={`${c.name}: ${c.handle}`}>
            <span className="dock-tip" aria-hidden="true">{c.handle}</span>
            <span className="dock-tile" aria-hidden="true">{LOGOS[c.id]}</span>
            <span className="dock-name" aria-hidden="true">{SHORT[c.id] || c.name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
