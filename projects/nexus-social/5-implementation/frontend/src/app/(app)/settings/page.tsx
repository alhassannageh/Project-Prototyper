'use client';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../../lib/api';
import { useAuthStore } from '../../../store/authStore';

type Tab = 'account' | 'privacy' | 'notifications';

export default function SettingsPage() {
  const { user, clearAuth } = useAuthStore();
  const [tab, setTab] = useState<Tab>('account');
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');

  const changePassword = useMutation({
    mutationFn: () => api.patch(`/users/${user?.id}/password`, { currentPassword: passwords.current, newPassword: passwords.next }),
    onSuccess: () => { setPwSuccess('Password updated!'); setPasswords({ current: '', next: '', confirm: '' }); },
    onError: (e: any) => setPwError(e.response?.data?.error?.detail || 'Failed'),
  });

  const deleteAccount = useMutation({
    mutationFn: () => api.delete(`/users/${user?.id}`),
    onSuccess: () => { clearAuth(); window.location.href = '/'; },
  });

  const tabs: { id: Tab; label: string }[] = [
    { id: 'account', label: '👤 Account' },
    { id: 'privacy', label: '🔒 Privacy' },
    { id: 'notifications', label: '🔔 Notifications' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-black mb-4">Settings</h1>
      <div className="flex gap-2 mb-5">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${tab === t.id ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>{t.label}</button>
        ))}
      </div>

      {tab === 'account' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="font-bold mb-4">Change Password</h2>
            {pwError && <div className="mb-3 text-red-600 text-sm">{pwError}</div>}
            {pwSuccess && <div className="mb-3 text-green-600 text-sm">{pwSuccess}</div>}
            <div className="space-y-3">
              {(['current', 'next', 'confirm'] as const).map((k, i) => (
                <div key={k}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{['Current password', 'New password', 'Confirm new password'][i]}</label>
                  <input type="password" value={passwords[k]} onChange={e => setPasswords(p => ({ ...p, [k]: e.target.value }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" />
                </div>
              ))}
              <button onClick={() => { setPwError(''); setPwSuccess(''); if (passwords.next !== passwords.confirm) { setPwError('Passwords do not match'); return; } changePassword.mutate(); }} disabled={changePassword.isPending} className="bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 disabled:opacity-40 transition">
                Update password
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="font-bold mb-1 text-red-600">Danger Zone</h2>
            <p className="text-sm text-gray-500 mb-3">Permanently delete your account and all your data.</p>
            <button onClick={() => { if (confirm('This is irreversible. Delete your account?')) deleteAccount.mutate(); }} className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-5 py-2 rounded-xl transition">
              Delete Account
            </button>
          </div>
        </div>
      )}

      {tab === 'privacy' && (
        <div className="bg-white rounded-xl shadow-sm p-5 space-y-4">
          <h2 className="font-bold">Privacy Settings</h2>
          <p className="text-sm text-gray-500">Control who can see your content. You can set the audience on each post individually when you create it.</p>
          <div className="space-y-3">
            {[
              { label: 'Default post audience', desc: 'Who can see your new posts by default', value: 'Friends' },
              { label: 'Profile visibility', desc: 'Who can find and view your profile', value: 'Public' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="bg-white rounded-xl shadow-sm p-5 space-y-4">
          <h2 className="font-bold">Notification Preferences</h2>
          <div className="space-y-3">
            {[
              { label: 'Friend requests', on: true },
              { label: 'Post reactions', on: true },
              { label: 'Comments on your posts', on: true },
              { label: 'New messages', on: true },
              { label: 'Post shares', on: true },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium">{item.label}</span>
                <label className="relative inline-flex cursor-pointer">
                  <input type="checkbox" defaultChecked={item.on} className="sr-only peer" />
                  <div className="w-10 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer-focus:ring-2 peer-focus:ring-blue-300 transition after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-4 after:h-4 after:transition peer-checked:after:translate-x-5" />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
