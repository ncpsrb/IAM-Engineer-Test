from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routes import user, login, external
from job.scheduler import start_scheduler, shutdown_scheduler

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI() # Initialize FastAPI app and create database tables on startup

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5500", "http://127.0.0.1:5500"],  # Allow local development servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(user.router)
app.include_router(login.router)
app.include_router(external.router)

# Start background scheduler on startup
@app.on_event("startup")
async def startup_event():
    start_scheduler()

# Shutdown scheduler on shutdown
@app.on_event("shutdown")
async def shutdown_event():
    shutdown_scheduler()