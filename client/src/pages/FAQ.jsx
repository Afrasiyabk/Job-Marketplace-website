import React from "react";

const faqs = [
  { q: "How do I apply for a job?", a: "Create an account, browse jobs, and click 'Apply Now'." },
  { q: "Is it free to use?", a: "Yes! Job seekers can use the platform completely free." },
  { q: "Can I edit my profile later?", a: "Yes, go to your dashboard to update details anytime." },
];

const FAQ = () => (
  <div className="min-h-screen bg-[#162039] text-gray-200 py-16 px-6">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-400 mb-6">Frequently Asked Questions</h1>
      <div className="space-y-6">
        {faqs.map((f, i) => (
          <div key={i} className="bg-[#1e2b4a] p-5 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-amber-400 mb-2">{f.q}</h3>
            <p className="text-gray-300">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default FAQ;
