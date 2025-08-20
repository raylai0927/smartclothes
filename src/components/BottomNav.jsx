// src/components/BottomNav.jsx
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home as HomeIcon,
  Search as SearchIcon,
  PlusCircle,
  Heart,
  User,
  X,
  ArrowRight
} from 'lucide-react';

const navItems = [
  { to: '/home', Icon: HomeIcon, label: '首頁' },
  { to: '/search', Icon: SearchIcon, label: '搜尋' },
  // 中間的 + 按鈕由下面特別處理，不放到這裡
  { to: '/notifications', Icon: Heart, label: '最愛' },
  { to: '/profile', Icon: User, label: '個人' },
];

export default function BottomNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  const goTo = (path) => {
    closeMenu();
    navigate(path);
  };

  return (
    <>
      {/* ====== 底部 + 選單 Modal ====== */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-end justify-center"
          onClick={closeMenu}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-2xl p-4 space-y-3"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <X className="w-6 h-6 text-gray-600 cursor-pointer" onClick={closeMenu} />
            </div>
            <button
              onClick={() => goTo('/newpost')}
              className="w-full flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 hover:bg-gray-200 transition"
            >
              <span className="text-gray-800">發布新貼文</span>
              <ArrowRight className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => goTo('/upload')}
              className="w-full flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 hover:bg-gray-200 transition"
            >
              <span className="text-gray-800">新增衣物</span>
              <ArrowRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      )}

      {/* ====== 底部導覽列 ====== */}
      <nav
        aria-label="主導航"
        className="fixed bottom-0 left-0 right-0 bg-white shadow-t py-2 z-30"
      >
        <ul className="max-w-lg mx-auto flex justify-between items-center">
          {navItems.slice(0, 2).map(({ to, Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-center p-2 text-gray-600 transition',
                    isActive
                      ? 'text-green-600'
                      : 'hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-200'
                  ].join(' ')
                }
              >
                <Icon className="w-6 h-6" />
              </NavLink>
            </li>
          ))}

          {/* 中間 "+" 按鈕 */}
          <li>
            <button
              onClick={openMenu}
              aria-label="新增"
              className="p-2 -mt-2 bg-white rounded-full shadow-md text-gray-600 hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-200 transition"
            >
              <PlusCircle className="w-8 h-8" />
            </button>
          </li>

          {navItems.slice(2).map(({ to, Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-center p-2 text-gray-600 transition',
                    isActive
                      ? 'text-green-600'
                      : 'hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-200'
                  ].join(' ')
                }
              >
                <Icon className="w-6 h-6" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
