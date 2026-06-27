2# CLAUDE.md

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

## Design mantra

These principles define how every UI decision in this site should feel. Apply them when writing components, choosing animations, or making layout calls:

- The best websites/apps are built to be **experienced**, not just viewed.
- Make people more **curious** — leave something to discover.
- Create small **moments of surprise** — not noise, but delight.
- Turn a simple scroll into something people will **remember**.
- Not animations everywhere, not loud effects — every interaction has a **purpose**.
- **Guide the eye** — composition and hierarchy do the work before any user input.
- **Create emotion** — the site should feel like something, not just look like something.

When in doubt: restraint over spectacle, intention over decoration.

## Installed Claude Code skills

Available via `/skill-name` in this environment:

**Portfolio-specific**
- `run-portfolio-site` — build, run, and screenshot the Vite + React portfolio site; use to start the dev server or verify a UI change in browser.

**UI/Design**
- `ui-ux-pro-max:ui-ux-pro-max` — UI/UX design intelligence: 50+ styles, colour palettes, font pairings, and UX guidelines across React/Tailwind/shadcn.
- `frontend-design:frontend-design` — guidance for distinctive, intentional visual design; helps with aesthetic direction and avoiding template-looking defaults.

**Code quality**
- `code-review` — review current diff for correctness bugs and simplification opportunities.
- `simplify` — apply reuse/simplification/efficiency cleanups to changed code.
- `verify` — run the app and observe behaviour to confirm a change actually works.
- `security-review` — full security review of pending branch changes.

**CodeRabbit**
- `coderabbit:code-review` — AI-powered CodeRabbit code review (default review skill).
- `coderabbit:coderabbit-review` — thorough CodeRabbit analysis of code changes.
- `coderabbit:autofix` — review and apply CodeRabbit PR review-thread feedback safely.

**Workflow / config**
- `run` — launch and drive the project app to see a change working.
- `update-config` — configure Claude Code settings.json (hooks, permissions, env vars).
- `keybindings-help` — customise keyboard shortcuts in `~/.claude/keybindings.json`.
- `fewer-permission-prompts` — scan transcripts and add allowlist entries to reduce prompts.
- `loop` — run a prompt or slash command on a recurring interval.
- `schedule` — create/manage scheduled cloud agents on a cron schedule.
- `claude-api` — reference for Claude API / Anthropic SDK (models, pricing, streaming, tool use).
- `init` — generate or regenerate `CLAUDE.md` from codebase inspection.
- `review` — review a GitHub pull request.
