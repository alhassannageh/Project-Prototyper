# System Architecture

## Daily Todos MVP — System Design

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Video Reference**: `../2-video-generation/demo-video.mp4`  
**Stack**: Next.js 14 + React 18 + TypeScript + Tailwind CSS + localStorage

---

## High-Level Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    User Browser (Client-Side Only)             │
├────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Next.js Application (Public HTML/JS/CSS)               │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ Layout Component (Header, Main, Footer)             │ │  │
│  │  └────────────────┬────────────────────────────────────┘ │  │
│  │                   │                                        │  │
│  │  ┌────────────────▼────────────────────────────────────┐ │  │
│  │  │ TaskDashboard Component (Main App Logic)           │ │  │
│  │  │                                                      │ │  │
│  │  │ ┌────────────────────────────────────────────────┐  │ │  │
│  │  │ │ TaskInput Component                             │  │ │  │
│  │  │ │ • Input field (text)                            │  │ │  │
│  │  │ │ • Add button or Enter key handler               │  │ │  │
│  │  │ │ • Validation (prevent empty tasks)              │  │ │  │
│  │  │ └─────────┬──────────────────────────────────────┘  │ │  │
│  │  │           │ onAddTask(text)                          │ │  │
│  │  │ ┌─────────▼──────────────────────────────────────┐  │ │  │
│  │  │ │ TaskList Component                              │  │ │  │
│  │  │ │ • Empty state message                           │  │ │  │
│  │  │ │ • Maps tasks array to TaskItem components       │  │ │  │
│  │  │ │ • Handles task display & updates                │  │ │  │
│  │  │ └────────────────────────────────────────────────┘  │ │  │
│  │  │ ┌────────────────────────────────────────────────┐  │ │  │
│  │  │ │ TaskItem Component (repeating for each task)   │  │ │  │
│  │  │ │ • Checkbox (mark complete)                      │  │ │  │
│  │  │ │ • Task text (strikethrough if completed)        │  │ │  │
│  │  │ │ • Edit button / Inline edit mode                │  │ │  │
│  │  │ │ • Delete button                                 │  │ │  │
│  │  │ │ • Event handlers (onToggle, onEdit, onDelete)   │  │ │  │
│  │  │ └────────────────────────────────────────────────┘  │ │  │
│  │  │                                                      │ │  │
│  │  └──────────────────────────────────────────────────────┘ │  │
│  │                                                           │  │
│  │  ┌──────────────────────────────────────────────────────┐ │  │
│  │  │ State Management (React Hooks - App.tsx or Context) │ │  │
│  │  │                                                       │ │  │
│  │  │  const [tasks, setTasks] = useState<Task[]>([])      │ │  │
│  │  │  const [newTaskInput, setNewTaskInput] = useState('') │ │  │
│  │  │                                                       │ │  │
│  │  │  Functions:                                          │ │  │
│  │  │  • addTask(text) → creates new task, saves          │ │  │
│  │  │  • toggleTask(id) → toggle complete status          │ │  │
│  │  │  • editTask(id, newText) → update task text         │ │  │
│  │  │  • deleteTask(id) → remove from list                │ │  │
│  │  │  • loadTasksFromStorage() → on mount                │ │  │
│  │  │  • saveTasksToStorage() → on every change           │ │  │
│  │  │                                                       │ │  │
│  │  └──────────┬───────────────────────────────────────────┘ │  │
│  │             │                                              │  │
│  │  ┌──────────▼───────────────────────────────────────────┐ │  │
│  │  │ Storage Integration Layer                            │ │  │
│  │  │                                                       │ │  │
│  │  │  localStorage Hook:                                 │ │  │
│  │  │  • useLocalStorage(key, initialValue)               │ │  │
│  │  │  • Automatic sync on state change                   │ │  │
│  │  │  • JSON serialization/deserialization               │ │  │
│  │  │                                                       │ │  │
│  │  │  Key: "dailyTodos_tasks"                            │ │  │
│  │  │  Format: JSON array of Task objects                 │ │  │
│  │  │                                                       │ │  │
│  │  └──────────┬───────────────────────────────────────────┘ │  │
│  │             │                                              │  │
│  │  ┌──────────▼───────────────────────────────────────────┐ │  │
│  │  │ Browser Storage                                      │ │  │
│  │  │                                                       │ │  │
│  │  │  localStorage (5-10MB capacity):                     │ │  │
│  │  │  {                                                   │ │  │
│  │  │    "dailyTodos_tasks": "[                            │ │  │
│  │  │      {id, text, completed, createdAt},              │ │  │
│  │  │      {id, text, completed, createdAt},              │ │  │
│  │  │      ...                                             │ │  │
│  │  │    ]"                                                │ │  │
│  │  │  }                                                   │ │  │
│  │  │                                                       │ │  │
│  │  └───────────────────────────────────────────────────────┘ │  │
│  │                                                           │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
└────────────────────────────────────────────────────────────────┘
```

---

## Component Structure

### File Organization

```
daily-todos/5-implementation/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main app page (TaskDashboard)
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   │
│   ├── components/
│   │   ├── TaskInput.tsx         # Input form component
│   │   ├── TaskList.tsx          # Task list container
│   │   ├── TaskItem.tsx          # Individual task item
│   │   └── EmptyState.tsx        # Empty state message
│   │
│   ├── hooks/
│   │   └── useLocalStorage.ts    # localStorage custom hook
│   │
│   ├── types/
│   │   └── Task.ts               # TypeScript interfaces
│   │
│   └── styles/
│       └── (Tailwind CSS classes)
│
├── public/
│   └── favicon.ico
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## Component Specifications

