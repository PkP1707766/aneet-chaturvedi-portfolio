// ─────────────────────────────────────────────────────────────
//  Saari website ka content yahin se badlo. Code chhune ki zarurat nahi.
// ─────────────────────────────────────────────────────────────

// Abhi videos Mixkit (free stock footage, commercial use allowed) se aa rahe hain.
// Aneet ka apna kaam lagane ke baad isse `false` kar do: "placeholder footage" wali line hat jayegi.
export const SAMPLE_CONTENT = true

export const PROFILE = {
  name: 'Aneet Chaturvedi',
  first: 'Aneet',
  role: 'Video editor',
  phoneDisplay: '+91 77730 45546',
  phone: '917773045546', // country code ke saath, bina + ke (WhatsApp ke liye)
  available: true,
  availabilityText: 'Taking new projects',
  // Social handles (khali chhodo to wo card / icon nahi dikhega)
  socials: {
    instagram: 'ak_chaturvedi_47',
    x: 'AKChaturve63229',
    email: 'akchaturved647@gmail.com',
    youtube: '', // poora channel URL
  },
}

export const waLink = (text = '') =>
  `https://wa.me/${PROFILE.phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`
export const telLink = `tel:+${PROFILE.phone}`

// Mixkit clip helper. Apni video ke liye seedha URL ya '/videos/file.mp4' likh do.
// Claude share-link build (VITE_LOCAL_VIDEOS=1): videos site ke saath ./videos/ folder me bundle hote hain.
const LOCAL = import.meta.env.VITE_LOCAL_VIDEOS === '1'
const HD = new Set([40590, 14088, 2956, 4332, 43161, 51757]) // in clips ka 720p bhi bundle hota hai
export const mk = (id, res = 360) =>
  LOCAL
    ? `./videos/${id}-${res >= 720 && HD.has(id) ? 720 : 360}.mp4`
    : `https://assets.mixkit.co/videos/${id}/${id}-${res}.mp4`

// Hero background montage + showreel timeline
export const REEL = [
  { id: 40590, word: 'Wedding films', label: 'Wedding' },
  { id: 14088, word: 'Music videos', label: 'Concert' },
  { id: 2956, word: 'Podcasts', label: 'Podcast' },
  { id: 4332, word: 'Cinematic films', label: 'City night' },
  { id: 43161, word: 'Travel vlogs', label: 'Travel' },
  { id: 51757, word: 'Brand ads', label: 'Brand ad' },
]

export const CATEGORIES = ['Reels & Shorts', 'YouTube & podcasts', 'Weddings', 'Music videos', 'Ads & brands', 'Cinematic']

