// src/pages/MyClosetPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyClosetPage() {
  const [clothes, setClothes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("closet") || "[]");
    setClothes(stored);
  }, []);

  const handleDelete = id => {
    const updated = clothes.filter(item => item.id !== id);
    setClothes(updated);
    localStorage.setItem("closet", JSON.stringify(updated));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* 標題 */}
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          我的衣櫃
        </h2>

        {/* 空狀態 */}
        {clothes.length === 0 ? (
          <p className="text-center text-gray-500 mb-6">
            尚未新增任何衣服
          </p>
        ) : (
          /* 物品列表 */
          <div className="space-y-4 mb-6">
            {clothes.map(item => (
              <div
                key={item.id}
                className="bg-gray-100 rounded-lg p-4 flex flex-col space-y-2"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt="衣服"
                    className="w-full h-40 object-cover rounded-md"
                  />
                )}
                <div className="text-sm text-gray-700 space-y-1">
                  <p>
                    <span className="font-semibold">分類：</span>
                    {item.category}
                  </p>
                  <p>
                    <span className="font-semibold">顏色：</span>
                    {item.color}
                  </p>
                  {item.tags.length > 0 && (
                    <p>
                      <span className="font-semibold">標籤：</span>
                      {item.tags.map(t => `#${t}`).join(" ")}
                    </p>
                  )}
                  {(item.occasions.length > 0 || item.seasons.length > 0) && (
                    <p>
                      <span className="font-semibold">場合：</span>
                      {item.occasions.join("、")}
                      {"  "}
                      <span className="font-semibold">季節：</span>
                      {item.seasons.join("、")}
                    </p>
                  )}
                </div>
                <div className="flex justify-end space-x-4 text-sm">
                  <button
                    onClick={() => alert("編輯功能待開發")}
                    className="text-blue-500 hover:underline"
                  >
                    ✏️ 編輯
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-500 hover:underline"
                  >
                    🗑️ 刪除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 操作按鈕 */}
        <button
          onClick={() => navigate("/upload")}
          className="w-full py-3 mb-3 bg-black text-white rounded-lg font-medium hover:opacity-90 transition"
        >
          新增衣服
        </button>
        <button
          onClick={() => navigate(-1)}
          className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
        >
          返回
        </button>
      </div>
    </div>
  );
}
