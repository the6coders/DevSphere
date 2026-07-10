import { useState } from "react";
import { FiUserPlus, FiEdit2, FiMapPin, FiBriefcase, FiCalendar, FiCheck } from "react-icons/fi";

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

const COVER_GRADIENTS = [
  "from-blue-600/40 via-violet-600/20 to-zinc-900",
  "from-emerald-600/40 via-teal-500/20 to-zinc-900",
  "from-orange-500/40 via-rose-500/20 to-zinc-900",
  "from-purple-600/40 via-pink-500/20 to-zinc-900",
  "from-cyan-500/40 via-blue-600/20 to-zinc-900",
];

const hash = (str) => str.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getAvatarColor = (name) => AVATAR_COLORS[hash(name) % AVATAR_COLORS.length];
const getCoverGradient = (username) => COVER_GRADIENTS[hash(username) % COVER_GRADIENTS.length];

/**
 * ProfileHeader — Cover banner, overlapping avatar, name, bio, meta, follow button.
 *
 * Props:
 *   user: { name, username, bio, location, company, joinDate }
 *   isOwner?: boolean  — shows Edit Profile button instead of Follow (placeholder)
 */
const ProfileHeader = ({ user, isOwner = false, onEditClick }) => {
  const { name, username, bio, location, company, joinDate, profilePicture } = user;
  const [following, setFollowing] = useState(false);

  const safeN = name || username || "?";
  const initials = getInitials(safeN);
  const avatarColor = getAvatarColor(safeN);
  const coverGradient = getCoverGradient(username || "default");
  const avatarUrl = profilePicture?.url;

  return (
    <div className="mb-6">
      {/* Banner + overlapping avatar */}
      <div className="relative mb-14">
        {/* Cover image / gradient banner */}
        <div className={`h-36 md:h-44 rounded-xl bg-linear-to-br ${coverGradient}`} aria-hidden="true" />

        {/* Avatar */}
        <div className="absolute -bottom-10 left-5 w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-[#0d1117] overflow-hidden shrink-0">
          {avatarUrl ? (
            <img src={avatarUrl} alt={safeN} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full ${avatarColor} flex items-center justify-center`} aria-hidden="true">
              <span className="text-white text-2xl md:text-3xl font-extrabold leading-none">{initials}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex justify-end px-2 mb-4">
        {isOwner ? (
          <button
            type="button"
            onClick={onEditClick}
            className="flex items-center gap-1.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors"
          >
            <FiEdit2 className="text-sm" />
            Edit Profile
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setFollowing((p) => !p)}
            className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${
              following
                ? "border border-zinc-600 text-zinc-300 hover:border-zinc-500 hover:text-white"
                : "bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white"
            }`}
          >
            {following ? (
              <>
                <FiCheck className="text-sm" />
                Following
              </>
            ) : (
              <>
                <FiUserPlus className="text-sm" />
                Follow
              </>
            )}
          </button>
        )}
      </div>

      {/* Name, username, bio, meta */}
      <div className="px-2">
        <h1 className="text-2xl font-extrabold text-white leading-tight">{name}</h1>
        <p className="text-sm text-zinc-500 mt-0.5">@{username}</p>

        {bio && <p className="text-sm text-zinc-300 mt-3 leading-relaxed max-w-xl">{bio}</p>}

        {/* Location · Company · Join date */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3">
          {location && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-500">
              <FiMapPin className="text-zinc-600 shrink-0" aria-hidden="true" />
              {location}
            </span>
          )}
          {company && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-500">
              <FiBriefcase className="text-zinc-600 shrink-0" aria-hidden="true" />
              {company}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            <FiCalendar className="text-zinc-600 shrink-0" aria-hidden="true" />
            Joined {joinDate}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
