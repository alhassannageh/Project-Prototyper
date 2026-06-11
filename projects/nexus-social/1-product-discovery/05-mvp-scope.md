# MVP Scope — Nexus Social

## MVP Definition

The MVP delivers the **core social graph loop**: register → build profile → connect with friends → post content → engage (react, comment, share) → message friends → receive notifications.

Everything else is post-MVP.

---

## In Scope (MVP)

| Feature | Priority | Complexity |
|---------|----------|------------|
| F1 — Authentication (register, login, reset) | P0 | Medium |
| F2 — User Profile (view, edit, photo) | P0 | Medium |
| F3 — News Feed (friends' posts, scroll) | P0 | High |
| F4 — Post Creation (text + image) | P0 | Medium |
| F5 — Post Reactions (like/unlike) | P0 | Low |
| F6 — Comments (post, reply, delete) | P0 | Medium |
| F7 — Share / Repost | P1 | Medium |
| F8 — Friend System (request, accept, remove) | P0 | Medium |
| F9 — Direct Messaging (real-time 1:1) | P1 | High |
| F10 — Notifications (in-app) | P1 | Medium |
| F11 — Search (users) | P1 | Low |
| F12 — Basic Privacy (profile visibility, block) | P1 | Low |

**P0** = Must ship for MVP launch  
**P1** = Should ship, MVP feels incomplete without it

---

## Out of Scope (MVP)

- Photo albums / media gallery
- Stories
- Groups & communities
- Events
- Pages
- Marketplace
- Video posts
- Multiple reactions (Love, Haha, etc.)
- GIFs in messages
- Voice/video calls
- Live streaming
- Polls
- Mobile native apps (iOS/Android)
- Two-factor authentication
- Dark mode
- Data export

---

## MVP Constraints

- **Platform**: Web only (responsive design for mobile browser)
- **Media**: Single image per post; no video uploads
- **Messaging**: Text only (no file/image sharing in DMs)
- **Authentication**: Email + password only (no OAuth SSO for MVP)
- **Scale**: Designed for hundreds of users initially; architecture supports scaling

---

## Definition of Done (MVP)

- [ ] User can register, verify email, and log in
- [ ] User can set up a profile with photo and bio
- [ ] User can view a personalized news feed
- [ ] User can create text + image posts
- [ ] User can react (like) and comment on posts
- [ ] User can share posts to their timeline
- [ ] User can search for, add, and remove friends
- [ ] User can send and receive real-time messages
- [ ] User receives in-app notifications for all activity
- [ ] User can control basic privacy settings
- [ ] Application is deployable and production-ready
