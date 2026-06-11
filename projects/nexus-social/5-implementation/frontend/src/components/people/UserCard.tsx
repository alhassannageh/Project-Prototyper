'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { api } from '../../lib/api';

interface User { id: string; displayName: string; username: string; bio?: string; friendsInCommon?: number; friendshipStatus: string; }

export function UserCard({ user }: { user: User }) {
  const qc = useQueryClient();

  const send = useMutation({
    mutationFn: () => api.post(`/friends/${user.id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['people'] }),
  });

  const accept = useMutation({
    mutationFn: () => api.patch(`/friends/${user.id}/accept`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['people', 'requests'] }),
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-center text-center">
      <Link href={`/profile/${user.username}`}>
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white text-2xl font-bold mb-2">
          {user.displayName[0]}
        </div>
      </Link>
      <Link href={`/profile/${user.username}`} className="font-bold text-sm hover:underline">{user.displayName}</Link>
      <p className="text-xs text-gray-400 mb-1">@{user.username}</p>
      {user.bio && <p className="text-xs text-gray-500 line-clamp-2 mb-1">{user.bio}</p>}
      {(user.friendsInCommon ?? 0) > 0 && <p className="text-xs text-gray-400 mb-2">{user.friendsInCommon} mutual friends</p>}
      <div className="mt-2 w-full space-y-2">
        {user.friendshipStatus === 'NONE' && (
          <button onClick={() => send.mutate()} disabled={send.isPending} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-1.5 rounded-lg disabled:opacity-40 transition">
            + Add Friend
          </button>
        )}
        {user.friendshipStatus === 'PENDING_SENT' && (
          <button className="w-full bg-gray-100 text-sm text-gray-500 font-semibold py-1.5 rounded-lg cursor-default">Request Sent</button>
        )}
        {user.friendshipStatus === 'PENDING_RECEIVED' && (
          <button onClick={() => accept.mutate()} disabled={accept.isPending} className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-1.5 rounded-lg disabled:opacity-40 transition">
            Accept Request
          </button>
        )}
        {user.friendshipStatus === 'ACCEPTED' && (
          <button className="w-full bg-gray-200 text-sm text-gray-600 font-semibold py-1.5 rounded-lg cursor-default">✓ Friends</button>
        )}
      </div>
    </div>
  );
}
