
from pydantic import BaseModel, Field, ConfigDict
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