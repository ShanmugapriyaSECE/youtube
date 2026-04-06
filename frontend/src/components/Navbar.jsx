import React from 'react';
import { Menu, Search, Video, Bell, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-2 bg-youtube-dark border-b border-gray-800 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors cursor-pointer text-white">
          <Menu size={24} />
        </button>
        <Link to="/" className="flex items-center gap-1 cursor-pointer">
          <div className="bg-youtube-red text-white p-1 rounded-lg">
             <Video size={20} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">YouTube</span>
        </Link>
      </div>

      <div className="flex-1 max-w-2xl px-12 hidden md:flex items-center">
        <div className="flex w-full bg-youtube-black rounded-full border border-gray-700 overflow-hidden focus-within:border-blue-500 transition-colors">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-transparent px-4 py-2 text-white outline-none placeholder-gray-400"
          />
          <button className="px-6 bg-gray-800 hover:bg-gray-700 border-l border-gray-700 transition-colors text-white">
            <Search size={20} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button className="p-2 hover:bg-gray-800 rounded-full md:hidden text-white">
          <Search size={24} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors text-white">
          <Bell size={24} />
        </button>
        <div className="w-8 h-8 md:w-9 md:h-9 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer text-white">
          <User size={20} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
