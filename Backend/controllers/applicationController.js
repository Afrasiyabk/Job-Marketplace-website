import Application from "../models/Application.js";
import { v2 as cloudinary } from 'cloudinary';
import Job from '../models/Job.js'

// Direct configuration - REPLACE WITH YOUR ACTUAL CREDENTIALS
cloudinary.config({
  cloud_name: "daup4dsyd",           // ← Replace with your cloud name
  api_key: "722928634483162",        // ← Your API key
  api_secret: "OwVNXIyfvkD7L5Pcs6p1QFrWOgo" // ← Replace with your API secret
});

export const applyToJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    if (!jobId) {
      return res.status(400).json({ message: "Job ID is required" });
    }

    // Convert buffer to base64 for simpler upload
    const fileBase64 = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

    // Upload to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(fileBase64, {
      resource_type: "auto",
      folder: "job-portal/resumes",
      public_id: `resume_${Date.now()}`,
      overwrite: true
    });

    // Save to database
    const newApp = new Application({
      job: jobId,
      applicant: req.user._id,
      resumeUrl: uploadResult.secure_url,
      coverLetter: coverLetter || "",
    });

    const savedApp = await newApp.save();
    await savedApp.populate('job');

    res.status(201).json({ 
      success: true, 
      data: savedApp, 
      message: "Applied successfully" 
    });

  } catch (error) {
    console.error("Application error:", error);
    res.status(500).json({
      message: "Error applying for job",
      error: error.message,
    });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate("job")
      .populate("applicant", "name email");
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching applications",
      error: error.message,
    });
  }
};


// Get all applications for employer's jobs
export const getEmployerJobApplications = async (req, res) => {
  try {
    // Find all jobs posted by this employer
    const employerJobs = await Job.find({ postedBy: req.user._id });
    const jobIds = employerJobs.map(job => job._id);

    // Find applications for these jobs
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate("job", "title company location jobType")
      .populate("applicant", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: applications,
      total: applications.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching applications",
      error: error.message
    });
  }
};

// Update application status
// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    console.log("Updating application:", { id, status, user: req.user._id });

    // Validate status
    const validStatuses = ["pending", "reviewed", "accepted", "rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be: pending, reviewed, accepted, or rejected"
      });
    }

    // Find application and check if employer owns the job
    const application = await Application.findById(id).populate({
      path: "job",
      select: "postedBy"
    });
    
    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    console.log("Application found:", {
      applicationJobPostedBy: application.job.postedBy.toString(),
      currentUser: req.user._id.toString()
    });

    // Check if the current user is the job poster
    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this application"
      });
    }

    // Update status - FIXED: Removed the incorrect save() call
    const updatedApplication = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("applicant", "name email");

    console.log("Status updated successfully:", updatedApplication);

    res.status(200).json({
      success: true,
      message: `Application ${status} successfully`,
      data: updatedApplication
    });
  } catch (error) {
    console.error("Error in updateApplicationStatus:", error);
    res.status(500).json({
      success: false,
      message: "Error updating application status",
      error: error.message
    });
  }
};