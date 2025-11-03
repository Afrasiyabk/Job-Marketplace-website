import React from "react";

const Support = () => (
  <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6 text-center">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-400 mb-6">Support</h1>
      <p className="text-lg mb-4">
        Need help with your account or facing technical issues?
      </p>
      <p className="text-gray-300 mb-8">
        Our support team is available 24/7. You can reach us via email or live chat.
      </p>

      <a
        href="mailto:support@jobhub.com"
        className="bg-gradient-to-r from-orange-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-500 hover:to-purple-500 transition-all"
      >
        Contact Support
      </a>
    </div>
  </div>
);

export default Support;
