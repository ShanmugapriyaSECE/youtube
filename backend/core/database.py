from motor.motor_asyncio import AsyncIOMotorClient
from core.config import settings

class DataBase:
    client: AsyncIOMotorClient = None

db = DataBase()

async def connect_to_mongo():
    db.client = AsyncIOMotorClient(settings.MONGO_URL)

async def close_mongo_connection():
    db.client.close()

def get_database():
    return db.client[settings.DATABASE_NAME]

def get_user_collection():
    return get_database()["users"]

def get_video_collection():
    return get_database()["videos"]
