import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import MainLayout from "@/layouts/MainLayout";
import PostHeader from "@/components/post/PostHeader";
import PostBody from "@/components/post/PostBody";
import TagList from "@/components/post/TagList";
import ReactionBar from "@/components/post/ReactionBar";
import CommentsSection from "@/components/post/CommentsSection";
import Skeleton from "@/components/ui/Skeleton";
import { useArticleStore } from "@/store/articleStore";

// ── Loading skeleton ────────────────────────────────────────────────────────
const ArticleSkeleton = () => (
  <div aria-hidden="true" className="space-y-6">
    <div className="flex items-center gap-3 mb-6">
      <Skeleton.Avatar size="lg" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-32 rounded" />
        <Skeleton className="h-3 w-20 rounded" />
      </div>
    </div>
    <Skeleton className="h-8 w-4/5 rounded" />
    <Skeleton className="h-8 w-3/5 rounded" />
    <Skeleton className="h-56 w-full rounded-2xl" />
    <Skeleton.Text lines={4} />
    <Skeleton.Text lines={3} />
  </div>
);

const PostDetail = () => {
  const { id } = useParams();
  const { article, loading, error, fetchArticle } = useArticleStore();

  useEffect(() => {
    fetchArticle(id);
    return () => {};
  }, [id, fetchArticle]);

  return (
    <MainLayout noRightSidebar>
      {/* Reading column */}
      <div className="max-w-205 mx-auto py-6">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors mb-8"
        >
          <FiArrowLeft className="text-base" />
          Back to feed
        </Link>

        {/* Loading */}
        {loading && <ArticleSkeleton />}

        {/* Error */}
        {!loading && error && (
          <p className="text-zinc-500 text-sm text-center py-16">{error}</p>
        )}

        {/* Article */}
        {!loading && article && (
          <>
            <article>
              <PostHeader author={article.author} />
              <PostBody
                title={article.title}
                coverImage={article.coverImage}
                content={article.content}
              />
              <TagList tags={article.tags} />
              <ReactionBar likes={article.likes} />
            </article>

            <hr className="border-zinc-800 my-10" />

            <CommentsSection comments={article.comments} />
          </>
        )}

      </div>
    </MainLayout>
  );
};

export default PostDetail;
