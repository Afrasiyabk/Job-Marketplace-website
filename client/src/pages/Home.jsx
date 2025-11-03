import React, { useState } from "react";
import { Search, MapPin, Briefcase } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState({
    title: "",
    location: "",
    jobType: "full-time",
  });

  const navigate = useNavigate();
  const { searchJobs } = useAuth();

  const onChangeHandler = (e) => {
    setSearchTerm({
      ...searchTerm,
      [e.target.name]: e.target.value,
    });
  };

  const searchSubmit = (e) => {
    e.preventDefault();

    // build query string
    const queryParams = new URLSearchParams({
      title: searchTerm.title,
      location: searchTerm.location,
      jobType: searchTerm.jobType,
    }).toString();

    // navigate to SearchResults page
    navigate(`/search-results?${queryParams}`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-amber-400 text-center mt-6">
        Welcome to <span className="text-white">JobHunt</span> — Find Your Dream Job!
      </h1>
      <p className="mt-3 text-center text-gray-300">
        Search thousands of job listings from top companies worldwide.
      </p>

      {/* 🌟 Search Bar */}
      <form
        onSubmit={searchSubmit}
        className="max-w-5xl mx-auto mt-10 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 
                   flex flex-col md:flex-row items-center gap-3 p-5 transition-all hover:shadow-amber-500/20"
      >
        {/* Job Title Input */}
        <div className="relative w-full md:w-1/3">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            name="title"
            required
            value={searchTerm.title}
            onChange={onChangeHandler}
            placeholder="Job title e.g. Software Engineer"
            className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#162039] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Location Input */}
        <div className="relative w-full md:w-1/3">
          <MapPin
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            name="location"
            required
            value={searchTerm.location}
            onChange={onChangeHandler}
            placeholder="Location e.g. Karachi, Remote"
            className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#162039] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Job Type Dropdown */}
        <div className="relative w-full md:w-1/4">
          <Briefcase
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            name="jobType"
            required
            onChange={onChangeHandler}
            value={searchTerm.jobType}
            className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#162039] text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full md:w-auto px-7 py-3 font-semibold text-white rounded-lg bg-amber-500 shadow-md
          transition-all transform hover:-translate-y-1"
        >
          Search
        </button>
      </form>

      {/* === Rest of your Home page content === */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5 mt-10">
        <h2 className="text-2xl font-bold text-amber-400 col-span-full text-center mb-4">
          Popular Job Categories
        </h2>
        {[
          "Engineering",
          "Design",
          "Marketing",
          "Sales",
          "Customer Support",
          "Human Resources",
          "Finance",
          "Operations",
        ].map((category, index) => (
          <div
            key={index}
            className="bg-[#1F2A44] p-5 rounded-lg hover:shadow-lg transition-all cursor-pointer text-center"
          >
            <h3 className="text-xl font-semibold text-amber-400 mb-2">
              {category}
            </h3>
            <p className="text-gray-300">Explore {category} jobs</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="bg-[#162039] m-5 p-5 rounded-lg text-center">
        <h2 className="text-2xl font-bold text-amber-400 mb-4">
          Stats Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <h3 className="text-xl font-semibold text-amber-400">10,000+</h3>
            <p className="text-gray-300">Jobs Posted</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-amber-400">5,000+</h3>
            <p className="text-gray-300">Companies</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-amber-400">50,000+</h3>
            <p className="text-gray-300">Active Users</p>
          </div>
        </div>
      </div>

      {/* Call-to-Action */}
      <div className="flex items-center justify-center mt-10 mb-5">
        <Link to="/jobs">
          <button className="px-10 py-3 flex items-center justify-center bg-amber-500 text-white font-semibold rounded-lg shadow-md transition-all hover:-translate-y-1">
            Find Job Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
