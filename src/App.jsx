import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Preferences from "./pages/Preferences";
import CreateTrip from "./pages/CreateTrip";

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Travel Planning */}
      <Route path="/preferences" element={<Preferences />} />
      <Route path="/create-trip" element={<CreateTrip />} />
    </Routes>
  );
}

export default App;