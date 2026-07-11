import { useState, useRef } from "react";
import { FiX, FiCamera, FiPlus } from "react-icons/fi";
import { useUserStore } from "@/store/userStore";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import { userService } from "@/services/userService";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const inputClass =
  "w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 text-white placeholder:text-zinc-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition-colors";
const labelClass = "block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2";

const EditProfileModal = ({ user, onClose }) => {
  const [form, setForm] = useState({
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    bio: user.bio ?? "",
    location: user.location ?? "",
    company: user.company ?? "",
    skills: user.skills ? [...user.skills] : [],
    social: {
      github: user.social?.github ?? "",
      twitter: user.social?.twitter ?? "",
      linkedin: user.social?.linkedin ?? "",
      website: user.social?.website ?? "",
    },
  });
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(user.profilePicture?.url ?? null);
  const [avatarFile, setAvatarFile] = useState(null);
  const fileRef = useRef(null);

  const { updateProfile } = useUserStore();
  const { fetchMe } = useAuthStore();

  // ── Helpers ──────────────────────────────────────────────────────────────────

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const setSocial = (field) => (e) =>
    setForm((prev) => ({
      ...prev,
      social: { ...prev.social, [field]: e.target.value },
    }));

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s) && form.skills.length < 20) {
      setForm((prev) => ({ ...prev, skills: [...prev.skills, s] }));
      setSkillInput("");
    }
  };

  const removeSkill = (skill) =>
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    e.target.value = "";
  };

  // ── Submit ───────────────────────────────────────────────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // 1. Update profile picture if changed
      if (avatarFile && user._id) {
        const fd = new FormData();
        fd.append("profilePicture", avatarFile);
        await userService.updateUserProfilePicture(user._id, fd).catch(() => {});
      }

      // 2. Update profile fields (only allowed fields)
      const result = await updateProfile({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        bio: form.bio.trim(),
        location: form.location.trim(),
        company: form.company.trim(),
        skills: form.skills,
        social: form.social,
      });

      if (result.success) {
        // Refresh auth store so Navbar/header reflect changes
        await fetchMe().catch(() => {});
        toast.success("Profile updated successfully");
        onClose();
      } else {
        toast.error(result.message ?? "Unable to update profile");
      }
    } catch {
      toast.error("Unable to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      {/* Drawer panel */}
      <div className="relative ml-auto w-full max-w-lg h-full bg-[#0d1117] border-l border-zinc-800 overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#0d1117] z-10">
          <h2 className="text-lg font-bold text-white">Edit Profile</h2>
          <button type="button" onClick={onClose} className="text-zinc-400 hover:text-white transition-colors p-1" aria-label="Close">
            <FiX className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-7 flex-1">
          {/* ── Avatar ── */}
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar" className="w-20 h-20 rounded-full object-cover border-2 border-zinc-700" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center border-2 border-zinc-700">
                  <span className="text-white text-2xl font-bold">{(user.name || user.username || "?")[0].toUpperCase()}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center border-2 border-[#0d1117] transition-colors"
                aria-label="Change profile picture"
              >
                <FiCamera className="text-white text-xs" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">@{user.username}</p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors mt-1"
              >
                Change photo
              </button>
            </div>
          </div>

          {/* ── Name ── */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>First Name</label>
              <input type="text" value={form.firstName} onChange={set("firstName")} placeholder="John" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input type="text" value={form.lastName} onChange={set("lastName")} placeholder="Doe" className={inputClass} />
            </div>
          </div>

          {/* ── Bio ── */}
          <div>
            <label className={labelClass}>Bio</label>
            <textarea
              value={form.bio}
              onChange={set("bio")}
              placeholder="Tell the community a little about yourself…"
              rows={3}
              maxLength={300}
              className={`${inputClass} resize-none`}
            />
            <p className="text-right text-xs text-zinc-600 mt-1">{form.bio.length}/300</p>
          </div>

          {/* ── Location & Company ── */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Location</label>
              <input type="text" value={form.location} onChange={set("location")} placeholder="Lagos, Nigeria" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Company</label>
              <input type="text" value={form.company} onChange={set("company")} placeholder="Acme Corp" className={inputClass} />
            </div>
          </div>

          {/* ── Skills ── */}
          <div>
            <label className={labelClass}>Skills</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {form.skills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-full"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-zinc-500 hover:text-white transition-colors"
                    aria-label={`Remove ${skill}`}
                  >
                    <FiX className="text-xs" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Add a skill…"
                className={`${inputClass} flex-1`}
              />
              <button
                type="button"
                onClick={addSkill}
                className="flex items-center gap-1 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white text-sm px-4 py-2.5 rounded-xl transition-colors"
              >
                <FiPlus className="text-sm" /> Add
              </button>
            </div>
          </div>

          {/* ── Social Links ── */}
          <div className="space-y-4">
            <p className={labelClass}>Social Links</p>
            {[
              { field: "github", label: "GitHub", placeholder: "https://github.com/username" },
              { field: "twitter", label: "Twitter", placeholder: "https://twitter.com/username" },
              { field: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/username" },
              { field: "website", label: "Website", placeholder: "https://yourwebsite.com" },
            ].map(({ field, label, placeholder }) => (
              <div key={field}>
                <label className="block text-xs text-zinc-500 mb-1.5">{label}</label>
                <input type="url" value={form.social[field]} onChange={setSocial(field)} placeholder={placeholder} className={inputClass} />
              </div>
            ))}
          </div>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3 pt-2 border-t border-zinc-800">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {saving ? <LoadingSpinner size="sm" label="Saving…" /> : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
