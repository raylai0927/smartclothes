// 使用 localStorage 儲存／讀取／刪除 Firebase ID Token 或後端 Access Token
export function setToken(token) {
  localStorage.setItem("ACCESS_TOKEN", token);
}

export function getToken() {
  return localStorage.getItem("ACCESS_TOKEN");
}

export function removeToken() {
  localStorage.removeItem("ACCESS_TOKEN");
}
