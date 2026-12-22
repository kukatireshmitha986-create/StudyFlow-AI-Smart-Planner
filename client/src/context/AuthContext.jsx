
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

const getInitialUser = () => {
  try {
    const token = localStorage.getItem("studyflow_token");
    const savedUser = localStorage.getItem("studyflow_user");

    if (!token || !savedUser) {
      return null;
    }

    return JSON.parse(savedUser);
  } catch (error) {
    console.error("Unable to restore the saved session:", error);

    localStorage.removeItem("studyflow_token");
    localStorage.removeItem("studyflow_user");

    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);
  const [loading] = useState(false);

  const saveAuthentication = (token, authenticatedUser) => {
    if (!token || !authenticatedUser) {
      throw new Error("Invalid authentication response from server.");
    }

    localStorage.setItem("studyflow_token", token);
    localStorage.setItem(
      "studyflow_user",
      JSON.stringify(authenticatedUser)
    );

    setUser(authenticatedUser);
  };

  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token, user: loggedInUser } = response.data;

    saveAuthentication(token, loggedInUser);

    return response.data;
  };

  const register = async (name, email, password) => {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    const { token, user: registeredUser } = response.data;

    saveAuthentication(token, registeredUser);

    return response.data;
  };

  const updateProfile = async (name) => {
    if (!user) {
      throw new Error("You must be logged in to update your profile.");
    }

    const response = await api.put("/auth/profile", { name });

    const updatedUser = {
      ...user,
      ...response.data.user,
    };

    localStorage.setItem(
      "studyflow_user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("studyflow_token");
    localStorage.removeItem("studyflow_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
