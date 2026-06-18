import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { TripProvider } from "./context/TripContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <TripProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </TripProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);