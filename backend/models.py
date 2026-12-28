
from sqlalchemy import Column, Integer, String, Date, Numeric, JSON, ForeignKey
from database import Base


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=True
    )

    starting_city = Column(String(100), nullable=False)
    destination = Column(String(100), nullable=False)

    travel_date = Column(Date, nullable=False)
    return_date = Column(Date, nullable=False)

    travellers = Column(Integer, nullable=False)
    budget = Column(Numeric(10, 2), nullable=False)

    interests = Column(JSON, nullable=True)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)