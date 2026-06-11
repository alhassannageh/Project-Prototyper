'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { UserCard } from './UserCard';

export function FriendRequests() {
  const { data } = useQuery({
    queryKey: ['people', 'requests'],
    queryFn: () => api.get('/friends/requests/incoming').then(r => r.data.data.items),
  });

  if (!data?.length) return null;

  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold mb-3">Friend Requests <span className="text-blue-600">({data.length})</span></h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {data.map((u: any) => <UserCard key={u.id} user={{ ...u, friendshipStatus: 'PENDING_RECEIVED' }} />)}
      </div>
    </div>
  );
}
