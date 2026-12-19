# Aneet Chaturvedi — Video Editor Portfolio (React + Vite)

Dark cinematic portfolio: full-screen video montage, showreel timeline, colour-grade slider, packages, price calculator and WhatsApp contact.

## Chalana (run)
```bash
npm install
npm run dev      # local preview: http://localhost:5173
npm run build    # final website "dist/" folder me banegi
```

## Vercel pe deploy
1. vercel.com/new kholo → is GitHub repo pe **Import** dabao
2. Framework **Vite** apne aap select hoga (build `npm run build`, output `dist`) → **Deploy**
3. Iske baad har push pe site apne aap update ho jayegi

## Content kaise badlein
Sab kuch **`src/data.js`** me hai:
- **PROFILE** – naam, phone, Instagram / YouTube / email links (khali chhodo to link nahi dikhega)
- **REEL** – hero montage aur showreel ke clips
- **PROJECTS** – har project me `clip`:
  - Mixkit ID (number), ya apni video ka URL / `'/videos/file.mp4'` (file `public/videos/` me daalo)
  - YouTube ke liye `youtube: 'VIDEO_ID'`, Vimeo ke liye `vimeo: 'ID'`
- **SAMPLE_CONTENT** – asli videos lagane ke baad `false` kar do ("placeholder footage" wali line hat jayegi)
- **PACKAGES** aur **ESTIMATOR** – apne rates (₹) yahan set karo
- **SERVICES, TOOLS, PROMISES, PROCESS, FAQ** – text badal sakte ho

Abhi ke videos Mixkit ke free stock clips hain (commercial use allowed), placeholder ke taur pe.

## claude.ai share build
`VITE_LOCAL_VIDEOS=1 npx vite build --outDir share-build` — videos `./videos/{id}-360.mp4` / `-720.mp4` se load hote hain (claude.ai bahar ke videos block karta hai), to clips `share-build/videos/` me copy karne padte hain.
