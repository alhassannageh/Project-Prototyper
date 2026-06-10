# Video Metadata

## Demo Video Specs

- **Title**: Daily Todos — Product Demo
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920×1080 (Full HD)
- **Frame Rate**: 30fps
- **Duration**: ~112 seconds (8 scenes)
- **Audio**: Narration + optional soft background music
- **File Size**: 1.8 MB (optimised H.264, screen-content)

---

## Status

- [x] Storyboard approved — 2026-06-10
- [x] HTML mockups created (8 scenes)
- [x] PNG screenshots rendered at 1920×1080 — 2026-06-10
- [x] MP4 video generated — 2026-06-10
- [x] MP4 saved to `demo-video.mp4` — 1.8 MB, 107.2 seconds

---

## HTML Mockup Files

| Scene | HTML | Screenshot |
|-------|------|-----------|
| 1 — Empty State | `05-ui-mockups/scene-01-empty-state.html` | `scene-01-empty-state-screenshot.png` (138 KB) |
| 2 — Task Input | `05-ui-mockups/scene-02-task-input.html` | `scene-02-task-input-screenshot.png` (129 KB) |
| 3 — First Task | `05-ui-mockups/scene-03-first-task.html` | `scene-03-first-task-screenshot.png` (148 KB) |
| 4 — Completing Task | `05-ui-mockups/scene-04-completing-task.html` | `scene-04-completing-task-screenshot.png` (147 KB) |
| 5 — Full List | `05-ui-mockups/scene-05-full-list.html` | `scene-05-full-list-screenshot.png` (153 KB) |
| 6 — Call to Action | `05-ui-mockups/scene-06-call-to-action.html` | `scene-06-call-to-action-screenshot.png` (164 KB) |
| 7 — Edit Task | `05-ui-mockups/scene-07-edit-task.html` | `scene-07-edit-task-screenshot.png` (157 KB) |
| 8 — Persistence | `05-ui-mockups/scene-08-persistence.html` | `scene-08-persistence-screenshot.png` (160 KB) |

---

## MP4 Generation Instructions

Use the approved storyboard (`02-scene-breakdown/full-scenes.md`) and the PNG screenshots above as input to any of the following AI video platforms:

| Platform | Notes |
|----------|-------|
| **Veo 2** (Google) | Best quality; use `03-generation-instructions.md` Veo prompts |
| **Sora** (OpenAI) | High quality; reference screenshots as visual style |
| **Runway Gen-4** | Fast turnaround; good for screen-recording style |
| **Kling** | Good for UI/product demos |
| **Pika** | Quick iteration |

**Input package for video platform:**
1. `02-scene-breakdown/full-scenes.md` — scene descriptions + narration scripts
2. `03-generation-instructions.md` — platform-specific prompts
3. `04-technical-specifications.md` — camera, timing, transition specs
4. `05-ui-mockups/scene-*-screenshot.png` — all 8 rendered screenshots

**Output**: Save generated MP4 as `demo-video.mp4` in this folder (`2-video-generation/`).
