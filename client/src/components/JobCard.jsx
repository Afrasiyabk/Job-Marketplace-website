import React, { useState } from "react";
import { Briefcase, MapPin, Clock, DollarSign, Building2 } from "lucide-react";
import ApplyJobModal from "./ApplyJobModal";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import {toast} from "react-toastify";

const JobCard = ({ job }) => {
  const [showApplyModal, setShowApplyModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate()

  const handleApplyClick = () => {
    if (!user) {
      toast.error("Please login to apply for jobs");
      navigate('/login')
      return;
    }
    setShowApplyModal(true);
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {job?.title}
            </h3>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-3">
              <Building2 size={18} className="text-blue-500" />
              <span className="font-medium">{job?.company?.name || "Unknown Company"}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-green-500" />
            <span className="text-gray-600 dark:text-gray-300">
              <strong>Location:</strong> {job?.location || "Not specified"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} className="text-purple-500" />
            <span className="text-gray-600 dark:text-gray-300">
              <strong>Type:</strong> {job?.jobType || "Full Time"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Briefcase size={16} className="text-orange-500" />
            <span className="text-gray-600 dark:text-gray-300">
              <strong>Experience:</strong> {job?.experienceLevel || "Any"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <DollarSign size={16} className="text-green-500" />
            <span className="text-gray-600 dark:text-gray-300">
              <strong>Salary:</strong> {job?.salary || "Negotiable"}
            </span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-6">
          {job?.description || "No job description provided."}
        </p>

        <div className="flex justify-between items-center">
          <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium">
            {job?.experienceLevel || "Any Level"}
          </span>
          <button
          onClick={handleApplyClick}
          className="bg-blue-900 hover:to-blue-950 text-white font-medium py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
          
           Apply Now
          </button>
        </div>
      </div>

      {showApplyModal && (
        <ApplyJobModal 
          job={job} 
          onClose={() => setShowApplyModal(false)} 
        />
      )}
    </>
  );
};

export default JobCard;