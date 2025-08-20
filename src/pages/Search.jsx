// src/pages/Search.jsx
import React, { useState, useMemo } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import MainLayout from '../components/MainLayout';

const mockResults = [
  { id: 1, name: "白襯衫", category: "上衣", style: "正式", emoji: "👔" },
  { id: 2, name: "牛仔褲", category: "褲子", style: "休閒", emoji: "👖" },
  { id: 3, name: "皮外套", category: "外套", style: "街頭", emoji: "🧥" },
  { id: 4, name: "夏日連衣裙", category: "裙子", style: "約會", emoji: "👗" },
  { id: 5, name: "運動球鞋", category: "鞋子", style: "運動", emoji: "👟" },
];

const trendingSearches = ["襯衫", "牛仔褲", "皮外套", "連衣裙", "球鞋"];
const allCategories = ["上衣", "褲子", "外套", "裙子", "鞋子"];
const allStyles = ["休閒", "正式", "街頭", "約會", "運動"];

export default function Search() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [style, setStyle] = useState("");

  // 動態過濾結果
  const filtered = useMemo(() => {
    return mockResults.filter(item =>
      item.name.includes(query) &&
      (category ? item.category === category : true) &&
      (style ? item.style === style : true)
    );
  }, [query, category, style]);

  return (
    <MainLayout>
      {/* 標題 */}
      <h1 className="text-2xl font-bold mb-4 text-gray-800">搜尋衣物 🔍</h1>

      {/* 搜尋欄 */}
      <div className="relative mb-4">
        <SearchIcon className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="輸入衣物名稱或按下面熱門搜尋"
          className="w-full bg-white border pl-10 pr-4 py-2 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-green-200"
        />
      </div>

      {/* 熱門搜尋 */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-600 mb-2">熱門搜尋</h2>
        <div className="flex flex-wrap gap-2">
          {trendingSearches.map(term => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* 分類篩選 */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-600 mb-2">分類篩選</h2>
        <div className="flex flex-wrap gap-2">
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat === category ? "" : cat)}
              className={`px-3 py-1 rounded-full border text-sm transition ${
                category === cat
                  ? "bg-green-500 text-white"
                  : "bg-white text-gray-700 hover:bg-green-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 風格篩選 */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-gray-600 mb-2">風格篩選</h2>
        <div className="flex flex-wrap gap-2">
          {allStyles.map(s => (
            <button
              key={s}
              onClick={() => setStyle(s === style ? "" : s)}
              className={`px-3 py-1 rounded-full border text-sm transition ${
                style === s
                  ? "bg-green-500 text-white"
                  : "bg-white text-gray-700 hover:bg-green-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 搜尋結果或推薦 */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 mb-6">
          {filtered.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-md transition p-4 flex flex-col items-center text-center"
            >
              <span className="text-4xl mb-2">{item.emoji}</span>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500 mt-1">
                {item.category}・{item.style}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">猜你想看</h2>
          <div className="grid grid-cols-1 gap-4">
            {mockResults.slice(0, 3).map(item => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex"
              >
                <div className="p-4 flex-shrink-0">
                  <span className="text-5xl">{item.emoji}</span>
                </div>
                <div className="p-4 flex-grow">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {item.category}・{item.style}
                  </p>
                  <button
                    onClick={() => setQuery(item.name)}
                    className="mt-2 text-green-600 text-sm hover:underline"
                  >
                    查看詳情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </MainLayout>
  );
}
