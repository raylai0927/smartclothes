// src/pages/admin/AdminPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminPage() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true); // 控制收合

  const handleLogout = () => {
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-600">智慧穿衣｜後台管理</h1>
        <div className="flex items-center space-x-4">
          {/* 收合按鈕 */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            {isOpen ? '收合選單' : '展開選單'}
          </button>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-700 hover:underline"
          >
            登出
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        {isOpen && (
          <aside className="w-64 bg-white border-r p-4 space-y-4 transition-all duration-300">
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => navigate("/admin")}
                className="text-left text-green-700 font-semibold hover:underline"
              >
                首頁
              </button>
              <button
                onClick={() => navigate("/admin-user")}
                className="text-left hover:text-green-600"
              >
                帳號管理
              </button>
              <button
                onClick={() => navigate("/admin-clothes")}
                className="text-left hover:text-green-600"
              >
                衣物管理
              </button>
              <button
                onClick={() => navigate("/admin-feature")}
                className="text-left hover:text-green-600"
              >
                功能設定
              </button>
              <button
                onClick={() => navigate("/home")}
                className="text-left hover:text-blue-600"
              >
                進入使用者首頁
              </button>
            </nav>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-4">後台主頁</h2>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600">請選擇左側功能以開始管理系統。</p>
          </div>
        </main>
      </div>
    </div>
  );
}
