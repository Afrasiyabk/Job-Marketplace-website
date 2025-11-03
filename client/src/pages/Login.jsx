import React from "react";
import { Link } from "react-router-dom";
import { X, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

   const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const {login} = useAuth();
  
  
    const handleSubmit = (e)=> {
      e.preventDefault();
      login(email,password)
    }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#0b1220]/80 backdrop-blur-md z-50">
      {/* Login Card */}
      <div className="relative w-[90%] sm:w-[70%] md:w-[50%] lg:w-[35%] bg-gradient-to-br from-[#1b253f] to-[#11182c] rounded-2xl p-8 shadow-2xl border border-[#2a3553] text-white animate-fadeIn">

        {/* Close Button */}
        <Link to="/" className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all duration-300">
          <X className="w-6 h-6 hover:rotate-180 transition-transform duration-300" />
        </Link>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-amber-400 mb-6 tracking-wide">
          Welcome Back
        </h1>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e)=>{setEmail(e.target.value)}}
              placeholder="Enter your email"
              className="w-full p-3 rounded-md bg-[#0f1525] border border-[#2a3553] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder-gray-500 transition"
            />
          </div>

          <div className="relative">
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={(e)=>{setPassword(e.target.value)}}
              placeholder="Enter your password"
              className="w-full p-3 rounded-md bg-[#0f1525] border border-[#2a3553] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder-gray-500 transition pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-400 hover:text-amber-400 transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-400">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-amber-400" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="hover:text-amber-400 transition">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold p-3 rounded-md shadow-md transition-all duration-300 hover:scale-[1.02]"
          >
            Login
          </button>
        </form>

        {/* Register Redirect */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-amber-400 hover:underline hover:text-amber-300 transition"
          >
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
