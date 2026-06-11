import { PostComposer } from '../../../components/feed/PostComposer';
import { FeedList } from '../../../components/feed/FeedList';

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <PostComposer />
      <FeedList />
    </div>
  );
}
