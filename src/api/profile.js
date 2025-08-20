// src/api/profile.js
import { API_BASE } from '../config'; // 或者 '../config'，看你專案結構

// 取得我的貼文
export async function getMyPosts() {
  const resp = await fetch(`${API_BASE}/profile/posts`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('ACCESS_TOKEN')}`,
    }
  });
  if (!resp.ok) throw new Error('無法取得貼文');
  return resp.json(); // 回傳 [{ id, image, title }, …]
}

// 取得我的衣服（後端回傳格式示意：{ 上衣: [...], 褲子: [...], … }）
export async function getMyClothes() {
  const resp = await fetch(`${API_BASE}/profile/clothes`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('ACCESS_TOKEN')}`,
    }
  });
  if (!resp.ok) throw new Error('無法取得衣服');
  return resp.json();
}

// 線上估價
export async function estimatePrice(description) {
  const resp = await fetch(`${API_BASE}/profile/estimate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('ACCESS_TOKEN')}`,
    },
    body: JSON.stringify({ description }),
  });
  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(err.message || '估價失敗');
  }
  return resp.json(); // 回傳 { price: 1234 }
}
