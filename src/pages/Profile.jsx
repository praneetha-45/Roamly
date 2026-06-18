import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Compass, Star, LogOut, Edit3, Check, X, ShieldAlert } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useTrip } from "../context/TripContext";
import toast from "react-hot-toast";

function Profile() {
  const navigate = useNavigate();
  const { user, updateUserProfile, logout } = useAuth();
  const { myTrips, favorites } = useTrip();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [nameInput, setNameInput] = useState(user?.fullName || "");
  const [emailInput, setEmailInput] = useState(user?.email || "");

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/");
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput || !emailInput) {
      toast.error("Please fill in all fields.");
      return;
    }
    updateUserProfile({ fullName: nameInput, email: emailInput });
    toast.success("Profile updated successfully!");
    setIsEditModalOpen(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      {/* Left Sidebar */}
      <Sidebar currentActive="profile" />

      {/* Main Container */}
      <div
        style={{
          flex: 1,
          height: "100vh",
          overflowY: "auto",
          padding: "30px 40px 40px 30px",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 5,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "680px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Profile Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "25px", flexWrap: "wrap", textAlign: "left" }}>
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user?.fullName || "user")}`}
              alt="Avatar"
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                border: "3px solid var(--accent-color)",
                background: "var(--bg-button)",
                objectFit: "cover"
              }}
            />
            
            <div style={{ flex: 1, minWidth: "200px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>
                  {user?.fullName}
                </h2>
                <button
                  onClick={() => {
                    setNameInput(user?.fullName || "");
                    setEmailInput(user?.email || "");
                    setIsEditModalOpen(true);
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--accent-color)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "4px"
                  }}
                  title="Edit Profile"
                >
                  <Edit3 size={18} />
                </button>
              </div>
              
              <p style={{ display: "flex", alignItems: "center", gap: "6px", margin: 0, color: "var(--text-secondary)", fontSize: "14px" }}>
                <Mail size={14} />
                {user?.email}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="glass-btn-secondary"
              style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "13px", borderColor: "#ef4444", color: "#ef4444" }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          {/* Quick Statistics Grid */}
          <div 
            style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr", 
              gap: "20px" 
            }}
          >
            <div 
              className="glass-card" 
              style={{ 
                padding: "20px", 
                textAlign: "center"
              }}
            >
              <span style={{ fontSize: "32px", fontWeight: "900", color: "var(--accent-color)" }}>
                {myTrips?.length || 0}
              </span>
              <p style={{ margin: "5px 0 0 0", fontSize: "14px", fontWeight: "600", color: "var(--text-secondary)" }}>
                Trips Created
              </p>
            </div>

            <div 
              className="glass-card" 
              style={{ 
                padding: "20px", 
                textAlign: "center"
              }}
            >
              <span style={{ fontSize: "32px", fontWeight: "900", color: "var(--accent-color)" }}>
                {favorites?.length || 0}
              </span>
              <p style={{ margin: "5px 0 0 0", fontSize: "14px", fontWeight: "600", color: "var(--text-secondary)" }}>
                Favorite Destinations
              </p>
            </div>
          </div>

          {/* Travel Preferences Section */}
          <div style={{ textAlign: "left" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "800", display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", marginBottom: "16px" }}>
              <Compass size={18} style={{ color: "var(--accent-color)" }} />
              Travel Preferences
            </h3>
            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {user?.travelPreferences && user.travelPreferences.length > 0 ? (
                user.travelPreferences.map((pref, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: "8px 16px",
                      background: "var(--bg-button)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "20px",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "var(--accent-color)"
                    }}
                  >
                    {pref}
                  </span>
                ))
              ) : (
                <div 
                  style={{ 
                    padding: "16px", 
                    background: "rgba(255,255,255,0.05)", 
                    borderRadius: "12px", 
                    width: "100%", 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "8px",
                    color: "var(--text-secondary)" 
                  }}
                >
                  <ShieldAlert size={16} />
                  <span>No preferences specified yet. Answer the <a href="/preferences" style={{ fontWeight: "700" }}>preferences questions</a> to customize.</span>
                </div>
              )}
            </div>
          </div>

          {/* Favorite Destinations List */}
          {favorites && favorites.length > 0 && (
            <div style={{ textAlign: "left" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "800", display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", marginBottom: "16px" }}>
                <Star size={18} style={{ color: "#f59e0b" }} />
                Favorite Destinations
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {favorites.map((fav, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "10px 16px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px"
                    }}
                  >
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent-color)" }} />
                    {fav.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px",
          }}
          onClick={() => setIsEditModalOpen(false)}
        >
          <div
            className="glass-panel"
            style={{
              width: "100%",
              maxWidth: "450px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--border-color)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", gap: "8px" }}>
                <Edit3 size={20} style={{ color: "var(--accent-color)" }} />
                Edit Profile
              </h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-primary)" }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              {/* Full Name */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600" }}>Full Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              {/* Email Address */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600" }}>Email Address</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "10px" }}>
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="glass-btn-secondary"
                  style={{ padding: "10px 18px", borderRadius: "10px", fontSize: "13px" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glass-btn"
                  style={{ padding: "10px 18px", borderRadius: "10px", fontSize: "13px" }}
                >
                  <Check size={16} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
