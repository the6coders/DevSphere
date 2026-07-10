import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

import Home from "@/pages/Home";
import PostDetail from "@/pages/PostDetail";
import Article from "@/pages/Article";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Search from "@/pages/Search";
import Tags     from "@/pages/Tags";
import WritePost from "@/pages/WritePost";
import Bookmarks from "@/pages/Bookmarks";
import NotFound from "@/pages/NotFound";
import MainLayout from "@/layouts/MainLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/post/:id" element={<PostDetail />} />
      <Route path="/article/:slug" element={<Article />} />
      <Route
        path="/profile/:username"
        element={
          <MainLayout>
            <Profile />
          </MainLayout>
        }
      />
      <Route path="/search" element={<Search />} />
      <Route path="/tags"   element={<Tags />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected — redirect to /login when unauthenticated */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/write"
        element={
          <ProtectedRoute>
            <WritePost />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookmarks"
        element={
          <ProtectedRoute>
            <Bookmarks />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
