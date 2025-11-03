import React from "react";

const Privacy = () => (
  <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-400 mb-6">Privacy Policy</h1>
      <p className="mb-4">
        We value your privacy and are committed to protecting your personal information.
        This Privacy Policy explains how we collect, use, and protect your data.
      </p>
      <ul className="list-disc ml-6 space-y-3 text-gray-300">
        <li>We collect user data only for job-related services.</li>
        <li>We never sell your personal information to third parties.</li>
        <li>Cookies are used to improve user experience and analytics.</li>
      </ul>
      <p className="mt-6">
        By using our website, you consent to the collection and use of your data as described here.
      </p>
    </div>
  </div>
);

export default Privacy;
