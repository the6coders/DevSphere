// ─── Stats ───────────────────────────────────────────────────────────────────

export const dashboardStats = {
  totalPosts: 47,
  drafts: 5,
  followers: 2840,
  totalReads: 142600,
};

// ─── My Published Posts ──────────────────────────────────────────────────────

export const myPosts = [
  {
    id: 1,
    slug: "building-production-mern-stack",
    title: "Building a Production MERN Stack Application",
    publishedAt: "Jun 28, 2025",
    readingTime: "8 min read",
    views: 4230,
    likes: 48,
    comments: 12,
    coverGradient: "from-blue-900/60 to-cyan-900/60",
  },
  {
    id: 2,
    slug: "react-performance-patterns-2025",
    title: "React Performance Patterns You Should Know in 2025",
    publishedAt: "Jun 15, 2025",
    readingTime: "6 min read",
    views: 3890,
    likes: 67,
    comments: 21,
    coverGradient: "from-violet-900/60 to-purple-900/60",
  },
  {
    id: 3,
    slug: "mastering-typescript-generics",
    title: "Mastering TypeScript Generics — A Complete Guide",
    publishedAt: "Jun 3, 2025",
    readingTime: "10 min read",
    views: 6120,
    likes: 134,
    comments: 27,
    coverGradient: "from-emerald-900/60 to-teal-900/60",
  },
  {
    id: 4,
    slug: "postgres-query-optimization",
    title: "Optimizing Postgres Queries: Indexes, Explain, and Beyond",
    publishedAt: "May 22, 2025",
    readingTime: "12 min read",
    views: 5470,
    likes: 157,
    comments: 33,
    coverGradient: "from-orange-900/60 to-amber-900/60",
  },
  {
    id: 5,
    slug: "zustand-vs-redux-2025",
    title: "Zustand vs Redux Toolkit — Choosing a State Manager in 2025",
    publishedAt: "May 14, 2025",
    readingTime: "7 min read",
    views: 3210,
    likes: 94,
    comments: 29,
    coverGradient: "from-pink-900/60 to-rose-900/60",
  },
];

// ─── Drafts ──────────────────────────────────────────────────────────────────

export const myDrafts = [
  {
    id: 101,
    title: "Understanding WebSockets at Scale",
    lastEdited: "2 hours ago",
    wordCount: 1240,
  },
  {
    id: 102,
    title: "A Practical Guide to Docker Networking",
    lastEdited: "Yesterday",
    wordCount: 860,
  },
  {
    id: 103,
    title: "Building a Real-Time Chat with Redis Pub/Sub",
    lastEdited: "3 days ago",
    wordCount: 2100,
  },
  {
    id: 104,
    title: "GraphQL Subscriptions — Live Queries Done Right",
    lastEdited: "1 week ago",
    wordCount: 490,
  },
  {
    id: 105,
    title: "Intro to Edge Computing with Cloudflare Workers",
    lastEdited: "2 weeks ago",
    wordCount: 310,
  },
];

// ─── Bookmarks ────────────────────────────────────────────────────────────────

export const myBookmarks = [
  {
    id: 3,
    title: "How I Built a SaaS in 30 Days Using Next.js and Stripe",
    excerpt:
      "A detailed breakdown of the tech stack, decisions, and lessons learned while shipping a paid product in under a month as a solo developer.",
    authorName: "Alex Rivera",
    publication: null,
    timeAgo: "6 hours ago",
    tags: ["Next.js", "SaaS", "Stripe"],
    likes: 312,
    comments: 54,
  },
  {
    id: 5,
    title: "Understanding React Server Components from the Ground Up",
    excerpt:
      "Server Components represent a paradigm shift in React. This post breaks down how they work, what problems they solve, and how to start using them.",
    authorName: "Marcus Webb",
    publication: "JS Weekly",
    timeAgo: "12 hours ago",
    tags: ["React", "Next.js", "Performance"],
    likes: 203,
    comments: 41,
  },
  {
    id: 7,
    title: "Optimizing Postgres Queries: Indexes, Explain, and Beyond",
    excerpt:
      "Slow queries can kill your app's user experience. Learn how to read EXPLAIN ANALYZE output and apply the right index strategies at scale.",
    authorName: "David Osei",
    publication: "DevBlog Pro",
    timeAgo: "1 day ago",
    tags: ["PostgreSQL", "Database", "Backend"],
    likes: 157,
    comments: 33,
  },
];

// ─── Reading History ──────────────────────────────────────────────────────────

export const readingHistory = [
  {
    id: 2,
    slug: "mastering-typescript-generics",
    title: "Mastering TypeScript Generics — A Complete Guide",
    authorName: "Sarah Kim",
    readAt: "2 hours ago",
    readingTime: "10 min read",
    tags: ["TypeScript", "JavaScript"],
  },
  {
    id: 6,
    slug: "rest-to-trpc",
    title: "Why I Moved from REST to tRPC — And Haven't Looked Back",
    authorName: "Lena Fischer",
    readAt: "Yesterday",
    readingTime: "8 min read",
    tags: ["tRPC", "TypeScript", "API"],
  },
  {
    id: 4,
    slug: "css-grid-vs-flexbox-2025",
    title: "CSS Grid vs Flexbox: When to Use Each in 2025",
    authorName: "Priya Patel",
    readAt: "2 days ago",
    readingTime: "5 min read",
    tags: ["CSS", "Tailwind", "UI"],
  },
  {
    id: 8,
    slug: "zustand-vs-redux",
    title: "Zustand vs Redux Toolkit — Choosing a State Manager in 2025",
    authorName: "Nina Johansson",
    readAt: "3 days ago",
    readingTime: "7 min read",
    tags: ["React", "Zustand", "Redux"],
  },
  {
    id: 1,
    slug: "building-production-mern-stack",
    title: "Building a Production MERN Stack Application",
    authorName: "John Doe",
    readAt: "4 days ago",
    readingTime: "8 min read",
    tags: ["React", "Node.js", "MongoDB"],
  },
];

// ─── Profile ──────────────────────────────────────────────────────────────────

export const myProfile = {
  name: "John Doe",
  username: "johndoe",
  bio: "Senior full-stack developer with 8+ years of experience building scalable web applications. Passionate about clean architecture, developer experience, and writing about what I learn.",
  website: "https://johndoe.dev",
  location: "San Francisco, CA",
  initials: "JD",
  avatarGradient: "from-blue-600 to-violet-600",
};
