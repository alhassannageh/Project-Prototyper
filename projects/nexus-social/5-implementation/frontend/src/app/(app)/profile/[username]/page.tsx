'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../../lib/api';
import { ProfileHeader } from '../../../../components/profile/ProfileHeader';
import { PostCard } from '../../../../components/feed/PostCard';

export default function ProfilePage({ params }: { params: { username: string } }) {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile', params.username],
    queryFn: () => api.get(`/users/${params.username}`).then(r => r.data.data),
  });

  const { data: posts } = useQuery({
    queryKey: ['user-posts', params.username],
    queryFn: () => api.get(`/posts/user/${profile.id}`).then(r => r.data.data.items),
    enabled: !!profile?.id,
  });

  if (isLoading) return <div className="max-w-2xl mx-auto px-4 py-8 text-center text-gray-400">Loading profile…</div>;
  if (!profile) return <div className="max-w-2xl mx-auto px-4 py-8 text-center text-gray-500">User not found</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <ProfileHeader profile={profile} />
      {posts?.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">No posts yet</div>
      ) : (
        posts?.map((post: any) => <PostCard key={post.id} post={post} />)
      )}
    </div>
  );
}
