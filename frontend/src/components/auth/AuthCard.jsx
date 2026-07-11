const AuthCard = ({ children }) => {
  return (
    <div className="w-full bg-[#161c27] border border-zinc-700/60 rounded-2xl shadow-2xl shadow-black/40 sm:px-10 sm:py-8">
      {children}
    </div>
  );
};

export default AuthCard;
