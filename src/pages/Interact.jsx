import React from 'react';
import MainLayout from '../components/MainLayout';

export default function Interact() {
  return (
    <MainLayout>
      <h1 className="text-2xl font-bold mb-4 text-gray-800">互動助理 💬</h1>

      {/* 對話框卡片 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <p className="text-gray-700 mb-2">嗨！今天想穿什麼風格呢？</p>
        <input
          type="text"
          placeholder="輸入你的問題..."
          className="w-full border rounded-full px-4 py-2 focus:outline-none"
        />
      </div>
    </MainLayout>
  );
}
