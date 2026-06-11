'use client';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; displayName: string; username: string };
  replies?: Comment[];
}

interface Props { postId: string; }

function CommentItem({ comment, postId }: { comment: Comment; postId: string }) {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const addReply = useMutation({
    mutationFn: () => api.post(`/comments/posts/${postId}`, { content: replyText, parentId: comment.id }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['comments', postId] }); setReplyText(''); setReplying(false); },
  });

  return (
    <div className="flex gap-2">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
        {comment.author.displayName[0]}
      </div>
      <div className="flex-1">
        <div className="bg-gray-100 rounded-2xl px-3 py-2 inline-block max-w-full">
          <p className="text-xs font-bold text-gray-900">{comment.author.displayName}</p>
          <p className="text-sm text-gray-700">{comment.content}</p>
        </div>
        <div className="flex items-center gap-3 mt-1 ml-1">
          <span className="text-xs text-gray-400">{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</span>
          <button onClick={() => setReplying(v => !v)} className="text-xs font-semibold text-gray-500 hover:text-blue-600">Reply</button>
        </div>
        {comment.replies?.map(r => (
          <div key={r.id} className="mt-2 ml-3 flex gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{r.author.displayName[0]}</div>
            <div className="bg-gray-100 rounded-2xl px-3 py-1.5">
              <p className="text-xs font-bold">{r.author.displayName}</p>
              <p className="text-sm text-gray-700">{r.content}</p>
            </div>
          </div>
        ))}
        {replying && (
          <div className="mt-2 flex gap-2 items-center">
            <input value={replyText} onChange={e => setReplyText(e.target.value)} onKeyDown={e => e.key === 'Enter' && replyText.trim() && addReply.mutate()} placeholder="Write a reply…" className="flex-1 bg-gray-100 rounded-full px-3 py-1.5 text-sm outline-none" />
            <button onClick={() => addReply.mutate()} disabled={!replyText.trim()} className="text-blue-600 text-sm font-semibold disabled:opacity-40">Send</button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CommentSection({ postId }: Props) {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [text, setText] = useState('');

  const { data } = useQuery({
    queryKey: ['comments', postId],
    queryFn: () => api.get(`/comments/posts/${postId}`).then(r => r.data.data.items as Comment[]),
  });

  const add = useMutation({
    mutationFn: () => api.post(`/comments/posts/${postId}`, { content: text }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['comments', postId] }); qc.invalidateQueries({ queryKey: ['feed'] }); setText(''); },
  });

  return (
    <div className="mt-2 space-y-3">
      {data?.map(c => <CommentItem key={c.id} comment={c} postId={postId} />)}
      <div className="flex gap-2 items-center">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {user?.displayName?.[0]}
        </div>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && text.trim() && add.mutate()}
          placeholder="Write a comment…"
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none"
        />
      </div>
    </div>
  );
}
