from sqlalchemy.orm import Session
from models import User, ExternalPost
from schemas import UserCreate

def create_user(db: Session, user: UserCreate):
    db_user = User(name=user.name, email=user.email)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_users(db: Session):
    return db.query(User).all()

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.id == user_id).first()

def delete_user(db: Session, user_id: int):
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        db.delete(user)
        db.commit()
    return user

def get_existing_external_ids(db):
    return {
        row.external_id
        for row in db.query(ExternalPost.external_id).all()
    }


def save_external_posts(db, posts, limit: int = 3):
    existing_ids = get_existing_external_ids(db)
    saved = []
    ordered_posts = sorted(posts, key=lambda p: p.get("id", 0))

    for post in ordered_posts:
        post_id = post.get("id")
        if post_id in existing_ids:
            continue  # skip kalau sudah ada di DB
        db_post = ExternalPost(
            external_id=post_id,
            title=post.get("title"),
            body=post.get("body")
        )
        db.add(db_post)
        saved.append(db_post)
        existing_ids.add(post_id)

        if len(saved) >= limit:
            break

    if saved:
        db.commit()
    return saved


def get_local_external_posts(db):
    return db.query(ExternalPost).all()