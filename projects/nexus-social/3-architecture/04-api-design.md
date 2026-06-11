# API Design — Nexus Social

## Conventions

- **Base URL**: `https://api.nexussocial.com/api/v1`
- **Auth**: Bearer JWT in `Authorization` header (access token)
- **Refresh**: httpOnly cookie `refresh_token`
- **Response format**: `{ data, error, meta }` envelope
- **Pagination**: cursor-based (`?cursor=<id>&limit=20`)
- **Errors**: RFC 7807 Problem Details (`{ type, title, status, detail }`)

---

## Auth Routes — `/api/v1/auth`

| Method | Path | Body | Response | Auth |
|--------|------|------|----------|------|
| POST | `/register` | `{ firstName, lastName, email, password, dateOfBirth }` | `{ user, accessToken }` + cookie | ❌ |
| POST | `/login` | `{ email, password }` | `{ user, accessToken }` + cookie | ❌ |
| POST | `/logout` | — | 204 | ✅ |
| POST | `/refresh` | — (reads cookie) | `{ accessToken }` | ❌ |
| POST | `/forgot-password` | `{ email }` | 202 | ❌ |
| POST | `/reset-password` | `{ token, newPassword }` | 200 | ❌ |

---

## User Routes — `/api/v1/users`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/me` | Current user profile | ✅ |
| PATCH | `/me` | Update profile (bio, displayName) | ✅ |
| GET | `/:username` | View any user profile | ✅ |
| GET | `/search?q=name` | Search users by name/username | ✅ |
| POST | `/me/avatar` | Upload profile photo (presigned flow) | ✅ |
| POST | `/me/cover` | Upload cover photo | ✅ |

---

## Post Routes — `/api/v1/posts`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/feed` | Paginated friend feed | ✅ |
| POST | `/` | Create post `{ content, imageKey?, audience }` | ✅ |
| GET | `/:postId` | Get single post | ✅ |
| PATCH | `/:postId` | Edit own post | ✅ |
| DELETE | `/:postId` | Soft-delete own post | ✅ |
| POST | `/:postId/share` | Share/repost `{ content? }` | ✅ |
| GET | `/user/:userId` | User's timeline posts | ✅ |

---

## Reaction Routes — `/api/v1/reactions`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | `/posts/:postId` | Like a post | ✅ |
| DELETE | `/posts/:postId` | Unlike a post | ✅ |
| GET | `/posts/:postId` | List who liked (paginated) | ✅ |
| POST | `/comments/:commentId` | Like a comment | ✅ |
| DELETE | `/comments/:commentId` | Unlike a comment | ✅ |

---

## Comment Routes — `/api/v1/comments`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/posts/:postId` | Paginated comments on a post | ✅ |
| POST | `/posts/:postId` | Create comment `{ content, parentId? }` | ✅ |
| PATCH | `/:commentId` | Edit own comment | ✅ |
| DELETE | `/:commentId` | Soft-delete own comment | ✅ |

---

## Friend Routes — `/api/v1/friends`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/` | My friends list | ✅ |
| GET | `/requests/incoming` | Incoming friend requests | ✅ |
| GET | `/requests/sent` | Sent friend requests | ✅ |
| GET | `/suggestions` | Friend suggestions (mutual friends) | ✅ |
| POST | `/:userId` | Send friend request | ✅ |
| PATCH | `/:userId/accept` | Accept friend request | ✅ |
| PATCH | `/:userId/decline` | Decline friend request | ✅ |
| DELETE | `/:userId` | Remove friend | ✅ |
| POST | `/:userId/block` | Block user | ✅ |
| DELETE | `/:userId/block` | Unblock user | ✅ |

---

## Message Routes — `/api/v1/messages`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/conversations` | List all conversations (sorted by lastMessageAt) | ✅ |
| POST | `/conversations` | Start conversation `{ userId }` | ✅ |
| GET | `/conversations/:convId` | Get conversation + messages (paginated) | ✅ |
| POST | `/conversations/:convId` | Send message (REST fallback, prefer WS) | ✅ |

---

## Notification Routes — `/api/v1/notifications`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/` | Paginated notifications | ✅ |
| GET | `/unread-count` | Unread badge count | ✅ |
| PATCH | `/read-all` | Mark all notifications read | ✅ |
| PATCH | `/:id/read` | Mark single notification read | ✅ |

---

## Upload Routes — `/api/v1/uploads`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | `/presign` | Get presigned S3 PUT URL `{ fileType, folder }` | ✅ |

---

## Socket.io Events

### Namespace: `/chat`

**Client → Server:**
| Event | Payload | Description |
|-------|---------|-------------|
| `join_conversation` | `{ conversationId }` | Subscribe to conversation room |
| `send_message` | `{ conversationId, content }` | Send a DM |
| `typing` | `{ conversationId }` | Typing indicator start |
| `stop_typing` | `{ conversationId }` | Typing indicator stop |
| `read_messages` | `{ conversationId }` | Mark conversation as read |

**Server → Client:**
| Event | Payload | Description |
|-------|---------|-------------|
| `message_received` | `{ message }` | New message in conversation |
| `user_typing` | `{ userId, conversationId }` | Someone is typing |
| `user_stopped_typing` | `{ userId, conversationId }` | Typing stopped |
| `messages_read` | `{ conversationId, userId }` | Read receipt |

### Namespace: `/notifications`

**Server → Client:**
| Event | Payload | Description |
|-------|---------|-------------|
| `notification` | `{ notification }` | New notification (any type) |
| `friend_request` | `{ from, friendshipId }` | Incoming friend request |
| `post_reaction` | `{ actor, postId }` | Someone liked your post |
| `new_comment` | `{ actor, postId, commentId }` | Comment on your post |

---

## Response Examples

### `POST /api/v1/auth/login`
```json
{
  "data": {
    "user": {
      "id": "clx...",
      "username": "sarahmitchell",
      "displayName": "Sarah Mitchell",
      "profilePhoto": "https://cdn.nexussocial.com/avatars/..."
    },
    "accessToken": "eyJhbGci..."
  }
}
```

### `GET /api/v1/posts/feed?cursor=clx...&limit=10`
```json
{
  "data": {
    "posts": [{ "id": "...", "author": {...}, "content": "...", "imageUrl": "...", "reactionCount": 24, "commentCount": 8, "isLiked": true, "createdAt": "..." }],
    "nextCursor": "clx..."
  }
}
```

### Error Response
```json
{
  "error": {
    "type": "https://nexussocial.com/errors/unauthorized",
    "title": "Unauthorized",
    "status": 401,
    "detail": "Access token expired or invalid"
  }
}
```
