from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
import requests

from database import get_db
import crud, schemas

router = APIRouter(prefix="/external-posts", tags=["external-posts"])


@router.get("/", response_model=schemas.CombinedResponse)
def sync_external_posts(db: Session = Depends(get_db), limit: int = Query(3, gt=0, le=50, description="Maximum number of new posts to save")):
    response = requests.get("https://jsonplaceholder.typicode.com/posts")
    all_posts = response.json()
    top_posts = sorted(all_posts, key=lambda p: p.get("id", 0))
    saved = crud.save_external_posts(db, top_posts, limit=limit)
    internal_data = crud.get_local_external_posts(db)
    return schemas.CombinedResponse(
        internal_data=[schemas.ExternalPostResponse.from_orm(p) for p in internal_data],
        external_data=[schemas.ExternalPostResponse.from_orm(p) for p in saved],
    )
