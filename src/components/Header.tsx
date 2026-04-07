import React from 'react';
import { Search, Bell, Menu, X, Plus, Calendar, FileText } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-40 transition-all duration-300">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search users, bookings, or payments..." 
            className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:bg-white focus:ring-4 focus:ring-primary/10 focus:border-primary/30 rounded-2xl py-3 pl-12 pr-4 text-sm transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wide">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            System Live
          </div>
        </div>

        <div className="h-6 w-px bg-gray-100 mx-1"></div>

        <button className="p-2.5 rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors relative group">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-error rounded-full border-2 border-white group-hover:scale-110 transition-transform"></span>
        </button>

        <button className="btn-primary py-2.5 hidden sm:flex">
          <Plus size={18} />
          <span className="text-sm font-semibold">New Internal Log</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
