from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    name: str
    email: EmailStr   # ✅ validasi email otomatis

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    class Config:
        from_attributes = True

class ExternalPostResponse(BaseModel):
    id: int
    external_id: int
    title: str
    body: str

    class Config:
        from_attributes = True


class CombinedResponse(BaseModel):
    internal_data: list[ExternalPostResponse]
    external_data: list[ExternalPostResponse]

