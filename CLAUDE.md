# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This repository is a **content staging area for Elias Brendon Kufakunesu's portfolio website** — the website itself has not been built yet. What exists today is raw material (project write-ups, images, videos, documents, a resume, personal photos) plus a brief, `Portfolio-Description.md:1`, describing what the eventual site should contain and how it should look. Treat this repo as a **spec + asset library**, not a buildable application, until site source code is actually added.

Key points from the brief:
- Site owner: Elias Brendon (`Portfolio-Description.md:2`); inspiration site linked at `Portfolio-Description.md:3`.
- Homepage should feature 4–6 projects with a cover image, short description, and "hook" (`Portfolio-Description.md:5-12`).
- Each project page should follow a fixed format: Problem, Solution, My Role, Tools Used, Gallery, Demo Video, Challenges, Result, links (`Portfolio-Description.md:17-26`).
- Contact section needs email/LinkedIn/GitHub (`Portfolio-Description.md:28-31`).
- Resume and a hobbies section (drone piloting, biking, go-karting, reading, hiking) are required (`Portfolio-Description.md:34-41`).
- Visual style notes: a 3D hero landing page (component reference at `Portfolio-Description.md:49`), scroll-reveal animations, and hover effects (`Portfolio-Description.md:52-53`).

## Tech stack

None yet. There is no `package.json`, no framework, and no build tooling in this repo — it is currently pure content/assets. The brief calls for a 3D hero (`Portfolio-Description.md:49`) and scroll/hover animations (`Portfolio-Description.md:52-53`), which should inform framework choice once site-building starts, but no stack has been chosen or scaffolded. Do not assume a stack — confirm with the user before scaffolding one.

## Key directories

- `Portfolio-Description.md` — the site brief/spec (source of truth for requirements).
- `Elias Brendon K RESUME.pdf` — resume to be linked/embedded on the site.
- `Assets/` — site-wide personal media not tied to a specific project (profile photos, hobby videos for drone/biking/go-karting).
- `Projects/<ProjectName>/` — one folder per portfolio project, each with `code/`, `documents/`, `images/`, `videos/`, and `project-info.txt`. See `.claude/docs/architectural_patterns.md` for the folder layout and file-naming conventions used across these folders.

There are 10 project folders today (e.g. `Projects/Dish-Collecting-Robot/`, `Projects/dynamic-time-signature-device/`, `Projects/Shell-Eco-Marathon-Urban-Vehicle-Design/`). `Projects/Project_template/` is the empty template new project folders should be copied from. Every `project-info.txt` file is currently empty — populating these with the Problem/Solution/My Role/etc. structure from the brief is outstanding content work, not a code task.

## Essential build/test commands

None exist — there is no site code to build, lint, or test yet. If/when a site framework is scaffolded into this repo, this section should be updated with the real commands (install, dev server, build, lint, test). Do not invent commands that don't exist.

## Additional documentation

- `.claude/docs/architectural_patterns.md` — the repo's only existing structural convention: per-project folder layout and image/file naming conventions across `Projects/*`. Read this before reorganizing or generating project content.

## Installed Claude Code skills

Available via `/skill-name` in this environment: `update-config`, `keybindings-help`, `verify`, `code-review`, `simplify`, `fewer-permission-prompts`, `loop`, `schedule`, `claude-api`, `run`, `init`, `review`, `security-review`. Most assume an existing app to run/test/review, so they're not directly applicable until the site is scaffolded — the exception is `init`, used to generate this file.
