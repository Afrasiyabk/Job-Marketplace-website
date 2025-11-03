import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/AxiosInstance.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("job_user")) || null;
    } catch {
      return null;
    }
  });
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();
  const [registerBox, setRegisterBox] = useState(false);

  // ✅ Persist user in localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("job_user", JSON.stringify(user));
      if (user.token) localStorage.setItem("token", user.token);
    } else {
      localStorage.removeItem("job_user");
      localStorage.removeItem("token");
    }
  }, [user]);

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });

      if (res?.data?.success) {
        setUser(res?.data?.user);
        toast.success("Login successful!");
        navigate("/");
      } else {
        toast.error(res?.data?.message || "Invalid credentials");
      }

      return res?.data;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
      return { success: false, message };
    }
  };

  // ✅ REGISTER
  const register = async (name, email, password, role) => {
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      if (res?.data?.success) {
        setUser(res?.data?.user);
        if (res?.data?.user?.role === "employer") {
        navigate("/create-company");  // 👈 go to company page
      } else {
        navigate("/");
      }
        toast.success("Account created successfully!");
      } else {
        toast.error(res?.data?.message || "Registration failed");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      toast.error(message);
      return { success: false, message };
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("job_user");
    localStorage.removeItem("token");
    toast.success("Logged out successfully!");
    navigate("/login");
  };

const searchJobs = async (searchTerm) => {
  try {
    const response = await api.get("/jobs/search-data", { params: searchTerm });
    if (response?.data?.success) {
      setSearchResults(response.data.jobs);
      toast.success("Search completed!");
    } else {
      toast.error(response?.data?.message);
    }
  } catch (error) {
    toast.error("Something went wrong while searching.");
  }
};

 
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        register,
        logout,
        registerBox,
        setRegisterBox,
        searchResults,
        setSearchResults,
        searchJobs,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
