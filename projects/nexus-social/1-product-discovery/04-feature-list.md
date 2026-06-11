# Feature List — Nexus Social

---

## Core Features (MVP)

### F1 — Authentication
- User registration (name, email, password, date of birth)
- Email verification
- Login / logout
- Password reset via email
- Persistent sessions (remember me)

### F2 — User Profile
- Profile photo upload
- Cover photo upload
- Bio / about text
- Display name and username
- Friends count
- Post timeline on profile page
- Edit profile page
- Public / friends-only profile visibility

### F3 — News Feed
- Chronological feed of posts from friends
- Infinite scroll / pagination
- Post cards with author avatar, name, timestamp, content
- Empty state (onboarding suggestions for new users)
- Feed refresh

### F4 — Post Creation
- Text posts
- Image upload (single image per post, MVP)
- Link preview (auto-fetched metadata)
- Audience selector: Everyone / Friends only
- Delete own post
- Edit own post

### F5 — Post Reactions
- Like button (👍) — single reaction for MVP
- Reaction count displayed
- Toggle like on/off
- Reaction list (who liked)

### F6 — Comments
- Comment on any post
- Nested replies (one level deep)
- Edit own comment
- Delete own comment
- Comment count on post card

### F7 — Share / Repost
- Share a post to own timeline with optional caption
- Share count displayed on original post

### F8 — Friend System
- Search users by name / username
- View public profile before connecting
- Send friend request
- Accept / decline friend request
- Remove friend
- Friends list page
- Pending requests page
- Friend suggestion (basic: mutual friends)

### F9 — Direct Messaging
- Conversation list (inbox)
- Real-time 1-to-1 messaging (WebSocket)
- Message read receipts
- Typing indicator
- Message history (persistent)
- Send text messages (MVP — no media in messages)

### F10 — Notifications
- In-app notification center
- Notification types:
  - New friend request
  - Friend request accepted
  - Reaction on own post
  - Comment on own post
  - Reply to own comment
  - New message received
- Unread count badge on bell icon
- Mark all as read
- Click notification → navigate to relevant content

### F11 — Search
- Search users by name or username
- Search results page with user cards
- "Add Friend" action from search results

### F12 — Privacy & Settings
- Change password
- Email notification preferences (on/off)
- Profile visibility: Public / Friends only
- Block user (basic — hides content, prevents messaging)

---

## Nice-to-Have Features (Post-MVP)

- Photo albums / media gallery
- Stories (24-hour ephemeral posts)
- Groups and communities
- Events
- Pages for businesses/creators
- Marketplace
- Video posts
- Reactions beyond Like (Love, Haha, Sad, Angry, Wow)
- GIF support in posts and messages
- Voice/video calls
- Live streaming
- Polls in posts
- Link shortener / analytics
- Dark mode
- Mobile apps (iOS / Android)
- Two-factor authentication
- Activity log
- Data export (GDPR compliance)
