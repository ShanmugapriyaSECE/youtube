import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const categories = ["All", "Animation", "Tech", "Cars", "Film & VFX", "Web Development", "Music", "Nature"];

const VideoCard = ({ video }) => (
  <Link to={`/watch/${video.id}`} className="flex flex-col gap-3 group cursor-pointer block">
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-800">
      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
        {video.duration || '0:00'}
      </div>
    </div>
    <div className="flex gap-3 items-start">
      <img src={video.avatar} alt={video.channel} className="w-9 h-9 rounded-full object-cover" />
      <div className="flex flex-col overflow-hidden">
        <h3 className="text-white font-semibold text-base line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">{video.title}</h3>
        <p className="text-gray-400 text-sm mt-1 hover:text-white transition-colors">{video.channel}</p>
        <p className="text-gray-400 text-sm">{video.views} • {video.createdAt ? new Date(video.createdAt).toLocaleDateString() : 'Just now'}</p>
      </div>
    </div>
  </Link>
);

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/videos');
        const data = await response.json();
        
        // If empty, let's automatically seed the database for demonstration purposes
        if (data.length === 0) {
          await fetch('http://localhost:8000/api/videos/seed', { method: 'POST' });
          const seedResp = await fetch('http://localhost:8000/api/videos');
          const seedData = await seedResp.json();
          setVideos(seedData);
        } else {
          setVideos(data);
        }
      } catch (error) {
        console.error("Error fetching videos from backend:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const filteredVideos = activeCategory === "All" 
    ? videos 
    : videos.filter(v => 
        v.tags && v.tags.some(t => {
          if (activeCategory === 'Film & VFX') return t === 'Film' || t === 'VFX';
          if (activeCategory === 'Web Development') return t === 'React' || t === 'CSS' || t === 'Web' || t === 'Tailwind';
          return t === activeCategory;
        })
      );

  return (
    <div className="flex flex-col h-full bg-youtube-dark w-full">
      {/* Categories Bar */}
      <div className="sticky top-0 bg-youtube-dark/95 backdrop-blur-sm px-4 py-3 border-b border-gray-800 z-10 flex gap-3 overflow-x-auto no-scrollbar whitespace-nowrap scroll-smooth">
        {categories.map((cat, idx) => (
          <button 
            key={idx} 
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${activeCategory === cat ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6">
        {loading ? (
          <div className="text-white col-span-full">Loading videos from database...</div>
        ) : filteredVideos.length > 0 ? (
          filteredVideos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))
        ) : (
          <div className="text-gray-400 col-span-full py-10 text-center">No videos found for "{activeCategory}".</div>
        )}
      </div>
    </div>
  );
};

export default Home;
