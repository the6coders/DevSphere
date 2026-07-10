import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { getDisplayName, formatTimeAgo } from "@/utils/userUtils";
import { useAuthStore } from "@/store/authStore";
import { useInteractionStore } from "@/store/interactionStore";
import { toast } from "@/store/toastStore";

const AVATAR_COLORS = [
  "bg-blue-600",
  "bg-purple-600",
  "bg-emerald-600",
  "bg-orange-500",
  "bg-pink-600",
  "bg-teal-600",
  "bg-yellow-600",
  "bg-rose-600",
];

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getAvatarColor = (name) => {
  const sum = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

const PostCard = ({ post }) => {
  const navigate = useNavigate();

  const id = post._id ?? post.id;
  const slug = post.slug ?? id;
  const title = post.title;
  const excerpt = post.excerpt;
  const tags = post.tags ?? [];
  const commentsCount = post.commentsCount ?? post.comments ?? 0;
  const timeAgo = post.timeAgo ?? formatTimeAgo(post.createdAt);

  const author = post.author;
  const authorName = author ? getDisplayName(author) : (post.authorName ?? "Unknown");
  const username = author?.username ?? post.authorUsername;
  const avatarUrl = author?.profilePicture?.url;
  const initials = getInitials(authorName || "U");
  const avatarColor = getAvatarColor(authorName || "U");

  // Like state — optimistic
  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [likesCount, setLikesCount] = useState(post.likesCount ?? post.likes ?? 0);

  const token = useAuthStore((s) => s.token);
  const likePost = useInteractionStore((s) => s.likePost);

  const handleLike = async (e) => {
    e.stopPropagation();
    if (!token) {
      toast.error("Sign in to like posts");
      return;
    }
    const nextLiked = !liked;
    const nextCount = likesCount + (nextLiked ? 1 : -1);
    setLiked(nextLiked);
    setLikesCount(nextCount);
    const result = await likePost(id);
    if (result.success) {
      setLiked(result.liked);
      setLikesCount(result.likesCount);
    } else {
      setLiked(!nextLiked);
      setLikesCount(likesCount);
    }
  };

  return (
    <article
      className="group py-6 px-4 -mx-4 border-b border-zinc-800 hover:bg-zinc-900/40 rounded-xl transition-colors duration-150 cursor-pointer"
      onClick={() => navigate(`/article/${slug}`)}
    >
      {/* Header — avatar · author · time */}
      <div className="flex items-center gap-2.5 mb-3">
        <Link
          to={username ? `/profile/${username}` : "#"}
          onClick={(e) => e.stopPropagation()}
          className="shrink-0"
          aria-label={`View ${authorName}'s profile`}
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt={authorName} className={`w-8 h-8 rounded-full object-cover`} />
          ) : (
            <div className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center`}>
              <span className="text-white text-xs font-bold leading-none">{initials}</span>
            </div>
          )}
        </Link>

        <div className="flex items-center gap-1.5 text-sm flex-wrap leading-none">
          <Link
            to={username ? `/profile/${username}` : "#"}
            onClick={(e) => e.stopPropagation()}
            className="text-zinc-300 font-medium hover:text-white transition-colors"
          >
            {authorName}
          </Link>
          <span className="text-zinc-700">·</span>
          <span className="text-zinc-600 text-xs">{timeAgo}</span>
        </div>
      </div>

      {/* Cover image (if present) */}
      {post.coverImage?.url && <img src={post.coverImage.url} alt={title} className="w-full rounded-xl object-cover max-h-52 mb-3" />}

      {/* Body — title + excerpt */}
      <h2 className="text-base font-bold leading-snug mb-2">
        <Link
          to={`/article/${slug}`}
          onClick={(e) => e.stopPropagation()}
          className="text-white group-hover:text-blue-400 transition-colors duration-150"
        >
          {title}
        </Link>
      </h2>

      <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed mb-4">{excerpt}</p>

      {/* Footer — tags · reading time · likes · comments */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          {tags.map((tag) => {
            const name = typeof tag === "string" ? tag : tag.name;
            const tagSlug = typeof tag === "string" ? tag.toLowerCase() : tag.slug;
            const key = typeof tag === "string" ? tag : (tag._id ?? tag.name);
            return (
              <Link
                key={key}
                to={`/tags/${tagSlug}`}
                onClick={(e) => e.stopPropagation()}
                className="px-2.5 py-1 text-xs text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 rounded-full transition-colors"
              >
                {name}
              </Link>
            );
          })}
          {post.readingTime > 0 && <span className="text-xs text-zinc-600">{post.readingTime} min read</span>}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              liked ? "text-pink-400" : "text-zinc-600 hover:text-pink-400"
            }`}
            aria-label={`${likesCount} likes`}
            type="button"
            onClick={handleLike}
          >
            <FiHeart className={`text-base ${liked ? "fill-pink-400" : ""}`} />
            <span>{likesCount}</span>
          </button>
          <button
            className="flex items-center gap-1.5 text-zinc-600 hover:text-blue-400 transition-colors text-sm"
            aria-label={`${commentsCount} comments`}
            type="button"
            onClick={(e) => e.stopPropagation()}
          >
            <FiMessageCircle className="text-base" />
            <span>{commentsCount}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;

//   "bg-blue-600",
//   "bg-purple-600",
//   "bg-emerald-600",
//   "bg-orange-500",
//   "bg-pink-600",
//   "bg-teal-600",
//   "bg-yellow-600",
//   "bg-rose-600",
// ];

// const getInitials = (name) =>
//   name
//     .split(" ")
//     .map((n) => n[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

// const getAvatarColor = (name) => {
//   const sum = name
//     .split("")
//     .reduce((acc, char) => acc + char.charCodeAt(0), 0);
//   return AVATAR_COLORS[sum % AVATAR_COLORS.length];
// };

// const PostCard = ({ post }) => {
//   const { id, title, excerpt, authorName, publication, timeAgo, tags, likes, comments } = post;
//   const navigate = useNavigate();

//   const initials = getInitials(authorName);
//   const avatarColor = getAvatarColor(authorName);

//   return (
//     <article
//       className="group py-6 px-4 -mx-4 border-b border-zinc-800 hover:bg-zinc-900/40 rounded-xl transition-colors duration-150 cursor-pointer"
//       onClick={() => navigate(`/post/${id}`)}
//     >

//       {/* Header — avatar · author · publication · time */}
//       <div className="flex items-center gap-2.5 mb-3">
//         <Link
//           to={`/profile/${toUsername(authorName)}`}
//           onClick={(e) => e.stopPropagation()}
//           className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center shrink-0`}
//           aria-label={`View ${authorName}'s profile`}
//         >
//           <span className="text-white text-xs font-bold leading-none">{initials}</span>
//         </Link>

//         <div className="flex items-center gap-1.5 text-sm flex-wrap leading-none">
//           <Link
//             to={`/profile/${toUsername(authorName)}`}
//             onClick={(e) => e.stopPropagation()}
//             className="text-zinc-300 font-medium hover:text-white transition-colors"
//           >
//             {authorName}
//           </Link>

//           {publication && (
//             <>
//               <span className="text-zinc-700">in</span>
//               <span className="text-zinc-400 hover:text-white transition-colors">
//                 {publication}
//               </span>
//             </>
//           )}

//           <span className="text-zinc-700">·</span>
//           <span className="text-zinc-600 text-xs">{timeAgo}</span>
//         </div>
//       </div>

//       {/* Body — title + excerpt */}
//       <h2 className="text-base font-bold leading-snug mb-2">
//         <Link
//           to={`/post/${id}`}
//           onClick={(e) => e.stopPropagation()}
//           className="text-white group-hover:text-blue-400 transition-colors duration-150"
//         >
//           {title}
//         </Link>
//       </h2>

//       <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed mb-4">
//         {excerpt}
//       </p>

//       {/* Footer — tags · likes · comments */}
//       <div className="flex items-center justify-between gap-4">
//         <div className="flex items-center gap-1.5 flex-wrap">
//           {tags.map((tag) => (
//             <span
//               key={tag}
//               className="px-2.5 py-1 text-xs text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 rounded-full transition-colors"
//             >
//               {tag}
//             </span>
//           ))}
//         </div>

//         <div className="flex items-center gap-3 shrink-0">
//           <button
//             className="flex items-center gap-1.5 text-zinc-600 hover:text-pink-400 transition-colors text-sm"
//             aria-label={`${likes} likes`}
//             type="button"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <FiHeart className="text-base" />
//             <span>{likes}</span>
//           </button>

//           <button
//             className="flex items-center gap-1.5 text-zinc-600 hover:text-blue-400 transition-colors text-sm"
//             aria-label={`${comments} comments`}
//             type="button"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <FiMessageCircle className="text-base" />
//             <span>{comments}</span>
//           </button>
//         </div>
//       </div>

//     </article>
//   );
// };

// export default PostCard;
