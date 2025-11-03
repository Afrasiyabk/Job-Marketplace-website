import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../api/AxiosInstance";
import { useAuth } from "../Context/AuthContext";


const JobForm = ({onCancel}) => {
  const {fetchAllJobs} = useAuth();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    salary: "",
    description: "",
    skills: "",
    experienceLevel: ""
  });
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState([]);

useEffect(() => {
  const fetchCompanies = async () => {
    try {
      const response = await api.get("/company/", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response?.data?.success && Array.isArray(response.data.companies)) {
        setCompanies(response.data.companies);
      } else {
        toast.error("No companies found");
      }
    } catch (error) {
      console.error("Error fetching companies:", error);
      toast.error(error?.response?.data?.message);
    }
  };

  fetchCompanies();
}, []);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await api.post('/jobs/' , form ,{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        fetchAllJobs();
      }
      setLoading(false);
       setForm({
      title: "",
      company: "",
      location: "",
      salary: "",
      description: "",
      skills: "",
      experienceLevel: "",
      jobType: "",
    });
    } catch (error) {
      console.error("Error submitting job form:", error);
    }
  };

  return (
   <div className="bg-[#1C1F2A] p-6 rounded-xl shadow-lg border border-[#2C3448] max-w-3xl mx-auto w-full">
      <h2 className="text-xl mb-4 text-amber-400 font-semibold text-center sm:text-left">
        Create Job
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Job Title */}
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          required
        />

        {/* Company Select */}
        <select
          name="company"
          value={form.company}
          onChange={handleChange}
          required
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
        >
          <option value="">Select Company</option>
          {companies.map((company) => (
            <option key={company._id} value={company._id}>
              {company.name}
            </option>
          ))}
        </select>

        {/* Location + Job Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="location"
            required
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          />

          <select
            name="jobType"
            value={form.jobType}
            onChange={handleChange}
            className="p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
            required
          >
            <option value="" disabled>
              Select Job Type
            </option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        {/* Skills + Experience Level */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="skills"
            value={form.skills}
            required
            onChange={handleChange}
            placeholder="Skills"
            className="p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          />
          <select
            name="experienceLevel"
            value={form.experienceLevel}
            onChange={handleChange}
            required
            className="p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          >
            <option value="" disabled>
              Select Experience Level
            </option>
            <option value="Entry">Entry</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
            <option value="Executive">Executive</option>
          </select>
        </div>

        {/* Salary */}
        <input
          name="salary"
          value={form.salary}
          onChange={handleChange}
          required
          placeholder="Salary Range"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
        />

        {/* Description */}
        <textarea
          name="description"
          required
          value={form.description}
          onChange={handleChange}
          placeholder="Job Description"
          rows="4"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600 resize-none"
        ></textarea>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-500 rounded-lg hover:bg-gray-700 transition-all w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-amber-400 text-black rounded-lg font-semibold hover:bg-amber-500 transition-all w-full sm:w-auto"
          >
            {loading ? "Loading..." : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobForm;

