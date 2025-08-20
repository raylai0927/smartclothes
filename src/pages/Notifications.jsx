// src/pages/Notifications.jsx
import React from 'react';
import MainLayout from '../components/MainLayout';
import { Bell, Heart, MessageSquare } from 'lucide-react';

const mockNotifications = [
  { id: 1, type: 'like', user: 'Alice', postTitle: 'my.outfit', time: '2 小時前' },
  { id: 2, type: 'comment', user: 'Bob', postTitle: '春日色彩', comment: '很喜歡你的搭配！', time: '1 天前' },
  { id: 3, type: 'like', user: 'Charlie', postTitle: '夏日時尚', time: '3 天前' },
];

export default function Notifications() {
  return (
    <MainLayout>
      {/* 通知卡片 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
        {/* 標題 */}
        <div className="flex items-center mb-4">
          <Bell className="w-6 h-6 text-gray-700" />
          <h1 className="text-lg font-semibold text-gray-800 ml-2">通知</h1>
        </div>

        {/* 通知清單 */}
        <ul>
          {mockNotifications.map(item => (
            <li
              key={item.id}
              className="flex items-start py-3 border-b last:border-b-0"
            >
              {/* 圖示 */}
              <div className="p-2 bg-gray-100 rounded-full mr-3">
                {item.type === 'like' ? (
                  <Heart className="w-5 h-5 text-red-500" />
                ) : (
                  <MessageSquare className="w-5 h-5 text-blue-500" />
                )}
              </div>

              {/* 內容 */}
              <div className="flex-1 text-sm text-gray-700">
                {item.type === 'like' ? (
                  <p>
                    <span className="font-semibold">{item.user}</span> 按讚了你的貼文{' '}
                    <span className="font-semibold">{item.postTitle}</span>
                  </p>
                ) : (
                  <>
                    <p>
                      <span className="font-semibold">{item.user}</span> 留言於你的貼文{' '}
                      <span className="font-semibold">{item.postTitle}</span>
                    </p>
                    <p className="mt-1 text-gray-500">{item.comment}</p>
                  </>
                )}
                <p className="mt-1 text-xs text-gray-400">{item.time}</p>
              </div>
            </li>
          ))}

          {mockNotifications.length === 0 && (
            <li className="py-6 text-center text-gray-500">
              目前沒有新通知
            </li>
          )}
        </ul>
      </div>
    </MainLayout>
  );
}
