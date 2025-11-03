import React from "react";

const Terms = () => (
  <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-400 mb-6">Terms of Service</h1>
      <p className="mb-4">
        By using our website, you agree to comply with and be bound by the following terms.
        Please review them carefully before using the platform.
      </p>
      <ul className="list-disc ml-6 space-y-3 text-gray-300">
        <li>Users must provide accurate and truthful information during registration.</li>
        <li>Job postings must not contain misleading or inappropriate content.</li>
        <li>We reserve the right to suspend accounts violating our policies.</li>
      </ul>
      <p className="mt-6">
        For questions about these Terms, please contact our support team.
      </p>
    </div>
  </div>
);

export default Terms;
