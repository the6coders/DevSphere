/**
 * Mock notification data — mirrors the Notification document in MongoDB.
 * Types: 'like' | 'comment' | 'reply' | 'follow' | 'mention'
 */

export const mockNotifications = [
  {
    id: "n1",
    type: "like",
    read: false,
    createdAt: "5 minutes ago",
    fromUser: { name: "Sarah Kim",    username: "sarahkim",   initials: "SK", color: "bg-blue-600"    },
    post:     { id: 1, title: "Building a Production MERN Stack Application" },
  },
  {
    id: "n2",
    type: "comment",
    read: false,
    createdAt: "22 minutes ago",
    fromUser: { name: "Alex Rivera",  username: "alexrivera", initials: "AR", color: "bg-orange-500"  },
    post:     { id: 1, title: "Building a Production MERN Stack Application" },
    excerpt:  "Great write-up! The section on connection pooling is exactly what I needed.",
  },
  {
    id: "n3",
    type: "follow",
    read: false,
    createdAt: "1 hour ago",
    fromUser: { name: "Priya Patel",  username: "priyapatel", initials: "PP", color: "bg-pink-600"    },
  },
  {
    id: "n4",
    type: "reply",
    read: true,
    createdAt: "3 hours ago",
    fromUser: { name: "Marcus Webb",  username: "marcuswebb", initials: "MW", color: "bg-emerald-600" },
    post:     { id: 3, title: "How I Built a SaaS in 30 Days Using Next.js and Stripe" },
    excerpt:  "That's a great point about rate limiting!",
  },
  {
    id: "n5",
    type: "like",
    read: true,
    createdAt: "Yesterday",
    fromUser: { name: "Lena Fischer", username: "lenafischer", initials: "LF", color: "bg-violet-600" },
    post:     { id: 4, title: "CSS Grid vs Flexbox: When to Use Each in 2025" },
  },
  {
    id: "n6",
    type: "follow",
    read: true,
    createdAt: "2 days ago",
    fromUser: { name: "David Osei",   username: "davidosei",  initials: "DO", color: "bg-teal-600"    },
  },
  {
    id: "n7",
    type: "mention",
    read: true,
    createdAt: "3 days ago",
    fromUser: { name: "Nina Johansson", username: "ninajohansson", initials: "NJ", color: "bg-rose-600" },
    post:     { id: 8, title: "Zustand vs Redux Toolkit — Choosing a State Manager in 2025" },
    excerpt:  "I agree with @johndoe on this — Zustand wins for simplicity.",
  },
];
