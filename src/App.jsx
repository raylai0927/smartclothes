// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 使用者頁面
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Upload from "./pages/Upload";
import MyClosetPage from "./pages/MyClosetPage";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import NewPost from "./pages/NewPost";
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";

// 後台頁面
import AdminLoginPage from "./admin/AdminLoginPage";
import AdminClothingPage from "./admin/AdminClothingPage"; 
import AdminPage from "./admin/AdminPage"; 
import FeatureTogglePage from "./admin/FeatureTogglePage"; 
import UserManagementPage from "./admin/UserManagementPage"; 


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 根路由預設導向 /login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 公開頁面 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/admin-clothes" element={<AdminClothingPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin-feature" element={<FeatureTogglePage />} />
        <Route path="/admin-user" element={<UserManagementPage />} />

        {/* 🔒 使用者登入後才能進入的頁面 */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/my-closet" element={<MyClosetPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/chat" element={<ChatPage />} />
        </Route>

        {/* ⛔ 找不到頁面時導回登入 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
