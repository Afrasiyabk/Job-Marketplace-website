import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-amber-400 mb-6">About Us</h1>
        <p className="text-lg leading-relaxed">
          Welcome to <span className="text-amber-400 font-semibold">JobHub</span> — your trusted
          platform for connecting talented individuals with top companies.
          Our mission is to simplify hiring and empower job seekers with modern tools,
          AI-powered job recommendations, and transparent applications.
        </p>

        <p className="mt-4 text-lg leading-relaxed">
          We believe in technology that bridges opportunity and ambition.
          Whether you’re a growing business or a passionate professional,
          we’re here to make hiring smarter and faster.
        </p>
      </div>
    </div>
  );
};

export default About;
