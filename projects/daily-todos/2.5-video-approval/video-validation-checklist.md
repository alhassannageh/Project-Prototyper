# Video Validation Checklist

> Phase 2.5 — Storyboard & UI Mockups Review  
> Last updated: 2026-06-10  
> Project: daily-todos

---

## Video & Narration

- [x] Product vision clearly demonstrated (Scene 1, 6)
- [x] User problems addressed ("no clutter, no complexity" — Scene 1 narration)
- [x] Solution benefits visible (all scenes)
- [x] Feature workflow logical and sequential (Scenes 1→2→3→4→5→7→8→6)
- [x] Call-to-action clear (Scene 6: "Get Started Free")
- [x] Video pacing appropriate (8 scenes × ~12 sec avg = ~112 sec — within 60–180 sec range)
- [x] Messaging aligns with target users (individuals seeking simplicity)
- [x] All MVP features present (6/6 features covered across 8 scenes)

---

## UI Mockups & Screenshots

- [x] Mockup folder exists: `2-video-generation/05-ui-mockups/`
- [x] HTML mockup for each scene present:
  - [x] scene-01-empty-state.html
  - [x] scene-02-task-input.html
  - [x] scene-03-first-task.html
  - [x] scene-04-completing-task.html
  - [x] scene-05-full-list.html
  - [x] scene-06-call-to-action.html
  - [x] scene-07-edit-task.html
  - [x] scene-08-persistence.html
- [x] Screenshots (PNG) for each scene — ✅ **Captured at 1920×1080 on 2026-06-10**
- [x] HTML mockups display correctly in browser (pure HTML/CSS/JS, no server dependencies)
- [x] Branding consistent across all 8 mockups
- [x] Sample data filled in (not empty states — Scenes 2–8)
- [x] Interactive elements shown (checkboxes, input fields, edit mode, delete buttons)
- [ ] Mobile-responsive mockups verified — ⚠️ Pending (responsive web is in scope)

---

## Mockup-to-Video Alignment

- [x] Each scene has a corresponding HTML mockup
- [x] Scene file references corresponding mockup
- [x] Animation instructions describe UI elements from mockup
- [x] Text overlays described in scene specs
- [x] Colors and design consistent across all 8 mockups
- [x] User interactions in mockups are animated in scene descriptions

---

## Overall Status

| Check | Result |
|-------|--------|
| Feature Coverage | ✅ All 6 MVP features covered |
| HTML Mockups | ✅ All 8 scenes have HTML mockups |
| PNG Screenshots | ⚠️ Need to capture from HTML mockups |
| Storyboard Logic | ✅ Scenes flow logically |
| Narration | ✅ All scenes have narration scripts |
| Duration | ✅ ~112 seconds (within spec) |

---

## Remaining Action Before Phase 4

- [ ] Generate MP4 video using AI video platform — see `2-video-generation/video-metadata.md` for instructions and input files.
