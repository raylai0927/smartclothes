// src/pages/NewPost.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, Image as ImageIcon } from 'lucide-react';
import MainLayout from '../components/MainLayout';

export default function NewPost() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [recentItems, setRecentItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  useEffect(() => {
    const closet = JSON.parse(localStorage.getItem('closet') || '[]');
    const lastSix = closet.slice(-6).reverse();
    setRecentItems(lastSix);
    if (lastSix.length) setSelectedItem(lastSix[0]);
  }, []);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = e => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result);  // Data URL
        setSelectedItem(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleThumbnailClick = item => {
    setSelectedItem(item);
    setUploadedImage(null);
  };

  const handlePost = () => {
    console.log('發佈貼文，用圖：', uploadedImage || selectedItem?.image);
    navigate('/home');
  };

  return (
    <MainLayout>
      {/* header */}
      <div className="flex items-center justify-between mb-4">
        <X
          className="w-6 h-6 text-gray-800 cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <h1 className="text-lg font-semibold text-gray-800">新貼文</h1>
        <ArrowRight
          className="w-6 h-6 text-gray-800 cursor-pointer"
          onClick={handlePost}
        />
      </div>

      {/* 從相簿或相機選圖 */}
      <button
        onClick={openFilePicker}
        className="flex items-center justify-center w-full mb-4 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
      >
        <ImageIcon className="w-5 h-5 mr-2 text-gray-700" />
        從相簿／相機選擇
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* 圖片預覽 */}
      <div className="w-full h-64 bg-gray-200 rounded-xl mb-4 overflow-hidden">
        {uploadedImage ? (
          <img src={uploadedImage} alt="uploaded" className="w-full h-full object-cover" />
        ) : selectedItem ? (
          <img
            src={selectedItem.image}
            alt={selectedItem.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            尚未選擇圖片
          </div>
        )}
      </div>

      {/* 最近項目 */}
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-gray-800">最近項目</span>
        <button
          onClick={() => navigate('/my-closet')}
          className="flex items-center text-gray-500 text-sm hover:underline"
        >
          查看全部
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {recentItems.map(item => (
          <button
            key={item.id}
            onClick={() => handleThumbnailClick(item)}
            className={`rounded-lg overflow-hidden ${
              !uploadedImage && selectedItem?.id === item.id
                ? 'ring-2 ring-green-400'
                : ''
            }`}
          >
            <img src={item.image} alt={item.name} className="w-full h-24 object-cover" />
          </button>
        ))}
      </div>
    </MainLayout>
  );
}
