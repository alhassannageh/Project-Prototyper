'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { PostComposerModal } from './PostComposerModal';

export function PostComposer() {
  const { user } = useAuthStore();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white font-bold flex-shrink-0">
          {user?.displayName?.[0]?.toUpperCase()}
        </div>
        <button onClick={() => setOpen(true)} className="flex-1 text-left bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2.5 text-sm text-gray-500 transition">
          What's on your mind, {user?.displayName?.split(' ')[0]}?
        </button>
        <button onClick={() => setOpen(true)} className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition">
          📸
        </button>
      </div>
      {open && <PostComposerModal onClose={() => setOpen(false)} />}
    </>
  );
}
