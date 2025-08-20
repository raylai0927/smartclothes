import React, { useEffect, useState } from 'react';
import api from '../api'; // 路徑照你放的檔案調整

export default function PingDb() {
  const [dbTime, setDbTime] = useState('載入中…');
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/ping-db')
      .then(res => {
        setDbTime(res.data.db_ping);
      })
      .catch(err => {
        console.error('呼叫 /ping-db 失敗', err);
        setError('無法取得資料');
      });
  }, []);

  return (
    <div className="p-4 rounded-2xl shadow bg-white max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-2">資料庫時間（假資料）</h1>
      {error ? (
        <div className="text-red-500">{error}</div>
      ) : (
        <div className="text-lg">{dbTime}</div>
      )}
    </div>
  );
}
