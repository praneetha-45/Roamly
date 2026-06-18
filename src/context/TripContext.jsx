import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const TripContext = createContext();

export function TripProvider({ children }) {
  const { user, updateUserProfile } = useAuth();
  
  // Storage keys scoped to user if logged in, otherwise default to guest
  const userPrefix = user ? `${user.email.toLowerCase()}_` : "guest_";

  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem(`${userPrefix}preferences`);
    return saved ? JSON.parse(saved) : [];
  });

  const [currentTrip, setCurrentTrip] = useState(() => {
    const saved = localStorage.getItem(`${userPrefix}current_trip`);
    return saved ? JSON.parse(saved) : null;
  });

  const [activeItinerary, setActiveItinerary] = useState(() => {
    const saved = localStorage.getItem(`${userPrefix}active_itinerary`);
    return saved ? JSON.parse(saved) : null;
  });

  const [myTrips, setMyTrips] = useState(() => {
    const saved = localStorage.getItem(`${userPrefix}my_trips`);
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(`${userPrefix}favorites`);
    return saved ? JSON.parse(saved) : [];
  });

  // Sync state with local storage on change
  useEffect(() => {
    localStorage.setItem(`${userPrefix}preferences`, JSON.stringify(preferences));
  }, [preferences, userPrefix]);

  useEffect(() => {
    localStorage.setItem(`${userPrefix}current_trip`, JSON.stringify(currentTrip));
  }, [currentTrip, userPrefix]);

  useEffect(() => {
    localStorage.setItem(`${userPrefix}active_itinerary`, JSON.stringify(activeItinerary));
  }, [activeItinerary, userPrefix]);

  useEffect(() => {
    localStorage.setItem(`${userPrefix}my_trips`, JSON.stringify(myTrips));
    // Also sync count in profile stats
    if (user) {
      updateUserProfile({ tripsCount: myTrips.length });
    }
  }, [myTrips, userPrefix]);

  useEffect(() => {
    localStorage.setItem(`${userPrefix}favorites`, JSON.stringify(favorites));
  }, [favorites, userPrefix]);

  // Load new states when user switches
  useEffect(() => {
    const loadUserData = () => {
      const pref = localStorage.getItem(`${userPrefix}preferences`);
      setPreferences(pref ? JSON.parse(pref) : []);

      const trip = localStorage.getItem(`${userPrefix}current_trip`);
      setCurrentTrip(trip ? JSON.parse(trip) : null);

      const itin = localStorage.getItem(`${userPrefix}active_itinerary`);
      setActiveItinerary(itin ? JSON.parse(itin) : null);

      const tripsList = localStorage.getItem(`${userPrefix}my_trips`);
      setMyTrips(tripsList ? JSON.parse(tripsList) : []);

      const favs = localStorage.getItem(`${userPrefix}favorites`);
      setFavorites(favs ? JSON.parse(favs) : []);
    };
    loadUserData();
  }, [userPrefix]);

  const savePreferences = (answers) => {
    setPreferences(answers);
    if (user) {
      updateUserProfile({ travelPreferences: answers });
    }
  };

  const saveTripInputs = (inputs) => {
    setCurrentTrip(inputs);
  };

  const saveActiveItinerary = (itinerary) => {
    setActiveItinerary(itinerary);
  };

  const addTripToHistory = (tripWithItinerary) => {
    setMyTrips((prev) => {
      // Check if trip already exists by some unique combination or id, else append
      const isDuplicate = prev.some((t) => t.id === tripWithItinerary.id);
      if (isDuplicate) return prev;
      return [tripWithItinerary, ...prev];
    });
  };

  const removeTripFromHistory = (tripId) => {
    setMyTrips((prev) => prev.filter((t) => t.id !== tripId));
  };

  const toggleFavorite = (dest) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.name.toLowerCase() === dest.name.toLowerCase());
      if (exists) {
        return prev.filter((f) => f.name.toLowerCase() !== dest.name.toLowerCase());
      } else {
        return [...prev, dest];
      }
    });
  };

  const isFavorite = (destName) => {
    return favorites.some((f) => f.name.toLowerCase() === destName.toLowerCase());
  };

  const clearCurrentTrip = () => {
    setCurrentTrip(null);
    setActiveItinerary(null);
  };

  return (
    <TripContext.Provider
      value={{
        preferences,
        currentTrip,
        activeItinerary,
        myTrips,
        favorites,
        savePreferences,
        saveTripInputs,
        saveActiveItinerary,
        addTripToHistory,
        removeTripFromHistory,
        toggleFavorite,
        isFavorite,
        clearCurrentTrip,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error("useTrip must be used within a TripProvider");
  }
  return context;
}
