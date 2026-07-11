import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiBookmark } from "react-icons/fi";
import MainLayout from "@/layouts/MainLayout";
import PostCard from "@/components/feed/PostCard";
import FeedSkeleton from "@/components/skeletons/FeedSkeleton";
import { useInteractionStore } from "@/store/interactionStore";

const Bookmarks = () => {
  const { bookmarks, loading, error, fetchBookmarks } = useInteractionStore();

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-zinc-800">
          <FiBookmark className="text-blue-400 text-xl" />
          <h1 className="text-xl font-bold text-white">Saved Articles</h1>
          {bookmarks.length > 0 && <span className="text-sm text-zinc-500 font-normal">({bookmarks.length})</span>}
        </div>

        {/* Loading */}
        {loading && <FeedSkeleton count={4} />}

        {/* Error */}
        {!loading && error && <p className="text-sm text-red-400 text-center py-10">{error}</p>}

        {/* Empty */}
        {!loading && !error && bookmarks.length === 0 && (
          <div className="text-center py-16">
            <FiBookmark className="text-zinc-700 text-4xl mx-auto mb-4" />
            <p className="text-zinc-500 text-sm mb-4">No saved articles yet. Start bookmarking posts you want to read later.</p>
            <Link to="/" className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Explore posts
            </Link>
          </div>
        )}

        {/* Bookmarked posts */}
        {!loading && bookmarks.length > 0 && (
          <div>
            {bookmarks.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Bookmarks;
