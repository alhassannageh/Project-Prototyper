# Technical Specifications

## Video Specifications

### Overall Video Properties

- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30fps
- **Bitrate**: 5-8 Mbps
- **Audio**: Stereo, 128 kbps, 44.1 kHz

### Duration & Scene Timing

| Scene                   | Duration | Cumulative     |
| ----------------------- | -------- | -------------- |
| Scene 1: Introduction   | 15s      | 15s            |
| Scene 2: Task Entry     | 15s      | 30s            |
| Scene 3: Adding Tasks   | 15s      | 45s            |
| Scene 4: Complete Tasks | 15s      | 60s            |
| Scene 5: Cleanup/Delete | 15s      | 75s            |
| Scene 6: Branding/CTA   | 15s      | 90s            |
| **Total**               |          | **90 seconds** |

---

## Design System

### Color Palette

| Element        | Color       | Hex     | RGB           |
| -------------- | ----------- | ------- | ------------- |
| Primary        | Blue        | #4F46E5 | 79, 70, 229   |
| Success        | Green       | #10B981 | 16, 185, 129  |
| Danger/Delete  | Red         | #EF4444 | 239, 68, 68   |
| Text Primary   | Dark Gray   | #1F2937 | 31, 41, 55    |
| Text Secondary | Medium Gray | #6B7280 | 107, 114, 128 |
| Text Tertiary  | Light Gray  | #9CA3AF | 156, 163, 175 |
| Background     | White       | #FFFFFF | 255, 255, 255 |
| Background Alt | Light Blue  | #F0F9FF | 240, 249, 255 |

### Typography

- **Font Family**: Inter, Segoe UI, or similar modern sans-serif
- **Logo**: Bold, 28-32px
- **Headings**: Bold, 24px
- **Body Text**: Regular, 16px
- **Input/Tasks**: Regular, 16px
- **Small Text**: Regular, 12-14px

### Spacing & Layout

- **Container Width**: 800-900px (centered on 1920px canvas)
- **Padding**: 32-48px around interface
- **Task Height**: 48-56px with 16px padding
- **Input Field Height**: 48px
- **Gap Between Elements**: 16-24px
- **Border Radius**: 8-12px (rounded but not too much)

---

## UI Component Specifications

### Input Field

```
Height: 48px
Border: 1px solid light gray (#E5E7EB)
Border Radius: 8px
Padding: 12px 16px
Font Size: 16px
Font Family: Inter/Segoe UI
Placeholder Color: #9CA3AF
Focus State: Blue border (#4F46E5)
Background: White
```

### Task List Item

```
Height: 56px
Padding: 12px 16px
Border Radius: 8px
Background: Transparent (hover: #F3F4F6)
Checkbox: 24x24px circle
Task Text: 16px regular, left aligned after checkbox
Actions: Delete button appears on hover (red #EF4444)
Spacing Between Tasks: 8px
```

### Checkbox States

**Unchecked:**

```
Border: 2px solid #D1D5DB
Size: 24x24px
Background: White
```

**Checked:**

```
Background: #4F46E5
Border: 2px solid #4F46E5
Checkmark: White, centered
Size: 24x24px
```

### Delete Button

```
Icon: Trash or X
Size: 24x24px
Color: #9CA3AF (normal), #EF4444 (hover)
Hover Background: #FEE2E2
Border Radius: 6px
Padding: 4px
```

### Completed Task State

```
Text Color: #9CA3AF (light gray)
Text Decoration: line-through
Opacity: 0.6
Checkbox: Filled blue with checkmark
Visual: Visually de-emphasized
```

### Logo/Branding

```
Text: "Daily Todos"
Font: Bold, 28px
Color: #4F46E5
Letter Spacing: Tight
Alignment: Center or left (depending on scene)
```

---

## Animation Specifications

### Entrance Animations

**Fade In:**

- Duration: 300-500ms
- Easing: ease-in-out
- Opacity: 0 → 1

**Slide Up:**

- Duration: 400-600ms
- Easing: ease-out
- Transform: translateY(20px) → translateY(0)

**Scale + Fade:**

- Duration: 300-500ms
- Easing: ease-out
- Transform: scale(0.95) → scale(1)
- Opacity: 0 → 1

### Interaction Animations

**Button Click:**

- Duration: 100-150ms
- Style: Brief highlight/pulse
- Feedback: Instant visual response

**Checkbox Toggle:**

