import uuid
from datetime import datetime
from pydantic import BaseModel, Field


class UserCreateModel(BaseModel):
    first_name: str = Field(max_length=25)
    last_name: str = Field(max_length=25)
    username: str = Field(max_length=25)
    email: str = Field(max_length=40)
    password: str = Field(min_length=8, max_length=25)


class UserLoginModel(BaseModel):
    email: str = Field(max_length=40)
    password: str = Field(max_length=25)


class UserModel(BaseModel):
    id: uuid.UUID
    username: str
    email: str
    first_name: str
    last_name: str
    is_verified: bool
    created_at: datetime
    updated_at: datetime


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
