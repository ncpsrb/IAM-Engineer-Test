from fastapi import APIRouter, HTTPException, Form
import auth

router = APIRouter(prefix="/login", tags=["login"])

@router.post("/")
def login(username: str = Form(...), password: str = Form(...)):
    # dummy auth (bisa diganti DB)
    if username != "admin" or password != "admin123":
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = auth.create_access_token({"sub": username})

    return {
        "access_token": token,
        "token_type": "bearer"
    }