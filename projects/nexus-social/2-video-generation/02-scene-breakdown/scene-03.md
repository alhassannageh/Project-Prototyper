# Scene 03 — Home Feed

**Feature(s) Demonstrated**: F3 — News Feed  
**Duration**: 12 seconds  
**Mockup**: `05-ui-mockups/scene-03.html`  
**Screenshot**: `05-ui-mockups/scene-03-screenshot.png`

## Screenshot Description
The main home feed with top navigation bar (Nexus logo, search bar, nav icons, profile avatar). Feed shows 3 post cards from friends: text post, photo post with reactions, and a shared link. Left sidebar shows profile summary and friend shortcuts.

## Key UI Elements
- Top navbar: Nexus logo, search, Home/Messages/Notifications icons, profile avatar
- Left sidebar: profile thumbnail, quick stats, friend shortcuts
- Post cards with: author avatar, name, timestamp, audience icon, post content, image (if any), reaction bar (Like + count, Comment + count, Share)
- "What's on your mind?" create-post input bar at top of feed
- Right sidebar: friend suggestions (3 users with "Add Friend" buttons)

## Interactive Elements
- "What's on your mind?" → opens post composer
- Like button on each post
- Comment count (click → expands comments)
- Friend suggestion "Add Friend" button

## Screen Flow
Home feed displays chronologically sorted friend posts → user scrolls → new posts appear

## User Action
1. User lands on home feed after login
2. Scrolls through 2–3 friend posts
3. Pauses on photo post with reactions

## Narration
*"Your home feed shows every update from your network — no algorithms hiding what matters."*

## Animation
- Feed scrolls slowly (smooth scroll animation)
- Like reaction pulses on one post
- Comment count increments as notification
- Highlight/zoom on one post card briefly

## Technical Specs
- Duration: 12s
- Camera: Full-page view, slow scroll
- Transition: Fade to Scene 04
- Text overlay: "Your Feed" label
