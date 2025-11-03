import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../client/src/api/AxiosInstance";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalEmployers: 0, totalJobs: 0 });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) navigate("/admin-login");
    else {
      fetchStats();
      fetchJobs();
    }
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const res = await api.get("/admin/stats");
      if (res.data.success) setStats(res.data.data);
    } catch {
      toast.error("Failed to load stats");
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs/admin/jobs");
      if (res.data.success) setJobs(res.data.jobs);
    } catch {
      toast.error("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const res = await api.delete(`/jobs/admin/job/${id}`);
      if (res.data.success) {
        toast.success("Job deleted");
        setJobs(jobs.filter((job) => job._id !== id));
      }
    } catch {
      toast.error("Failed to delete job");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/");
    toast.info("Admin logged out");
  };

  return (
    <div className="w-full min-h-screen bg-[#0F172A] text-white p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-amber-400">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#1F2A44] p-6 rounded-xl text-center shadow-lg">
          <h3 className="text-lg text-gray-400">Total Users</h3>
          <p className="text-3xl font-bold text-amber-400 mt-2">{stats.totalUsers}</p>
        </div>
        <div className="bg-[#1F2A44] p-6 rounded-xl text-center shadow-lg">
          <h3 className="text-lg text-gray-400">Total Employers</h3>
          <p className="text-3xl font-bold text-amber-400 mt-2">{stats.totalEmployers}</p>
        </div>
        <div className="bg-[#1F2A44] p-6 rounded-xl text-center shadow-lg">
          <h3 className="text-lg text-gray-400">Total Jobs</h3>
          <p className="text-3xl font-bold text-amber-400 mt-2">{stats.totalJobs}</p>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-[#1F2A44] p-6 rounded-xl shadow-lg overflow-x-auto">
        <h2 className="text-2xl font-semibold text-amber-400 mb-4">All Jobs</h2>
        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-amber-400">
                <th className="p-3">Title</th>
                <th className="p-3">Company</th>
                <th className="p-3">Location</th>
                <th className="p-3">Type</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id} className="border-b border-gray-700 hover:bg-[#162039]">
                  <td className="p-3">{job.title}</td>
                  <td className="p-3">{job.company}</td>
                  <td className="p-3">{job.location}</td>
                  <td className="p-3">{job.jobType}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-400">No jobs found.</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
