# Database Schema

## Daily Todos MVP — Data Structure

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Storage**: Browser localStorage (MVP) → PostgreSQL (Phase 2+)

---

## MVP Storage: Browser localStorage

### Storage Key

```
Key: "dailyTodos_tasks"
Type: String (JSON serialized)
Capacity: 5-10 MB per domain
Persistence: Until user clears browser cache
```

---

## Task Object Schema

```typescript
interface Task {
  id: string; // Unique identifier (UUID v4 or timestamp)
  text: string; // Task description (1-200 characters)
  completed: boolean; // Completion status (default: false)
  createdAt: number; // Unix timestamp (milliseconds)
  updatedAt: number; // Unix timestamp (milliseconds)
}
```

---

## localStorage Format

### Raw Storage

```json
{
  "dailyTodos_tasks": "[
    {
      \"id\": \"task-1717969200000\",
      \"text\": \"Call Sarah about project\",
      \"completed\": false,
      \"createdAt\": 1717969200000,
      \"updatedAt\": 1717969200000
    },
    {
      \"id\": \"task-1717969250000\",
      \"text\": \"Schedule meeting\",
      \"completed\": true,
      \"createdAt\": 1717969250000,
      \"updatedAt\": 1717969275000
    },
    {
      \"id\": \"task-1717969300000\",
      \"text\": \"Prepare presentation\",
      \"completed\": false,
      \"createdAt\": 1717969300000,
      \"updatedAt\": 1717969300000
    }
  ]"
}
```

### Parsed Format (In-Memory)

```typescript
const tasks = [
  {
    id: "task-1717969200000",
    text: "Call Sarah about project",
    completed: false,
    createdAt: 1717969200000,
    updatedAt: 1717969200000,
  },
  {
    id: "task-1717969250000",
    text: "Schedule meeting",
    completed: true,
    createdAt: 1717969250000,
    updatedAt: 1717969275000,
  },
  {
    id: "task-1717969300000",
    text: "Prepare presentation",
    completed: false,
    createdAt: 1717969300000,
    updatedAt: 1717969300000,
  },
];
```

---

## Field Specifications

| Field       | Type    | Required | Constraints         | Notes                   |
| ----------- | ------- | -------- | ------------------- | ----------------------- |
| `id`        | string  | Yes      | Unique, non-empty   | UUID or timestamp-based |
| `text`      | string  | Yes      | 1-200 characters    | Task description        |
| `completed` | boolean | Yes      | true/false          | Default: false          |
| `createdAt` | number  | Yes      | Unix timestamp (ms) | Immutable               |
| `updatedAt` | number  | Yes      | Unix timestamp (ms) | Updated on edits        |

---

## Operations

### Create Task

```javascript
function addTask(text) {
  const newTask = {
    id: `task-${Date.now()}`,
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  tasks.push(newTask);
  saveToStorage(tasks);
  return newTask;
}
```

### Read Tasks

```javascript
function loadTasks() {
  const stored = localStorage.getItem("dailyTodos_tasks");
  if (!stored) return [];

  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse tasks", e);
    return [];
  }
}
```

### Update Task (Toggle Completion)

```javascript
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  task.updatedAt = Date.now();
  saveToStorage(tasks);
  return task;
}
```

### Update Task (Edit Text)

```javascript
function editTask(id, newText) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.text = newText.trim();
  task.updatedAt = Date.now();
  saveToStorage(tasks);
  return task;
}
```

### Delete Task

```javascript
function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return;

  tasks.splice(index, 1);
  saveToStorage(tasks);
}
```

### Save to Storage

```javascript
function saveToStorage(tasks) {
  try {
    localStorage.setItem("dailyTodos_tasks", JSON.stringify(tasks));
  } catch (e) {
    if (e.name === "QuotaExceededError") {
      console.error("localStorage quota exceeded");
      // Prompt user to clear old tasks
    }
  }
}
```

---

## Data Validation

### Validation Rules

```typescript
function validateTask(task: Task): boolean {
  // ID: must be non-empty string
  if (typeof task.id !== "string" || !task.id.trim()) return false;

  // Text: must be 1-200 characters
  if (typeof task.text !== "string") return false;
  if (task.text.trim().length === 0) return false;
  if (task.text.length > 200) return false;

  // Completed: must be boolean
  if (typeof task.completed !== "boolean") return false;

  // Timestamps: must be valid numbers
  if (typeof task.createdAt !== "number" || task.createdAt < 0) return false;
  if (typeof task.updatedAt !== "number" || task.updatedAt < 0) return false;

  // updatedAt >= createdAt
  if (task.updatedAt < task.createdAt) return false;

  return true;
}
```

