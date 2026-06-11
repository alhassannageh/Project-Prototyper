# Database Schema — Nexus Social

## Prisma Schema

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────────
// USERS
// ─────────────────────────────────────────────

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  username      String    @unique
  displayName   String
  passwordHash  String
  profilePhoto  String?   // S3 key
  coverPhoto    String?   // S3 key
  bio           String?
  dateOfBirth   DateTime
  isVerified    Boolean   @default(false)
  profileVisibility Visibility @default(FRIENDS)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  posts         Post[]
  comments      Comment[]
  reactions     Reaction[]
  sentRequests     Friendship[] @relation("Requester")
  receivedRequests Friendship[] @relation("Addressee")
  sentMessages     Message[]
  conversations    ConversationParticipant[]
  notifications    Notification[]
  blockedUsers     Block[]      @relation("Blocker")
  blockedBy        Block[]      @relation("Blocked")
  refreshTokens    RefreshToken[]

  @@index([username])
  @@index([email])
}

enum Visibility {
  PUBLIC
  FRIENDS
  ONLY_ME
}

// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────

model RefreshToken {
  id        String   @id @default(cuid())
  token     String   @unique
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  expiresAt DateTime
  createdAt DateTime @default(now())

  @@index([userId])
}

// ─────────────────────────────────────────────
// FRIENDSHIPS
// ─────────────────────────────────────────────

model Friendship {
  id          String           @id @default(cuid())
  requesterId String
  addresseeId String
  status      FriendshipStatus @default(PENDING)
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt

  requester User @relation("Requester", fields: [requesterId], references: [id], onDelete: Cascade)
  addressee User @relation("Addressee", fields: [addresseeId], references: [id], onDelete: Cascade)

  @@unique([requesterId, addresseeId])
  @@index([addresseeId, status])
  @@index([requesterId, status])
}

enum FriendshipStatus {
  PENDING
  ACCEPTED
  DECLINED
  BLOCKED
}

// ─────────────────────────────────────────────
// BLOCKS
// ─────────────────────────────────────────────

model Block {
  id        String   @id @default(cuid())
  blockerId String
  blockedId String
  createdAt DateTime @default(now())

  blocker User @relation("Blocker", fields: [blockerId], references: [id], onDelete: Cascade)
  blocked User @relation("Blocked", fields: [blockedId], references: [id], onDelete: Cascade)

  @@unique([blockerId, blockedId])
}

// ─────────────────────────────────────────────
// POSTS
// ─────────────────────────────────────────────

model Post {
  id           String      @id @default(cuid())
  authorId     String
  content      String?
  imageKey     String?     // S3 key
  audience     Visibility  @default(FRIENDS)
  parentPostId String?     // for shares/reposts
  isDeleted    Boolean     @default(false)
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt

  author     User       @relation(fields: [authorId], references: [id], onDelete: Cascade)
  parentPost Post?      @relation("Shares", fields: [parentPostId], references: [id])
  shares     Post[]     @relation("Shares")
  comments   Comment[]
  reactions  Reaction[]

  @@index([authorId, createdAt(sort: Desc)])
  @@index([createdAt(sort: Desc)])
}

// ─────────────────────────────────────────────
// COMMENTS
// ─────────────────────────────────────────────

model Comment {
  id        String   @id @default(cuid())
  postId    String
  authorId  String
  parentId  String?  // for replies (one level deep)
  content   String
  isDeleted Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  post      Post      @relation(fields: [postId], references: [id], onDelete: Cascade)
  author    User      @relation(fields: [authorId], references: [id], onDelete: Cascade)
  parent    Comment?  @relation("Replies", fields: [parentId], references: [id])
  replies   Comment[] @relation("Replies")
  reactions Reaction[]

  @@index([postId, createdAt])
  @@index([parentId])
}

// ─────────────────────────────────────────────
// REACTIONS (Likes)
// ─────────────────────────────────────────────

model Reaction {
  id        String       @id @default(cuid())
  userId    String
  type      ReactionType @default(LIKE)
  postId    String?
  commentId String?
  createdAt DateTime     @default(now())

  user    User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  post    Post?    @relation(fields: [postId], references: [id], onDelete: Cascade)
  comment Comment? @relation(fields: [commentId], references: [id], onDelete: Cascade)

  @@unique([userId, postId])
  @@unique([userId, commentId])
  @@index([postId])
  @@index([commentId])
}

enum ReactionType {
  LIKE
  // LOVE, HAHA, WOW, SAD, ANGRY — post-MVP
}

// ─────────────────────────────────────────────
// DIRECT MESSAGING
// ─────────────────────────────────────────────

model Conversation {
  id           String   @id @default(cuid())
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  lastMessageAt DateTime?

  participants ConversationParticipant[]
  messages     Message[]

  @@index([lastMessageAt(sort: Desc)])
}

model ConversationParticipant {
  id             String   @id @default(cuid())
  conversationId String
  userId         String
  lastReadAt     DateTime?
  joinedAt       DateTime @default(now())

  conversation Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
  user         User         @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([conversationId, userId])
  @@index([userId])
}

model Message {
  id             String   @id @default(cuid())
  conversationId String
  senderId       String
  content        String
  isDeleted      Boolean  @default(false)
  createdAt      DateTime @default(now())

  conversation Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
  sender       User         @relation(fields: [senderId], references: [id], onDelete: Cascade)

  @@index([conversationId, createdAt(sort: Desc)])
  @@index([senderId])
}

// ─────────────────────────────────────────────
// NOTIFICATIONS
// ─────────────────────────────────────────────

model Notification {
  id         String           @id @default(cuid())
  userId     String           // recipient
  actorId    String?          // who triggered it
  type       NotificationType
  entityId   String?          // postId, commentId, friendshipId, messageId
  entityType String?          // "Post", "Comment", "Friendship", "Message"
  isRead     Boolean          @default(false)
  createdAt  DateTime         @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, isRead, createdAt(sort: Desc)])
}

enum NotificationType {
  FRIEND_REQUEST
  FRIEND_ACCEPTED
  POST_REACTION
  POST_COMMENT
  COMMENT_REPLY
  POST_SHARE
  NEW_MESSAGE
}
```

---

## Entity Relationship Summary

```
User ──< Post ──< Comment ──< Reaction
     ──< Reaction
     ──< Friendship (self-join, 2 roles)
     ──< Block (self-join, 2 roles)
     ──< ConversationParticipant >── Conversation ──< Message
     ──< Notification
     ──< RefreshToken

Post ──< Post (self-join: shares)
Comment ──< Comment (self-join: replies)
```

---

## Key Index Decisions

| Index | Purpose |
|-------|---------|
| `Post(authorId, createdAt DESC)` | User profile timeline |
| `Post(createdAt DESC)` | Global feed generation |
| `Friendship(addresseeId, status)` | Incoming requests lookup |
| `Message(conversationId, createdAt DESC)` | Chat history pagination |
| `Notification(userId, isRead, createdAt DESC)` | Notification center |

---

## Migrations Strategy

- Prisma migrations versioned in `database/migrations/`
- `prisma migrate deploy` runs in CI before each deployment
- Seed script in `database/seed.ts` for demo data (Sarah, Marcus, James, Diane)
