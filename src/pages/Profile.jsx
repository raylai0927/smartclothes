// src/pages/Profile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/MainLayout';
import { Edit2, Save, X } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();

  // 个人资料
  const [avatar, setAvatar] = useState('');
  const [name, setName]       = useState('my.outfit');
  const [bio, setBio]         = useState('介紹');
  const [isEditing, setIsEditing] = useState(false);

  // 主标签
  const mainTabs = ['貼文','衣服','追蹤中'];
  const [activeMain, setActiveMain] = useState('貼文');

  // 衣服子标签
  const subTabs = ['上衣','褲子','外套','鞋子'];
  const [activeSub, setActiveSub] = useState('上衣');

  // 示例数据
  const posts = Array.from({length:8},(_,i)=>i+1);
  const clothesData = {
    上衣: [1,2,3,4],
    褲子: [5,6,7],
    外套: [8,9],
    鞋子: [10,11,12],
  };

  // 线上估价
  const [estimate, setEstimate] = useState('');

  // 编辑资料
  const handleEdit = ()=> setIsEditing(true);
  const handleCancel = ()=> setIsEditing(false);
  const handleSave = ()=> {
    // TODO: API 保存
    setIsEditing(false);
  };
  const handleLogout = ()=> {
    // TODO: 清除登录状态
    navigate('/login');
  };

  return (
    <MainLayout>
      {/* 1. 头部 */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 text-center">
        {isEditing ? (
          <>
            <input
              type="text" placeholder="头像 URL"
              value={avatar} onChange={e=>setAvatar(e.target.value)}
              className="w-full mb-4 border rounded px-3 py-2"
            />
            <img
              src={avatar||''}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <input
              type="text" placeholder="名稱"
              value={name} onChange={e=>setName(e.target.value)}
              className="w-full mb-2 border rounded px-3 py-2"
            />
            <input
              type="text" placeholder="個人介紹"
              value={bio} onChange={e=>setBio(e.target.value)}
              className="w-full mb-4 border rounded px-3 py-2"
            />
            <div className="flex justify-center space-x-4">
              <button onClick={handleSave}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-full">
                <Save className="w-4 h-4 mr-1" /> 儲存
              </button>
              <button onClick={handleCancel}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-full">
                <X className="w-4 h-4 mr-1" /> 取消
              </button>
            </div>
          </>
        ) : (
          <>
            <img
              src={avatar||'https://via.placeholder.com/100'}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-gray-500 mb-4">{bio}</p>
            <button onClick={handleEdit}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-full">
              <Edit2 className="w-4 h-4 mr-1" /> 編輯個人檔案
            </button>
          </>
        )}
      </div>

      {/* 2. 主标签 */}
      <div className="bg-white rounded-2xl shadow-lg mb-6">
        <div className="flex">
          {mainTabs.map(tab => (
            <button
              key={tab}
              onClick={()=>tab!=='追蹤中'&& setActiveMain(tab)}
              className={`flex-1 py-4 text-center ${
                activeMain===tab
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-500'
              }`}
            >
              <div className="font-bold">
                {tab==='貼文' ? posts.length
                  : tab==='衣服' ? Object.values(clothesData).flat().length
                  : 56}
              </div>
              <div className="text-sm">{tab}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 3a. 貼文 列表 */}
      {activeMain==='貼文' && (
        <div className="grid grid-cols-3 gap-2 mb-6">
          {posts.map(id => (
            <img
              key={id}
              src={`https://via.placeholder.com/120?text=Post+${id}`}
              className="w-full h-24 object-cover rounded-lg"
            />
          ))}
        </div>
      )}

      {/* 3b. 衣服 子标签 + 列表 */}
      {activeMain==='衣服' && (
        <>
          {/* 子标签 */}
          <div className="bg-white rounded-2xl shadow-lg mb-4">
            <div className="flex">
              {subTabs.map(st => (
                <button
                  key={st}
                  onClick={()=>setActiveSub(st)}
                  className={`flex-1 py-3 text-center ${
                    activeSub===st
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-500'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
          {/* 子分类 列表 */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {clothesData[activeSub].map(id => (
              <img
                key={id}
                src={`https://via.placeholder.com/120?text=${activeSub}+${id}`}
                className="w-full h-24 object-cover rounded-lg"
              />
            ))}
          </div>
        </>
      )}

      {/* 4. 線上估價 */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
        <h3 className="font-semibold mb-2">💰 線上估價</h3>
        <div className="flex">
          <input
            value={estimate}
            onChange={e=>setEstimate(e.target.value)}
            placeholder="輸入衣物描述"
            className="flex-grow border border-gray-300 rounded-l-lg px-4 py-2"
          />
          <button
            onClick={()=>{/* TODO: call estimate API */}}
            className="px-4 bg-green-600 text-white rounded-r-lg"
          >
            估價
          </button>
        </div>
      </div>

      {/* 5. 設定 & 登出 */}
      <div className="bg-white rounded-2xl shadow-lg p-4">
        <button
          onClick={()=>navigate('/settings')}
          className="w-full text-left py-2 hover:bg-gray-100 rounded-md mb-2"
        >
          帳號設定
        </button>
        <button
          onClick={handleLogout}
          className="w-full text-left py-2 text-red-500 hover:bg-gray-100 rounded-md"
        >
          登出
        </button>
      </div>
    </MainLayout>
  );
}