// Har project: preview = chhoti file (card me chalti hai), full = badi file (popup me).
// YouTube ke liye: youtube: 'VIDEO_ID'  |  Vimeo: vimeo: 'ID'
export const PROJECTS = [
  { id: 'wedding-highlight', title: 'Garden wedding highlight film', cat: 'Weddings', ratio: '16:9', length: '4:12',
    client: 'Wedding, 3 cameras', clip: 40590,
    did: ['Multicam sync', 'Story built around the vows', 'Skin-tone colour match', 'Song edit and mix'], tools: ['Premiere Pro', 'DaVinci Resolve'] },
  { id: 'bridal-teaser', title: 'Bridal portrait teaser', cat: 'Weddings', ratio: '9:16', length: '0:45',
    client: 'Wedding, Instagram teaser', clip: 40591,
    did: ['Slow-motion selects', 'Soft pastel grade', 'Vertical reframe', 'Same-week delivery'], tools: ['Premiere Pro', 'DaVinci Resolve'] },
  { id: 'podcast-episode', title: 'Studio podcast, full episode', cat: 'YouTube & podcasts', ratio: '16:9', length: '58:20',
    client: 'Business podcast', clip: 2956,
    did: ['Multicam switching', 'Dialogue clean-up', 'Lower thirds and chapters', 'Thumbnail'], tools: ['Premiere Pro', 'Audition'] },
  { id: 'podcast-clips', title: 'Podcast clips pack, 10 shorts', cat: 'Reels & Shorts', ratio: '9:16', length: '0:50',
    client: 'Two-host podcast', clip: 2950,
    did: ['Picked the strongest moments', 'Speaker reframing to 9:16', 'Word-by-word captions', 'Hook in the first second'], tools: ['Premiere Pro', 'After Effects'] },
  { id: 'music-video', title: 'Live band music video', cat: 'Music videos', ratio: '16:9', length: '3:36',
    client: 'Independent band', clip: 14088,
    did: ['Cuts on the snare', 'Crowd and stage intercut', 'Neon stage grade', 'Light-leak transitions'], tools: ['Premiere Pro', 'DaVinci Resolve'] },
  { id: 'aftermovie', title: 'Festival aftermovie reel', cat: 'Reels & Shorts', ratio: '9:16', length: '0:30',
    client: 'Event organiser', clip: 48510,
    did: ['Beat-synced speed ramps', 'Punchy colour', 'Text animations', 'Cut-downs for Stories'], tools: ['After Effects', 'Premiere Pro'] },
  { id: 'cafe-reel', title: 'Café coffee reel', cat: 'Ads & brands', ratio: '9:16', length: '0:20',
    client: 'Café, launch week', clip: 43935,
    did: ['Macro product shots', 'Warm moody grade', 'ASMR sound design', 'Offer end-card'], tools: ['Premiere Pro', 'After Effects'] },
  { id: 'travel-vlog', title: 'Mountain road-trip vlog', cat: 'YouTube & podcasts', ratio: '16:9', length: '18:05',
    client: 'Travel creator', clip: 43161,
    did: ['Day-by-day structure', 'Drone and GoPro matched', 'Map animations', 'Ambient sound'], tools: ['DaVinci Resolve', 'After Effects'] },
  { id: 'dance-reel', title: 'Street dance reel', cat: 'Reels & Shorts', ratio: '9:16', length: '0:35',
    client: 'Dance crew', clip: 40356,
    did: ['Every cut on the beat', 'Teal street grade', 'Flash transitions', 'Trending-audio sync'], tools: ['CapCut', 'Premiere Pro'] },
  { id: 'brand-ad', title: 'Sportswear brand spot', cat: 'Ads & brands', ratio: '16:9', length: '0:30',
    client: 'D2C apparel brand', clip: 51757,
    did: ['Silhouette storyboard', 'Kinetic typography', '15 s and 30 s versions', 'Sound design'], tools: ['After Effects', 'Premiere Pro'] },
  { id: 'city-film', title: 'Rainy city, cinematic short', cat: 'Cinematic', ratio: '16:9', length: '2:10',
    client: 'Personal project', clip: 4332,
    did: ['Anamorphic letterbox', 'Blade-runner style grade', 'Rain and traffic sound design', 'Slow pacing'], tools: ['DaVinci Resolve'] },
  { id: 'night-drive', title: 'Night drive, vertical edit', cat: 'Cinematic', ratio: '9:16', length: '0:40',
    client: 'Automotive creator', clip: 34562,
    did: ['Native vertical framing', 'Light trails', 'Bass-heavy music edit', 'Loopable ending'], tools: ['Premiere Pro', 'DaVinci Resolve'] },
]

export const SERVICES = [
  { name: 'Reels & Shorts', time: '24–48 hours', clip: 40356,
    text: 'A hook in the first second, captions people read with the sound off, and cuts on the beat. 9:16 for Instagram, Shorts and Moj.' },
  { name: 'YouTube & podcasts', time: '2–4 days', clip: 2950,
    text: 'Long-form edits paced to hold viewers: multicam podcasts, jump cuts, B-roll, zooms, lower thirds, chapters and thumbnails.' },
  { name: 'Wedding films', time: '7–14 days', clip: 40591,
    text: 'Teaser, highlight film and full ceremony from multi-camera footage, colour-matched, with songs placed on the emotional moments.' },
  { name: 'Ads & brand films', time: '3–5 days', clip: 51757,
    text: 'Product and brand videos that say the offer clearly in 15, 30 or 60 seconds, with motion graphics and cut-downs for every platform.' },
  { name: 'Music videos', time: '4–7 days', clip: 47568,
    text: 'Performance and story cuts timed to the track, with stylised grades and transitions that follow the rhythm.' },
  { name: 'Colour & sound', time: '1–3 days', clip: 4998,
    text: 'Log footage graded to a cinematic look, skin tones fixed, audio cleaned, levelled and mixed for phones and TVs.' },
]

// Toolkit section: har software kis kaam me aata hai. icon: pr | ae | resolve | au | ps | capcut
export const TOOLS = [
  { name: 'Premiere Pro', icon: 'pr', use: 'The main edit: story, multicam, pacing and captions.' },
  { name: 'After Effects', icon: 'ae', use: 'Motion graphics, kinetic titles, tracking and clean-up VFX.' },
  { name: 'DaVinci Resolve', icon: 'resolve', use: 'Colour grading: log conversion, skin tones and cinematic looks.' },
  { name: 'Audition', icon: 'au', use: 'Dialogue clean-up, noise removal, music ducking and the final mix.' },
  { name: 'Photoshop', icon: 'ps', use: 'Thumbnails, posters and frame-by-frame touch-ups.' },
  { name: 'CapCut', icon: 'capcut', use: 'Fast vertical edits with trending effects and auto-captions.' },
]

