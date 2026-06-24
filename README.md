# Elias Brendon — Portfolio Site

A React + Vite portfolio for Elias Brendon Kufakunesu, Robotics & Mechatronics Engineer. Dark modern theme, Framer Motion scroll animations, a lightweight Three.js hero, and project detail pages built from real project assets.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion · React Router v6 · lucide-react · @react-three/fiber / drei

## 1. Running the project

```bash
npm install
npm run dev      # starts the dev server (http://localhost:5173 by default)
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

## 2. Where to add/replace images

Real assets already live in `public/assets/` and `public/resume/`, copied from `Projects/` and `Assets/` by `scripts/copy-assets.ps1`. To swap an image:

- Drop the new file into `public/assets/projects/<slug>/` (or `public/assets/profile/`, `public/assets/hobbies/`), keeping the same filename used in the data file — or update the path in `src/data/projects.js` / `src/data/hobbies.js` to match a new filename.
- Re-run `./scripts/copy-assets.ps1` any time you want to re-sync from the original `Projects/`/`Assets/` source folders instead of editing `public/` directly.
- If an image is genuinely missing, leave the `coverImage`/`media.src` field unset (or `null`) — `PlaceholderImage.jsx` renders a gradient card with initials automatically.

**Note:** three source videos (`Assets/Drone.MOV`, `Assets/bikeRide.MP4`, and the Shell Eco-Marathon `presentation.mp4`) were intentionally **not** copied into `public/` — they're hundreds of MB and would bloat the site and the git repo. The Drone and Bike Riding hobby cards currently show placeholder graphics; add a compressed video or a still photo at `public/assets/hobbies/drone.mp4` / `bike-riding.mp4` (or `.jpg`) and update `src/data/hobbies.js` to use real media once you have a smaller file.

## 3. Where to edit project information

All project content (title, hook, Problem/Solution/My Role/Key Features/Tools/Skills/Challenges/Result, gallery, links) lives in **`src/data/projects.js`** — one object per project. Edit the fields directly; there's no separate markdown/CMS layer. `featured: true` controls whether a project shows on the homepage (currently 6) vs. only on the `/projects` page (currently 3 more).

Skills are in `src/data/skills.js`, hobbies in `src/data/hobbies.js`.

## 4. Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, "Add New Project" → import the repo. Vercel auto-detects Vite (`npm run build`, output directory `dist`) — no config needed.
3. Deploy. Every push to your default branch redeploys automatically.

(Or via CLI: `npm i -g vercel`, then `vercel` from the project root.)

## 5. Replacing the resume

Swap `public/resume/Elias-Brendon-Kufakunesu-Resume.pdf` for a new PDF with the same filename, or update the path in `src/components/Hero.jsx` and `src/components/Resume.jsx` (both link to `/resume/Elias-Brendon-Kufakunesu-Resume.pdf`) if you rename the file.
