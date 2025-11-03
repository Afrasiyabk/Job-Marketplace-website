// src/pages/SearchResults.jsx
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import JobCard from "../components/JobCard";
import axios from "axios";

const SearchResults = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const title = queryParams.get("title") || "";
  const locationQuery = queryParams.get("location") || "";
  const jobType = queryParams.get("jobType") || "";

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);

        const response = await axios.get("http://localhost:3000/api/jobs/search-data", {
          params: {
            title,
            location: locationQuery,
            jobType,
          },
        });

        if (response.data.success) {
          setJobs(response.data.jobs);
        } else {
          setJobs([]);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [title, locationQuery, jobType]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-8">
      <h2 className="text-2xl font-semibold mb-6">
        Search Results for:{" "}
        <span className="text-amber-400">{title || "All Jobs"}</span>
      </h2>

      {loading ? (
        <p className="text-gray-400">Loading jobs...</p>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No jobs found for "{title}".</p>
      )}
    </div>
  );
};

export default SearchResults;
