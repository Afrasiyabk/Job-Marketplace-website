import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/AxiosInstance";

const JobCard = () => {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    salary: "",
    description: "",
    skills: "",
    experienceLevel: "",
  });
  const [job, setjob] = useState([]);
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await api.get("/company", {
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

  useEffect(() => {
    const fetchJobData = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);
        if (response?.data?.success) {
          setjob(response?.data?.job);
          setForm({
            title: response?.data?.job.title,
            company: response?.data?.job.company.name,
            location: response?.data?.job.location,
            salary: response?.data?.job.salary,
            description: response?.data?.job.description,
            skills: response?.data?.job.skills,
            experienceLevel: response?.data?.job.experienceLevel,
            jobType: response?.data?.job.jobType,
          });
        }
      } catch (error) {
        toast.error(error?.response?.data?.message);
      }
    };
    fetchJobData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await api.put(`/jobs/${id}`, form);
       if (response?.data?.success) {
        navigate('/employer')
        toast.success(response?.data?.message)
      }
      setLoading(false);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="bg-[#1C1F2A] p-6 rounded-xl shadow-lg border border-[#2C3448]">
      <h2 className="text-xl mb-4 text-amber-400 font-semibold">Edit Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          required
        />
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

        <div className="grid grid-cols-2 gap-4">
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
        <div className="grid grid-cols-2 gap-4">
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
        <input
          name="salary"
          value={form.salary}
          onChange={handleChange}
          required
          placeholder="Salary Range"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
        />
        <textarea
          name="description"
          required
          value={form.description}
          onChange={handleChange}
          placeholder="Job Description"
          rows="4"
          className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
        ></textarea>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={()=>{navigate('/employer')}}
            className="px-4 py-2 border border-gray-500 rounded-lg hover:bg-gray-700 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-amber-400 text-black rounded-lg font-semibold hover:bg-amber-500 transition-all"
          >
            {loading ? "Loading..." : "Save Job"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobCard;
