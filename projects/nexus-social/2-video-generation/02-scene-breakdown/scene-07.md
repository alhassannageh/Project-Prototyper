# Scene 07 — Find & Add Friends

**Feature(s) Demonstrated**: F8 — Friend System, F11 — Search  
**Duration**: 12 seconds  
**Mockup**: `05-ui-mockups/scene-07.html`  
**Screenshot**: `05-ui-mockups/scene-07-screenshot.png`

## Screenshot Description
Search results page showing 4 user cards. Search bar at top has "Marcus Chen" typed. User cards show avatar, name, mutual friends count, and "Add Friend" / "Friends" / "Pending" buttons. One card shows "Pending" state, one shows "Friends" (already connected).

## Key UI Elements
- Search bar with active search text "Marcus"
- Results header: "People matching 'Marcus'"
- User cards:
  - Avatar (photo)
  - Full name
  - "X mutual friends"
  - Action button: "Add Friend" (blue) / "Friends ✓" (grey) / "Pending ⏳"
- Pending requests panel (right sidebar or separate tab)
- "Friend Requests" tab showing incoming requests with Accept/Decline buttons

## Interactive Elements
- Search bar input
- "Add Friend" button → changes to "Pending" with animation
- "Accept" button on incoming request → changes to "Friends ✓"
- "Decline" button on request

## Screen Flow
Search bar → type name → results appear → click "Add Friend" → button state changes to "Pending" → cut to notification view showing someone accepted → button shows "Friends ✓"

## User Action
1. User clicks search bar, types "Marcus"
2. Results appear (4 user cards)
3. Clicks "Add Friend" on Marcus Chen → button changes to "Pending ⏳"
4. Scene shifts to notification: "Marcus Chen accepted your request"
5. Profile button now shows "Friends ✓"
6. Quick cut: incoming request view → "Accept" clicked → "Friends ✓"

## Narration
*"Find people you know and grow your network with a single click."*

## Animation
- Search text types in bar
- Results slide in from bottom
- "Add Friend" → "Pending" button state transition (smooth color/text change)
- Notification badge appears on bell icon
- Accept button click → "Friends ✓" with checkmark animation

## Technical Specs
- Duration: 12s
- Camera: Search bar focus, then pan to results cards
- Transition: Slide to Scene 08
- Text overlay: "Find Friends" label
