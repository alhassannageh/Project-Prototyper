'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';

interface Props {
  postId: string;
  reactionCount: number;
  commentCount: number;
  hasReacted: boolean;
  onComment: () => void;
  onShare: () => void;
}

export function ReactionBar({ postId, reactionCount, commentCount, hasReacted, onComment, onShare }: Props) {
  const qc = useQueryClient();

  const toggle = useMutation({
    mutationFn: () => hasReacted ? api.delete(`/reactions/posts/${postId}`) : api.post(`/reactions/posts/${postId}`, { type: 'LIKE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['feed'] }),
  });

  return (
    <div className="flex items-center gap-1 pt-2 border-t border-gray-100">
      <button onClick={() => toggle.mutate()} className={`flex items-center gap-1.5 flex-1 justify-center py-2 rounded-lg text-sm font-medium transition ${hasReacted ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}>
        <span>{hasReacted ? '👍' : '👍'}</span>
        <span className={hasReacted ? 'text-blue-600' : ''}>{reactionCount > 0 ? `Like · ${reactionCount}` : 'Like'}</span>
      </button>
      <button onClick={onComment} className="flex items-center gap-1.5 flex-1 justify-center py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100 transition">
        💬 <span>{commentCount > 0 ? `Comment · ${commentCount}` : 'Comment'}</span>
      </button>
      <button onClick={onShare} className="flex items-center gap-1.5 flex-1 justify-center py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100 transition">
        🔁 Share
      </button>
    </div>
  );
}
