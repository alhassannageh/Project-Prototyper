# Scene Breakdown

## Scene 1: Introduction & Empty State

**Features Demonstrated**: App launch, empty state, welcome
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-01-empty-state.png`

### Screenshot Description

Clean, minimal interface with:

- Daily Todos logo at top
- "What do you want to accomplish today?" input field (empty, ready for input)
- Empty state message: "Your task list is empty"
- Subtle gradient background (light blue to white)
- Clean, sans-serif typography
- Plenty of white space

### Narration

"Introducing Daily Todos. The simplest way to manage your tasks. See everything on one clean screen. No clutter. No complexity. Just focus."

### Animation

- Fade in logo and header
- Input field appears with subtle animation
- Empty state message fades in
- Duration: Smooth 2-second entrance

### Technical Specs

- Camera angle: Centered on screen
- Transition: Fade in from black
- Text overlay: "Daily Todos" + tagline
- Duration: 15 seconds

---

## Scene 2: Task Entry - Adding First Task

**Features Demonstrated**: Task input, typing interaction
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-02-task-input.png`

### Screenshot Description

User types into input field:

- Input field now contains typed text
- "Call Sarah about project" (text being entered)
- Cursor visible in field
- Plus/Add button next to input field
- Clean, minimalist design

### Narration

"Adding a task takes seconds. Just type what you need to do and press enter. That's it."

### Animation

- Zoom slightly into input field to show focus
- Text appears as if being typed (character by character)
- Cursor blinks
- Button highlight on hover
- Duration: 8-second typing sequence

### User Action

- Type task name: "Call Sarah about project"
- Show pressing Enter key

### Technical Specs

- Camera: Focus on input field
- Typing speed: Realistic (2-3 chars per second)
- Emphasis: Input field and action
- Duration: 15 seconds

---

## Scene 3: First Task Appears + Adding More

**Features Demonstrated**: Task creation, list appearance, multiple tasks
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-03-first-task.png`

### Screenshot Description

Task list now shows:

- "Call Sarah about project" appears in list
- Unchecked checkbox before task name
- Input field now empty and ready for next task
- User types second task
- Growing task list visualization

### Narration

"Your task is instantly added to your list. Keep adding more. Everything stays in view."

### Animation

- First task fades in with subtle slide up animation
- Input field clears smoothly
- Second task typed quickly (speed up animation)
- Show 3-4 tasks being added in sequence
- Each task slides into place
- Duration: Smooth 12-second addition sequence

### Technical Specs

- Camera: Shows full task list area
- Transitions: Smooth fade and slide animations
- Focus: Moving from input to task list
- Duration: 15 seconds

---

## Scene 4: Completing Tasks - Checkbox Interaction

**Features Demonstrated**: Task completion, visual feedback
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-04-completing-task.png`

### Screenshot Description

Show task completion action:

- Multiple tasks in list
- User clicks checkbox on "Call Sarah" task
- Task name changes to strikethrough
- Task grayed out or faded
- Remaining uncompleted tasks still bold/prominent
- Delete button visible next to task

### Narration

"Mark tasks complete with a single click. Watch them disappear from your focus. See what you need to do next."

### Animation

- Camera zooms to show checkbox on first task
- Click/tap animation on checkbox
- Task immediately shows strikethrough
- Task fades or grays out
- Remaining tasks remain prominent
- Duration: 3-4 clicks with smooth transitions

### Technical Specs

- Camera: Show task list with focus on completion action
- Animation: Strikethrough appears smoothly
- Visual feedback: Clear status change
- Duration: 15 seconds

---

## Scene 5: Full Task List + Cleanup

