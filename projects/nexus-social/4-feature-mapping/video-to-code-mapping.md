# Video-to-Code Mapping — Nexus Social

## Scene → Feature → Code Component Map

---

### Scene 01 (0:00–0:10) — Landing & Sign Up → F1 Auth
- **Mockup**: `scene-01-screenshot.png`
- **Frontend**: `src/app/page.tsx` (landing), `src/app/(auth)/register/page.tsx`
- **Components**: `components/layout/LandingHero.tsx`, `components/auth/RegisterForm.tsx`
- **Backend**: `POST /api/v1/auth/register` → `routes/auth.routes.ts` → `services/auth.service.ts`
- **Database**: `User` table — insert new row, hash password

### Scene 02 (0:10–0:22) — Profile Setup → F2 Profile
- **Mockup**: `scene-02-screenshot.png`
- **Frontend**: `src/app/(app)/profile/[username]/page.tsx`
- **Components**: `components/profile/ProfileHeader.tsx`, `components/profile/EditProfileModal.tsx`
- **Backend**: `GET/PATCH /api/v1/users/me`, `POST /api/v1/uploads/presign`
- **Database**: `User` — update bio, profilePhoto, coverPhoto

### Scene 03 (0:22–0:34) — Home Feed → F3 Feed
- **Mockup**: `scene-03-screenshot.png`
- **Frontend**: `src/app/(app)/feed/page.tsx`
- **Components**: `components/feed/FeedList.tsx`, `components/feed/PostCard.tsx`, `components/feed/PostComposer.tsx`
- **Backend**: `GET /api/v1/posts/feed` → `services/feed.service.ts`
- **Database**: `Post` JOIN `Friendship` — friends' posts, ordered by `createdAt DESC`
- **Cache**: Redis `feed:{userId}` TTL 5min

### Scene 04 (0:34–0:49) — Create Post → F4 Posts
- **Mockup**: `scene-04-screenshot.png`
- **Frontend**: `components/feed/PostComposer.tsx`, `components/feed/PostComposerModal.tsx`
- **Backend**: `POST /api/v1/posts` → `controllers/post.controller.ts` → `services/post.service.ts`
- **Database**: `Post` — insert, invalidate friends' feed cache
- **Storage**: S3 presigned upload → `services/upload.service.ts`
- **WebSocket**: emit `new_post` to online friends via `/notifications` namespace

### Scene 05 (0:49–1:01) — Reactions & Comments → F5+F6
- **Mockup**: `scene-05-screenshot.png`
- **Frontend**: `components/feed/ReactionBar.tsx`, `components/feed/CommentSection.tsx`, `components/feed/CommentItem.tsx`
- **Backend**: `POST/DELETE /api/v1/reactions/posts/:id`, `GET/POST /api/v1/comments/posts/:id`
- **Database**: `Reaction` (upsert/delete), `Comment` (insert with optional parentId)
- **WebSocket**: emit `post_reaction` / `new_comment` to post author

### Scene 06 (1:01–1:09) — Share Post → F7 Share
- **Mockup**: `scene-06-screenshot.png`
- **Frontend**: `components/feed/ShareModal.tsx`
- **Backend**: `POST /api/v1/posts/:id/share` → `services/post.service.ts`
- **Database**: `Post` with `parentPostId` set to original post

### Scene 07 (1:09–1:21) — Find & Add Friends → F8+F11
- **Mockup**: `scene-07-screenshot.png`
- **Frontend**: `src/app/(app)/people/page.tsx`, `components/people/UserCard.tsx`, `components/people/FriendRequests.tsx`
- **Backend**: `GET /api/v1/users/search`, `POST /api/v1/friends/:userId`, `PATCH /api/v1/friends/:userId/accept`
- **Database**: `Friendship` — insert PENDING, update ACCEPTED
- **WebSocket**: emit `friend_request` to target user

### Scene 08 (1:21–1:36) — Direct Messaging → F9 DMs
- **Mockup**: `scene-08-screenshot.png`
- **Frontend**: `src/app/(app)/messages/page.tsx`
- **Components**: `components/messages/ConversationList.tsx`, `components/messages/ChatPanel.tsx`, `components/messages/MessageBubble.tsx`, `components/messages/TypingIndicator.tsx`
- **Backend**: `GET /api/v1/messages/conversations`, Socket.io `/chat` namespace → `socket.ts`
- **Database**: `Conversation`, `ConversationParticipant`, `Message`
- **WebSocket**: `send_message` → save to DB → emit `message_received`

### Scene 09 (1:36–1:46) — Notifications → F10
- **Mockup**: `scene-09-screenshot.png`
- **Frontend**: `components/notifications/NotificationPanel.tsx`, `components/notifications/NotificationItem.tsx`
- **Backend**: `GET /api/v1/notifications`, `PATCH /api/v1/notifications/read-all`
- **Database**: `Notification` — query by userId, mark isRead
- **WebSocket**: Socket.io `/notifications` namespace → push `notification` event

### Scene 10 (1:46–1:50) — Settings → F12 Privacy
- **Mockup**: `scene-10-screenshot.png`
- **Frontend**: `src/app/(app)/settings/page.tsx`
- **Components**: `components/settings/PrivacySettings.tsx`, `components/settings/NotificationPreferences.tsx`
- **Backend**: `PATCH /api/v1/users/me` (profileVisibility field)
- **Database**: `User.profileVisibility` enum update