### Task Interface (TypeScript)

```typescript
interface Task {
  id: string; // UUID or timestamp-based
  text: string; // Task description
  completed: boolean; // Completion status
  createdAt: number; // Timestamp
  updatedAt: number; // Last edit timestamp
}
```

---

### TaskDashboard (Main Component)

**Location**: `src/app/page.tsx`

**Props**: None (root component)

**State**:

```typescript
const [tasks, setTasks] = useState<Task[]>([]);
const [newTaskInput, setNewTaskInput] = useState("");
const [isLoading, setIsLoading] = useState(true);
```

**Functions**:

- `addTask(text)`: Create new task, validate, save
- `toggleTask(id)`: Toggle completed status
- `editTask(id, newText)`: Update task text
- `deleteTask(id)`: Remove task
- `loadFromStorage()`: On mount (useEffect)
- `saveToStorage()`: On every task change

---

### TaskInput Component

**Location**: `src/components/TaskInput.tsx`

**Props**:

```typescript
interface TaskInputProps {
  onAddTask: (text: string) => void;
  inputValue: string;
  onInputChange: (value: string) => void;
}
```

**Behavior**:

- Controlled input field
- Enter key or button click to submit
- Prevent empty tasks
- Clear input after adding
- Optional: Character limit (e.g., 200 chars)

**Styling**: Match mockup design (light blue gradient background, centered input)

---

### TaskList Component

**Location**: `src/components/TaskList.tsx`

**Props**:

```typescript
interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onEditTask: (id: string, newText: string) => void;
  onDeleteTask: (id: string) => void;
}
```

**Behavior**:

- Show empty state if no tasks
- Map tasks to TaskItem components
- Pass handlers down to children

---

### TaskItem Component

**Location**: `src/components/TaskItem.tsx`

**Props**:

```typescript
interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onDelete: (id: string) => void;
}
```

**Behavior**:

- Checkbox for completion toggle
- Task text with strikethrough if completed
- Inline edit mode (click to edit, save/cancel)
- Delete button
- Hover effects and visual feedback

---

### useLocalStorage Hook

**Location**: `src/hooks/useLocalStorage.ts`

```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  // Returns: [value, setValue]
  // - Loads from localStorage on mount
  // - Syncs to localStorage on every change
  // - Returns same value if key hasn't changed
}
```

**Features**:

- Type-safe (generic)
- Auto-saves on state change
- Handles JSON serialization
- Graceful fallback if storage full

---

## Data Flow

### Adding a Task

