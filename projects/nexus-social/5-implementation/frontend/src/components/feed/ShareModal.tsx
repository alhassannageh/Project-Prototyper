'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';

interface Props { postId: string; onClose: () => void; }

export function ShareModal({ postId, onClose }: Props) {
  const qc = useQueryClient();
  const [thought, setThought] = useState('');

  const share = useMutation({
    mutationFn: () => api.post(`/posts/${postId}/share`, { content: thought }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['feed'] }); onClose(); },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 z-10 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">Share Post</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>
        <textarea
          value={thought}
          onChange={e => setThought(e.target.value)}
          placeholder="Add a thought… (optional)"
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none h-24 outline-none focus:border-blue-400"
        />
        <div className="mt-3 flex gap-2 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">Cancel</button>
          <button onClick={() => share.mutate()} disabled={share.isPending} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-xl disabled:opacity-40 transition">
            {share.isPending ? 'Sharing…' : 'Share Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
