
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from datetime import date
from decimal import Decimal


class TripCreate(BaseModel):
    starting_city: str
    destination: str
    travel_date: date
    return_date: date
    travellers: int = Field(gt=0)
    budget: Decimal = Field(gt=0)
    interests: list[str] = Field(default_factory=list)


class TripResponse(TripCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)

class TripUpdate(BaseModel):
    starting_city: str
    destination: str
    travel_date: date
    return_date: date
    travellers: int = Field(gt=0)
    budget: Decimal = Field(gt=0)
    interests: list[str] = Field(default_factory=list)


class UserCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
