import React, { useState, useEffect } from "react";
import JobForm from "../components/JobForm";
import { toast } from "react-toastify";
import api from "../api/AxiosInstance";
import DynamicCard from "../components/nurui/dynamic-card";
import { useAuth } from "../Context/AuthContext";

const EmployerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [showForm, setShowForm] = useState(false);

 

  const fetchJobs = async () => {
    try {
      const response = await api.get("/jobs/employer", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (response?.data?.success) {
        setJobs(response?.data?.data);
      }
    } catch (error) {
      toast.error("Failed to fetch jobs.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleAddJob = async (
    title,
    description,
    company,
    skills,
    experienceLevel,
    salary,
    jobType,
    location
  ) => {
    try {
      const response = await api.post(
        "/jobs/",
        {
          title,
          description,
          jobType,
          experienceLevel,
          location,
          skills,
          salary,
          company,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response?.data?.success) {
        toast.success("Job posted successfully!");
        setShowForm(false);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    fetchJobs();
  };

  
  const handleDeleteJob = async (id) => {
    try {
      const response = await api.delete(`/jobs/${id}`);
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        fetchJobs();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-semibold text-amber-400">
            Employer Dashboard
          </h1>
          <button
            onClick={() => {
              setEditingJob(null);
              setShowForm(true);
            }}
            className="bg-amber-400 px-4 py-2 rounded-lg text-black font-medium hover:bg-amber-500 transition-all"
          >
            + Post Job
          </button>
        </div>

        {/* Job Form */}
        {showForm && (
          <JobForm
            onSubmit={handleAddJob}
            onCancel={() => setShowForm(false)}
            editingJob={editingJob}
          />
        )}

        {/* Job List */}
        {/* Job Cards - Nurui Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs?.length > 0 ? (
            jobs.map((job) => <DynamicCard key={job._id} job={job} onDelete={handleDeleteJob} />)
          ) : (
            <p className="text-gray-400 col-span-full text-center py-10">
              No jobs posted yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
