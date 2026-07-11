import { FiBookmark } from "react-icons/fi";
import PostCard from "@/components/feed/PostCard";
import EmptyState from "./EmptyState";

const BookmarkList = ({ bookmarks = [] }) => {
  if (bookmarks.length === 0) {
    return (
      <EmptyState
        icon={FiBookmark}
        title="No bookmarks yet"
        description="Save articles for later by clicking the bookmark icon on any post."
      />
    );
  }

  return (
    <div
      className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6"
      role="list"
      aria-label="Bookmarked posts"
    >
      {bookmarks.map((post) => (
        <div key={post.id} role="listitem">
          <PostCard post={post} />
        </div>
      ))}
    </div>
  );
};

export default BookmarkList;
