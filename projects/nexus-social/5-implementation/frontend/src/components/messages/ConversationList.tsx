'use client';
import { useQuery } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface Conversation {
  id: string;
  other: { id: string; displayName: string; username: string };
  lastMessage?: { content: string; createdAt: string };
  unreadCount: number;
}

interface Props { selectedId?: string; onSelect: (conv: Conversation) => void; }

export function ConversationList({ selectedId, onSelect }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => api.get('/messages/conversations').then(r => r.data.data.items as Conversation[]),
    refetchInterval: 10_000,
  });

  if (isLoading) return <div className="p-4 text-sm text-gray-400">Loading…</div>;

  if (!data?.length) return (
    <div className="p-6 text-center">
      <div className="text-3xl mb-2">💬</div>
      <p className="text-sm text-gray-400">No messages yet. Find a friend to message!</p>
    </div>
  );

  return (
    <div className="overflow-y-auto flex-1">
      {data.map(conv => (
        <button key={conv.id} onClick={() => onSelect(conv)} className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition ${selectedId === conv.id ? 'bg-blue-50' : ''}`}>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold flex-shrink-0">
            {conv.other.displayName[0]}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm truncate">{conv.other.displayName}</span>
              {conv.lastMessage && <span className="text-xs text-gray-400 flex-shrink-0">{formatDistanceToNow(new Date(conv.lastMessage.createdAt), { addSuffix: false })}</span>}
            </div>
            {conv.lastMessage && <p className="text-xs text-gray-500 truncate">{conv.lastMessage.content}</p>}
          </div>
          {conv.unreadCount > 0 && <div className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">{conv.unreadCount}</div>}
        </button>
      ))}
    </div>
  );
}
