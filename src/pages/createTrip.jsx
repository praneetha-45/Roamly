import { useState } from "react";

function CreateTrip() {
  const [tripData, setTripData] = useState({
    destination: "",
    budget: "",
    duration: "",
    travelers: "",
  });

  const handleChange = (e) => {
    setTripData({
      ...tripData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Trip Details:", tripData);

    alert("Trip Created Successfully!");
  };

  return (
    <div className="container">
      <h1>Create New Trip</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={tripData.destination}
          onChange={handleChange}
        />

        <input
          type="number"
          name="budget"
          placeholder="Budget"
          value={tripData.budget}
          onChange={handleChange}
        />

        <input
          type="number"
          name="duration"
          placeholder="Duration (Days)"
          value={tripData.duration}
          onChange={handleChange}
        />

        <input
          type="number"
          name="travelers"
          placeholder="Number of Travelers"
          value={tripData.travelers}
          onChange={handleChange}
        />

        <button type="submit">Generate Trip</button>
      </form>
    </div>
  );
}

export default CreateTrip;