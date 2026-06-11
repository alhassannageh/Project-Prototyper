'use client';
import { useState, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface Props { onClose: () => void; }

export function PostComposerModal({ onClose }: Props) {
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [content, setContent] = useState('');
  const [audience, setAudience] = useState<'PUBLIC' | 'FRIENDS' | 'ONLY_ME'>('FRIENDS');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const createPost = useMutation({
    mutationFn: () => api.post('/posts', { content, audience, imageUrl: imageUrl || undefined }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['feed'] }); onClose(); },
  });

  const handleFile = async (file: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const { data } = await api.post('/uploads/presign', { fileType: file.type, folder: 'posts' });
      await fetch(data.data.presignedUrl, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } });
      setImageUrl(data.data.publicUrl);
    } catch {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 z-10">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 className="font-bold text-lg text-center flex-1">Create Post</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white font-bold">
              {user?.displayName?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-sm">{user?.displayName}</p>
              <select value={audience} onChange={e => setAudience(e.target.value as typeof audience)} className="text-xs bg-gray-100 rounded px-2 py-0.5 cursor-pointer">
                <option value="FRIENDS">👥 Friends</option>
                <option value="PUBLIC">🌍 Public</option>
                <option value="ONLY_ME">🔒 Only me</option>
              </select>
            </div>
          </div>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            className="w-full resize-none text-lg placeholder-gray-400 outline-none min-h-[120px]"
            placeholder={`What's on your mind, ${user?.displayName?.split(' ')[0]}?`}
          />
          {imageUrl && (
            <div className="relative mt-2 rounded-xl overflow-hidden">
              <img src={imageUrl} alt="" className="w-full rounded-xl max-h-64 object-cover" />
              <button onClick={() => setImageUrl('')} className="absolute top-2 right-2 bg-black/60 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">✕</button>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between px-4 pb-4 border-t border-gray-100 pt-3">
          <div className="flex gap-2">
            <button onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition">
              {uploading ? '⏳' : '📸'} Photo
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          </div>
          <button
            onClick={() => createPost.mutate()}
            disabled={(!content.trim() && !imageUrl) || createPost.isPending}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-semibold px-6 py-2 rounded-xl transition"
          >
            {createPost.isPending ? 'Posting…' : 'Post'}
          </button>
        </div>
      </div>
    </div>
  );
}
