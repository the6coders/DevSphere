import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import PostBody from "@/components/post/PostBody";
import PostHeader from "@/components/post/PostHeader";
import TagList from "@/components/post/TagList";
import ReactionBar from "@/components/post/ReactionBar";
import CommentsSection from "@/components/post/CommentsSection";
import { usePostStore } from "@/store/postStore";
import { postService } from "@/services/postService";
import { useAuthStore } from "@/store/authStore";
import { parseMarkdown } from "@/utils/parseMarkdown";
import { getDisplayName, formatTimeAgo } from "@/utils/userUtils";

// Skeleton for the article while loading
const ArticleSkeleton = () => (
  <div className="animate-pulse space-y-6 max-w-2xl mx-auto pt-8">
    <div className="h-8 bg-zinc-800 rounded-xl w-3/4" />
    <div className="h-4 bg-zinc-800 rounded w-1/3" />
    <div className="h-52 bg-zinc-800 rounded-xl" />
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-4 bg-zinc-800 rounded w-full" />
    ))}
  </div>
);

const Article = () => {
  const { slug } = useParams();
  const viewFired = useRef(false);

  const { currentPost: post, loading, error, fetchPostBySlug } = usePostStore();
  const authUser = useAuthStore((s) => s.user);

  useEffect(() => {
    if (slug) fetchPostBySlug(slug);
  }, [slug, fetchPostBySlug]);

  // Increment views once per page load (after post is loaded)
  useEffect(() => {
    if (post?._id && !viewFired.current) {
      viewFired.current = true;
      postService.incrementViews(post._id);
    }
  }, [post?._id]);

  if (loading) {
    return (
      <MainLayout>
        <ArticleSkeleton />
      </MainLayout>
    );
  }

  if (error || !post) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto pt-16 text-center">
          <p className="text-zinc-400 text-base mb-4">{error ?? "Post not found."}</p>
          <Link to="/" className="text-blue-400 hover:text-blue-300 text-sm">
            ← Back to home
          </Link>
        </div>
      </MainLayout>
    );
  }

  // Normalize for PostHeader (expects flat author object)
  const authorName = getDisplayName(post.author);
  const normalizedAuthor = {
    name: authorName,
    role: post.author?.bio ?? "",
    publication: null,
    timeAgo: formatTimeAgo(post.createdAt),
    readTime: post.readingTime ? `${post.readingTime} min read` : null,
    avatar: post.author?.profilePicture?.url,
  };

  const contentBlocks = parseMarkdown(post.content ?? "");
  const coverImageUrl = post.coverImage?.url || null;

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        {/* Author header */}
        <PostHeader author={normalizedAuthor} />

        {/* Title + cover + content */}
        <PostBody title={post.title} coverImage={coverImageUrl} content={contentBlocks} />

        {/* Tags */}
        <TagList tags={post.tags} />

        {/* Likes / bookmark / share */}
        <ReactionBar
          postId={post._id}
          initialLikes={post.likesCount ?? 0}
          isLiked={post.isLiked ?? false}
          isBookmarked={authUser?.bookmarks?.some((id) => id?.toString() === post._id?.toString()) ?? false}
        />

        {/* Comments */}
        <CommentsSection postId={post._id} />
      </div>
    </MainLayout>
  );
};

export default Article;
