"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Task } from "@/types/task";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commitEdit = () => {
    if (draft.trim()) {
      onEdit(task.id, draft);
    } else {
      setDraft(task.text); // revert if empty
    }
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.text);
    setEditing(false);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") commitEdit();
    if (e.key === "Escape") cancelEdit();
  };

  if (editing) {
    return (
      <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-brand-light border-2 border-brand">
        {/* checkbox placeholder — not interactive during edit */}
        <div className="w-6 h-6 rounded-full border-2 border-brand-border flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 bg-transparent border-none outline-none text-base text-gray-800 caret-brand"
        />
        <div className="flex gap-1.5">
          <button
            onClick={commitEdit}
            className="h-8 px-3 bg-brand text-white text-sm font-semibold rounded-md hover:bg-brand-hover transition-colors"
          >
            Save
          </button>
          <button
            onClick={cancelEdit}
            className="h-8 px-2.5 border border-gray-300 text-gray-500 text-sm rounded-md hover:bg-gray-50 transition-colors"
          >
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
      {/* checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          task.completed
            ? "bg-brand border-brand text-white"
            : "border-gray-300 bg-white hover:border-brand"
        }`}
      >
        {task.completed && (
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="2,7 5.5,11 12,3" />
          </svg>
        )}
      </button>

      {/* text — double-click to edit */}
      <span
        onDoubleClick={() => !task.completed && setEditing(true)}
        className={`flex-1 text-base select-none ${
          task.completed
            ? "line-through text-gray-400"
            : "text-gray-800 cursor-text"
        }`}
        title={task.completed ? "" : "Double-click to edit"}
      >
        {task.text}
      </span>

      {/* delete — visible on hover */}
      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 text-lg px-1 transition-all"
      >
        ×
      </button>
    </div>
  );
}
