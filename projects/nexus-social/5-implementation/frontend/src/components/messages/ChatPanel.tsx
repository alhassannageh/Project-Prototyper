'use client';
import { useState, useEffect, useRef } from 'react';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { useAuthStore } from '../../store/authStore';
import { useChatSocket } from '../../hooks/useSocket';
import { api } from '../../lib/api';

interface Message { id: string; content: string; createdAt: string; sender: { id: string; displayName: string }; }
interface Props { conversationId: string; other: { id: string; displayName: string }; }

export function ChatPanel({ conversationId, other }: Props) {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<NodeJS.Timeout>();
  const { socket } = useChatSocket();

  const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ['messages', conversationId],
    queryFn: ({ pageParam }) => api.get(`/messages/conversations/${conversationId}`, { params: { cursor: pageParam, limit: 50 } }).then(r => r.data.data),
    getNextPageParam: (last: any) => last.nextCursor,
    initialPageParam: undefined,
  });

  useEffect(() => {
    if (!socket) return;
    socket.emit('join_conversation', conversationId);
    socket.on('message_received', (msg: Message) => {
      if (msg.sender.id !== user?.id) {
        qc.invalidateQueries({ queryKey: ['messages', conversationId] });
        socket.emit('read_messages', conversationId);
      }
    });
    socket.on('typing', ({ userId }: { userId: string }) => { if (userId !== user?.id) setTyping(true); });
    socket.on('stop_typing', () => setTyping(false));
    socket.emit('read_messages', conversationId);
    return () => { socket.off('message_received'); socket.off('typing'); socket.off('stop_typing'); };
  }, [socket, conversationId]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [data]);

  const messages = data?.pages.flatMap((p: any) => p.items).reverse() ?? [];

  const handleInput = (val: string) => {
    setInput(val);
    if (!socket) return;
    socket.emit('typing', conversationId);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => socket.emit('stop_typing', conversationId), 2000);
  };

  const send = () => {
    if (!input.trim() || !socket) return;
    socket.emit('send_message', { conversationId, content: input.trim() });
    setInput('');
    clearTimeout(typingTimer.current);
    socket.emit('stop_typing', conversationId);
    setTimeout(() => qc.invalidateQueries({ queryKey: ['messages', conversationId] }), 500);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-white">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">{other.displayName[0]}</div>
        <div>
          <p className="font-semibold text-sm">{other.displayName}</p>
          {typing && <p className="text-xs text-gray-400 italic">typing…</p>}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {hasNextPage && (
          <div className="text-center"><button onClick={() => fetchNextPage()} className="text-xs text-blue-500 hover:underline">Load earlier</button></div>
        )}
        {messages.map((msg: Message) => {
          const isMe = msg.sender.id === user?.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-3 py-2 rounded-2xl text-sm ${isMe ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-900 rounded-bl-sm'}`}>
                <p>{msg.content}</p>
                <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>{formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2 bg-white">
        <input
          value={input}
          onChange={e => handleInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())}
          placeholder="Type a message…"
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none"
        />
        <button onClick={send} disabled={!input.trim()} className="w-9 h-9 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-full flex items-center justify-center transition">
          ➤
        </button>
      </div>
    </div>
  );
}
