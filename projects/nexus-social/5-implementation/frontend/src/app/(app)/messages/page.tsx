'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ConversationList } from '../../../components/messages/ConversationList';
import { ChatPanel } from '../../../components/messages/ChatPanel';
import { api } from '../../../lib/api';

interface Conversation { id: string; other: { id: string; displayName: string; username: string }; lastMessage?: any; unreadCount: number; }

export default function MessagesPage() {
  const [selected, setSelected] = useState<Conversation | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <div className="bg-white rounded-xl shadow-sm flex h-[calc(100vh-80px)] overflow-hidden">
        {/* Left panel */}
        <div className="w-80 border-r border-gray-100 flex flex-col flex-shrink-0">
          <div className="px-4 py-4 border-b border-gray-100">
            <h2 className="font-black text-xl">Messages</h2>
          </div>
          <ConversationList selectedId={selected?.id} onSelect={setSelected} />
        </div>

        {/* Right panel */}
        <div className="flex-1 flex flex-col">
          {selected ? (
            <ChatPanel conversationId={selected.id} other={selected.other} />
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <div className="text-5xl mb-4">💬</div>
                <p className="font-semibold text-gray-700">Select a conversation</p>
                <p className="text-sm text-gray-400 mt-1">Or find a friend to message</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
