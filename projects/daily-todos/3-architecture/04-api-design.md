# API Design

## Daily Todos MVP — API Specification

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Status**: **NOT REQUIRED FOR MVP** (Client-side only)  
**Target**: Phase 2+ (when cloud sync needed)

---

## MVP Scope

For **Daily Todos MVP**, no backend API is required. All operations are client-side using browser localStorage:

- ✅ Add task (client-side)
- ✅ View tasks (client-side)
- ✅ Edit task (client-side)
- ✅ Mark complete (client-side)
- ✅ Delete task (client-side)
- ✅ Persist data (localStorage)

**No server communication needed for MVP phase.**

---

## Future API Design (Phase 2+)

When adding cloud synchronization, team features, or multi-device support, use this API design:

### Base URL

```
https://api.dailytodos.com/v1
```

### Authentication

```
Header: Authorization: Bearer {token}
```

---

## Endpoints (Phase 2+)

### Tasks Resource

#### GET /tasks

**Retrieve all tasks for authenticated user**

```
GET /tasks
Authorization: Bearer {token}
Content-Type: application/json

Response 200 OK:
{
  "tasks": [
    {
      "id": "task-uuid-1",
      "text": "Call Sarah about project",
      "completed": false,
      "createdAt": 1717969200000,
      "updatedAt": 1717969200000
    },
    ...
  ],
  "total": 42,
  "timestamp": 1717969300000
}
```

---

#### GET /tasks/{id}

**Retrieve single task**

```
GET /tasks/task-uuid-1
Authorization: Bearer {token}

Response 200 OK:
{
  "id": "task-uuid-1",
  "text": "Call Sarah about project",
  "completed": false,
  "createdAt": 1717969200000,
  "updatedAt": 1717969200000
}

Response 404 Not Found:
{
  "error": "Task not found"
}
```

---

#### POST /tasks

**Create new task**

```
POST /tasks
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "text": "Call Sarah about project"
}

Response 201 Created:
{
  "id": "task-uuid-1",
  "text": "Call Sarah about project",
  "completed": false,
  "createdAt": 1717969300000,
  "updatedAt": 1717969300000
}

Response 400 Bad Request:
{
  "error": "Text is required and must be 1-200 characters"
}
```

---

#### PATCH /tasks/{id}

**Update task**

```
PATCH /tasks/task-uuid-1
Authorization: Bearer {token}
Content-Type: application/json

Request (update text):
{
  "text": "Call Sarah about new project"
}

Request (toggle completion):
{
  "completed": true
}

Response 200 OK:
{
  "id": "task-uuid-1",
  "text": "Call Sarah about new project",
  "completed": true,
  "createdAt": 1717969200000,
  "updatedAt": 1717969300000
}

Response 404 Not Found:
{
  "error": "Task not found"
}
```

---

#### DELETE /tasks/{id}

**Delete task**

```
DELETE /tasks/task-uuid-1
Authorization: Bearer {token}

Response 204 No Content
(empty body)

Response 404 Not Found:
{
  "error": "Task not found"
}
```

---

### Batch Operations (Phase 2+)

#### POST /tasks/batch

**Create multiple tasks**

```
POST /tasks/batch
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "tasks": [
    { "text": "Task 1" },
    { "text": "Task 2" },
    { "text": "Task 3" }
  ]
}

Response 201 Created:
{
  "created": 3,
  "tasks": [
    { "id": "...", "text": "Task 1", ... },
    ...
  ]
}
```

---

#### PATCH /tasks/batch

**Update multiple tasks**

```
PATCH /tasks/batch
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "updates": [
    { "id": "task-1", "completed": true },
    { "id": "task-2", "text": "Updated text" }
  ]
}

Response 200 OK:
{
  "updated": 2,
  "tasks": [...]
}
```

---

#### DELETE /tasks/batch

**Delete multiple tasks**

```
DELETE /tasks/batch
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "ids": ["task-uuid-1", "task-uuid-2"]
}

Response 204 No Content
(empty body)
```

---

## Error Codes

| Code | Meaning           | Response                        |
| ---- | ----------------- | ------------------------------- |
| 200  | OK                | Success with response body      |
| 201  | Created           | Resource created successfully   |
| 204  | No Content        | Success with empty body         |
| 400  | Bad Request       | Invalid input                   |
| 401  | Unauthorized      | Missing/invalid token           |
| 403  | Forbidden         | Not allowed (wrong user)        |
| 404  | Not Found         | Resource doesn't exist          |
| 409  | Conflict          | Data conflict (concurrent edit) |
| 429  | Too Many Requests | Rate limit exceeded             |
| 500  | Server Error      | Backend error                   |

---

## Rate Limiting (Phase 2+)

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1717969360
```

- **Limit**: 1000 requests per hour per user
- **Burst**: 100 requests per minute

---

## Pagination (Phase 2+)

For large task lists:

```
GET /tasks?page=1&pageSize=50&sortBy=createdAt&order=desc

Response:
{
  "tasks": [...],
  "page": 1,
  "pageSize": 50,
  "total": 1250,
  "totalPages": 25,
  "hasNextPage": true
}
```

---

## Filtering & Sorting (Phase 2+)

```
GET /tasks?completed=false&sortBy=createdAt&order=desc

Filters:
- completed: boolean
- createdAfter: timestamp
- createdBefore: timestamp
- text: search string (substring match)

Sort options:
- createdAt (default)
- updatedAt
- text (alphabetical)
```

---

## Real-Time Updates (Phase 2+)

### WebSocket Connection

```
ws://api.dailytodos.com/v1/tasks/subscribe

Message (task created):
{
  "type": "task.created",
  "task": {...}
}

Message (task updated):
{
  "type": "task.updated",
  "task": {...}
}

Message (task deleted):
{
  "type": "task.deleted",
  "id": "task-uuid-1"
}
```

---

## Sync Strategy (Phase 2+)

### Offline-First Approach

```
Client-side:
1. User creates task (saved to localStorage immediately)
2. Client queues API call
3. When online, POST to /tasks/batch
4. Receive server task IDs
5. Update localStorage with server IDs
6. Sync timestamps with server time

Conflict resolution:
- Last-write-wins (server timestamp authoritative)
- Or: Client-local-wins (for fast UX)
```

---

## SDK/Client Library (Phase 2+)

### TypeScript Client

```typescript
import { DailyTodosClient } from "@dailytodos/sdk";

const client = new DailyTodosClient({
  baseUrl: "https://api.dailytodos.com/v1",
  token: "auth-token",
});

// Create task
const task = await client.tasks.create({ text: "New task" });

// Get all tasks
const tasks = await client.tasks.list();

// Update task
await client.tasks.update("task-id", { completed: true });

// Delete task
await client.tasks.delete("task-id");

// Batch operations
await client.tasks.batch.create([{ text: "Task 1" }, { text: "Task 2" }]);
```

---

## Implementation Timeline (Phase 2+)

**Week 1**: API design & database setup
**Week 2**: Authentication system
**Week 3**: Task endpoints (CRUD)
**Week 4**: Sync & offline-first logic
**Week 5**: Real-time updates (WebSocket)

---

## Notes

**For MVP (Current Phase)**:

- All operations are client-side
- No server infrastructure needed
- No API implementation required
- Migrate to backend in Phase 2

**For Phase 2+**:

- Use this API design
- Add user authentication
- Implement PostgreSQL backend
- Deploy API servers
- Add real-time synchronization

---

## Next Steps

✅ **API design documented** (for future phases)

⏭️ **Phase 5**: MVP Implementation starts

- No backend API needed
- Focus on React components
- Use localStorage for persistence
