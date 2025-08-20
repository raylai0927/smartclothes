// src/api/upload.js
import { API_BASE } from "../config";

export async function uploadImages(files) {
  const token = localStorage.getItem("ACCESS_TOKEN");
  if (!token) throw new Error("請先登入");

  const formData = new FormData();
  files.forEach(file => formData.append("files", file));

  const resp = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
      // 不要自己設定 Content-Type，讓瀏覽器自動帶 multipart/form-data
    },
    body: formData,
  });

  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(json.detail || resp.statusText);
  return json.results;
}
