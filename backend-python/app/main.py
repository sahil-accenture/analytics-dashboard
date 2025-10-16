from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.analytics.strategy import AnalyticsStrategy
from app.pubsub.observer import Observer
from motor.motor_asyncio import AsyncIOMotorClient

app = FastAPI()

# MongoDB connection
MONGODB_URL = "mongodb://localhost:27017/"
DATABASE_NAME = "analytics_dashboard"

# MongoDB client
mongo_client = None
database = None

# CORS middleware to allow cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize analytics strategy and observer
analytics_strategy = AnalyticsStrategy()
data_observer = Observer()

@app.on_event("startup")
async def startup_event():
    # Connect to MongoDB on startup
    global mongo_client, database
    mongo_client = AsyncIOMotorClient(MONGODB_URL)
    database = mongo_client[DATABASE_NAME]
    print(f"Connected to MongoDB at {MONGODB_URL}")
    print(f"Using database: {DATABASE_NAME}")

@app.on_event("shutdown")
async def shutdown_event():
    # Close MongoDB connection on shutdown
    global mongo_client
    if mongo_client:
        mongo_client.close()
        print("MongoDB connection closed")

@app.get("/analytics/{report_type}")
async def get_analytics(report_type: str):
    # Endpoint to get analytics based on report type
    # Fetch data from MongoDB
    collection = database["analytics"]
    data = await collection.find({"report_type": report_type}).to_list(length=100)
    
    # Execute analytics strategy
    result = analytics_strategy.execute_strategy(report_type, data)
    return {"report_type": report_type, "result": result, "data_count": len(data)}

@app.post("/data/ingest")
async def ingest_data(data: dict):
    # Endpoint to ingest new data into MongoDB
    collection = database["analytics"]
    insert_result = await collection.insert_one(data)
    
    # Notify observers
    data_observer.notify(data)
    
    return {
        "message": "Data ingested successfully",
        "inserted_id": str(insert_result.inserted_id)
    }

@app.get("/")
async def root():
    return {
        "message": "Analytics Dashboard API",
        "mongodb_url": MONGODB_URL,
        "database": DATABASE_NAME,
        "status": "running"
    }

@app.get("/health")
async def health_check():
    # Check MongoDB connection
    try:
        await mongo_client.admin.command('ping')
        return {"status": "healthy", "mongodb": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "mongodb": "disconnected", "error": str(e)}

@app.get("/data/all")
async def get_all_data():
    # Endpoint to view all data in the analytics collection
    collection = database["analytics"]
    data = await collection.find().to_list(length=100)
    # Convert ObjectId to string for JSON serialization
    for doc in data:
        doc["_id"] = str(doc["_id"])
    return {"count": len(data), "data": data}