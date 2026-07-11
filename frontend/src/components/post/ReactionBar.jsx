import { useState } from "react";
import { FiHeart, FiBookmark, FiShare2 } from "react-icons/fi";
import { useAuthStore } from "@/store/authStore";
import { useInteractionStore } from "@/store/interactionStore";
import { toast } from "@/store/toastStore";

/**
 * ReactionBar — Like, Bookmark, and Share bar for an article.
 *
 * Props:
 *   postId:          string   — MongoDB _id of the post
 *   initialLikes:    number
 *   isLiked:         boolean  — whether the current user already liked it
 *   isBookmarked:    boolean  — whether the current user already saved it
 */
const ReactionBar = ({
  postId,
  initialLikes = 0,
  isLiked      = false,
  isBookmarked = false,
}) => {
  const [liked,      setLiked]      = useState(isLiked);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [likesCount, setLikesCount] = useState(initialLikes);

  const token        = useAuthStore((s) => s.token);
  const likePost     = useInteractionStore((s) => s.likePost);
  const bookmarkPost = useInteractionStore((s) => s.bookmarkPost);

  const requireAuth = () => {
    if (!token) { toast.error("Please sign in to interact"); return false; }
    return true;
  };

  const handleLike = async () => {
    if (!requireAuth()) return;
    const nextLiked = !liked;
    const nextCount = likesCount + (nextLiked ? 1 : -1);
    setLiked(nextLiked);
    setLikesCount(nextCount);

    const result = await likePost(postId);
    if (result.success) {
      setLiked(result.liked);
      setLikesCount(result.likesCount);
    } else {
      setLiked(!nextLiked);
      setLikesCount(likesCount);
      toast.error(result.message ?? "Like failed");
    }
  };

  const handleBookmark = async () => {
    if (!requireAuth()) return;
    const nextBookmarked = !bookmarked;
    setBookmarked(nextBookmarked);

    const result = await bookmarkPost(postId);
    if (result.success) {
      setBookmarked(result.bookmarked);
      toast.success(result.bookmarked ? "Post bookmarked!" : "Bookmark removed");
    } else {
      setBookmarked(!nextBookmarked);
      toast.error(result.message ?? "Bookmark failed");
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    } catch {
      toast.info("Copy the URL from your address bar");
    }
  };

  return (
    <div className="flex items-center gap-2 py-4 mt-6 border-y border-zinc-800">
      {/* Like */}
      <button
        type="button"
        onClick={handleLike}
        aria-pressed={liked}
        aria-label={liked ? "Unlike article" : "Like article"}
        className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
          liked
            ? "text-pink-400 bg-pink-500/10 hover:bg-pink-500/20"
            : "text-zinc-400 hover:text-white hover:bg-zinc-800"
        }`}
      >
        <FiHeart className={`text-lg transition-all ${liked ? "fill-pink-400 scale-110" : ""}`} />
        <span>{likesCount}</span>
        <span className="hidden sm:inline">{liked ? "Liked" : "Like"}</span>
      </button>

      {/* Bookmark */}
      <button
        type="button"
        onClick={handleBookmark}
        aria-pressed={bookmarked}
        aria-label={bookmarked ? "Remove bookmark" : "Bookmark article"}
        className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
          bookmarked
            ? "text-blue-400 bg-blue-500/10 hover:bg-blue-500/20"
            : "text-zinc-400 hover:text-white hover:bg-zinc-800"
        }`}
      >
        <FiBookmark className={`text-lg transition-all ${bookmarked ? "fill-blue-400 scale-110" : ""}`} />
        <span className="hidden sm:inline">{bookmarked ? "Saved" : "Bookmark"}</span>
      </button>

      {/* Share */}
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share article"
        className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors ml-auto"
      >
        <FiShare2 className="text-lg" />
        <span className="hidden sm:inline">Share</span>
      </button>
    </div>
  );
};

export default ReactionBar;

//   return (
//     <div className="flex items-center gap-2 py-4 mt-6 border-y border-zinc-800">
//       {/* Like */}
//       <button
//         type="button"
//         onClick={handleLike}
//         aria-pressed={liked}
//         aria-label={liked ? "Unlike article" : "Like article"}
//         className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
//           liked
//             ? "text-pink-400 bg-pink-500/10 hover:bg-pink-500/20"
//             : "text-zinc-400 hover:text-white hover:bg-zinc-800"
//         }`}
//       >
//         <FiHeart
//           className={`text-lg transition-all ${liked ? "fill-pink-400 scale-110" : ""}`}
//         />
//         <span>{likes}</span>
//         <span className="hidden sm:inline">{liked ? "Liked" : "Like"}</span>
//       </button>

//       {/* Bookmark */}
//       <button
//         type="button"
//         onClick={() => setBookmarked((prev) => !prev)}
//         aria-pressed={bookmarked}
//         aria-label={bookmarked ? "Remove bookmark" : "Bookmark article"}
//         className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
//           bookmarked
//             ? "text-blue-400 bg-blue-500/10 hover:bg-blue-500/20"
//             : "text-zinc-400 hover:text-white hover:bg-zinc-800"
//         }`}
//       >
//         <FiBookmark
//           className={`text-lg transition-all ${bookmarked ? "fill-blue-400 scale-110" : ""}`}
//         />
//         <span className="hidden sm:inline">{bookmarked ? "Saved" : "Bookmark"}</span>
//       </button>

//       {/* Share — placeholder */}
//       <button
//         type="button"
//         aria-label="Share article"
//         className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors ml-auto"
//       >
//         <FiShare2 className="text-lg" />
//         <span className="hidden sm:inline">Share</span>
//       </button>
//     </div>
//   );
// };

// export default ReactionBar;