---

## Storage Capacity & Limits

| Metric            | Value         | Notes                    |
| ----------------- | ------------- | ------------------------ |
| Storage Quota     | 5-10 MB       | Per browser domain       |
| Max Tasks         | ~10,000       | Depending on text length |
| Typical Task Size | 100-300 bytes | JSON serialized          |
| Performance       | < 100ms       | For 1000 tasks           |

**Example**:

- Average task: 150 bytes
- 10,000 tasks: 1.5 MB
- Still well within 5-10 MB quota

---

## Migration Path to Backend (Phase 2+)

### PostgreSQL Schema (Future)

When moving to backend storage:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text VARCHAR(200) NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX (user_id, created_at DESC)
);
```

### Migration Strategy

1. **Phase 2 Preparation**:
   - Add backend API (Node.js + Express/FastAPI)
   - Create PostgreSQL database
   - Implement authentication

2. **Data Migration**:
   - Export tasks from localStorage
   - POST to backend API
   - Store in PostgreSQL

3. **Sync Logic**:
   - Client syncs localStorage with server
   - Conflict resolution (last-write-wins)
   - Offline-first approach

---

## Backup & Recovery

### MVP Backup Strategy

**Manual Export**:

```javascript
function exportTasks() {
  const tasks = loadTasks();
  const json = JSON.stringify(tasks, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `daily-todos-backup-${Date.now()}.json`;
  a.click();
}
```

**Manual Import**:

```javascript
function importTasks(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const tasks = JSON.parse(e.target.result);
      if (Array.isArray(tasks)) {
        saveToStorage(tasks);
        // Refresh UI
      }
    } catch (error) {
      console.error("Import failed", error);
    }
  };
  reader.readAsText(file);
}
```

### Future Backup (Phase 2+)

- Daily automatic cloud backups
- Version history
- Point-in-time recovery
- Team backup coordination

---

## Data Privacy & Security

### MVP Privacy

✅ **Data Stored Locally**:

- Never sent to server (MVP)
- Remains in browser
- User has complete control
- No data privacy concerns

### Future Security (Phase 2+)

- SSL/TLS encryption in transit
- Database encryption at rest
- GDPR compliance (data export/deletion)
- User data isolation
- Security audits

---

## Example Workflows

### New User First Visit

1. localStorage is empty
2. App loads, tasks = []
3. Empty state displayed
4. User adds first task
5. Task saved to localStorage
6. Page refreshed → task persists ✅

### Existing User Returns

1. User opens app
2. App loads localStorage
3. Tasks array retrieved
4. UI renders with all saved tasks
5. User can continue from where they left off

### User Exports Data

1. Click "Export" button
2. Tasks downloaded as JSON file
3. Can be backed up or shared
4. Can be imported into another device

---

## Performance Optimization

### Lazy Loading Tasks

For future when tasks > 1000:

```javascript
// Load in chunks
const CHUNK_SIZE = 100;
let loadedCount = 0;

function loadMoreTasks() {
  const allTasks = loadTasks();
  const nextChunk = allTasks.slice(loadedCount, loadedCount + CHUNK_SIZE);
  loadedCount += CHUNK_SIZE;
  return nextChunk;
}
```

### Pagination (Future)

```typescript
interface PaginatedTasks {
  items: Task[];
  total: number;
  page: number;
  pageSize: number;
}

function getPaginatedTasks(page: number, pageSize: number = 50) {
  const tasks = loadTasks();
  const start = page * pageSize;
  const end = start + pageSize;

  return {
    items: tasks.slice(start, end),
    total: tasks.length,
    page,
    pageSize,
  };
}
```

---

## Testing Data

### Sample Tasks for Testing

```json
[
  {
    "id": "task-1",
    "text": "Setup Next.js project",
    "completed": true,
    "createdAt": 1717900000000,
    "updatedAt": 1717900060000
  },
  {
    "id": "task-2",
    "text": "Implement task components",
    "completed": false,
    "createdAt": 1717900100000,
    "updatedAt": 1717900100000
  },
  {
    "id": "task-3",
    "text": "Add localStorage integration",
    "completed": false,
    "createdAt": 1717900200000,
    "updatedAt": 1717900200000
  }
]
```

---

## Next Steps

✅ **Database schema defined** (localStorage for MVP)

⏭️ **Phase 5**: MVP Implementation

- Initialize Next.js + React
- Create Task type/interface
- Implement useLocalStorage hook
- Build components
- Integrate storage operations
