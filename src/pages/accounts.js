import React, { useState } from "react";
import "./accounts.css";

export default function Accounts() {
  const allRides = [
    {
      id: 1,
      departure: "06:30",
      arrival: "06:45",
      from: "Whitefield",
      to: "Koramangala",
      duration: "0h15",
      seats: 2,
      vehicle: "Car 🚗",
      driver: "Chetan",
      rating: "⭐ 4.5",
      price: 100,
    },
    {
      id: 2,
      departure: "07:15",
      arrival: "07:35",
      from: "MG Road",
      to: "Bangalore Palace",
      duration: "0h20",
      seats: 3,
      vehicle: "Bike 🏍️",
      driver: "Vishal",
      rating: "⭐ 4.2",
      price: 80,
    },
    {
      id: 3,
      departure: "08:00",
      arrival: "08:30",
      from: "Indiranagar",
      to: "Jayanagar",
      duration: "0h30",
      seats: 4,
      vehicle: "Car 🚗",
      driver: "Arvind",
      rating: "⭐ 4.7",
      price: 120,
    },
    {
      id: 4,
      departure: "09:00",
      arrival: "09:25",
      from: "HSR Layout",
      to: "BTM Layout",
      duration: "0h25",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Ramesh",
      rating: "⭐ 4.1",
      price: 70,
    },
    {
      id: 5,
      departure: "09:30",
      arrival: "10:00",
      from: "Koramangala",
      to: "Electronic City",
      duration: "0h30",
      seats: 3,
      vehicle: "Car 🚗",
      driver: "Manoj",
      rating: "⭐ 4.6",
      price: 150,
    },
    {
      id: 6,
      departure: "10:15",
      arrival: "10:45",
      from: "Yeshwanthpur",
      to: "Hebbal",
      duration: "0h30",
      seats: 2,
      vehicle: "Car 🚗",
      driver: "Suresh",
      rating: "⭐ 4.3",
      price: 130,
    },
    {
      id: 7,
      departure: "11:00",
      arrival: "11:20",
      from: "Malleswaram",
      to: "Rajajinagar",
      duration: "0h20",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Akash",
      rating: "⭐ 4.0",
      price: 60,
    },
    {
      id: 8,
      departure: "11:45",
      arrival: "12:15",
      from: "Banashankari",
      to: "JP Nagar",
      duration: "0h30",
      seats: 2,
      vehicle: "Car 🚗",
      driver: "Rahul",
      rating: "⭐ 4.8",
      price: 140,
    },
    {
      id: 9,
      departure: "12:30",
      arrival: "13:00",
      from: "BTM Layout",
      to: "HSR Layout",
      duration: "0h30",
      seats: 2,
      vehicle: "Bike 🏍️",
      driver: "Naveen",
      rating: "⭐ 4.2",
      price: 75,
    },
    {
      id: 10,
      departure: "13:00",
      arrival: "13:45",
      from: "Indiranagar",
      to: "Whitefield",
      duration: "0h45",
      seats: 4,
      vehicle: "Car 🚗",
      driver: "Kiran",
      rating: "⭐ 4.9",
      price: 200,
    },
    {
      id: 11,
      departure: "14:15",
      arrival: "14:40",
      from: "MG Road",
      to: "Majestic",
      duration: "0h25",
      seats: 3,
      vehicle: "Car 🚗",
      driver: "Vikram",
      rating: "⭐ 4.4",
      price: 110,
    },
    {
      id: 12,
      departure: "15:00",
      arrival: "15:20",
      from: "Shivajinagar",
      to: "Frazer Town",
      duration: "0h20",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Arun",
      rating: "⭐ 4.3",
      price: 65,
    },
    {
      id: 13,
      departure: "15:30",
      arrival: "16:00",
      from: "Hebbal",
      to: "Yeshwanthpur",
      duration: "0h30",
      seats: 2,
      vehicle: "Car 🚗",
      driver: "Lokesh",
      rating: "⭐ 4.7",
      price: 150,
    },
    {
      id: 14,
      departure: "16:15",
      arrival: "16:45",
      from: "Electronic City",
      to: "Silk Board",
      duration: "0h30",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Prakash",
      rating: "⭐ 4.1",
      price: 85,
    },
    {
      id: 15,
      departure: "17:00",
      arrival: "17:40",
      from: "Majestic",
      to: "Koramangala",
      duration: "0h40",
      seats: 3,
      vehicle: "Car 🚗",
      driver: "Santosh",
      rating: "⭐ 4.5",
      price: 170,
    },
    {
      id: 16,
      departure: "18:00",
      arrival: "18:20",
      from: "Jayanagar",
      to: "Banashankari",
      duration: "0h20",
      seats: 2,
      vehicle: "Bike 🏍️",
      driver: "Varun",
      rating: "⭐ 4.4",
      price: 90,
    },
    {
      id: 17,
      departure: "18:30",
      arrival: "19:10",
      from: "Rajajinagar",
      to: "Malleswaram",
      duration: "0h40",
      seats: 3,
      vehicle: "Car 🚗",
      driver: "Rohit",
      rating: "⭐ 4.6",
      price: 160,
    },
    {
      id: 18,
      departure: "19:30",
      arrival: "20:00",
      from: "Frazer Town",
      to: "Shivajinagar",
      duration: "0h30",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Imran",
      rating: "⭐ 4.2",
      price: 80,
    },
    {
      id: 19,
      departure: "20:15",
      arrival: "20:45",
      from: "Koramangala",
      to: "HSR Layout",
      duration: "0h30",
      seats: 2,
      vehicle: "Car 🚗",
      driver: "Anil",
      rating: "⭐ 4.7",
      price: 140,
    },
    {
      id: 20,
      departure: "21:00",
      arrival: "21:20",
      from: "BTM Layout",
      to: "JP Nagar",
      duration: "0h20",
      seats: 1,
      vehicle: "Bike 🏍️",
      driver: "Sanjay",
      rating: "⭐ 4.3",
      price: 70,
    },
  ];

  const [rides, setRides] = useState(allRides);

  // filter states
  const [departureLoc, setDepartureLoc] = useState("");
  const [arrivalLoc, setArrivalLoc] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [numPeople, setNumPeople] = useState("");
  const [timeFilter, setTimeFilter] = useState("");

  const [sortBy, setSortBy] = useState("");

  const handleSort = (type, list) => {
    let sortedRides = [...list];

    if (type === "earliest") {
      sortedRides.sort((a, b) => a.departure.localeCompare(b.departure));
    } else if (type === "lowestPrice") {
      sortedRides.sort((a, b) => a.price - b.price);
    } else if (type === "departurePoint") {
      sortedRides.sort((a, b) => a.from.localeCompare(b.from));
    } else if (type === "arrivalPoint") {
      sortedRides.sort((a, b) => a.to.localeCompare(b.to));
    }

    return sortedRides;
  };

  const applyFilters = () => {
    let filtered = allRides;

    if (departureLoc) {
      filtered = filtered.filter((ride) =>
        ride.from.toLowerCase().includes(departureLoc.toLowerCase())
      );
    }

    if (arrivalLoc) {
      filtered = filtered.filter((ride) =>
        ride.to.toLowerCase().includes(arrivalLoc.toLowerCase())
      );
    }

    if (vehicleType) {
      filtered = filtered.filter((ride) => ride.vehicle.includes(vehicleType));
    }

    if (numPeople) {
      filtered = filtered.filter((ride) => ride.seats >= parseInt(numPeople));
    }

    if (timeFilter) {
      filtered = filtered.filter((ride) => {
        const [hour] = ride.departure.split(":").map(Number);
        if (timeFilter === "before6") return hour < 6;
        if (timeFilter === "morning") return hour >= 6 && hour <= 12;
        if (timeFilter === "afternoon") return hour >= 12 && hour < 18;
        if (timeFilter === "evening") return hour >= 18;
        return true;
      });
    }

    if (sortBy) {
      filtered = handleSort(sortBy, filtered);
    }

    setRides(filtered);
  };

  const clearSort = () => {
    setSortBy("");
    setDepartureLoc("");
    setArrivalLoc("");
    setVehicleType("");
    setNumPeople("");
    setTimeFilter("");
    setRides(allRides); // reset
  };

  return (
    <div className="ride-page">
      {/* Sidebar Filters */}
      <aside className="filters">
        <div className="filter-block1">
          <label>Departure Location</label>
          <input
            type="text"
            placeholder="Enter city"
            value={departureLoc}
            onChange={(e) => setDepartureLoc(e.target.value)}
          />
        </div>

        <div className="filter-block1">
          <label>Arrival Location</label>
          <input
            type="text"
            placeholder="Enter city"
            value={arrivalLoc}
            onChange={(e) => setArrivalLoc(e.target.value)}
          />
        </div>

        <div className="filter-block">
          <h3>Sort by</h3>
          <button className="clear-btn" onClick={clearSort}>
            Clear All
          </button>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="sort"
                checked={sortBy === "earliest"}
                onChange={() => setSortBy("earliest")}
              />
              Earliest departure
            </label>
            <label>
              <input
                type="radio"
                name="sort"
                checked={sortBy === "lowestPrice"}
                onChange={() => setSortBy("lowestPrice")}
              />
              Lowest price
            </label>
            <label>
              <input
                type="radio"
                name="sort"
                checked={sortBy === "departurePoint"}
                onChange={() => setSortBy("departurePoint")}
              />
              Close to departure point
            </label>
            <label>
              <input
                type="radio"
                name="sort"
                checked={sortBy === "arrivalPoint"}
                onChange={() => setSortBy("arrivalPoint")}
              />
              Close to arrival point
            </label>
          </div>
        </div>

        <div className="filter-block">
          <label>Departure Time</label>
          <div className="checkbox-group">
            <label>
              <input
                type="radio"
                name="time"
                checked={timeFilter === "before6"}
                onChange={() => setTimeFilter("before6")}
              />{" "}
              Before 06:00
            </label>
            <label>
              <input
                type="radio"
                name="time"
                checked={timeFilter === "morning"}
                onChange={() => setTimeFilter("morning")}
              />{" "}
              06:00 - 12:00
            </label>
            <label>
              <input
                type="radio"
                name="time"
                checked={timeFilter === "afternoon"}
                onChange={() => setTimeFilter("afternoon")}
              />{" "}
              12:01 - 18:00
            </label>
            <label>
              <input
                type="radio"
                name="time"
                checked={timeFilter === "evening"}
                onChange={() => setTimeFilter("evening")}
              />{" "}
              After 18:00
            </label>
          </div>
        </div>

        <div className="filter-block">
          <label>Number of People</label>
          <select
            value={numPeople}
            onChange={(e) => setNumPeople(e.target.value)}
          >
            <option value="">Any</option>
            <option value="1">1 Person</option>
            <option value="2">2 People</option>
            <option value="3">3 People</option>
            <option value="4">4 People</option>
          </select>
        </div>

        <div className="filter-block">
          <label>Vehicle Type</label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
          >
            <option value="">Any</option>
            <option value="Car">Car 🚗</option>
            <option value="Bike">Bike 🏍️</option>
          </select>
        </div>

        <button type="button" onClick={applyFilters}>
          Apply filters
        </button>
      </aside>

      {/* Ride Listings */}
      <main className="rides">
        {rides.length > 0 ? (
          rides.map((ride) => (
            <div className="ride-card" key={ride.id}>
              <div className="ride-info">
                <p>
                  <strong>{ride.departure}</strong> {ride.from} →{" "}
                  <strong>{ride.arrival}</strong> {ride.to}
                </p>
                <small>
                  {ride.duration} duration | {ride.seats} seats available
                </small>
                <p>
                  <b>Vehicle:</b> {ride.vehicle}
                </p>
              </div>
              <div className="ride-driver">
                <p>
                  {ride.driver} <span>{ride.rating}</span>
                </p>
              </div>
              <div className="ride-price">₹{ride.price}.00</div>
            </div>
          ))
        ) : (
          <p>No rides match your filters 🚫</p>
        )}
      </main>
    </div>
  );
}
