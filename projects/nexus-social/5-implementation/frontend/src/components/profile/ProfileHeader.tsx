'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { EditProfileModal } from './EditProfileModal';

interface Profile {
  id: string;
  username: string;
  displayName: string;
  bio?: string;
  location?: string;
  website?: string;
  avatarUrl?: string;
  coverUrl?: string;
  createdAt: string;
  _count: { posts: number; friends: number };
  friendshipStatus?: 'NONE' | 'PENDING_SENT' | 'PENDING_RECEIVED' | 'ACCEPTED';
}

export function ProfileHeader({ profile }: { profile: Profile }) {
  const { user, setAuth, accessToken } = useAuthStore();
  const qc = useQueryClient();
  const [showEdit, setShowEdit] = useState(false);
  const isMe = user?.id === profile.id;

  const sendRequest = useMutation({
    mutationFn: () => api.post(`/friends/${profile.id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile', profile.username] }),
  });
  const acceptRequest = useMutation({
    mutationFn: () => api.patch(`/friends/${profile.id}/accept`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile', profile.username] }),
  });
  const unfriend = useMutation({
    mutationFn: () => api.delete(`/friends/${profile.id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile', profile.username] }),
  });

  const FriendButton = () => {
    const s = profile.friendshipStatus;
    if (s === 'ACCEPTED') return <button onClick={() => unfriend.mutate()} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm font-semibold transition">✓ Friends</button>;
    if (s === 'PENDING_SENT') return <button className="px-4 py-2 rounded-lg bg-gray-100 text-sm font-semibold text-gray-500 cursor-default">Requested</button>;
    if (s === 'PENDING_RECEIVED') return <button onClick={() => acceptRequest.mutate()} className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition">Accept Request</button>;
    return <button onClick={() => sendRequest.mutate()} className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition">+ Add Friend</button>;
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Cover */}
        <div className="h-40 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 relative">
          {profile.coverUrl && <img src={profile.coverUrl} alt="" className="w-full h-full object-cover" />}
        </div>

        <div className="px-6 pb-5 relative">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full border-4 border-white bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white text-3xl font-bold -mt-12 shadow-md">
            {profile.avatarUrl ? <img src={profile.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" /> : profile.displayName[0]}
          </div>

          <div className="mt-3 flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-black text-gray-900">{profile.displayName}</h1>
              <p className="text-gray-500 text-sm">@{profile.username}</p>
              {profile.bio && <p className="text-gray-700 text-sm mt-1 max-w-md">{profile.bio}</p>}
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                {profile.location && <span>📍 {profile.location}</span>}
                {profile.website && <a href={profile.website} className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">🔗 {profile.website}</a>}
              </div>
              <div className="flex items-center gap-5 mt-3 text-sm">
                <span><strong>{profile._count.posts}</strong> <span className="text-gray-500">posts</span></span>
                <span><strong>{profile._count.friends}</strong> <span className="text-gray-500">friends</span></span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              {isMe ? (
                <button onClick={() => setShowEdit(true)} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm font-semibold transition">Edit Profile</button>
              ) : (
                <>
                  <FriendButton />
                  <a href={`/messages?with=${profile.id}`} className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-semibold transition">Message</a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      {showEdit && <EditProfileModal profile={profile} onClose={() => setShowEdit(false)} />}
    </>
  );
}
