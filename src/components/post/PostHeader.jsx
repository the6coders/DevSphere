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

import { Link } from "react-router-dom";
import { toUsername } from "@/utils/userUtils";

/**
 * PostHeader — Author avatar, name, role, publication, time and read duration.
 *
 * Props:
 *   author: { name, role, publication, timeAgo, readTime }
 */
const PostHeader = ({ author }) => {
  const { name, role, publication, timeAgo, readTime } = author;
  const initials = getInitials(name);
  const avatarColor = getAvatarColor(name);

  return (
    <div className="flex items-start gap-3 mb-8">
      {/* Avatar */}
      <Link
        to={`/profile/${toUsername(name)}`}
        className={`w-11 h-11 rounded-full ${avatarColor} flex items-center justify-center shrink-0`}
        aria-label={`View ${name}'s profile`}
      >
        <span className="text-white text-sm font-bold leading-none">{initials}</span>
      </Link>

      {/* Meta */}
      <div>
        {/* Name + publication */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5">
          <Link
            to={`/profile/${toUsername(name)}`}
            className="text-white font-semibold text-sm hover:text-blue-400 transition-colors"
          >
            {name}
          </Link>
          {publication && (
            <>
              <span className="text-zinc-600 text-xs">in</span>
              <span className="text-blue-400 text-sm font-medium hover:text-blue-300 cursor-pointer transition-colors">
                {publication}
              </span>
            </>
          )}
        </div>

        {/* Role · time · read duration */}
        <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-xs text-zinc-500 mt-0.5">
          {role && (
            <>
              <span className="text-zinc-400">{role}</span>
              <span className="text-zinc-700">·</span>
            </>
          )}
          <span>{timeAgo}</span>
          {readTime && (
            <>
              <span className="text-zinc-700">·</span>
              <span>{readTime} read</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostHeader;
