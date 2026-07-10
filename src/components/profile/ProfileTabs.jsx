const TABS = [
  { id: "Posts",     label: "Posts"     },
  { id: "Bookmarks", label: "Bookmarks" },
  { id: "About",     label: "About"     },
];

/**
 * ProfileTabs — Tab navigation for the profile page.
 *
 * Props:
 *   activeTab:    string
 *   setActiveTab: (tab: string) => void
 */
const ProfileTabs = ({ activeTab, setActiveTab }) => (
  <div className="flex items-center border-b border-zinc-800 mb-6" role="tablist">
    {TABS.map(({ id, label }) => {
      const isActive = activeTab === id;
      return (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => setActiveTab(id)}
          className={`relative px-4 py-3 text-sm font-medium transition-colors ${
            isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {label}
          {isActive && (
            <span
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
              aria-hidden="true"
            />
          )}
        </button>
      );
    })}
  </div>
);

export default ProfileTabs;
