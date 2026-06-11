'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { ReactionBar } from './ReactionBar';
import { CommentSection } from './CommentSection';
import { ShareModal } from './ShareModal';

interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  audience: string;
  createdAt: string;
  author: { id: string; displayName: string; username: string };
  _count: { reactions: number; comments: number };
  hasReacted?: boolean;
  parentPost?: { id: string; content: string; author: { displayName: string } };
}

export function PostCard({ post }: { post: Post }) {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const isOwner = user?.id === post.author.id;

  const deletePost = useMutation({
    mutationFn: () => api.delete(`/posts/${post.id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['feed'] }),
  });

  const audienceIcon = { PUBLIC: '🌍', FRIENDS: '👥', ONLY_ME: '🔒' }[post.audience] ?? '👥';

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${post.author.username}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white font-bold">
              {post.author.displayName[0]}
            </div>
          </Link>
          <div>
            <Link href={`/profile/${post.author.username}`} className="font-semibold text-sm hover:underline">{post.author.displayName}</Link>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
              <span>·</span>
              <span>{audienceIcon}</span>
            </div>
          </div>
        </div>
        {isOwner && (
          <div className="relative">
            <button onClick={() => setShowMenu(v => !v)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">···</button>
            {showMenu && (
              <div className="absolute right-0 top-9 bg-white border border-gray-100 rounded-xl shadow-lg py-1 w-36 z-10">
                <button onClick={() => { deletePost.mutate(); setShowMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Delete post</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Shared post indicator */}
      {post.parentPost && (
        <div className="mb-2 text-xs text-gray-400 font-medium">Shared from {post.parentPost.author.displayName}</div>
      )}

      {/* Content */}
      {post.content && <p className="text-gray-900 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{post.content}</p>}

      {/* Quoted parent */}
      {post.parentPost && (
        <div className="border border-gray-200 rounded-xl p-3 mb-3 bg-gray-50">
          <p className="text-xs font-semibold text-gray-500 mb-1">{post.parentPost.author.displayName}</p>
          <p className="text-sm text-gray-700 line-clamp-3">{post.parentPost.content}</p>
        </div>
      )}

      {/* Image */}
      {post.imageUrl && (
        <div className="rounded-xl overflow-hidden mb-3 -mx-4">
          <img src={post.imageUrl} alt="" className="w-full max-h-96 object-cover" />
        </div>
      )}

      {/* Reaction bar */}
      <ReactionBar
        postId={post.id}
        reactionCount={post._count.reactions}
        commentCount={post._count.comments}
        hasReacted={!!post.hasReacted}
        onComment={() => setShowComments(v => !v)}
        onShare={() => setShowShare(true)}
      />

      {/* Comments */}
      {showComments && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <CommentSection postId={post.id} />
        </div>
      )}

      {showShare && <ShareModal postId={post.id} onClose={() => setShowShare(false)} />}
    </div>
  );
}
