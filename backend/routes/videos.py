from fastapi import APIRouter, HTTPException
from core.database import get_video_collection
from schemas.video import VideoCreate, VideoResponse
from typing import List
from bson import ObjectId

router = APIRouter()

@router.get("/", response_model=List[VideoResponse])
async def get_videos():
    video_collection = get_video_collection()
    videos_cursor = video_collection.find({})
    videos = await videos_cursor.to_list(length=100)
    
    # Format _id properly
    result = []
    for vid in videos:
        vid["id"] = str(vid["_id"])
        result.append(vid)
    return result

@router.get("/{id}", response_model=VideoResponse)
async def get_video(id: str):
    video_collection = get_video_collection()
    from bson.errors import InvalidId
    try:
        video = await video_collection.find_one({"_id": ObjectId(id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid Video ID format")
    
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
        
    video["id"] = str(video["_id"])
    return video

@router.post("/", response_model=VideoResponse)
async def create_video(video: VideoCreate):
    video_collection = get_video_collection()
    video_dict = video.dict()
    
    # Add default backend fields
    import datetime
    video_dict["createdAt"] = datetime.datetime.utcnow()
    video_dict["likes"] = 0
    video_dict["dislikes"] = 0
    video_dict["userId"] = None
    
    res = await video_collection.insert_one(video_dict)
    
    created_video = await video_collection.find_one({"_id": res.inserted_id})
    created_video["id"] = str(created_video["_id"])
    return created_video

@router.post("/seed")
async def seed_videos():
    video_collection = get_video_collection()
    
    # Always drop and re-seed to get fresh huge video batch
    await video_collection.delete_many({})

    dummyVideos = [
      {
        "title": "Big Buck Bunny - Open Source Cinema",
        "description": "Big Buck Bunny is a short animated film by the Blender Institute.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        "thumbnail": "https://i.ytimg.com/vi/aqz-KE-bpKQ/maxresdefault.jpg",
        "channel": "Blender Animation",
        "views": "1.2M",
        "duration": "9:56",
        "avatar": "https://i.pravatar.cc/150?u=bunny",
        "tags": ["Animation", "Open Source"]
      },
      {
        "title": "Elephants Dream - The first open movie",
        "description": "Elephants Dream is the world's first open movie, made entirely with open source tools.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        "thumbnail": "https://i.vimeocdn.com/video/519416568-dfc924bc998c2caecda81fe4eef58adbb5dcda9efffc24e12fb0b25e79ed6dd6-d_640x360.jpg",
        "channel": "Blender Studio",
        "views": "840K",
        "duration": "10:53",
        "avatar": "https://i.pravatar.cc/150?u=ele",
        "tags": ["Animation", "3D"]
      },
      {
        "title": "For Bigger Blazes - Commercial",
        "description": "HBO GO now works with Chromecast. Enjoy your favorite shows on your TV.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        "thumbnail": "https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
        "channel": "Tech Commercials",
        "views": "25K",
        "duration": "0:15",
        "avatar": "https://i.pravatar.cc/150?u=tech",
        "tags": ["Tech", "Commercial"]
      },
      {
        "title": "Subaru Outback On Street And Dirt",
        "description": "Smoking Tire takes the all-new Subaru Outback to the highest point in Southern California.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800",
        "channel": "Auto World",
        "views": "1.5M",
        "duration": "9:54",
        "avatar": "https://i.pravatar.cc/150?u=car",
        "tags": ["Cars", "Review"]
      },
      {
        "title": "Sintel - Third Open Movie by Blender",
        "description": "Sintel is an independently produced short film, initiated by the Blender Foundation.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800",
        "channel": "Blender Studio",
        "views": "5.6M",
        "duration": "14:47",
        "avatar": "https://i.pravatar.cc/150?u=film",
        "tags": ["Film", "Short"]
      },
      {
        "title": "Tears of Steel - VFX Short Film",
        "description": "Tears of Steel was realized with crowd-funding by users of the open source 3D creation tool Blender.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800",
        "channel": "Blender Studio",
        "views": "4.2M",
        "duration": "12:14",
        "avatar": "https://i.pravatar.cc/150?u=vfx",
        "tags": ["VFX", "Sci-Fi"]
      },
      {
        "title": "Build a Full Stack App Next.js 14, Tailwind",
        "description": "Learn modern web development by building a project from scratch.",
        "videoUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
        "channel": "Code Mastery",
        "views": "320K",
        "duration": "4:25:30",
        "avatar": "https://i.pravatar.cc/150?u=1",
        "tags": ["React", "Nextjs", "Tailwind"]
      },
      {
        "title": "10 CSS Tricks You Should Know",
        "description": "Take your web design skills to the next level with these CSS tips.",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80",
        "channel": "Design Pro",
        "views": "95K",
        "duration": "12:45",
        "avatar": "https://i.pravatar.cc/150?u=2",
        "tags": ["CSS", "Design", "Web"]
      },
      {
        "title": "Chill Lofi Beats to Study/Relax to",
        "description": "The best lofi hip hop mix. Perfect for studying, relaxing, gaming.",
        "videoUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
        "channel": "Lofi Vibes",
        "views": "11.2M",
        "duration": "LIVE",
        "avatar": "https://i.pravatar.cc/150?u=3",
        "tags": ["Music", "Lofi"]
      },
      {
        "title": "Beautiful Nature Drone Footage (4K)",
        "description": "Relaxing stunning nature views in 4K UltraHD.",
        "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        "thumbnail": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
        "channel": "Travel Earth",
        "views": "8.1M",
        "duration": "15:22",
        "avatar": "https://i.pravatar.cc/150?u=5",
        "tags": ["Nature", "Travel"]
      }
    ]
    
    import datetime
    import random
    for v in dummyVideos:
        v["createdAt"] = datetime.datetime.utcnow() - datetime.timedelta(days=random.randint(1, 30))
        v["likes"] = random.randint(100, 50000)
        v["dislikes"] = random.randint(5, 500)
        v["userId"] = None

    await video_collection.insert_many(dummyVideos)
    return {"message": "Seed successful", "inserted": len(dummyVideos)}

