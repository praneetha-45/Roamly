import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("roamly_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password, rememberMe = false) => {
    const users = JSON.parse(localStorage.getItem("roamly_users") || "[]");
    const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      return { success: false, error: "not_found" };
    }

    if (foundUser.password !== password) {
      return { success: false, error: "wrong_password" };
    }

    setUser(foundUser);
    localStorage.setItem("roamly_current_user", JSON.stringify(foundUser));

    if (rememberMe) {
      localStorage.setItem("roamly_remembered_email", email);
    } else {
      localStorage.removeItem("roamly_remembered_email");
    }

    return { success: true };
  };

  const signup = (fullName, email, password) => {
    const users = JSON.parse(localStorage.getItem("roamly_users") || "[]");
    const userExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

    if (userExists) {
      return { success: false, error: "exists" };
    }

    const newUser = {
      fullName,
      email,
      password,
      preferences: null,
      tripsCount: 0,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(fullName)}`
    };

    users.push(newUser);
    localStorage.setItem("roamly_users", JSON.stringify(users));

    // Auto log in after signup
    setUser(newUser);
    localStorage.setItem("roamly_current_user", JSON.stringify(newUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("roamly_current_user");
  };

  const updateUserProfile = (updatedData) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem("roamly_current_user", JSON.stringify(updatedUser));

    // Update in users list
    const users = JSON.parse(localStorage.getItem("roamly_users") || "[]");
    const index = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedData };
      localStorage.setItem("roamly_users", JSON.stringify(users));
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        signup,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
