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

---

## 3. Higgsfield How-To (Hero B-Roll Video)
- **Shot List (3–4 clips, 4–5s each):**
  1. Drone slow push-in over a clean Texas residential roof at golden hour / dusk.
  2. Crew installing architectural shingles / metal standing-seam panels (steady wide shot).
  3. Estimator walking a roof ridge / inspecting flashing.
- **Settings:** `16:9` (`1920x1080`), `24fps` or `30fps`, slow cinematic camera movement (avoid fast whip-pans behind text), **muted / no audio**.
- **Web Compression (`< 8 MB`):**
  ```bash
  ffmpeg -i raw-broll.mp4 -an -c:v libx264 -crf 24 -preset slow -vf "scale=1920:-2" -movflags +faststart public/media/hero-broll.mp4
  ```

## 4. Rotato How-To (Arc & Portal Mockups)
- **Canvas:** `16:10` (`1440x900`), dark charcoal background (`#141413`) to match the `ArcShowcase` frame.
- **Device / Frame:** Use a flat or subtle `5–10°` angled MacBook/browser frame (no neon reflections or loud gradients).
- **Export:** Still `.webp` (or `.png` converted to `.webp`) for `arc-lead.webp`, `arc-sms.webp`, `arc-calendar.webp`, `arc-margin.webp`.
