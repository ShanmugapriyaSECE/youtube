import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, Share2, Download, User } from 'lucide-react';

const Watch = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Interactive States
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/videos/${id}`);
        const data = await response.json();
        setVideo(data);
        setLikesCount(data.likes || 1205);
      } catch (error) {
        console.error("Error fetching video:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  const handleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount(prev => prev - 1);
    } else {
      setIsLiked(true);
      if (isDisliked) setIsDisliked(false);
      setLikesCount(prev => prev + 1);
    }
  };

  const handleDislike = () => {
    if (isDisliked) {
      setIsDisliked(false);
    } else {
      setIsDisliked(true);
      if (isLiked) {
        setIsLiked(false);
        setLikesCount(prev => prev - 1);
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Video link copied to clipboard!');
  };

  if (loading) return <div className="text-white p-5">Loading player...</div>;
  if (!video) return <div className="text-white p-5">Video not found.</div>;

  return (
    <div className="flex flex-col lg:flex-row h-full bg-youtube-dark text-white p-4 md:p-6 gap-6 overflow-y-auto w-full">
      <div className="flex-1 w-full max-w-5xl">
        <div className="w-full bg-black rounded-xl overflow-hidden aspect-video relative group">
          <video 
            src={video.videoUrl} 
            poster={video.thumbnail}
            controls 
            autoPlay 
            className="w-full h-full outline-none"
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <h1 className="text-xl md:text-2xl font-bold mt-4 mb-2">{video.title}</h1>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3 cursor-pointer">
            <img src={video.avatar} alt="channel" className="w-10 h-10 rounded-full" />
            <div>
              <h3 className="font-semibold text-base leading-tight">{video.channel}</h3>
              <p className="text-sm text-gray-400">1.2M subscribers</p>
            </div>
            <button 
              onClick={() => setIsSubscribed(!isSubscribed)}
              className={`ml-4 px-4 py-2 rounded-full font-medium transition-colors ${isSubscribed ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-white text-black hover:bg-gray-200'}`}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <div className="flex bg-gray-800 rounded-full items-center">
              <button 
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2 hover:bg-gray-700 rounded-l-full border-r border-gray-600 transition-colors ${isLiked ? 'text-blue-500' : ''}`}
              >
                <ThumbsUp size={20} fill={isLiked ? "currentColor" : "none"} /> <span className="font-medium text-sm">{likesCount.toLocaleString()}</span>
              </button>
              <button 
                onClick={handleDislike}
                className={`px-4 py-2 hover:bg-gray-700 rounded-r-full transition-colors ${isDisliked ? 'text-blue-500' : ''}`}
              >
                <ThumbsDown size={20} fill={isDisliked ? "currentColor" : "none"} />
              </button>
            </div>
             <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors font-medium text-sm">
                <Share2 size={20} /> Share
              </button>
              <button onClick={() => alert('Downloading video... (Beta)')} className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors font-medium text-sm">
                <Download size={20} /> Download
              </button>
          </div>
        </div>

        <div className="bg-gray-800 bg-opacity-60 rounded-xl p-4 mt-4 cursor-pointer hover:bg-opacity-80 transition-colors">
          <p className="font-medium text-sm">{video.views} views • {new Date(video.createdAt).toLocaleDateString()}</p>
          <p className="text-sm mt-2 whitespace-pre-line">{video.description}</p>
        </div>
      </div>
      
      {/* Recommended Sidebar on Watch Page */}
      <div className="w-full lg:w-[350px] xl:w-[400px] flex flex-col gap-3">
        <h3 className="font-semibold text-lg py-2">Up next</h3>
        {[...Array(8)].map((_, idx) => (
          <div key={idx} onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex gap-2 cursor-pointer group hover:bg-gray-800 p-1 rounded-lg">
            <img src={`https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&q=80&random=${idx}`} className="w-40 aspect-video rounded-lg object-cover" />
            <div className="flex flex-col max-w-[200px]">
              <h4 className="text-sm font-semibold line-clamp-2 group-hover:text-blue-400">Amazing Recommended Video Content {idx + 1}</h4>
              <p className="text-xs text-gray-400 mt-1">Creator Hub</p>
              <p className="text-xs text-gray-400">{Math.floor(Math.random() * 900) + 10}K views • {idx + 1} days ago</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watch;
