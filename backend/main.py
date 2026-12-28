
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy import text
from sqlalchemy.orm import Session

from database import engine, Base, SessionLocal
from models import Trip
from schemas import TripCreate, TripResponse, TripUpdate


app = FastAPI(
    title="TripGenie API",
    description="Backend API for the TripGenie AI Trip Planner",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {
        "message": "Welcome to TripGenie API!",
        "status": "Backend is running successfully"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "TripGenie"
    }


@app.get("/db-check")
def database_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "TripGenie database connected successfully!"
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }


@app.post("/trips", response_model=TripResponse)
def create_trip(trip_data: TripCreate):
    db: Session = SessionLocal()

    try:
        new_trip = Trip(**trip_data.model_dump())

        db.add(new_trip)
        db.commit()
        db.refresh(new_trip)

        return new_trip

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        db.close()


@app.get("/trips", response_model=list[TripResponse])
def get_trips():
    db: Session = SessionLocal()

    try:
        trips = db.query(Trip).all()
        return trips

    finally:
        db.close()

@app.delete("/trips/{trip_id}")
def delete_trip(trip_id: int):
    db: Session = SessionLocal()

    try:
        trip = db.query(Trip).filter(Trip.id == trip_id).first()

        if trip is None:
            raise HTTPException(
                status_code=404,
                detail="Trip not found"
            )

        db.delete(trip)
        db.commit()

        return {
            "message": "Trip deleted successfully!"
        }

    finally:
        db.close()        

@app.get("/trips/{trip_id}", response_model=TripResponse)
def get_trip(trip_id: int):
    db: Session = SessionLocal()

    try:
        trip = db.query(Trip).filter(Trip.id == trip_id).first()

        if trip is None:
            raise HTTPException(
                status_code=404,
                detail="Trip not found"
            )

        return trip

    finally:
        db.close()  

@app.put("/trips/{trip_id}", response_model=TripResponse)
def update_trip(trip_id: int, trip_data: TripUpdate):
    db: Session = SessionLocal()

    try:
        trip = db.query(Trip).filter(Trip.id == trip_id).first()

        if trip is None:
            raise HTTPException(
                status_code=404,
                detail="Trip not found"
            )

        for key, value in trip_data.model_dump().items():
            setattr(trip, key, value)

        db.commit()
        db.refresh(trip)

        return trip

    except HTTPException:
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        db.close()