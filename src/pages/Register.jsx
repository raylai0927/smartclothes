// src/pages/Register.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { register as backendRegister } from "../api";
import { setToken } from "../auth";

export default function Register() {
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
      // 1. Firebase 註冊
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();
      setToken(idToken);

      // 2. 後端註冊（username 取 email 前綴）
      await backendRegister({ username: email.split("@")[0] });

      // 3. 導向首頁
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-4">註冊</h2>

        {error && (
          <p className="text-red-500 text-center mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <input
            type="password"
            placeholder="密碼 (6+ 位)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "註冊中…" : "註冊"}
          </button>
        </form>

        <div className="text-center mt-3">
          <Link
            to="/login"
            className="text-blue-600 hover:underline text-sm"
          >
            已有帳號？去登入
          </Link>
        </div>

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