export const PROMISES = [
  { icon: 'chat', t: 'Updates on WhatsApp', d: 'Previews and changes happen in one chat, no long email threads.' },
  { icon: 'frames', t: 'Every format', d: '16:9, 9:16 and 1:1 exports in 1080p or 4K, ready for each platform.' },
  { icon: 'loop', t: 'Fixed revisions', d: 'You know upfront how many rounds of changes are included.' },
  { icon: 'bolt', t: 'Rush delivery', d: '24 or 48-hour turnaround when your launch can’t wait.' },
]

// Apne rates yahan set karo (₹)
export const PACKAGES = [
  { name: 'Basic', price: 1499, for: 'One reel or short, up to 60 seconds', delivery: '2-day delivery', revisions: '1 revision',
    features: ['Cuts, trims and pacing', 'Captions', 'Royalty-free music', 'Colour correction'] },
  { name: 'Standard', price: 3999, featured: true, for: 'YouTube video or podcast, up to 10 minutes', delivery: '4-day delivery', revisions: '3 revisions',
    features: ['Everything in Basic', 'B-roll, zooms and lower thirds', 'Audio clean-up', 'Thumbnail design'] },
  { name: 'Premium', price: 9999, for: 'Wedding highlight, ad or music video', delivery: '7-day delivery', revisions: '5 revisions',
    features: ['Everything in Standard', 'Cinematic colour grade', 'Sound design and mix', 'Custom motion graphics', '3 vertical cut-downs'] },
]

// Price calculator: price = (base + perMin × minutes) × deadline + add-ons
export const ESTIMATOR = {
  types: [
    { id: 'reel', label: 'Reel / Short', base: 900, perMin: 700 },
    { id: 'yt', label: 'YouTube video', base: 1200, perMin: 260 },
    { id: 'pod', label: 'Podcast', base: 1500, perMin: 120 },
    { id: 'wedding', label: 'Wedding film', base: 6000, perMin: 320 },
    { id: 'ad', label: 'Ad / brand film', base: 3000, perMin: 1600 },
    { id: 'music', label: 'Music video', base: 4000, perMin: 900 },
  ],
  lengths: [0.25, 0.5, 1, 2, 3, 5, 8, 10, 15, 20, 30, 45, 60],
  deadlines: [
    { id: 'std', label: 'Standard', mult: 1 },
    { id: 'fast', label: 'In 48 hours', mult: 1.35 },
    { id: 'rush', label: 'In 24 hours', mult: 1.7 },
  ],
  addons: [
    { id: 'subs', label: 'Subtitles', price: 400 },
    { id: 'grade', label: 'Colour grading', price: 1000 },
    { id: 'motion', label: 'Motion graphics', price: 1500 },
    { id: 'sound', label: 'Sound design', price: 800 },
    { id: 'thumb', label: 'Thumbnail', price: 500 },
    { id: 'cutdown', label: 'Extra 9:16 cut-down', price: 600 },
  ],
}

export const PROCESS = [
  { step: 'Brief', days: 1, text: 'You share footage links (Google Drive, WeTransfer) and a few reference videos. We agree on length, style and deadline.' },
  { step: 'First cut', days: 2, text: 'I build the story: selects, structure, pacing and music. You get a watermarked preview link.' },
  { step: 'Your notes', days: 1, text: 'Send changes with timestamps on WhatsApp. I apply them.' },
  { step: 'Colour & sound', days: 1, text: 'Final grade, clean dialogue, music levels, titles and captions.' },
  { step: 'Delivery', days: 0.5, text: 'Exports in every size you need: 16:9, 9:16 or 1:1, in 1080p or 4K.' },
]

export const FAQ = [
  { q: 'How do I send my footage?', a: 'Upload it to Google Drive, Dropbox or WeTransfer and share the link on WhatsApp. For large wedding shoots, a hard drive by courier works too.' },
  { q: 'How long does an edit take?', a: 'Reels usually take 1–2 days, YouTube videos 2–4 days and wedding films 1–2 weeks. Rush delivery in 24 or 48 hours is available when the schedule allows.' },
  { q: 'How many revisions do I get?', a: 'It depends on the package: 1 in Basic, 3 in Standard and 5 in Premium. Small fixes like a typo in a caption are always free.' },
  { q: 'Which formats do you deliver?', a: 'MP4 (H.264 or H.265) in 16:9, 9:16 or 1:1, in 1080p or 4K. Project files can be shared on request.' },
  { q: 'Do you add music?', a: 'Yes. I use royalty-free tracks that are safe for YouTube and Instagram, or the song you provide.' },
  { q: 'How does payment work?', a: 'Half in advance to start and the rest before the final, unwatermarked export. UPI and bank transfer both work.' },
]
