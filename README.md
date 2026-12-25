# Situ Kumar — Portfolio Series

Personal developer portfolio for **Situ Kumar** — Full-Stack Developer, B.Tech ECE student (GEC West Champaran, Bihar Engineering University, Expected 2029), and AI learner.

Styled as a smooth, cinematic streaming-series experience where sections play like episodes and real builds are showcased as Originals.

## Features
- **Fast Opening Sequence & Viewer Profiles** (`Situ`, `Recruiter`, `Developer`, `Creative`) that dynamically reorder which sections play first.
- **Play Intro Highlight Reel** — lazy-loaded full-screen trailer with keyboard shortcuts (`Space`, `←`, `→`, `Esc`) and mobile tap zones.
- **Originals Project Showcase** — StayFinder (live full-stack rental platform with hover screenshot cycling), Tic-Tac-Toe (live on GitHub Pages), and MERN Chat App (completed, deployment next) with a full-screen detail modal.
- **Skills & Stack** — Genre cards showing where each of the 16 skills is used, plus a toggleable **interactive 3D orbital skill map** (React Three Fiber).
- **Integrated Resume Viewer & Download** — ATS-friendly single-page PDF (`public/Situ_Kumar_Resume.pdf`) viewable inside a modal or downloadable directly.
- **Performance & Accessibility** — Normal system cursor, lightweight compositor animations, lazy-loaded overlays, responsive mobile menu, and `prefers-reduced-motion` support.

## Tech Stack
- **React 18** + **Vite 6**
- **Framer Motion** (animations & modal transitions)
- **Three.js / React Three Fiber / Drei** (interactive 3D orbital skill map)
- **Lucide React** (icons)
- Custom modular CSS (`src/series.css`)

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

Deploy the built `dist/` folder directly to **Vercel**, **Netlify**, or **GitHub Pages**.

## Contact
- Email: `situkumaryadav638@gmail.com`
- GitHub: [github.com/situyadav01](https://github.com/situyadav01)
- LinkedIn: [linkedin.com/in/situ-kumar-064770385](https://www.linkedin.com/in/situ-kumar-064770385/)
