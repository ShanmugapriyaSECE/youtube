import React from 'react';
import { useLocation } from 'react-router-dom';
import { Compass, PlaySquare, Clock, ThumbsUp, History, Film } from 'lucide-react';

const icons = {
  '/shorts': <Compass size={40} className="text-white" />,
  '/subscriptions': <PlaySquare size={40} className="text-white" />,
  '/history': <History size={40} className="text-white" />,
  '/your-videos': <Film size={40} className="text-white" />,
  '/watch-later': <Clock size={40} className="text-white" />,
  '/liked-videos': <ThumbsUp size={40} className="text-white" />
};

const titles = {
  '/shorts': 'Shorts',
  '/subscriptions': 'Subscriptions',
  '/history': 'History',
  '/your-videos': 'Your Videos',
  '/watch-later': 'Watch Later',
  '/liked-videos': 'Liked Videos'
};

const descriptions = {
  '/shorts': 'Enjoy the best short-form videos.',
  '/subscriptions': 'Catch up with your favorite channels.',
  '/history': 'Keep track of what you watch.',
  '/your-videos': 'Manage your own published content.',
  '/watch-later': 'Videos you saved for later.',
  '/liked-videos': 'Videos that you have liked.'
};

const Feed = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  const title = titles[currentPath] || 'Page Not Found';
  const desc = descriptions[currentPath] || 'This feature is currently in development.';
  const icon = icons[currentPath] || <Compass size={40} className="text-white" />;

  return (
    <div className="flex flex-col items-center justify-center h-full bg-youtube-dark text-white p-6">
      <div className="bg-gray-800 bg-opacity-50 p-12 rounded-2xl flex flex-col items-center text-center max-w-lg border border-gray-700">
        <div className="bg-gray-700 p-4 rounded-full mb-6 relative">
          {icon}
          <div className="absolute -bottom-1 -right-1 bg-youtube-red w-4 h-4 rounded-full border-2 border-gray-800 animate-pulse"></div>
        </div>
        <h1 className="text-3xl font-bold mb-3">{title}</h1>
        <p className="text-gray-400 mb-8">{desc}</p>
        <button 
          onClick={() => window.history.back()}
          className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Feed;
