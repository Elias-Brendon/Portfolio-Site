# Architectural patterns

There is no application code in this repository yet (no framework, no `package.json`), so there are no software architectural patterns (dependency injection, state management, API design, etc.) to document. The one structural convention that *does* repeat across multiple locations is the content/asset layout under `Projects/*` — documented below since it's the closest thing to an "architecture" this repo currently has, and it's what any future site-generation code will need to read from.

These conventions are inferred from the existing `Projects/*` folders (e.g. `Projects/Dish-Collecting-Robot/`, `Projects/dynamic-time-signature-device/`, `Projects/Object Detection/`). `Projects/Project_template/` is the empty skeleton — copy it for new projects rather than hand-rolling the folder structure.

## Per-project folder layout

Every project folder follows the same shape:

```
Projects/<ProjectName>/
├── project-info.txt   # structured write-up (see "project-info.txt format" below)
├── code/               # source code or a zip of it, if any was produced
├── documents/          # reports/abstracts (PDF, DOCX, TXT)
├── images/             # gallery + cover image for the project page
└── videos/             # demo video(s)
```

Example with real files: `Projects/Dish-Collecting-Robot/documents/Abstract.txt`, `Projects/Dish-Collecting-Robot/documents/report.pdf`, `Projects/Dish-Collecting-Robot/images/cover.png`.

Not every folder has content in every subfolder — `code/` in particular is often empty since several of these were not software-only projects (e.g. `Projects/Switch Board Manufacturing/`, `Projects/Shell-Eco-Marathon-Urban-Vehicle-Design/`).

## Image naming convention

Within `images/`:
- `cover.<ext>` — the hero/cover image used on the homepage project card and project page header.
- `p1.<ext>`, `p2.<ext>`, ... — general gallery photos, in display order.
- `d1.<ext>`, `d2.<ext>`, ... — design/diagram/CAD images, where the project has a distinct design phase (e.g. `Projects/dynamic-time-signature-device/images/d1.png`).
- `images/process/` — optional subfolder for raw in-progress screenshots/photos not meant for the final curated gallery (see `Projects/dynamic-time-signature-device/images/process/`).

Extensions are inconsistent across projects (`.png`, `.jpg`, `.jpeg` all appear) — don't assume a single extension when referencing an image; check the actual folder contents.

## `project-info.txt` format

`Projects/Project_template/project-info.txt` is currently the only file with notes in it, and those notes describe the intended site brief rather than a per-project template. The per-project write-up format to follow comes from `Portfolio-Description.md:17-26`:

```
# Project Title
# Problem — What issue were you solving?
# Solution — What you built.
# My Role — What you personally did.
# Tools Used — e.g. ESP32, FreeRTOS, LVGL, SolidWorks, PLC, Roboflow
# Gallery — 6–10 images.
# Demo Video — 30 seconds to 2 minutes.
# Challenges — What went wrong.
# Result — What worked in the end.
# GitHub / Report / Demo links
```

All existing `project-info.txt` files are empty — none of the real projects have been written up in this format yet.

## Documents

`documents/Abstract.txt` plus a full report (PDF or DOCX) is the common pair, e.g. `Projects/Object Detection/documents/Abstract.txt` + `Projects/Object Detection/documents/COS40007_FINAL REPORT.pdf`. When building the site, the report is the candidate for a "Report" link in the project page footer.
