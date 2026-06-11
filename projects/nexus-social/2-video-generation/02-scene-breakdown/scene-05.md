# Scene 05 — Reactions & Comments

**Feature(s) Demonstrated**: F5 — Reactions, F6 — Comments  
**Duration**: 12 seconds  
**Mockup**: `05-ui-mockups/scene-05.html`  
**Screenshot**: `05-ui-mockups/scene-05-screenshot.png`

## Screenshot Description
A post card expanded to show comments section. Post has a mountain photo, 24 likes count with filled-blue Like button. Comments section shows 3 comments with reply threads (1 level deep). Comment input box at bottom with "Write a comment…" placeholder.

## Key UI Elements
- Post card with image
- Reaction bar: "👍 Like (24)" — Like button highlighted blue when active
- "💬 Comment (8)" counter
- "↗ Share" button
- Comments section (expanded):
  - Comment list with commenter avatar, name, text, timestamp
  - Reply button under each comment
  - 1 reply shown indented
- Comment input: avatar + text field + Send button

## Interactive Elements
- Like button toggle (blue fill animation on click)
- Like count increments
- Comment field → type → press Enter → comment appears
- Reply button → reply input appears inline
- "View more replies" expand link

## Screen Flow
Post displayed → cursor clicks Like (button fills blue, count increments) → cursor clicks comment field → types comment → sends → comment appears at bottom of list

## User Action
1. Cursor clicks Like on the mountain post → button turns blue, 24→25
2. Clicks comment area → types "Stunning view! 😍"
3. Presses Enter → comment appears instantly at bottom
4. Clicks "Reply" on another comment → types "Totally agree!"
5. Reply appears indented below

## Narration
*"Engage naturally — like posts and join conversations in real time."*

## Animation
- Like button pulse on click (scale up briefly)
- Count increments with small animation
- Comment text types in field
- New comment slides in from bottom
- Reply indents with subtle animation

## Technical Specs
- Duration: 12s
- Camera: Zoomed into post card, comments visible
- Transition: Fade to Scene 06
- Text overlay: "React & Comment" label
