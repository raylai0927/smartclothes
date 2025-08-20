// 處理註冊 / 登入
import { API_BASE } from "../config";
export async function login(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.detail || res.statusText);
  return json.access_token;
}

export async function register(username) {
  const token = localStorage.getItem("ACCESS_TOKEN");
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ username }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.detail || res.statusText);
  return json.uid;
}
