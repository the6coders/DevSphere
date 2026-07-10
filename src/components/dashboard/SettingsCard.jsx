const SettingsCard = ({ title, description, children }) => {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      {(title || description) && (
        <div className="px-6 py-5 border-b border-zinc-800">
          {title && (
            <h2 className="text-base font-semibold text-white">{title}</h2>
          )}
          {description && (
            <p className="text-zinc-500 text-sm mt-0.5">{description}</p>
          )}
        </div>
      )}
      <div className="px-6 py-6">{children}</div>
    </section>
  );
};

export default SettingsCard;
