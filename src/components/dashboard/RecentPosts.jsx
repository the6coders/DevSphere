import { FiFileText } from "react-icons/fi";
import RecentPostCard from "./RecentPostCard";
import EmptyState from "./EmptyState";

const RecentPosts = ({ posts = [], limit }) => {
  const displayed = limit ? posts.slice(0, limit) : posts;

  if (displayed.length === 0) {
    return (
      <EmptyState
        icon={FiFileText}
        title="No posts yet"
        description="Start writing your first article and share your knowledge with the world."
      />
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6" role="list" aria-label="Recent posts">
      {displayed.map((post) => (
        <div key={post.id} role="listitem">
          <RecentPostCard post={post} />
        </div>
      ))}
    </div>
  );
};

export default RecentPosts;
