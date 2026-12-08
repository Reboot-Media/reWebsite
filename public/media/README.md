# Reboot Partners — Drop-In Media Specs

Drop your B-roll video and real Arc / Rotato / Portal screenshots into `public/media/`. Everything falls back cleanly until each file is added.

## 1. Hero B-Roll Video
- **Path:** `public/media/hero-broll.mp4`
- **Specs:** 1080p (`1920x1080`), H.264 `.mp4`, muted (no audio track), `10–20s` seamless loop, `< 8 MB` compressed.
- **Content:** Real roofing crews working, aerial roof shots, shingles/metal installs (Palantir-style unobstructed full-bleed motion).
- **Fallback:** `public/images/hero-roof.jpg` (already wired as `poster`).

## 2. Arc / Rotato / Portal Screenshots (`/platform`)
- **Specs:** `1440x900` (`16:10`), `.webp` (or `.png` renamed), sharp clean UI or Rotato device frame on dark charcoal (`#141413`).
- **4 Exact Screens:**
  1. `public/media/arc-lead.webp` — New homeowner lead landing in Arc (property address + service area).
  2. `public/media/arc-sms.webp` — Instant text-back thread + booking link confirmation.
  3. `public/media/arc-calendar.webp` — Inspection booked on estimator calendar with reminders.
  4. `public/media/arc-margin.webp` — Completed job Bid vs. Actual Cost (`$18,400` bid / `$11,220` cost / `39%` margin).
