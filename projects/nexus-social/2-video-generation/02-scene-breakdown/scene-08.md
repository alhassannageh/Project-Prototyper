# Scene 08 — Direct Messaging

**Feature(s) Demonstrated**: F9 — Direct Messaging  
**Duration**: 15 seconds  
**Mockup**: `05-ui-mockups/scene-08.html`  
**Screenshot**: `05-ui-mockups/scene-08-screenshot.png`

## Screenshot Description
Full-page messaging view split into two panels. Left panel: conversation list with 4 contacts (avatar, name, last message preview, timestamp, unread badge). Right panel: open conversation with "Marcus Chen" — chat bubbles, typing indicator visible, message input box at bottom.

## Key UI Elements
**Left Panel (Conversation List)**:
- "Messages" heading
- Search conversations input
- Contact rows: avatar, name, last message snippet, time, unread dot (blue)

**Right Panel (Chat View)**:
- Chat header: avatar, name "Marcus Chen", "Active now" green dot
- Chat history: speech bubbles (own = blue right-aligned, other = grey left-aligned)
- Message timestamps
- Typing indicator ("Marcus is typing…" with animated dots)
- Input bar: text field "Type a message…", send button (blue arrow)
- Read receipt: "Seen ✓✓" under last sent message

## Interactive Elements
- Contact click → opens conversation
- Message input → type → Enter/Send button
- Typing indicator animation
- Real-time message appears without page reload
- Unread count badge updates

## Screen Flow
Messages icon click → conversation list → click Marcus → chat opens → type message → send → Marcus's reply appears instantly with typing indicator preceding it

## User Action
1. User clicks Messages icon in navbar
2. Conversation list opens
3. Clicks on Marcus Chen (unread badge visible)
4. Chat opens: sees last few messages
5. Types: "Hey! Are you free this weekend?"
6. Presses Enter — message appears in blue bubble (right-aligned)
7. "Marcus is typing…" indicator appears
8. Marcus's reply appears: "Yes! Let's plan something 🎉"
9. Read receipt shows "Seen ✓✓"

## Narration
*"Real-time messaging keeps you connected with the people who matter — instant, private, and always in sync."*

## Animation
- Messages icon click with notification badge clear animation
- Conversation list slides in
- Chat click → right panel slides in (two-panel layout)
- Message send → bubble slides in from right
- Typing indicator bounces (3 dots animation)
- Reply bubble slides in from left
- "Seen" receipt appears under sent message

## Technical Specs
- Duration: 15s
- Camera: Split-panel desktop view, focus on right chat panel
- Transition: Fade to Scene 09
- Text overlay: "Real-Time Messaging" label
