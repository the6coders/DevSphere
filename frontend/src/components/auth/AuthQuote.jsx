const QUOTE = {
  text: "DevSphere has completely transformed how I share my technical knowledge. The writing experience is clean, the community is incredibly supportive, and my reach has grown tenfold.",
  author: "Sarah Chen",
  position: "Senior Software Engineer at Stripe",
  initials: "SC",
  gradient: "from-violet-600 to-indigo-600",
};

const AuthQuote = () => {
  return (
    <figure className="mt-10 flex flex-col items-center text-center px-4">
      {/* Open-quote icon */}
      <svg
        className="w-5 h-5 text-zinc-600 shrink-0 -mt-8"
        fill="currentColor"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H8c0-1.105.895-2 2-2V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6c0-1.105.895-2 2-2V8z" />
      </svg>

      <blockquote className="text-zinc-400 text-sm max-w-xs italic">
        &ldquo;{QUOTE.text}&rdquo;
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`w-6 h-6 rounded-full bg-linear-to-br ${QUOTE.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0 ring-2 ring-zinc-700`}
          aria-hidden="true"
        >
          {QUOTE.initials}
        </div>
        <div className="text-left">
          <p className="text-zinc-200 text-sm font-semibold leading-none mb-1">
            {QUOTE.author}
          </p>
          <p className="text-zinc-500 text-xs leading-none">{QUOTE.position}</p>
        </div>
      </figcaption>
    </figure>
  );
};

export default AuthQuote;
