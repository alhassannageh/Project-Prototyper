#!/usr/bin/env python3
"""
Generate demo-video.mp4 from the 8 approved scene screenshots.
Step 1: PIL bakes title + caption text onto each screenshot.
Step 2: ffmpeg encodes as a slideshow with xfade transitions.
Output: H.264, 1920x1080, 30fps.
"""

import subprocess, os, textwrap, shutil
from PIL import Image, ImageDraw, ImageFont

BASE    = os.path.dirname(os.path.abspath(__file__))
MOCKUPS = os.path.join(BASE, "05-ui-mockups")
OUTPUT  = os.path.join(BASE, "demo-video.mp4")
TMP     = os.path.join(BASE, "_tmp_frames")

FPS       = 30
XFADE_DUR = 0.8  # crossfade seconds

SCENES = [
    {"file": "scene-01-empty-state-screenshot.png",     "dur": 15,
     "title": "Daily Todos",    "caption": "The simplest way to manage your tasks."},
    {"file": "scene-02-task-input-screenshot.png",      "dur": 15,
     "title": "Add a Task",     "caption": "Type what you need to do and press Enter."},
    {"file": "scene-03-first-task-screenshot.png",      "dur": 15,
     "title": "Instant List",   "caption": "Tasks appear instantly. Keep adding more."},
    {"file": "scene-04-completing-task-screenshot.png", "dur": 15,
     "title": "Mark Complete",  "caption": "One click to mark a task done."},
    {"file": "scene-05-full-list-screenshot.png",       "dur": 15,
     "title": "Stay Focused",   "caption": "Delete completed tasks. Your list stays clean."},
    {"file": "scene-07-edit-task-screenshot.png",       "dur": 12,
     "title": "Edit Anytime",   "caption": "Double-click any task to edit it inline."},
    {"file": "scene-08-persistence-screenshot.png",     "dur": 10,
     "title": "Always Saved",   "caption": "Tasks saved automatically to your browser."},
    {"file": "scene-06-call-to-action-screenshot.png",  "dur": 15,
     "title": "Daily Todos",    "caption": "Task Management Made Simple. Get started free."},
]

W, H = 1920, 1080

# ── helpers ──────────────────────────────────────────────────────────────────

def load_font(size):
    for p in ["/System/Library/Fonts/Helvetica.ttc",
              "/System/Library/Fonts/Arial.ttf",
              "/Library/Fonts/Arial.ttf"]:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def draw_text_overlay(img: Image.Image, title: str, caption: str) -> Image.Image:
    img = img.convert("RGBA")

    # ── title (top centre) ───────────────────────────────────────
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    tfont = load_font(60)
    bbox  = d.textbbox((0, 0), title, font=tfont)
    tw    = bbox[2] - bbox[0]
    tx, ty = (W - tw) // 2, 40
    # dark shadow
    d.text((tx + 3, ty + 3), title, font=tfont, fill=(0, 0, 0, 180))
    d.text((tx, ty),         title, font=tfont, fill=(255, 255, 255, 255))

    # ── caption (lower third) ────────────────────────────────────
    cfont   = load_font(36)
    wrapped = textwrap.fill(caption, width=72)
    lines   = wrapped.split("\n")
    line_h  = 46
    box_h   = len(lines) * line_h + 30
    box_y   = H - box_h - 55

    # semi-transparent bar
    d.rectangle([0, box_y - 12, W, box_y + box_h + 8], fill=(0, 0, 0, 115))

    for j, line in enumerate(lines):
        lb = d.textbbox((0, 0), line, font=cfont)
        lw = lb[2] - lb[0]
        lx = (W - lw) // 2
        ly = box_y + j * line_h + 4
        d.text((lx + 2, ly + 2), line, font=cfont, fill=(0, 0, 0, 150))
        d.text((lx, ly),         line, font=cfont, fill=(255, 255, 255, 255))

    return Image.alpha_composite(img, overlay).convert("RGB")

# ── STEP 1: bake text overlays ───────────────────────────────────────────────

os.makedirs(TMP, exist_ok=True)
baked = []
for i, s in enumerate(SCENES):
    dst = os.path.join(TMP, f"scene_{i:02d}.png")
    img = Image.open(os.path.join(MOCKUPS, s["file"])).convert("RGB")
    img = draw_text_overlay(img, s["title"], s["caption"])
    img.save(dst)
    baked.append(dst)
    print(f"  [text] {s['file']}")

# ── STEP 2: build ffmpeg filter_complex ──────────────────────────────────────

n = len(SCENES)

# inputs: each image looped for its duration + xfade overlap
inputs = []
for i, (s, path) in enumerate(zip(SCENES, baked)):
    inputs += ["-loop", "1", "-t", str(s["dur"] + XFADE_DUR), "-i", path]

filter_parts = []

# scale + fade-in on first / fade-out on last
for i, s in enumerate(SCENES):
    base = f"[{i}:v]scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,setsar=1,setpts=PTS-STARTPTS"
    if i == 0:
        filter_parts.append(f"{base},fade=t=in:st=0:d=0.5[sv{i}]")
    elif i == n - 1:
        filter_parts.append(f"{base},fade=t=out:st={s['dur']-0.5:.2f}:d=0.5[sv{i}]")
    else:
        filter_parts.append(f"{base}[sv{i}]")

# chain xfade with CUMULATIVE offsets
# offset[i] = sum(dur[0..i-1]) - i * XFADE_DUR
cur = "[sv0]"
final_label = "[vout]"
cumulative = 0.0
for i in range(1, n):
    cumulative += SCENES[i - 1]["dur"]
    offset = cumulative - i * XFADE_DUR
    is_last = (i == n - 1)
    out = final_label if is_last else f"[xf{i}]"
    filter_parts.append(
        f"{cur}[sv{i}]xfade=transition=fade:duration={XFADE_DUR:.2f}:offset={offset:.3f}{out}"
    )
    cur = out if not is_last else final_label

filter_complex = "; ".join(filter_parts)

cmd = (
    ["ffmpeg", "-y"]
    + inputs
    + [
        "-filter_complex", filter_complex,
        "-map", final_label,
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "22",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        "-r", str(FPS),
        OUTPUT,
    ]
)

print("\nEncoding with ffmpeg ...")
result = subprocess.run(cmd, capture_output=True, text=True)

shutil.rmtree(TMP, ignore_errors=True)

if result.returncode != 0:
    print("ERROR:")
    print(result.stderr[-4000:])
    raise SystemExit(1)

size_mb = os.path.getsize(OUTPUT) / 1024 / 1024
print(f"\n✅  demo-video.mp4  —  {size_mb:.1f} MB")
print(f"    {OUTPUT}")
