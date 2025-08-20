// src/api.js
import axios from 'axios';

const base = process.env.REACT_APP_API_BASE || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${base}/api/v1`, // 後端統一 prefix
  timeout: 8000,
});

// 通用 response / error 攔截（開發方便可保留）
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // 你可以在這裡加全域錯誤邏輯，例如 token 失效自動登出等
    console.error('[API ERROR]', err?.response?.status, err?.response?.data || err.message);
    return Promise.reject(err);
  }
);

/**
 * 認證相關
 * 假設後端路由：
 * POST /api/v1/auth/login
 * POST /api/v1/auth/register
 */
export const login = async (credentials) => {
  // credentials: { email: string, password: string } 或後端預期格式
  const res = await api.post('/auth/login', credentials);
  return res.data;
};

export const register = async (payload) => {
  // payload: { email, password, ... } 依照後端註冊需求
  const res = await api.post('/auth/register', payload);
  return res.data;
};

/**
 * 聊天（AI/chat）假設是 POST /api/v1/chat
 * 你可以改裡面的 param 給後端預期格式
 */
export const chat = async (messagePayload) => {
  // messagePayload 例如 { message: "...", context: [...] }
  const res = await api.post('/chat', messagePayload);
  return res.data;
};

/**
 * 圖片上傳
 * 假設後端接收上傳在 /api/v1/upload
 * 並要 form-data
 */
export const uploadImages = async (formData) => {
  // formData is a FormData instance already populated
  const res = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

/**
 * 取得貼文（Home.jsx 用的）
 * GET /api/v1/posts
 */
export const getPosts = async (params = {}) => {
  const res = await api.get('/posts', { params });
  return res.data;
};

export default api;