- Duration: 200-300ms
- Style: Filled animation (fill from center)
- Strikethrough: Simultaneous line animation

**Task Slide Out (Delete):**

- Duration: 400-600ms
- Style: Slide right + fade out
- Transform: translateX(0) → translateX(100px)
- Opacity: 1 → 0

**Task Slide In (Add):**

- Duration: 400-600ms
- Style: Slide up + fade in
- Transform: translateY(20px) → translateY(0)
- Opacity: 0 → 1

**Hover State:**

- Duration: 200ms
- Background Color Change
- Delete Button Fade In

---

## Camera & Framing

### Scene 1 (Empty State)

- **Framing**: Centered, full screen
- **Zoom**: 1x (no zoom)
- **Positioning**: App centered in frame
- **Background**: Neutral white or light gray

### Scene 2 (Task Entry)

- **Framing**: Slight zoom into input field area
- **Zoom**: 1.1x (subtle, 300ms)
- **Positioning**: Input field in center-upper area
- **Focus**: Input field and surrounding area

### Scene 3 (Adding Tasks)

- **Framing**: Zoom out slightly to show growing list
- **Zoom**: Back to 1x
- **Positioning**: Full task list visible
- **Focus**: Task list area

### Scene 4 (Completing Tasks)

- **Framing**: Centered on task list
- **Zoom**: 1x
- **Positioning**: Focus on task being completed
- **Highlighting**: Task checkbox area highlighted

### Scene 5 (Cleanup)

- **Framing**: Full task list visible
- **Zoom**: 1x
- **Positioning**: Show both completed and pending tasks
- **Focus**: Delete action area

### Scene 6 (Branding)

- **Framing**: Full app in center of frame
- **Zoom**: 1x (static)
- **Positioning**: Centered
- **Background**: Professional, neutral

---

## Text Overlays

### Scene 1

- Logo: "Daily Todos" (28px bold)
- Tagline: "Task Management Made Simple" (18px regular, below app)

### Scene 2

- No overlays (focus on app)

### Scene 3

- No overlays (focus on app)

### Scene 4

- No overlays (focus on app)

### Scene 5

- No overlays (focus on app)

### Scene 6

- Logo: "Daily Todos" (36px bold)
- Tagline: "Task Management Made Simple" (20px regular)
- CTA: "Get Started Free" (18px bold, on button or text)
- URL: Website/URL (14px regular, if needed)

---

## Audio Specifications

### Music

- **Style**: Calm, ambient, productivity-focused
- **Tempo**: Slow to moderate (80-100 BPM)
- **Instrumentation**: Minimal, digital/synth preferred
- **Duration**: 90+ seconds (loop if needed)
- **Volume**: -12dB to -18dB (background level)

### Sound Effects

- **Task Added**: Subtle notification chime (220Hz, 100ms)
- **Task Completed**: Satisfying chime or ding (440Hz, 200ms)
- **Task Deleted**: Whoosh or slide sound (100-200ms)
- **Volume**: Balanced with music, not overwhelming

### Narration

- **Voice**: Clear, calm, professional
- **Pace**: Moderate, easy to follow
- **Tone**: Encouraging, focused, productivity-oriented
- **Volume**: -6dB to -3dB (primary audio level)

### Script

**Scene 1 (15s)**
"Introducing Daily Todos. The simplest way to manage your tasks. See everything on one clean screen. No clutter. No complexity. Just focus."

**Scene 2 (15s)**
"Adding a task takes seconds. Just type what you need to do and press enter. That's it."

**Scene 3 (15s)**
"Your task is instantly added to your list. Keep adding more. Everything stays in view."

**Scene 4 (15s)**
"Mark tasks complete with a single click. Watch them disappear from your focus. See what you need to do next."

**Scene 5 (15s)**
"Delete completed tasks whenever you're ready. Your list stays clean and focused. Your daily view, exactly as you want it."

**Scene 6 (15s)**
"Daily Todos. The simplest way to manage your tasks. Everything on one screen. No learning curve. No distractions. Just your tasks. Get started free, today."

---

## Platform-Specific Notes

### For Veo

- Use detailed scene descriptions with UI mockup references
- Include specific color codes and animation timing
- Reference mockup files in prompts
- Emphasize smooth, professional transitions

### For Sora / Runway / Kling / Pika

- Adapt prompts to platform style
- Focus on visual elements, less on technical specs
- Provide scene summaries and key actions
- Adjust animation details based on platform capabilities
