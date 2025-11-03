import { Link, useAsyncError } from "react-router-dom";
import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useAuth } from "../Context/AuthContext";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name , setName] = useState('');
  const [email , setEmail] = useState('');
  const [password , setPassword] = useState('');
  const [role , setRole] = useState('');
  const {register} = useAuth();


  const handleSubmit = (e)=> {
    e.preventDefault();
    register(name,email,password,role)
  }


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#0b1220]/80 backdrop-blur-md z-50">
      {/* Register Card */}
      <div className="relative w-[90%] sm:w-[70%] md:w-[50%] lg:w-[35%] bg-gradient-to-br from-[#1b253f] to-[#11182c] rounded-2xl p-8 shadow-2xl border border-[#2a3553] text-white animate-fadeIn">

        {/* Close Button */}
        <Link to="/" className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all duration-300">
          <X className="w-6 h-6 hover:rotate-180 transition-transform duration-300" />
        </Link>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-amber-400 mb-6 tracking-wide">
          Create Your Account
        </h1>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={name}
              required
              onChange={(e)=>{setName(e.target.value)}}
              placeholder="Enter your name"
              className="w-full p-3 rounded-md bg-[#0f1525] border border-[#2a3553] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder-gray-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={email}
              required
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
              required
              onChange={(e)=>{setPassword(e.target.value)}}
              placeholder="Enter your password"
              className="w-full p-3 rounded-md bg-[#0f1525] border border-[#2a3553] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder-gray-500 transition"
            />
             <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 items-center top-11 text-gray-400 hover:text-amber-400 transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Register As</label>
            <select
              name="role"
              required
              onChange={(e)=>{setRole(e.target.value)}}
              className="w-full p-3 rounded-md bg-[#0f1525] border border-[#2a3553] focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-gray-300 transition"
            >
              <option value="" disabled selected className="bg-[#0f1525]">Select Role</option>
              <option value="seeker" className="bg-[#0f1525]">Seeker</option>
              <option value="employer" className="bg-[#0f1525]">Employer</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold p-3 rounded-md shadow-md transition-all duration-300 hover:scale-[1.02]"
          >
            Register
          </button>
        </form>

        {/* Login Redirect */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-amber-400 hover:underline hover:text-amber-300 transition"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
