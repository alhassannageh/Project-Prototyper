"use client";

import { useTasks } from "@/hooks/useTasks";
import { TaskInput } from "@/components/TaskInput";
import { TaskList } from "@/components/TaskList";

export default function Home() {
  const { tasks, hydrated, addTask, toggleTask, deleteTask, editTask } =
    useTasks();

  const pending   = tasks.filter((t) => !t.completed).length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <main className="flex justify-center items-start min-h-screen px-4 py-16">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-brand tracking-tight">
            Daily Todos
          </h1>
          {hydrated && tasks.length > 0 && (
            <p className="text-sm text-gray-400 mt-1">
              {pending} remaining
              {completed > 0 && ` · ${completed} done`}
            </p>
          )}
        </div>

        {/* Scene 2 + 3: Add new task */}
        <TaskInput onAdd={addTask} />

        {/* Scene 1 / 3 / 4 / 5 / 7: Task list */}
        {hydrated ? (
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ) : (
          <div className="text-center py-12 text-gray-300 text-sm select-none">
            Loading…
          </div>
        )}

        {/* Scene 8: Persistence indicator */}
        {hydrated && tasks.length > 0 && (
          <p className="mt-6 text-xs text-gray-300 text-center select-none">
            ✓ Tasks saved automatically
          </p>
        )}
      </div>
    </main>
  );
}
