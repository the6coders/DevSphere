// import dotenv from "dotenv";
// dotenv.config();

import express from "express";
import cors from "cors";
import exphbs from "express-handlebars";
import { connectDB, closeDB } from './config/db.js';
import { env } from './config/env.js'

// ── Route imports ──────────────────────────────────────────────────────────────
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import interactionRoutes from "./routes/interaction.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import searchRoutes from "./routes/search.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import notificationRoutes from "./routes/notification.routes.js";


process.on('uncaughtException', (err) => {
   console.error('Uncaught Exception! shutting down..:', err.name, err.message);
   console.error(err.stack);
   process.exit(1); // Exit the process to avoid undefined behavior
})

process.on('unhandledRejection', (err) => {
   console.error(`Unhandled Rejection! shutting down..:`, err);
   if (typeof gracefulShutdown === 'function') {
      gracefulShutdown(unhandledRejection);
   } else {
      process.exit(1); // Exit the process if gracefulShutdown is not defined        
   }
});

const app = express();

app.use(cors({
   origin: env.coresOrigins.length > 0 ? env.coresOrigins : '*',
   credentials: true,
}))
// connectDB();

// const PORT = process.env.PORT || 5000;

// ── View engine ────────────────────────────────────────────────────────────────
// app.engine("handlebars", exphbs.engine({ defaultLayout: "main" }));
// app.set("view engine", "handlebars");

// // ── Middleware ─────────────────────────────────────────────────────────────────
// app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
// app.use(express.urlencoded({ extended: false }));
// app.use(express.json());
// app.use(express.static("public"));


// configure handlebars
app.engine("handlebars", exphbs.engine({ defaultLayout: "main" }));
app.set("view engine", "handlebars");

// middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static("public"));





/* ============================================================
   AUTH ROUTES
   Base URL: http://localhost:5000/api/auth

   POST    /register                   Register a new user
   POST    /login                      Login and receive JWT
   POST    /logout                     Logout current user

============================================================ */
app.use("/api/auth", authRoutes);


/* ============================================================
   USER ROUTES
   Base URL: http://localhost:5000/api/users

   GET     /me                         Get current user profile
   PATCH   /updateProfile              Update bio, location, skills, social…
   PATCH   /update/:id/profile-picture Upload / replace profile picture

============================================================ */
app.use("/api/users", userRoutes);


/* ============================================================
   POST ROUTES
   Base URL: http://localhost:5000/api/posts

   GET     /                           Get all published posts
                                        ?page= &limit= &search= &sort=
   GET     /user/:username             Get posts by a specific author
   GET     /:slug                      Get single post by slug (increments views)
   POST    /                           Create a new post  (auth required)
   PATCH   /:id                        Update post        (owner only)
   PATCH   /:id/publish                Publish post       (owner only)
   PATCH   /:id/unpublish              Unpublish post     (owner only)
   PATCH   /:id/views                  Manually increment view count
   DELETE  /:id                        Delete post        (owner or admin)

============================================================ */
app.use("/api/posts", postRoutes);


/* ============================================================
   COMMENT ROUTES
   Base URL: http://localhost:5000/api/comments

   GET     /getpostComment/:postId     Get nested comment tree for a post
   POST    /addComment                 Add a top-level comment  { postId, content }
   POST    /:id/reply                  Reply to a comment       { content }
   PATCH   /updateComment/:id          Edit comment             (owner only)
   DELETE  /deleteComment/:id          Delete comment           (soft if has replies)

============================================================ */
app.use("/api/comments", commentRoutes);


/* ============================================================
   INTERACTION ROUTES  —  Likes & Bookmarks
   Base URL: http://localhost:5000/api

   PATCH   /posts/:id/like             Toggle like on a post    (auth required)
   PATCH   /posts/:id/bookmark         Toggle bookmark on a post (auth required)
   PATCH   /comments/:id/like          Toggle like on a comment  (auth required)
   GET     /users/me/bookmarks         Get current user's bookmarks
                                        ?page= &limit=

============================================================ */
app.use("/api", interactionRoutes);


/* ============================================================
   TAG / TOPIC ROUTES
   Base URL: http://localhost:5000/api/tags

   GET     /                           Get all tags  ?page= &limit= &search=
   GET     /trending                   Get trending tags sorted by postsCount
   GET     /:slug                      Get tag detail + related posts
   POST    /                           Create tag        (admin only)
   PATCH   /:id/follow                 Follow / unfollow tag (auth required)
   PATCH   /:id                        Update tag        (admin only)
   DELETE  /:id                        Delete tag        (admin only)

============================================================ */
app.use("/api/tags", tagRoutes);


/* ============================================================
   SEARCH ROUTES
   Base URL: http://localhost:5000/api/search

   GET     /                           Global search across posts, users & tags
                                        ?q=react  &page=  &limit=
                                        Returns: { posts, users, tags }
   GET     /suggestions                Quick autocomplete suggestions
                                        ?q=re  (5 results per collection)

============================================================ */
app.use("/api/search", searchRoutes);


/* ============================================================
   DASHBOARD ROUTES  —  authenticated user only
   Base URL: http://localhost:5000/api/dashboard

   GET     /overview                   Aggregated stats:
                                        totalPosts, publishedPosts, draftPosts,
                                        totalViews, totalLikes, totalComments,
                                        totalBookmarks, followersCount, followingCount
   GET     /posts                      Own posts  ?page= &limit= &search= &sort=
   GET     /drafts                     Own unpublished drafts
   GET     /bookmarks                  Bookmarked posts (paginated)
   GET     /history                    Reading history — recently viewed posts
   GET     /activity                   Recent activity feed (posts + comments)

============================================================ */
app.use("/api/dashboard", dashboardRoutes);


/* ============================================================
   NOTIFICATION ROUTES  —  authenticated user only
   Base URL: http://localhost:5000/api/notifications

   GET     /                           Get all notifications  ?page= &limit=
   GET     /unread-count               Get unread notification count
                                        Returns: { unreadCount }
   PATCH   /read-all                   Mark all notifications as read
   PATCH   /:id/read                   Mark a single notification as read
   DELETE  /:id                        Delete a notification  (recipient only)

   Auto-triggered by:
     post_like     — someone liked your post
     comment       — someone commented on your post
     reply         — someone replied to your comment
     comment_like  — someone liked your comment

============================================================ */
app.use("/api/notifications", notificationRoutes);

// ── Error handler (must be last) ──────────────────────────────────────────────
// app.use((err, req, res, _next) => {
//     const status = err.statusCode || err.status || 500;
//     res.status(status).json({
//         success: false,
//         message: err.message || "Internal Server Error",
//         ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
//     });
// });

let server;

(async () => {
   try {
      await connectDB();
      server = app.listen(env.port, () => {
         console.log(` ✅ Server running on ${env.port} [${env.nodeEnv}]`);
      });
   } catch (error) {
      console.error('❌ Failed to connect to MongoDB:', error);
      process.exit(1); // Exit the process if the database connection fails
   }


})(); // Immediately Invoked Function Expression (IIFE) to run the async function

async function gracefulShutdown(signal) {
   console.log(`\n Signal: ${signal}. Cleaning up...`);

   try {
      if (server) {
         await new Promise((resolve) => server.close(resolve));
         console.log('HTTP server closed successfully ✅');
      }
      await closeDB();
      console.log('Database connection closed successfully ✅');
      process.exit(signal === 'unhandledRejection' ? 1 : 0); // Exit with code 1 for unhandledRejection, 0 for other signals      
   } catch (error) {
      console.error('❌ Error during HTTP server shutdown:', error);
      process.exit(1);
   }
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));





// app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
// });
