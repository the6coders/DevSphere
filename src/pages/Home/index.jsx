import { useState, useEffect } from "react";
import MainLayout from "@/layouts/MainLayout";
import PostCard from "@/components/feed/PostCard";
import FeedSkeleton from "@/components/skeletons/FeedSkeleton";
import { usePostStore } from "@/store/postStore";

const FEED_TABS = ["Personalized", "Featured", "Latest"];

const Home = () => {
  const [activeTab, setActiveTab] = useState("Personalized");
  const { posts, loading, error, fetchPosts } = usePostStore();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">

        {/* Feed tabs */}
        <div
          className="flex items-center gap-1 border-b border-zinc-800 mb-2"
          role="tablist"
          aria-label="Feed filter"
        >
          {FEED_TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative px-3 pb-3 text-sm font-medium transition-colors focus:outline-none focus-visible:text-white
                  ${
                    isActive
                      ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-blue-500"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Post list */}
        <div role="tabpanel" aria-label={activeTab}>
          {loading && <FeedSkeleton count={5} />}

          {!loading && error && (
            <p className="text-center text-zinc-500 text-sm py-12">
              {error}
            </p>
          )}

          {!loading && !error && posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

      </div>
    </MainLayout>
  );
};

export default Home;