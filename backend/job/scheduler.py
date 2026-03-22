from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger
import asyncio
import requests

scheduler = AsyncIOScheduler()

async def fetch_and_save_external_posts():
    """Background job: Trigger the external posts sync endpoint."""
    try:
        # Call the existing endpoint to sync external posts
        response = requests.get("http://localhost:8000/external-posts?limit=1")
        if response.status_code == 200:
            data = response.json()
            saved_count = len(data.get("external_data", []))
            print(f"Background job: Saved {saved_count} new external posts")
        else:
            print(f"Background job error: HTTP {response.status_code}")
    except Exception as e:
        print(f"Background job error: {e}")

def start_scheduler():
    """Start the background scheduler."""
    # Add job to run every 1 minute
    scheduler.add_job(
        fetch_and_save_external_posts,
        trigger=IntervalTrigger(minutes=1),
        id="fetch_external_posts",
        name="Fetch and save external posts every minute"
    )

    # Start the scheduler
    scheduler.start()
    print("Background scheduler started - will fetch external posts every 1 minute")

def shutdown_scheduler():
    """Shutdown the scheduler gracefully."""
    if scheduler.running:
        scheduler.shutdown()
        print("Background scheduler shut down")