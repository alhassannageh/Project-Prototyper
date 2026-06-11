# Scene 09 — Notification Center

**Feature(s) Demonstrated**: F10 — Notifications  
**Duration**: 10 seconds  
**Mockup**: `05-ui-mockups/scene-09.html`  
**Screenshot**: `05-ui-mockups/scene-09-screenshot.png`

## Screenshot Description
Notification dropdown panel open from the bell icon in navbar. Shows a list of 6 notifications with icons, sender avatars, descriptions, and timestamps. Unread ones have a blue left border or light blue background. "Mark all as read" button at top-right of panel.

## Key UI Elements
- Bell icon in navbar with red badge "5" (unread count)
- Notification panel dropdown:
  - "Notifications" heading
  - "Mark all as read" button
  - Notification rows:
    - [Avatar] **Marcus Chen** reacted to your post — 2m ago 🔵
    - [Avatar] **Sarah** commented: "Amazing photo!" — 5m ago 🔵
    - [Avatar] **James** sent you a friend request — 10m ago 🔵
    - [Avatar] **Diane** accepted your friend request — 1h ago
    - [Avatar] **Marcus Chen** replied to your comment — 2h ago
    - [Avatar] **System** Welcome to Nexus Social! — 1d ago

## Interactive Elements
- Bell icon click → panel opens/closes
- Notification row click → navigates to relevant post/profile/conversation
- "Mark all as read" → all notifications clear blue highlight
- Unread badge disappears after "Mark all as read"

## Screen Flow
Bell icon shows badge "5" → click → panel drops down → user reads notifications → clicks on "Marcus reacted" → navigates to that post with reaction highlighted

## User Action
1. Bell icon in navbar shows "5" badge
2. User clicks bell → notification panel drops down
3. Reads: "Marcus Chen reacted to your post", "Sarah commented…"
4. Clicks "James sent you a friend request" → navigates to profile
5. Returns to feed → clicks "Mark all as read" → badge disappears

## Narration
*"Stay on top of every interaction — reactions, comments, and friend requests, all in one place."*

## Animation
- Bell icon badge pulses
- Panel drops down smoothly
- Notification rows highlight on hover
- Click → panel closes + page navigates (blur transition)
- "Mark all as read" → blue highlights fade out, badge count goes to 0

## Technical Specs
- Duration: 10s
- Camera: Focused on top-right navbar, then zoomed into notification panel
- Transition: Fade to Scene 10
- Text overlay: "Notifications" label
