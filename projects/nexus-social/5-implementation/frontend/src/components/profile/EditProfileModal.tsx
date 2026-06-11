'use client';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface Props {
  profile: { id: string; username: string; displayName: string; bio?: string; location?: string; website?: string };
  onClose: () => void;
}

export function EditProfileModal({ profile, onClose }: Props) {
  const { user, setAuth, accessToken } = useAuthStore();
  const qc = useQueryClient();
  const [form, setForm] = useState({ displayName: profile.displayName, bio: profile.bio ?? '', location: profile.location ?? '', website: profile.website ?? '' });

  const save = useMutation({
    mutationFn: () => api.patch(`/users/${profile.id}`, form),
    onSuccess: (res) => {
      if (user && accessToken) setAuth({ ...user, displayName: form.displayName }, accessToken);
      qc.invalidateQueries({ queryKey: ['profile', profile.username] });
      onClose();
    },
  });

  const field = (label: string, key: keyof typeof form, placeholder: string) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 z-10 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">Edit Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>
        <div className="space-y-4">
          {field('Display name', 'displayName', 'Your name')}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
            <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="Tell people about yourself" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400 resize-none h-20" />
          </div>
          {field('Location', 'location', 'City, Country')}
          {field('Website', 'website', 'https://yoursite.com')}
        </div>
        <div className="flex gap-2 justify-end mt-5">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">Cancel</button>
          <button onClick={() => save.mutate()} disabled={save.isPending} className="bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 disabled:opacity-40 transition">
            {save.isPending ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
