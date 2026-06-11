# Scene 06 — Share a Post

**Feature(s) Demonstrated**: F7 — Share / Repost  
**Duration**: 8 seconds  
**Mockup**: `05-ui-mockups/scene-06.html`  
**Screenshot**: `05-ui-mockups/scene-06-screenshot.png`

## Screenshot Description
Share modal open over the feed. Shows a "Share Post" dialog with the original post embedded (mini preview), a text area "Add a comment…", audience selector, and a "Share Now" button.

## Key UI Elements
- "Share" button on post card (highlighted/clicked state)
- Share modal dialog:
  - "Share Post" heading
  - User avatar + name
  - Optional caption text area
  - Embedded original post preview (mini card)
  - Audience selector
  - "Share Now" button (primary blue)
  - "Cancel" link

## Interactive Elements
- Share button click → modal appears
- Caption text field
- Share Now button → modal closes, shared post appears in feed

## Screen Flow
User clicks "Share" on a post → dialog appears with original post embedded → optionally adds comment → clicks "Share Now" → post appears on own timeline

## User Action
1. Cursor clicks "Share" on a friend's post
2. Share modal appears with embedded preview
3. User types "Everyone needs to see this! 🙌"
4. Clicks "Share Now"
5. Modal closes, shared post at top of feed with "Sarah shared Marcus's post" label

## Narration
*"Discovered something worth sharing? One click spreads it to your network."*

## Animation
- Share button click animation
- Modal scale-in appearance
- Caption text types
- "Share Now" click → confetti-like micro animation
- Modal closes → shared post slides in

## Technical Specs
- Duration: 8s
- Camera: Focused on share modal
- Transition: Fade to Scene 07
- Text overlay: "Share Posts" label