1. User types in TaskInput field
2. Input value updates state (`newTaskInput`)
3. User clicks "Add" or presses Enter
4. `addTask()` function called with text
5. New Task object created with unique ID
6. Task added to tasks array
7. `saveToStorage()` called
8. localStorage updated with new JSON
9. Input cleared
10. UI re-renders with new task in list

### Completing a Task

1. User clicks checkbox on task
2. `toggleTask(id)` called
3. Task.completed flipped (false → true or vice versa)
4. `saveToStorage()` called
5. localStorage updated
6. UI re-renders with strikethrough if completed

### Deleting a Task

1. User clicks delete button
2. `deleteTask(id)` called
3. Task filtered out of tasks array
4. `saveToStorage()` called
5. localStorage updated
6. UI re-renders without deleted task

### Editing a Task

1. User clicks edit button on task
2. TaskItem enters edit mode (shows input field)
3. User updates text
4. User clicks save (or presses Enter)
5. `editTask(id, newText)` called
6. Task.text updated, Task.updatedAt updated
7. `saveToStorage()` called
8. localStorage updated
9. UI exits edit mode

---

## Styling Strategy

**Framework**: Tailwind CSS  
**Theme**: Light mode (matching video mockups)

**Color Palette**:

- Primary Blue: #4F46E5 (buttons, headers)
- White: #FFFFFF (background)
- Light Gray: #F3F4F6 (subtle backgrounds)
- Dark Text: #1F2937 (text content)
- Success Green: #10B981 (completed tasks)
- Red: #EF4444 (delete actions)

**Key Elements**:

- Large, readable typography
- Plenty of whitespace
- Responsive padding/margins
- Smooth hover states
- Strikethrough for completed tasks

---

## Performance Considerations

**Optimization Strategies**:

1. **Lazy Loading**: No backend, instant load
2. **Memoization**: `React.memo()` for TaskItem components
3. **Debounce Save**: Optional debounce on localStorage writes
4. **Code Splitting**: Next.js automatic
5. **CSS**: Tailwind purging removes unused classes

**Target Metrics**:

- First Contentful Paint (FCP): < 1s
- Largest Contentful Paint (LCP): < 1.5s
- Time to Interactive (TTI): < 2s
- Cumulative Layout Shift (CLS): < 0.1

---

## Error Handling

**Scenarios**:

1. **localStorage Full**: Gracefully degrade (warn user)
2. **Corrupted JSON**: Fallback to empty array
3. **Browser Storage Disabled**: In-memory fallback (session only)
4. **Invalid Task Data**: Skip corrupted entries

**User Feedback**:

- Toast notifications for errors
- Clear error messages
- Suggest actions (clear old tasks, enable storage)

---

## Browser Compatibility

**Target Browsers**:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Required Features**:

- ES2020 JavaScript
- localStorage API
- CSS Grid/Flexbox
- Fetch API (for future backend)

---

## Testing Strategy

**Unit Tests** (Jest + React Testing Library):

- TaskItem component (toggle, edit, delete)
- TaskInput validation
- useLocalStorage hook

**Integration Tests**:

- Add task → appears in list → persists in storage
- Complete task → strikethrough appears
- Delete task → removed from list
- Edit task → text updates

**E2E Tests** (optional for MVP):

- Full user workflow (add → complete → delete)
- Page refresh → tasks persist
- Cross-tab synchronization

---

## Deployment Architecture

**Hosting**: Vercel  
**Build**: Next.js production build  
**Deployment Flow**:

1. Push to main branch
2. GitHub → Vercel webhook
3. Build & Test (automated)
4. Deploy to edge network
5. Live at custom domain

**Environment Variables**:

- Analytics tokens (if using Sentry/Vercel Analytics)
- Feature flags (for future A/B testing)

---

## Monitoring & Analytics (Optional for MVP)

**Tools**:

- Vercel Analytics (built-in, free)
- Sentry (free tier for error tracking)
- Google Analytics (optional)

**Metrics to Track**:

- User session duration
- Tasks added per user
- Completion rate
- Error rates
- Performance metrics

---

## Next Steps

✅ **Phase 4 Complete**: System architecture designed

⏭️ **Phase 5**: Begin MVP Implementation

- Initialize Next.js project
- Create component structure
- Implement task operations
- Add styling
- Test & deploy
