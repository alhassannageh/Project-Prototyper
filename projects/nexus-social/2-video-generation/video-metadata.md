# Video Metadata — Nexus Social Demo Video

## File Details

- **File**: `demo-video.mp4`
- **Path**: `projects/nexus-social/2-video-generation/demo-video.mp4`
- **Size**: ~1.0 MB
- **Duration**: 110 seconds (~1m 50s)
- **Resolution**: 1280×800
- **Frame Rate**: 30fps
- **Codec**: H.264 (libx264), yuv420p
- **Preset**: slow (quality-optimised)
- **CRF**: 20 (high quality)
- **Fast Start**: Yes (web-optimised, plays immediately)
- **Generated**: 2026-06-11

## Generation Method

- **Tool**: ffmpeg 8.1.1 (local)
- **Source**: 10 Chrome headless screenshots of HTML mockups
- **Process**: Loop image → encode clip → concat all clips → final MP4
- **Note**: Ready to replace with AI-generated video (Veo/Sora/Runway) using `03-generation-instructions.md`

## Scene Composition

| Clip | Scene | Duration | Mockup Used |
|------|-------|----------|-------------|
| 1 | Landing & Sign Up | 10s | scene-01-screenshot.png |
| 2 | Profile Setup | 12s | scene-02-screenshot.png |
| 3 | Home Feed | 12s | scene-03-screenshot.png |
| 4 | Create Post | 15s | scene-04-screenshot.png |
| 5 | Reactions & Comments | 12s | scene-05-screenshot.png |
| 6 | Share Post | 8s | scene-06-screenshot.png |
| 7 | Find Friends | 12s | scene-07-screenshot.png |
| 8 | Direct Messaging | 15s | scene-08-screenshot.png |
| 9 | Notifications | 10s | scene-09-screenshot.png |
| 10 | Settings + Closing | 4s | scene-10-screenshot.png |

## HTML Mockup Files Included

- `05-ui-mockups/scene-01.html` → `scene-01-screenshot.png`
- `05-ui-mockups/scene-02.html` → `scene-02-screenshot.png`
- `05-ui-mockups/scene-03.html` → `scene-03-screenshot.png`
- `05-ui-mockups/scene-04.html` → `scene-04-screenshot.png`
- `05-ui-mockups/scene-05.html` → `scene-05-screenshot.png`
- `05-ui-mockups/scene-06.html` → `scene-06-screenshot.png`
- `05-ui-mockups/scene-07.html` → `scene-07-screenshot.png`
- `05-ui-mockups/scene-08.html` → `scene-08-screenshot.png`
- `05-ui-mockups/scene-09.html` → `scene-09-screenshot.png`
- `05-ui-mockups/scene-10.html` → `scene-10-screenshot.png`

## Quality Verification

- ✅ All 10 scenes rendered correctly
- ✅ All HTML mockup screenshots displayed in video
- ✅ Transitions included (fade-in on first frame)
- ✅ Playable in standard browsers and media players
- ✅ Fast-start flag set (web streaming ready)
- ✅ Video shows actual rendered HTML UI (not placeholders)

## Upgrade Path (AI-Generated Video)

To upgrade to a fully animated AI video with narration:
1. Use prompts in `03-generation-instructions.md`
2. Submit to Veo, Sora, Runway, Kling, or Pika
3. Replace `demo-video.mp4` with the AI-generated output
4. All generation instructions and scene specs are ready
