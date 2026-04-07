import React from 'react';
import Sidebar from './Sidebar.tsx';
import Header from './Header.tsx';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex font-sans antialiased text-[#111827]">
      <Sidebar />
      <main className="flex-1 ml-72 min-h-screen flex flex-col relative transition-all duration-300">
        <Header />
        <div className="flex-1 px-10 py-8 relative">
          <div className="max-w-[1600px] mx-auto w-full h-full">
            {children}
          </div>
        </div>
        <footer className="px-10 py-6 border-t border-gray-100 flex items-center justify-between mt-auto">
          <p className="text-xs text-gray-400 font-medium tracking-tight">© 2024 Solo Platform. Production Environment v2.4.0</p>
          <div className="flex items-center gap-4">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Latency: 24ms</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
