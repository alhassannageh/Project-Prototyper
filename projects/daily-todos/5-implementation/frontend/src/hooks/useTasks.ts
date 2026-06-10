"use client";

import { useCallback } from "react";
import { Task } from "@/types/task";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "daily-todos-tasks";

export function useTasks() {
  const [tasks, setTasks, hydrated] = useLocalStorage<Task[]>(
    STORAGE_KEY,
    []
  );

  const addTask = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setTasks((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: trimmed,
          completed: false,
          createdAt: Date.now(),
        },
      ]);
    },
    [setTasks]
  );

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    },
    [setTasks]
  );

  const editTask = useCallback(
    (id: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
      );
    },
    [setTasks]
  );

  return { tasks, hydrated, addTask, toggleTask, deleteTask, editTask };
}
