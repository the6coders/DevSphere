import { useState } from "react";
import { FiCamera } from "react-icons/fi";

const ProfileEditor = ({ initialProfile }) => {
  const [form, setForm] = useState({
    name: initialProfile?.name ?? "",
    username: initialProfile?.username ?? "",
    bio: initialProfile?.bio ?? "",
    website: initialProfile?.website ?? "",
    location: initialProfile?.location ?? "",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Prepared for future API integration — no backend calls yet
    setSaved(true);
  };

  const handleCancel = () => {
    setForm({
      name: initialProfile?.name ?? "",
      username: initialProfile?.username ?? "",
      bio: initialProfile?.bio ?? "",
      website: initialProfile?.website ?? "",
      location: initialProfile?.location ?? "",
    });
    setSaved(false);
  };

  const inputClass =
    "w-full bg-zinc-800/60 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors";

  const labelClass = "block text-sm font-medium text-zinc-300 mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Profile settings form">
      {/* Avatar upload */}
      <div className="flex items-center gap-5 mb-8">
        <div className="relative">
          <div
            className={`w-20 h-20 rounded-2xl bg-linear-to-br ${initialProfile?.avatarGradient ?? "from-blue-600 to-violet-600"} flex items-center justify-center text-white text-2xl font-bold`}
            aria-hidden="true"
          >
            {initialProfile?.initials ?? "??"}
          </div>
          <button
            type="button"
            className="absolute -bottom-2 -right-2 w-7 h-7 bg-zinc-700 hover:bg-zinc-600 border border-zinc-600 rounded-full flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Change profile picture"
          >
            <FiCamera className="text-xs text-zinc-300" />
          </button>
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{form.name || "Your Name"}</p>
          <p className="text-zinc-500 text-sm">@{form.username || "username"}</p>
          <p className="text-zinc-600 text-xs mt-1">
            JPG, PNG or GIF — max 2MB
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Full Name */}
        <div>
          <label htmlFor="profile-name" className={labelClass}>
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            autoComplete="name"
            className={inputClass}
          />
        </div>

        {/* Username */}
        <div>
          <label htmlFor="profile-username" className={labelClass}>
            Username
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none select-none">
              @
            </span>
            <input
              id="profile-username"
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="username"
              autoComplete="username"
              className={`${inputClass} pl-8`}
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label htmlFor="profile-bio" className={labelClass}>
            Bio
          </label>
          <textarea
            id="profile-bio"
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Tell the world a little about yourself…"
            rows={3}
            className={`${inputClass} resize-none`}
          />
          <p className="text-zinc-600 text-xs mt-1 text-right">
            {form.bio.length} / 200
          </p>
        </div>

        {/* Website */}
        <div>
          <label htmlFor="profile-website" className={labelClass}>
            Website
          </label>
          <input
            id="profile-website"
            type="url"
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="https://yoursite.com"
            autoComplete="url"
            className={inputClass}
          />
        </div>

        {/* Location */}
        <div>
          <label htmlFor="profile-location" className={labelClass}>
            Location
          </label>
          <input
            id="profile-location"
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="City, Country"
            autoComplete="address-level2"
            className={inputClass}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-800">
        {saved && (
          <p className="text-emerald-400 text-sm font-medium" role="status" aria-live="polite">
            ✓ Changes saved
          </p>
        )}
        {!saved && <span />}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="px-5 py-2.5 text-sm font-medium text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
          >
            Save Changes
          </button>
        </div>
      </div>
    </form>
  );
};

export default ProfileEditor;
