import React, { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! We’ll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-amber-400 mb-6">Contact Us</h1>
        <p className="mb-6">
          Have questions, feedback, or business inquiries? Send us a message!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left bg-[#1e2b4a] p-6 rounded-xl">
          <div>
            <label className="block mb-2 text-gray-300">Your Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-[#2a3b5f] text-gray-100 p-2 rounded-md outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-[#2a3b5f] text-gray-100 p-2 rounded-md outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              className="w-full bg-[#2a3b5f] text-gray-100 p-2 rounded-md outline-none resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-orange-600 to-purple-600 hover:from-orange-500 hover:to-purple-500 text-white font-semibold px-6 py-2 rounded-lg transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
