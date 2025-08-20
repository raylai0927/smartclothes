// src/pages/ChatPage.jsx
import React, { useState, useRef, useEffect } from "react";
import MainLayout from "../components/MainLayout";
import { chat } from "../api";

export default function ChatPage() {
  const [messages, setMessages] = useState([]); // { from: "user"|"ai", text }
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;
    // 新增使用者訊息
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const reply = await chat(text);
      setMessages((m) => [...m, { from: "ai", text: reply }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { from: "ai", text: `發生錯誤：${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // 自動滾動到底部
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // 按 Enter 送出
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        {/* 標題區 */}
        <div className="px-6 py-3 bg-white shadow-sm z-10">
          <h2 className="text-xl font-semibold text-center">AI 聊天室</h2>
        </div>

        {/* 訊息列表 */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 break-words ${
                  msg.from === "user"
                    ? "bg-green-600 text-white rounded-bl-2xl rounded-tl-2xl rounded-tr-2xl"
                    : "bg-white text-gray-800 rounded-br-2xl rounded-tr-2xl rounded-tl-2xl shadow-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* 輸入區 */}
        <div className="bg-white px-4 py-3 flex items-end space-x-2 shadow-inner">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            placeholder="輸入訊息…"
            className="flex-1 resize-none px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-300"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
          >
            {loading ? "傳送中…" : "傳送"}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
