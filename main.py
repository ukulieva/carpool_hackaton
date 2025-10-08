# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from datetime import datetime

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Driver(BaseModel):
    id: int
    name: str
    car_model: str
    phone: str
    seats: int

class Passenger(BaseModel):
    id: int
    name: str
    phone: str

class Trip(BaseModel):
    id: int
    driver_id: int
    departure_time: str
    destination: str
    date: str
    passengers: List[int] = []

drivers = []
passengers = []
trips = []

@app.post("/drivers")
def add_driver(driver: Driver):
    drivers.append(driver)
    return {"message": "Driver added successfully."}

@app.post("/passengers")
def add_passenger(passenger: Passenger):
    passengers.append(passenger)
    return {"message": "Passenger added successfully."}

@app.post("/trips")
def add_trip(trip: Trip):
    trips.append(trip)
    return {"message": "Trip created successfully."}

@app.post("/trips/join")
def join_trip(trip_id: int, passenger_id: int):
    trip = next((t for t in trips if t.id == trip_id), None)
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found.")
    
    driver = next((d for d in drivers if d.id == trip.driver_id), None)
    if not driver:
        raise HTTPException(status_code=404, detail="Driver not found.")
    
    if len(trip.passengers) >= driver.seats:
        raise HTTPException(status_code=400, detail="No seats available.")
    
    trip.passengers.append(passenger_id)
    return {"message": "Passenger added to the trip."}

@app.get("/trips/history")
def get_trip_history():
    return trips