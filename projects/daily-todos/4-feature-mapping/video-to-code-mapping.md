# Video-to-Code Mapping

> Every line of code traces back to a scene in `2-video-generation/demo-video.mp4`.

## Scene 1 (0:00–0:15) — Empty State
- **Mockup**: `scene-01-empty-state-screenshot.png`
- **Frontend**: `TaskList` empty-state branch → `src/components/TaskList.tsx`
- **Feature**: View All Tasks

## Scene 2 (0:15–0:30) — Add Task
- **Mockup**: `scene-02-task-input-screenshot.png`
- **Frontend**: `TaskInput` component → `src/components/TaskInput.tsx`
- **Hook**: `useTasks.addTask` → `src/hooks/useTasks.ts`
- **Feature**: Add New Task

## Scene 3 (0:30–0:45) — First Task Appears
- **Mockup**: `scene-03-first-task-screenshot.png`
- **Frontend**: `TaskInput` + `TaskList` → `src/components/`
- **Hook**: `useTasks.addTask`
- **Feature**: Add New Task + View All Tasks

## Scene 4 (0:45–1:00) — Mark Complete
- **Mockup**: `scene-04-completing-task-screenshot.png`
- **Frontend**: `TaskItem` checkbox button → `src/components/TaskItem.tsx`
- **Hook**: `useTasks.toggleTask`
- **Feature**: Mark Task Complete

## Scene 5 (1:00–1:15) — Delete Task
- **Mockup**: `scene-05-full-list-screenshot.png`
- **Frontend**: `TaskItem` × delete button → `src/components/TaskItem.tsx`
- **Hook**: `useTasks.deleteTask`
- **Feature**: Delete Task

## Scene 7 (1:15–1:27) — Edit Task
- **Mockup**: `scene-07-edit-task-screenshot.png`
- **Frontend**: `TaskItem` inline edit mode → `src/components/TaskItem.tsx`
- **Hook**: `useTasks.editTask`
- **Feature**: Edit Task

## Scene 8 (1:27–1:37) — Persistence
- **Mockup**: `scene-08-persistence-screenshot.png`
- **Frontend**: `useLocalStorage` hook → `src/hooks/useLocalStorage.ts`
- **Storage**: `localStorage` key `daily-todos-tasks`
- **Feature**: Task Persistence

## Scene 6 (1:37–1:52) — Call to Action
- **Mockup**: `scene-06-call-to-action-screenshot.png`
- **Frontend**: `layout.tsx` branding + page header → `src/app/`
- **Feature**: Branding / CTA