**Features Demonstrated**: Mixed task statuses, deletion
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-05-full-list.png`

### Screenshot Description

Task list with:

- 2-3 completed tasks (grayed, strikethrough)
- 2-3 active/pending tasks (bold, prominent)
- Hover state on task (shows delete button)
- Clean visual hierarchy
- Empty input field ready for more tasks

### Narration

"Delete completed tasks whenever you're ready. Your list stays clean and focused. Your daily view, exactly as you want it."

### Animation

- Show full list with mixed statuses
- Hover over completed task to show delete button
- Click delete button
- Task slides out and removes from list
- Show before/after state
- Duration: 8-second interaction sequence

### Technical Specs

- Camera: Full screen of task list
- Highlight: Deletion action with smooth removal
- Visual feedback: Clear task removal
- Duration: 15 seconds

---

## Scene 6: Call-to-Action + Branding

**Features Demonstrated**: Full app overview, branding
**Duration**: 15 seconds
**Mockup**: `05-ui-mockups/scene-06-call-to-action.png`

### Screenshot Description

Final branding scene:

- Daily Todos app shown on screen
- Clean, organized task list with completed and pending tasks
- "Daily Todos" logo/wordmark prominent
- Tagline: "Task Management Made Simple"
- Call to action: "Get Started Free"

### Narration

"Daily Todos. The simplest way to manage your tasks. Everything on one screen. No learning curve. No distractions. Just your tasks. Get started free, today."

### Animation

- Show full app one more time
- Logo and tagline fade in
- Smooth transition to end card
- Final branding moment
- Duration: 10 seconds

### Technical Specs

- Camera: Full screen app view
- Transitions: Professional fade and zoom
- Text overlays: Logo, tagline, CTA
- Duration: 15 seconds
- Color scheme: Bright, clean, professional

---

## Scene 7: Edit Task — Inline Editing

**Features Demonstrated**: Edit Task (Feature 5)
**Duration**: 12 seconds
**Mockup**: `05-ui-mockups/scene-07-edit-task.html`

### Screenshot Description

Inline edit state active on first task:

- Task row highlighted with indigo border and light indigo background
- Text input replaces task label, showing updated text with cursor
- "Save" (indigo) and "✕" (cancel) buttons visible on the right
- Remaining tasks shown normally below
- Hint text at bottom: "Double-click any task to edit it"

### Narration

"Made a typo? No problem. Double-click any task to edit it inline. Update the text, hit Save, and you're done — no extra screens, no navigation."

### Animation

- Camera focuses on the task list
- Cursor double-clicks the first task
- Task row smoothly transitions into edit mode (border appears, text becomes editable)
- Text updates character by character to show correction
- User clicks Save — row returns to normal display with updated text
- Duration: Smooth 10-second edit sequence

### User Action

1. Double-click task "Call Sarah about project"
2. Task enters inline edit mode
3. Text updated to "Call Sarah about the Q3 project"
4. Click Save — task returns to normal state

### Technical Specs

- Camera: Focused on task list, centered on editing row
- Transition: Smooth border/background fade into edit mode
- Text overlay: "Double-click to edit"
- Duration: 12 seconds

---

## Scene 8: Task Persistence — Browser Reload

**Features Demonstrated**: Task Persistence (Feature 6)
**Duration**: 10 seconds
**Mockup**: `05-ui-mockups/scene-08-persistence.html`

### Screenshot Description

App shown after a browser page reload:

- "Tasks saved automatically" green badge below the logo
- Full task list intact (same tasks as before reload)
- One completed task (strikethrough + filled checkbox)
- Three pending tasks
- Blue info banner at bottom: "↻ Page reloaded — your tasks are still here, saved locally."

### Narration

"And your tasks are always safe. Daily Todos saves everything automatically to your browser. Reload the page, close the tab, come back later — your list is exactly where you left it."

### Animation

- Show browser address bar and reload button
- Simulate page reload (brief white flash)
- App reappears instantly with all tasks intact
- Green "Tasks saved automatically" badge pulses once
- Info banner slides in at the bottom
- Duration: 8-second reload demonstration

### User Action

1. Camera pans to browser reload button
2. Reload triggered
3. App loads — tasks reappear unchanged
4. Badge and banner confirm persistence

### Technical Specs

- Camera: Full browser view showing reload, then app
- Transition: Brief white flash simulating reload
- Text overlay: "Your tasks are always saved"
- Duration: 10 seconds
