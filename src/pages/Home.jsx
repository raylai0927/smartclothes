// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import {
  Search,
  Heart,
  Clock,
  UserPlus,
  User,
  MessageCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/MainLayout";
import { getWeather } from "../api/weather";
import api, { getPosts } from "../api"; // 確保 src/api.js export default api 以及 named export getPosts

// 後端連線測試用元件
function PingDb() {
  const [dbTime, setDbTime] = useState("載入中…");
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/ping-db");
        setDbTime(res.data.db_ping || "收到回應但格式不一樣");
      } catch (err) {
        let msg = "";
        if (err.response) {
          msg = `狀態 ${err.response.status}，回傳：${JSON.stringify(
            err.response.data
          )}`;
        } else if (err.request) {
          msg = "沒收到回應，可能網路/防火牆/後端沒開";
        } else {
          msg = err.message;
        }
        setError(msg);
        console.error("ping-db 失敗詳情：", err);
      }
    })();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mb-4 max-w-lg mx-auto">
      <h3 className="text-lg font-semibold mb-1">後端連線測試</h3>
      {error ? (
        <p className="text-red-500 text-sm">無法連到後端：{error}</p>
      ) : (
        <p className="text-green-600 text-base">資料庫時間：{dbTime}</p>
      )}
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();

  // 天氣相關 state
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState("");

  // 貼文 state
  const [posts, setPosts] = useState([]);
  const [postError, setPostError] = useState("");

  // 取得當前位置並抓天氣
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getWeather({ lat: latitude, lon: longitude })
          .then(data => setWeather(data))
          .catch(err => setWeatherError(err.message));
          
        },
        () => {
          setWeatherError("無法取得目前位置");
        }
      );
    } else {
      setWeatherError("瀏覽器不支援定位功能");
    }
  }, []);

  // 抓貼文（用 api helper）
  useEffect(() => {
    getPosts()
      .then((data) => setPosts(data))
      .catch((err) => {
        console.error("貼文 API 錯誤", err);
        setPostError("貼文載入失敗");
      });
  }, []);

  return (
    <MainLayout>
      {/* 後端連線測試 */}
      <PingDb />

      {/* 搜尋欄 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="搜尋穿搭靈感"
            className="w-full bg-gray-100 rounded-full px-12 py-2 text-sm text-gray-700 focus:outline-none"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* 快捷功能區 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <div className="grid grid-cols-4 gap-4 text-center text-gray-700">
          {[
            { Icon: Heart, label: "收藏", onClick: () => {} },
            { Icon: Clock, label: "紀錄", onClick: () => {} },
            { Icon: UserPlus, label: "追蹤", onClick: () => {} },
            {
              Icon: User,
              label: "我的",
              onClick: () => navigate("/my-closet"),
            },
          ].map(({ Icon, label, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="flex flex-col items-center justify-center p-2 hover:text-green-600 transition"
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 天氣資訊 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        <h3 className="text-lg font-semibold mb-2">今天的天氣</h3>
        {weatherError && <p className="text-red-500 text-sm">{weatherError}</p>}
        {!weather && !weatherError && <p>載入中…</p>}
        {weather && (
          <div className="flex items-center space-x-4">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.desc}
              className="w-16 h-16"
            />
            <div>
              <p className="text-2xl font-bold">{weather.temp}°C</p>
              <p className="capitalize text-gray-700">{weather.desc}</p>
              <p className="text-sm text-gray-500">{weather.city}</p>
              <p className="text-sm text-green-600 mt-1">
                {weather.temp < 20
                  ? "天氣較涼，建議加件外套 🧥"
                  : "今日溫暖，適合輕便穿搭 ☀️"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 與 AI 聊天 */}
      <button
        onClick={() => navigate("/chat")}
        className="flex items-center w-full bg-blue-100 hover:bg-blue-200 rounded-2xl shadow-lg p-6 mb-4 transition"
      >
        <MessageCircle className="w-8 h-8 text-blue-600 mr-4" />
        <div className="text-left">
          <h3 className="text-lg font-semibold text-blue-700">
            與 AI 聊天
          </h3>
          <p className="text-sm text-blue-500">
            立即獲得今日穿搭建議
          </p>
        </div>
      </button>

      {/* 貼文清單 */}
      {postError && <p className="text-sm text-red-500">{postError}</p>}
      {posts.length === 0 && !postError && (
        <p className="text-sm text-gray-400">目前沒有貼文</p>
      )}
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4"
        >
          <img
            src={post.imageUrl}
            alt="貼文圖片"
            className="w-full h-64 object-cover"
          />
          <div className="flex justify-between px-4 py-3 text-sm text-gray-600">
            <span>❤️ {post.likes}</span>
            <span>💬 {post.comments}</span>
          </div>
        </div>
      ))}
    </MainLayout>
  );
}
