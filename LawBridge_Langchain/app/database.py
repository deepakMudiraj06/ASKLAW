import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
MONGO_DB = os.getenv("MONGO_DB", "lawbridge")

client = MongoClient(MONGO_URI)

db = client[MONGO_DB]

def get_db():
    return db
