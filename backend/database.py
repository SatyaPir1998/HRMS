from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
import logging

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MONGO_DETAILS = os.getenv("MONGO_DETAILS")

if not MONGO_DETAILS:
    logger.error("MONGO_DETAILS not found in environment variables. Please check .env file.")

# Initialize MongoDB Client
client = AsyncIOMotorClient(MONGO_DETAILS)
database = client.hrms_lite

async def get_database():
    """
    Dependency to get the database instance.
    Useful for dependency injection in routes.
    """
    return database
