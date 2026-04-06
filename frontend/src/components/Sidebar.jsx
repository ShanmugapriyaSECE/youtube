import React from 'react';
import { Home, Compass, PlaySquare, Clock, ThumbsUp, History, Film } from 'lucide-react';
import { Link } from 'react-router-dom';

const navItems = [
  { icon: <Home size={22} />, label: 'Home', path: '/' },
  { icon: <Compass size={22} />, label: 'Shorts', path: '/shorts' },
  { icon: <PlaySquare size={22} />, label: 'Subscriptions', path: '/subscriptions' },
];

const libItems = [
  { icon: <History size={22} />, label: 'History', path: '/history' },
  { icon: <Film size={22} />, label: 'Your Videos', path: '/your-videos' },
  { icon: <Clock size={22} />, label: 'Watch Later', path: '/watch-later' },
  { icon: <ThumbsUp size={22} />, label: 'Liked Videos', path: '/liked-videos' },
];

const SidebarItem = ({ icon, label, path }) => (
  <Link to={path} className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-gray-800 text-white transition-all duration-200 w-full hover:px-4 cursor-pointer">
    {icon}
    <span className="text-[15px]">{label}</span>
  </Link>
);

const Sidebar = () => {
  return (
    <aside className="w-64 bg-youtube-dark h-full px-3 py-2 overflow-y-auto hidden lg:flex flex-col border-r border-gray-800">
      <div className="flex flex-col gap-1 pb-4 border-b border-gray-800">
        {navItems.map((item, idx) => (
          <SidebarItem key={idx} {...item} />
        ))}
      </div>
      <div className="flex flex-col gap-1 py-4">
        <h3 className="px-3 text-lg font-semibold text-white mb-2">You &gt;</h3>
        {libItems.map((item, idx) => (
          <SidebarItem key={idx} {...item} />
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
