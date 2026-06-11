'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../lib/api';
import { UserCard } from '../../../components/people/UserCard';
import { FriendRequests } from '../../../components/people/FriendRequests';

export default function PeoplePage() {
  const [search, setSearch] = useState('');

  const { data: suggestions, isLoading } = useQuery({
    queryKey: ['people', search],
    queryFn: () => api.get('/users/search', { params: { q: search, limit: 20 } }).then(r => r.data.data.items),
    enabled: search.length === 0 || search.length >= 2,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <FriendRequests />

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">{search ? 'Search Results' : 'People You May Know'}</h2>
        <div className="flex items-center bg-white border border-gray-200 rounded-full px-3 py-2 gap-2 shadow-sm">
          <span className="text-gray-400 text-sm">🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search people…" className="outline-none text-sm text-gray-700 placeholder-gray-400 w-48" />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="bg-white rounded-xl shadow-sm p-4 animate-pulse"><div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-2" /><div className="h-3 bg-gray-200 rounded w-2/3 mx-auto mb-1" /><div className="h-3 bg-gray-200 rounded w-1/2 mx-auto" /></div>)}
        </div>
      ) : suggestions?.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No users found</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {suggestions?.map((u: any) => <UserCard key={u.id} user={u} />)}
        </div>
      )}
    </div>
  );
}
