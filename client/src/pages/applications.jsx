import React, { useEffect, useState } from "react";
import api from "../api/AxiosInstance";
import { 
  Briefcase, 
  Clock, 
  MapPin, 
  FileText, 
  Loader2, 
  Building2, 
  Eye,
  X,
  DollarSign,
  User,
  Calendar,
  BookOpen
} from "lucide-react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobDetails, setJobDetails] = useState(null);
  const [jobLoading, setJobLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/my');
      if (response.data.success) {
        setApplications(response.data.data || []);
      }
    } catch (error) {
      console.error("Error loading applications:", error);
      toast.error("Failed to load applications");
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobDetails = async (jobId) => {
    if (!jobId) return;
    
    setJobLoading(true);
    try {
      const response = await api.get(`/jobs/${jobId}`);
      if (response.data.success) {
        setJobDetails(response.data.job);
        setSelectedJob(jobId);
      }
    } catch (error) {
      console.error("Error loading job details:", error);
      toast.error("Failed to load job details");
    } finally {
      setJobLoading(false);
    }
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    setJobDetails(null);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-500/20 text-green-300 border-green-500";
      case "rejected":
        return "bg-red-500/20 text-red-300 border-red-500";
      case "reviewed":
        return "bg-blue-500/20 text-blue-300 border-blue-500";
      default:
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "accepted":
        return "Accepted 🎉";
      case "rejected":
        return "Rejected";
      case "reviewed":
        return "Under Review";
      default:
        return "Pending";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <Loader2 size={50} className="text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Applications
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Track your job applications and their status
          </p>
          <div className="mt-4 bg-white dark:bg-gray-800 rounded-lg p-4 inline-block">
            <p className="text-gray-700 dark:text-gray-300">
              Total Applications: <span className="font-bold text-blue-600">{applications.length}</span>
            </p>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="text-center py-12">
            <Briefcase className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Applications Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You haven't applied to any jobs yet. Start exploring opportunities!
            </p>
            <Link
              to="/jobs"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {app.job?.title || "Untitled Job"}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-1">
                      <Building2 size={16} className="text-blue-500" />
                      <span className="font-medium">{app?.job?.company?.name || "Unknown Company"}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                    {getStatusText(app.status)}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <MapPin size={14} />
                    <span>{app.job?.location || "Location not specified"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Briefcase size={14} />
                    <span>{app.job?.jobType || "Full-time"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Clock size={14} />
                    <span>Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {app.coverLetter && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                      <strong>Cover Letter:</strong> {app.coverLetter}
                    </p>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-600">
                  <a
                    href={app.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                  >
                    <FileText size={16} />
                    <span className="text-sm font-medium">View Resume</span>
                  </a>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => fetchJobDetails(app.job?._id)}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      <Eye size={14} />
                      View Job
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Job Details Modal */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 rounded-t-xl flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Job Details
                </h2>
                <button
                  onClick={closeJobModal}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6">
                {jobLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <Loader2 size={40} className="text-blue-600 animate-spin" />
                  </div>
                ) : jobDetails ? (
                  <div className="space-y-6">
                    {/* Job Header */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6">
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {jobDetails.title}
                      </h1>
                      <div className="flex items-center gap-2 text-xl text-gray-600 dark:text-gray-300 mb-4">
                        <Building2 size={20} className="text-blue-500" />
                        <span className="font-semibold">{jobDetails.company?.name || "Unknown Company"}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <MapPin size={18} className="text-green-500" />
                          <div>
                            <p className="text-sm font-medium">Location</p>
                            <p className="font-semibold">{jobDetails.location || "Not specified"}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <Briefcase size={18} className="text-purple-500" />
                          <div>
                            <p className="text-sm font-medium">Job Type</p>
                            <p className="font-semibold">{jobDetails.jobType || "Full-time"}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <User size={18} className="text-orange-500" />
                          <div>
                            <p className="text-sm font-medium">Experience</p>
                            <p className="font-semibold">{jobDetails.experienceLevel || "Any level"}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <DollarSign size={18} className="text-green-500" />
                          <div>
                            <p className="text-sm font-medium">Salary</p>
                            <p className="font-semibold">{jobDetails.salary || "Negotiable"}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Job Description */}
                    <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen size={20} className="text-blue-500" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Job Description</h3>
                      </div>
                      <div className="prose dark:prose-invert max-w-none">
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                          {jobDetails.description || "No description provided."}
                        </p>
                      </div>
                    </div>

                    {/* Skills Required */}
                    {jobDetails.skills && jobDetails.skills.length > 0 && (
                      <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Skills Required</h3>
                        <div className="flex flex-wrap gap-2">
                          {jobDetails.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Job Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Job Information</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-600">
                            <span className="text-gray-600 dark:text-gray-300">Posted By</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {jobDetails.postedBy?.name || "Unknown"}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-600">
                            <span className="text-gray-600 dark:text-gray-300">Posted Date</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {new Date(jobDetails.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600 dark:text-gray-300">Contact Email</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {jobDetails.postedBy?.email || "Not provided"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Application Status</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-600">
                            <span className="text-gray-600 dark:text-gray-300">Your Status</span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                              applications.find(app => app.job?._id === selectedJob)?.status || 'pending'
                            )}`}>
                              {getStatusText(applications.find(app => app.job?._id === selectedJob)?.status || 'pending')}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-600">
                            <span className="text-gray-600 dark:text-gray-300">Applied On</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {new Date(applications.find(app => app.job?._id === selectedJob)?.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600 dark:text-gray-300">Last Updated</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {new Date(applications.find(app => app.job?._id === selectedJob)?.updatedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-600">
                      <button
                        onClick={closeJobModal}
                        className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors duration-200"
                      >
                        Close
                      </button>
                      <Link
                        to={`/jobs/${jobDetails._id}`}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
                      >
                        View Full Job Page
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      Job Not Found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      The job details could not be loaded.
                    </p>
                    <button
                      onClick={closeJobModal}
                      className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;