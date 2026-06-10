# Feature Coverage — Video Scene → Code

| Video Scene | Feature | Frontend | Hook |
|-------------|---------|----------|------|
| Scene 1 — Empty State | View All Tasks | `TaskList` (empty state branch) | `useTasks` |
| Scene 2 — Task Input | Add New Task | `TaskInput` | `useTasks.addTask` |
| Scene 3 — First Task | Add + View | `TaskInput` + `TaskList` | `useTasks.addTask` |
| Scene 4 — Complete | Mark Task Complete | `TaskItem` checkbox button | `useTasks.toggleTask` |
| Scene 5 — Full List | Delete Task | `TaskItem` × button (hover) | `useTasks.deleteTask` |
| Scene 7 — Edit | Edit Task | `TaskItem` inline edit mode | `useTasks.editTask` |
| Scene 8 — Reload | Task Persistence | `useLocalStorage` hook | auto-saves on every state change |

## File Map

```
src/
├── app/
│   ├── layout.tsx          — Root layout, gradient background
│   └── page.tsx            — Main page: composes all components
├── components/
│   ├── TaskInput.tsx        — Scene 2+3: input + add button
│   ├── TaskItem.tsx         — Scene 4+5+7: checkbox, edit, delete
│   └── TaskList.tsx         — Scene 1+3: list + empty state + divider
├── hooks/
│   ├── useTasks.ts          — All task CRUD operations
│   └── useLocalStorage.ts   — Scene 8: persistence hook
└── types/
    └── task.ts              — Task interface
```
