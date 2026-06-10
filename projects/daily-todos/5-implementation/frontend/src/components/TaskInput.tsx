"use client";

import { useState, KeyboardEvent } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export function TaskInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="What do you want to accomplish today?"
        className="flex-1 h-12 border border-gray-200 rounded-lg px-4 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition"
        autoFocus
      />
      <button
        onClick={submit}
        aria-label="Add task"
        className="w-12 h-12 bg-brand hover:bg-brand-hover text-white rounded-lg text-xl font-bold flex items-center justify-center transition-colors"
      >
        +
      </button>
    </div>
  );
}
