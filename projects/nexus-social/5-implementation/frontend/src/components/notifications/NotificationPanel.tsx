'use client';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { formatDistanceToNow } from 'date-fns';

interface Notification {
  id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  actor?: { id: string; displayName: string; username: string };
}

const iconMap: Record<string, string> = {
  FRIEND_REQUEST: '👤',
  FRIEND_ACCEPTED: '✅',
  POST_REACTION: '❤️',
  POST_COMMENT: '💬',
  COMMENT_REPLY: '↩️',
  POST_SHARE: '🔁',
  MESSAGE: '✉️',
};

export function NotificationPanel({ onClose }: { onClose: () => void }) {
  const qc = useQueryClient();
  const { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
    queryKey: ['notifications'],
    queryFn: ({ pageParam }) => api.get('/notifications', { params: { cursor: pageParam, limit: 15 } }).then(r => r.data.data),
    getNextPageParam: (last: any) => last.nextCursor,
    initialPageParam: undefined,
  });

  const markAll = useMutation({
    mutationFn: () => api.patch('/notifications/read-all'),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['notifications'] }); qc.invalidateQueries({ queryKey: ['notif-count'] }); },
  });

  const markOne = useMutation({
    mutationFn: (id: string) => api.patch(`/notifications/${id}/read`),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['notifications'] }); qc.invalidateQueries({ queryKey: ['notif-count'] }); },
  });

  const notifications = data?.pages.flatMap((p: any) => p.items) ?? [];

  return (
    <div className="flex flex-col max-h-[80vh]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 className="font-bold text-lg">Notifications</h3>
        <button onClick={() => markAll.mutate()} className="text-blue-600 text-sm font-medium hover:underline">Mark all read</button>
      </div>
      <div className="overflow-y-auto flex-1">
        {isLoading ? (
          <div className="p-6 text-center text-gray-400">Loading…</div>
        ) : notifications.length === 0 ? (
          <div className="p-6 text-center text-gray-400">No notifications yet</div>
        ) : (
          notifications.map((n: Notification) => (
            <div key={n.id} onClick={() => !n.isRead && markOne.mutate(n.id)} className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition ${!n.isRead ? 'bg-blue-50' : ''}`}>
              <div className="text-2xl flex-shrink-0 mt-0.5">{iconMap[n.type] ?? '🔔'}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 leading-snug">{n.message}</p>
                <p className="text-xs text-gray-400 mt-0.5">{formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}</p>
              </div>
              {!n.isRead && <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />}
            </div>
          ))
        )}
        {hasNextPage && (
          <div className="px-4 py-2 text-center">
            <button onClick={() => fetchNextPage()} className="text-blue-600 text-sm font-medium hover:underline">Load more</button>
          </div>
        )}
      </div>
    </div>
  );
}
