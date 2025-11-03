import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../client/src/api/AxiosInstance";
import { toast } from "react-toastify";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/admin-login", { email, password });
      if (res.data.success) {
        toast.success("Welcome, Admin!");
        localStorage.setItem("isAdmin", "true");
        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error("Invalid admin credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
      <form
        onSubmit={handleLogin}
        className="bg-[#1C1F2A] p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-2xl text-amber-400 font-semibold mb-6 text-center">
          Admin Login
        </h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Admin Email"
          className="w-full mb-4 p-3 bg-[#121A28] text-white rounded-md border border-gray-600 outline-none"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin Password"
          className="w-full mb-6 p-3 bg-[#121A28] text-white rounded-md border border-gray-600 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-amber-400 text-black py-3 rounded-md font-semibold hover:bg-amber-500"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
