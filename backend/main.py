
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from sqlalchemy import text
from sqlalchemy.orm import Session

from database import engine, Base, SessionLocal
from models import Trip, User

from schemas import (
    TripCreate,
    TripResponse,
    TripUpdate,
    UserCreate,
    UserLogin,
    UserResponse,
    TokenResponse,
)

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    decode_access_token,
)


# ==========================================
# AUTHENTICATION CONFIGURATION
# ==========================================

security = HTTPBearer()



# ==========================================
# FASTAPI APPLICATION
# ==========================================

app = FastAPI(
    title="TripGenie API",
    description="Backend API for the TripGenie AI Trip Planner",
    version="1.0.0"
)


# ==========================================
# CORS CONFIGURATION
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://tripgenie-app.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# DATABASE TABLE CREATION
# ==========================================

Base.metadata.create_all(bind=engine)


# ==========================================
# DATABASE SESSION DEPENDENCY
# ==========================================

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# ==========================================
# GET CURRENT LOGGED-IN USER
# ==========================================

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials

    payload = decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id = payload.get("sub")

    if user_id is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid authentication token",
        )

    try:
        user_id = int(user_id)
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid authentication token",
        )

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="User not found",
        )

    return user


# ==========================================
# HOME ROUTE
# ==========================================

@app.get("/")
def home():
    return {
        "message": "Welcome to TripGenie API!",
        "status": "Backend is running successfully"
    }


# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "TripGenie"
    }


# ==========================================
# DATABASE CONNECTION CHECK
# ==========================================

@app.get("/db-check")
def database_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "TripGenie database connected successfully!"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )


# ==========================================
# USER REGISTRATION
# ==========================================

@app.post(
    "/auth/register",
    response_model=UserResponse
)
def register_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    try:
        new_user = User(
            name=user_data.name,
            email=user_data.email,
            hashed_password=hash_password(user_data.password)
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Registration failed"
        )


# ==========================================
# USER LOGIN
# ==========================================

@app.post(
    "/auth/login",
    response_model=TokenResponse
)
def login_user(
    user_data: UserLogin,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if not user or not verify_password(
        user_data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": str(user.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }


# ==========================================
# GET LOGGED-IN USER PROFILE
# ==========================================

@app.get(
    "/auth/me",
    response_model=UserResponse
)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user


# ==========================================
# CREATE A NEW TRIP
# ==========================================

@app.post(
    "/trips",
    response_model=TripResponse
)
def create_trip(
    trip_data: TripCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        new_trip = Trip(
            **trip_data.model_dump(),
            user_id=current_user.id
        )

        db.add(new_trip)
        db.commit()
        db.refresh(new_trip)

        return new_trip

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Failed to create trip"
        )


# ==========================================
# GET ALL TRIPS OF LOGGED-IN USER
# ==========================================

@app.get(
    "/trips",
    response_model=list[TripResponse]
)
def get_trips(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    trips = db.query(Trip).filter(
        Trip.user_id == current_user.id
    ).all()

    return trips


# ==========================================
# GET A SINGLE TRIP
# ==========================================

@app.get(
    "/trips/{trip_id}",
    response_model=TripResponse
)
def get_trip(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.user_id == current_user.id
    ).first()

    if trip is None:
        raise HTTPException(
            status_code=404,
            detail="Trip not found"
        )

    return trip


# ==========================================
# UPDATE A TRIP
# ==========================================

@app.put(
    "/trips/{trip_id}",
    response_model=TripResponse
)
def update_trip(
    trip_id: int,
    trip_data: TripUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.user_id == current_user.id
    ).first()

    if trip is None:
        raise HTTPException(
            status_code=404,
            detail="Trip not found"
        )

    try:
        for key, value in trip_data.model_dump().items():
            setattr(trip, key, value)

        db.commit()
        db.refresh(trip)

        return trip

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Failed to update trip"
        )


# ==========================================
# DELETE A TRIP
# ==========================================

@app.delete("/trips/{trip_id}")
def delete_trip(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.user_id == current_user.id
    ).first()

    if trip is None:
        raise HTTPException(
            status_code=404,
            detail="Trip not found"
        )

    try:
        db.delete(trip)
        db.commit()

        return {
            "message": "Trip deleted successfully!"
        }

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Failed to delete trip"
        )
