import React from "react";
import { 
  PlaneTakeoff, 
  MapPin, 
  Calendar, 
  Users, 
  Wallet, 
  Luggage, 
  Car, 
  Sparkles 
} from "lucide-react";

const travellerOptions = ["1 Traveller", "2 Travellers", "3-4 Travellers (Family)", "5+ Travellers (Group)"];
const budgetOptions = ["Economy (₹)", "Mid-Range (₹₹)", "Luxury (₹₹₹)"];

const travelStyleOptions = [
  { value: "", label: "No Preference" },
  { value: "Adventure", label: "🚵 Adventure" },
  { value: "Relaxation", label: "😌 Relaxation" },
  { value: "Cultural", label: "🏛️ Cultural & Historical" },
  { value: "Nature", label: "🍃 Nature & Wildlife" },
  { value: "Wellness", label: "🧘 Spa & Wellness" }
];

const transportOptions = [
  { value: "", label: "No Preference" },
  { value: "Flight", label: "✈️ Flight" },
  { value: "Train", label: "🚆 Train" },
  { value: "Bus", label: "🚌 Bus" },
  { value: "Taxi/Car", label: "🚗 Taxi / Car" }
];

function TripForm({
  from,
  setFrom,
  to,
  setTo,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  travellers,
  setTravellers,
  budget,
  setBudget,
  travelStyle,
  setTravelStyle,
  transportPreference,
  setTransportPreference,
  onSubmit
}) {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "20px",
        background: "var(--bg-card)",
        backdropFilter: "blur(20px)"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Row 1: Origin & Destination */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* Origin field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              Starting Location
            </label>
            <div style={{ position: "relative" }}>
              <PlaneTakeoff size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)" }} />
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="e.g. Hyderabad"
                required
                className="glass-input"
                style={{ paddingLeft: "38px" }}
              />
            </div>
          </div>

          {/* Destination field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              Where to?
            </label>
            <div style={{ position: "relative" }}>
              <MapPin size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)" }} />
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="e.g. Switzerland"
                required
                className="glass-input"
                style={{ paddingLeft: "38px" }}
              />
            </div>
          </div>
        </div>

        {/* Row 2: Dates */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* Start Date */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              Start Date
            </label>
            <div style={{ position: "relative" }}>
              <Calendar size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)", pointerEvents: "none" }} />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer" }}
              />
            </div>
          </div>

          {/* End Date */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              End Date
            </label>
            <div style={{ position: "relative" }}>
              <Calendar size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)", pointerEvents: "none" }} />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer" }}
              />
            </div>
          </div>
        </div>

        {/* Row 3: Travellers & Budget */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* Travellers */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              Travellers
            </label>
            <div style={{ position: "relative" }}>
              <Users size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)", pointerEvents: "none" }} />
              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer" }}
              >
                {travellerOptions.map((opt) => (
                  <option key={opt} value={opt} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Budget */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-secondary)", letterSpacing: "0.5px" }}>
              Budget level
            </label>
            <div style={{ position: "relative" }}>
              <Wallet size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--accent-color)", pointerEvents: "none" }} />
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer" }}
              >
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 4 (Optional): Travel Style & Transport */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* Travel Style */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "500", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.5px" }}>
              Travel Style (Optional)
            </label>
            <div style={{ position: "relative" }}>
              <Luggage size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer", color: travelStyle ? "var(--text-primary)" : "var(--text-muted)" }}
              >
                {travelStyleOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Transport Pref */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
            <label style={{ fontSize: "12px", fontWeight: "500", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.5px" }}>
              Transport Pref (Optional)
            </label>
            <div style={{ position: "relative" }}>
              <Car size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              <select
                value={transportPreference}
                onChange={(e) => setTransportPreference(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: "38px", cursor: "pointer", color: transportPreference ? "var(--text-primary)" : "var(--text-muted)" }}
              >
                {transportOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Glowing Gradient Submit Button */}
      <button
        type="submit"
        className="glass-btn"
        style={{
          width: "100%",
          padding: "16px",
          fontSize: "16px",
          borderRadius: "16px",
          marginTop: "10px",
          background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
          boxShadow: "0 8px 30px rgba(99, 102, 241, 0.4)",
          fontWeight: "800",
          letterSpacing: "0.5px"
        }}
      >
        <Sparkles size={18} />
        Generate Trip Plan
      </button>
    </form>
  );
}

export default TripForm;
