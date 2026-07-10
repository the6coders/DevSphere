export const mockComments = [
  {
    id: 1,
    username: "Sarah Kim",
    timeAgo: "45 minutes ago",
    body: "Fantastic breakdown! The section on connection pooling saved me hours of debugging. I had the exact same issue with Mongoose not releasing connections properly in production.",
    likes: 14,
  },
  {
    id: 2,
    username: "the6coders",
    timeAgo: "1 hour ago",
    body: "Great write-up. One thing I'd add — using an index on the `createdAt` field in MongoDB made a massive difference for our paginated queries. Without it we were doing full collection scans.",
    likes: 9,
  },
  {
    id: 3,
    username: "Alex Rivera",
    timeAgo: "1 hour ago",
    body: "Great write-up. One thing I'd add — using an index on the `createdAt` field in MongoDB made a massive difference for our paginated queries. Without it we were doing full collection scans.",
    likes: 9,
  },
  {
    id: 4,
    username: "Priya Patel",
    timeAgo: "2 hours ago",
    body: "I've been looking for a well-structured guide like this for a while. Bookmarked immediately. Question — do you recommend PM2 over Docker for simple Node deployments on a single EC2 instance?",
    likes: 6,
  },
  {
    id: 6,
    username: "Marcus Webb",
    timeAgo: "3 hours ago",
    body: "The error handling middleware pattern you described is exactly what our team adopted after a painful incident in prod. Centralising errors into a single handler made logging and alerting so much cleaner.",
    likes: 21,
  },
  {
    id: 5,
    username: "Lena Fischer",
    timeAgo: "5 hours ago",
    body: "Solid article. I'd also recommend adding rate limiting via `express-rate-limit` early in the middleware chain — it's one of those things that bites you later if you don't plan for it upfront.",
    likes: 17,
  },
];

export const articleDetails = {
  1: {
    title: "Building a Production MERN Stack Application",
    author: {
      name: "John Doe",
      role: "Senior Full-Stack Developer",
      publication: "The React Dev",
      timeAgo: "2 hours ago",
      readTime: "8 min",
    },
    coverImage: null,
    tags: ["React", "Node.js", "MongoDB", "MERN", "Express"],
    likes: 48,
    content: [
      {
        type: "paragraph",
        text: "The MERN stack (MongoDB, Express, React, Node.js) has become one of the most popular choices for building full-stack JavaScript applications. In this guide I'll walk through the patterns, folder structures, and deployment strategies that have worked for me across several production projects.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Structure That Actually Scales",
      },
      {
        type: "paragraph",
        text: "The most common mistake I see in MERN projects is a flat structure that works fine for tutorials but collapses under real-world complexity. Instead of organising by file type (controllers/, models/, routes/), organise by feature domain.",
      },
      {
        type: "code",
        language: "bash",
        code: `server/
  src/
    features/
      auth/
        auth.controller.js
        auth.service.js
        auth.routes.js
        auth.model.js
      posts/
        posts.controller.js
        posts.service.js
        posts.routes.js
        posts.model.js
    middleware/
      errorHandler.js
      authenticate.js
    config/
      db.js
      env.js
    app.js
    server.js`,
      },
      {
        type: "paragraph",
        text: "This feature-based structure means that when you need to touch auth logic, everything lives in one place. Onboarding new developers becomes significantly faster when the code is co-located by concern rather than by technical layer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Database Design & Connection Pooling",
      },
      {
        type: "paragraph",
        text: "MongoDB with Mongoose is powerful but has a few production pitfalls. The biggest one I've encountered is improper connection management. Never create a new connection per request — establish a single connection at startup and let Mongoose handle the pool.",
      },
      {
        type: "code",
        language: "javascript",
        code: `// config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 10,       // max concurrent connections
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(\`MongoDB connected: \${conn.connection.host}\`);
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;`,
      },
      {
        type: "heading",
        level: 3,
        text: "Schema Design Tips",
      },
      {
        type: "list",
        items: [
          "Embed documents for data that is always read together (e.g. comment counts on a post).",
          "Reference with ObjectId for large or independently queried collections.",
          "Add indexes on fields used in query filters and sort operations early — retrofitting indexes on large collections is painful.",
          "Use Mongoose virtuals to expose computed fields without storing them.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "REST API Patterns",
      },
      {
        type: "paragraph",
        text: "A consistent API layer is what separates maintainable projects from ones that become a support burden. Use a centralised error handler so you never have to scatter try/catch through every controller.",
      },
      {
        type: "code",
        language: "javascript",
        code: `// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode ?? 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

export default errorHandler;`,
      },
      {
        type: "quote",
        text: "Centralising your error handling is one of the highest-leverage improvements you can make to an Express API. It dramatically simplifies controllers, makes logging consistent, and gives you a single place to integrate alerting tools like Sentry.",
      },
      {
        type: "heading",
        level: 2,
        text: "Deployment on AWS",
      },
      {
        type: "paragraph",
        text: "For a straightforward production deployment, I typically use an EC2 instance running Ubuntu, with Nginx as a reverse proxy and PM2 for process management. MongoDB Atlas handles the database layer — managing your own replica set is rarely worth the operational overhead for early-stage products.",
      },
      {
        type: "list",
        items: [
          "Provision an EC2 t3.small or t3.medium instance with Ubuntu 22.04.",
          "Install Node.js via nvm so you can switch versions without sudo headaches.",
          "Configure Nginx to proxy port 80/443 to your Node app port (e.g. 5000).",
          "Use PM2 with cluster mode to take advantage of multiple CPU cores.",
          "Set up GitHub Actions to deploy on every push to main.",
        ],
      },
      {
        type: "paragraph",
        text: "With this setup you get zero-downtime deploys via PM2's reload command, automatic restarts on crashes, and structured logs that can be shipped to CloudWatch or any log aggregation service. It's not Kubernetes, but it's predictable, cheap, and easy to reason about.",
      },
    ],
    comments: mockComments,
  },
};

/**
 * Returns the article for the given id, or falls back to the default (id=1)
 * with the title and tags updated from the posts feed list.
 */
export const getArticleById = (id, feedPost) => {
  if (articleDetails[id]) return articleDetails[id];

  // Generic fallback for posts without a detailed article yet
  return {
    ...articleDetails[1],
    title: feedPost?.title ?? articleDetails[1].title,
    tags: feedPost?.tags ?? articleDetails[1].tags,
    likes: feedPost?.likes ?? articleDetails[1].likes,
    author: {
      ...articleDetails[1].author,
      name: feedPost?.authorName ?? articleDetails[1].author.name,
      publication: feedPost?.publication ?? null,
    },
    comments: mockComments,
  };
};
