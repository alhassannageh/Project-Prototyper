# Scene 04 — Create a Post

**Feature(s) Demonstrated**: F4 — Post Creation  
**Duration**: 15 seconds  
**Mockup**: `05-ui-mockups/scene-04.html`  
**Screenshot**: `05-ui-mockups/scene-04-screenshot.png`

## Screenshot Description
Post composer modal overlaying the feed. Shows a full post editor: profile avatar, text area with placeholder "What's on your mind, Sarah?", an attached image preview (travel photo), audience selector dropdown showing "Friends", and a blue "Post" button.

## Key UI Elements
- Modal overlay with composer
- User avatar (top-left)
- Text area (multi-line, auto-expand)
- Image thumbnail preview with "×" remove button
- Toolbar icons: Photo/Video, Emoji, Audience
- Audience dropdown: Everyone / Friends / Only Me
- "Post" button (primary blue, disabled until content added)
- "Cancel" link

## Interactive Elements
- Text area typing animation
- Photo icon click → file picker
- Image preview appears
- Audience selector dropdown
- "Post" button enables when content present
- Post button click → modal closes, post appears at top of feed

## Screen Flow
"What's on your mind?" bar → click → composer modal opens → type caption → attach photo → select audience → click Post → post appears in feed

## User Action
1. Sarah clicks "What's on your mind?"
2. Composer modal opens
3. Types: "Exploring the mountains this weekend! 🏔️"
4. Clicks photo icon → image of mountains appears
5. Sets audience to "Friends"
6. Clicks "Post"
7. Modal closes — new post appears at top of feed

## Narration
*"Sharing a moment is effortless — add text, a photo, choose your audience, and post."*

## Animation
- Modal appears with scale-in animation
- Text types character by character
- Photo attaches with preview animation
- Audience dropdown opens and selects "Friends"
- "Post" button glows, gets clicked
- Post slides into top of feed

## Technical Specs
- Duration: 15s
- Camera: Zoom into composer modal
- Transition: Zoom out to feed with new post visible (Scene 05)
- Text overlay: "Create Post" label
