import React from 'react';
import BottomNav from './BottomNav';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-4 pt-6 pb-28 overflow-y-scroll">
      <div className="flex-grow">{children}</div>
      <BottomNav />
    </div>
  );
}
