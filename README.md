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

## 6. Making manual design changes

### Colours
Open `tailwind.config.js` → `theme.extend.colors`. The palette uses semantic tokens:
- `base` — page background
- `surface` — card / section background
- `accent` / `accent-deep` / `accent-glow` — red highlight tones
- `ink` / `ink-muted` — primary and secondary text

Change a hex value and save — Vite hot-reloads instantly.

### Fonts
Fonts are declared in two places. Change both together:
1. `tailwind.config.js` → `theme.extend.fontFamily` (the CSS variable names used in Tailwind classes like `font-display` and `font-body`)
2. `index.html` → the Google Fonts `<link>` tag that imports the actual typefaces

### Animation timing
- **Scroll-reveal delays** — edit the `delay` prop on `<ScrollReveal>` in any component, or the `index * 0.12` multiplier in `src/components/ProjectGrid.jsx`
- **Hero fade-up delays** — edit the `delay` argument passed to `fadeUp()` calls inside `src/components/Hero.jsx`
- **Intro text timing** — edit `duration` and the `setTimeout` hold value inside `src/components/MorphingText.jsx`
- **Intro text content** — change the `texts` array in the `HeroIntro` component inside `src/components/Hero.jsx`

### Spline 3D scene
Change `SPLINE_SCENE_URL` at the top of `src/components/Hero.jsx` to point to your own Spline scene URL.

### Profile photo
The About section photo path is in `src/components/About.jsx`. Drop a new image into `public/assets/profile/` and update the `src` attribute.

## 7. Rebuild & deploy commands

```bash
# Start the development server (auto-refreshes on every file save)
npm run dev

# Build a production bundle into dist/
npm run build

# Preview the production build locally before pushing
npm run preview
```

**When do you need to rebuild?**
- **Dev mode (`npm run dev`)** — Vite watches all source files and refreshes the browser automatically. No manual rebuild needed while you're editing.
- **Before deploying** — run `npm run build` to produce the optimised `dist/` folder. Vercel does this automatically on every push to your default branch, so you only need to run it locally if you want to check the production output yourself.
- **After adding new assets** — if you drop files into `public/`, they're available immediately in dev. A fresh build picks them up for production.
