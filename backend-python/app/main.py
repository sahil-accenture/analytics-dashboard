from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.analytics.strategy import AnalyticsStrategy
from app.pubsub.observer import DataObserver

app = FastAPI()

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
data_observer = DataObserver()

@app.on_event("startup")
async def startup_event():
    # Code to run on startup, e.g., initializing resources
    pass

@app.on_event("shutdown")
async def shutdown_event():
    # Code to run on shutdown, e.g., cleaning up resources
    pass

@app.get("/analytics/{report_type}")
async def get_analytics(report_type: str):
    # Endpoint to get analytics based on report type
    result = analytics_strategy.execute(report_type)
    return result

@app.post("/data/ingest")
async def ingest_data(data: dict):
    # Endpoint to ingest new data
    data_observer.notify(data)
    return {"message": "Data ingested successfully"}