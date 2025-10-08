const api = "http://127.0.0.1:8000";

async function addDriver() {
    await fetch(`${api}/drivers`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            id: Date.now(),
            name: document.getElementById("driverName").value,
            car_model: document.getElementById("carModel").value,
            phone: document.getElementById("driverPhone").value,
            seats: parseInt(document.getElementById("driverSeats").value)
        })
    });
    alert("Driver added.");
}

async function addPassenger() {
    await fetch(`${api}/passengers`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            id: Date.now(),
            name: document.getElementById("passengerName").value,
            phone: document.getElementById("passengerPhone").value
        })
    });
    alert("Passenger added.");
}

async function addTrip() {
    await fetch(`${api}/trips`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            id: Date.now(),
            driver_id: parseInt(document.getElementById("tripDriverId").value),
            departure_time: document.getElementById("departureTime").value,
            destination: document.getElementById("destination").value,
            date: document.getElementById("tripDate").value,
            passengers: []
        })
    });
    alert("Trip created.");
}

async function joinTrip() {
    const res = await fetch(`${api}/trips/join?trip_id=${document.getElementById("joinTripId").value}&passenger_id=${document.getElementById("joinPassengerId").value}`, {
        method: "POST"
    });
    const data = await res.json();
    if (res.ok) {
        alert("Joined the trip.");
    } else {
        alert(data.detail);
    }
}

async function getTripHistory() {
    const res = await fetch(`${api}/trips/history`);
    const data = await res.json();
    document.getElementById("tripHistory").textContent = JSON.stringify(data, null, 2);
}