import React, { useEffect, useState } from "react";
import api from "../api/AxiosInstance";
import { 
  Briefcase, 
  Clock, 
  MapPin, 
  FileText, 
  Loader2, 
  Building2, 
  Filter,
  Search
} from "lucide-react";
import { toast } from "react-hot-toast";

const EmployerApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/employer-application');
      if (response.data.success) {
        setApplications(response.data.data || []);
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
      toast.error(error.response?.data?.message || "Failed to load applications");
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateApplicationStatus = async (applicationId, newStatus) => {
    try {
      const response = await api.put(`/applications/application-update/${applicationId}`, {
        status: newStatus
      });

      if (response.data.success) {
        toast.success(`Application marked as ${newStatus}`);
        setApplications(prev => prev.map(app => 
          app._id === applicationId 
            ? { ...app, status: newStatus }
            : app
        ));
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error(error.response?.data?.message || "Failed to update application status");
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesFilter = filter === "all" || app.status === filter;
    const matchesSearch = app.job?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicant?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700";
      case "reviewed":
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700";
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
            Job Applications
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Manage applications for your job postings
          </p>
          <div className="mt-4 bg-white dark:bg-gray-800 rounded-lg p-4 inline-block">
            <p className="text-gray-700 dark:text-gray-300">
              Total Applications: <span className="font-bold text-blue-600">{applications.length}</span>
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter size={20} className="text-gray-500" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Applications</option>
                  <option value="pending">Pending</option>
                  <option value="reviewed">Under Review</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by job title or applicant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
          </div>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Briefcase className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Applications Found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {applications.length === 0 
                ? "No one has applied to your jobs yet." 
                : "No applications match your current filters."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredApplications.map((app) => (
              <div
                key={app._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {app.job?.title || "Untitled Job"}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-1">
                      <Building2 size={16} className="text-blue-500" />
                      <span className="font-medium">
                        {app.job?.company?.name ?? app.job?.companyName ?? "Unknown Company"}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                </div>

                {/* Applicant Info */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Applicant</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Name:</strong> {app.applicant?.name || "N/A"}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Email:</strong> {app.applicant?.email || "N/A"}
                  </p>
                  {app.applicant?.phone && (
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Phone:</strong> {app.applicant.phone}
                    </p>
                  )}
                </div>

                {/* ✅ Cover Letter with Show More/Less */}
                {app.coverLetter && <CoverLetter text={app.coverLetter} />}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex gap-2">
                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      <FileText size={16} />
                      View Resume
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <select
                      value={app.status}
                      onChange={(e) => updateApplicationStatus(app._id, e.target.value)}
                      className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Under Review</option>
                      <option value="accepted">Accept</option>
                      <option value="rejected">Reject</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ✅ Reusable CoverLetter Component
const CoverLetter = ({ text }) => {
  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const textRef = React.useRef(null);

  useEffect(() => {
    if (textRef.current && textRef.current.scrollHeight > 100) {
      setIsLong(true);
    }
  }, []);

  return (
    <div className="mb-4 p-2 border border-gray-700 rounded-lg">
      <div
        ref={textRef}
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? "max-h-[500px]" : "max-h-[100px]"
        }`}
      >
        <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
          <strong>Cover Letter:</strong> {text}
        </p>
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-blue-500 text-sm font-semibold hover:underline"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

export default EmployerApplications;
