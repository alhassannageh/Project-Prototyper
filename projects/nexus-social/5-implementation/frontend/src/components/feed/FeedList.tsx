'use client';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { api } from '../../lib/api';
import { PostCard } from './PostCard';

export function FeedList() {
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } = useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => api.get('/posts/feed', { params: { cursor: pageParam, limit: 20 } }).then(r => r.data.data),
    getNextPageParam: (last: any) => last.nextCursor,
    initialPageParam: undefined,
  });

  useEffect(() => {
    if (!bottomRef.current || !hasNextPage) return;
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !isFetchingNextPage) fetchNextPage();
    }, { rootMargin: '200px' });
    io.observe(bottomRef.current);
    return () => io.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) return (
    <div className="space-y-4">
      {[1,2,3].map(i => <div key={i} className="bg-white rounded-xl shadow-sm p-4 animate-pulse"><div className="flex gap-3 mb-3"><div className="w-10 h-10 rounded-full bg-gray-200" /><div className="flex-1 space-y-2"><div className="h-3 bg-gray-200 rounded w-32" /><div className="h-3 bg-gray-200 rounded w-20" /></div></div><div className="h-16 bg-gray-200 rounded" /></div>)}
    </div>
  );

  if (isError) return <div className="bg-white rounded-xl shadow-sm p-6 text-center text-red-500">Failed to load feed. Try refreshing.</div>;

  const posts = data?.pages.flatMap((p: any) => p.items) ?? [];

  if (posts.length === 0) return (
    <div className="bg-white rounded-xl shadow-sm p-8 text-center">
      <div className="text-4xl mb-3">👥</div>
      <p className="font-semibold text-gray-700">Your feed is empty</p>
      <p className="text-sm text-gray-400 mt-1">Add friends to see their posts here.</p>
    </div>
  );

  return (
    <div className="space-y-4">
      {posts.map((post: any) => <PostCard key={post.id} post={post} />)}
      <div ref={bottomRef} />
      {isFetchingNextPage && <div className="text-center py-4 text-gray-400 text-sm">Loading more…</div>}
    </div>
  );
}
