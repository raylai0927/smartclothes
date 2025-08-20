// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { login as backendLogin } from "../api";
import { setToken } from "../auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // 1️⃣ Firebase Email/Password 登入
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();
      setToken(idToken);

      // 2️⃣ 後端驗證
      await backendLogin({ username: email.split("@")[0], password });

      // 3️⃣ 導向首頁
      navigate("/home");
    } catch (err) {
      const code = err.code || "";
      const msg = err.message || "";
      setError(code ? `Firebase: ${code}` : `錯誤：${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      // Firebase Google 登入
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      setToken(idToken);

      // 後端以 Google 帳號當 username 登入
      await backendLogin({
        username: result.user.email.split("@")[0],
        password: "",
      });

      navigate("/home");
    } catch (err) {
      const code = err.code || "";
      const msg = err.message || "";
      setError(code ? `Firebase: ${code}` : `錯誤：${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    navigate("/home");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-1">智慧穿衣</h1>
        <h2 className="text-xl text-center mb-4">登入帳號</h2>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="email@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <input
            type="password"
            placeholder="密碼 (6+ 位)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            {loading ? "登入中…" : "登入"}
          </button>
        </form>

        <div className="text-center mt-2">
          <Link to="/register" className="text-blue-600 hover:underline text-sm">
            沒有帳號？去註冊
          </Link>
        </div>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-400">或</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <button
          onClick={handleGoogle}
          disabled={loading}
          className="w-full py-3 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition"
        >
          使用 Google 登入
        </button>

        <button
          onClick={handleGuest}
          disabled={loading}
          className="w-full mt-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          以訪客身份繼續
        </button>

        <p className="text-xs text-gray-400 text-center mt-6 leading-snug">
          點擊繼續，即表示您同意我們的{" "}
          <Link to="/terms" className="underline">
            服務條款
          </Link>{" "}
          和{" "}
          <Link to="/privacy" className="underline">
            隱私權政策
          </Link>
        </p>
      </div>
    </div>
  );
}
