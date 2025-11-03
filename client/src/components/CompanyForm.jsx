import React, { useState } from "react";
import api from "../api/AxiosInstance";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const CompanyForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/company/", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (res?.data?.success) {
        toast.success("Company created successfully!");
        onSuccess && onSuccess(res.data.data);
      } else {
        toast.error(res?.data?.message || "Failed to create company");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#0b1220]/80 backdrop-blur-md z-50">
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#0F172A] text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1C1F2A] w-full max-w-md p-8 rounded-2xl shadow-lg border border-[#2C3448]"
      >
        <h2 className="text-2xl font-semibold text-amber-400 mb-6 text-center">
          Create Your Company
        </h2>

        <div className="space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Company Name *"
            className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
            required
          />
          <input
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="Website (optional)"
            className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          />
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Company Description"
            rows="3"
            className="w-full p-3 bg-[#121A28] text-white rounded-md outline-none border border-gray-600"
          />
          
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-amber-400 hover:bg-amber-500 text-black font-semibold py-2 rounded-lg transition-all"
        >
          {loading ? "Creating..." : "Create Company"}
        </button>
      </form>
          <Link to={'/'} className="w-full" >
        <button className="w-full mt-6 bg-red-400 text-black  font-semibold rounded-lg py-2">
          Skip Now
        </button>
          </Link>
    </div>
    </div>
  );
};

export default CompanyForm;
