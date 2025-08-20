// 處理聊天
import { API_BASE } from "../config";

export async function chat(prompt) {
  const token = localStorage.getItem("ACCESS_TOKEN");
  if (!token) throw new Error("請先登入");
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ prompt }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.detail || res.statusText);
  return json.reply;
}
