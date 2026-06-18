import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    const savedUser =
      localStorage.getItem("roamly_current_user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  const login = async (
    email,
    password,
    rememberMe = false
  ) => {
    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        return {
          success: false,
          error:
            data.message ||
            "Login failed"
        };
      }

      localStorage.setItem(
        "token",
        data.token
      );

      const currentUser = {
        email
      };

      setUser(currentUser);

      localStorage.setItem(
        "roamly_current_user",
        JSON.stringify(currentUser)
      );

      if (rememberMe) {
        localStorage.setItem(
          "roamly_remembered_email",
          email
        );
      } else {
        localStorage.removeItem(
          "roamly_remembered_email"
        );
      }

      return {
        success: true
      };

    } catch (error) {

      return {
        success: false,
        error: error.message
      };

    }
  };

  const signup = async (
    fullName,
    email,
    password
  ) => {
    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            name: fullName,
            email,
            password
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        return {
          success: false,
          error:
            data.message ||
            "Signup failed"
        };
      }

      return {
        success: true
      };

    } catch (error) {

      return {
        success: false,
        error: error.message
      };

    }
  };

  const logout = () => {

    setUser(null);

    localStorage.removeItem(
      "roamly_current_user"
    );

    localStorage.removeItem(
      "token"
    );
  };

  const updateUserProfile = (
    updatedData
  ) => {

    if (!user) return;

    const updatedUser = {
      ...user,
      ...updatedData
    };

    setUser(updatedUser);

    localStorage.setItem(
      "roamly_current_user",
      JSON.stringify(updatedUser)
    );
  };

  const isAuthenticated =
    !!localStorage.getItem("token");

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        signup,
        logout,
        updateUserProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return context;
}