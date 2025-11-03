import Job from "../models/Job.js";

export const createJob = async (req, res) => {
  try {
    const { title, description, company, location, salary, jobType, experienceLevel, skills } = req.body;

    const newJob = new Job({
      title,
      description,
      company,
      location,
      salary,
      jobType,
      experienceLevel,
      skills,
      postedBy: req.user._id,
    });

    const savedJob = await newJob.save();
    res.status(201).json({ success: true, message: "Job created", data: savedJob });
  } catch (error) {
    res.status(500).json({ message: "Error creating job", error: error.message });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("company", "name")
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, jobs ,  message: "jobs fetching successfully" });
  } catch (error) {
    res.status(500).json({success: false , message: "Errors fetching jobs", error: error.message });
  }
};

export const getAllJobsByEmployer = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id })
      .populate("company", "name")
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: jobs ,  message: "employer jobs fetching successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching employer's jobs", error: error.message });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("company")
      .populate("postedBy", "name email");
    if (!job) return res.status(404).json({success: false ,  message: "Job not found" });
    res.status(200).json({ success: true, job });
  } catch (error) {
    res.status(500).json({success: false, message: "Error fetching job", error: error.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({success: false , message: "Job not found" });
 
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, message: "Job updated", data: updatedJob });
  } catch (error) {
    res.status(500).json({success: false , message: "Error updating job", error: error.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({success: false , message: "Job not found" });
 
    await Job.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({success: false , message: "Error deleting job", error: error.message });
  }
};

// 🔍 Search Jobs by title or location
export const searchJobs = async (req, res) => {
  try {
    const { title, location , jobType } = req.query;

    // Create a query object dynamically
    let query = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' }; // case-insensitive search
    }
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) query.jobType = { $regex: jobType, $options: "i" };
   


    const jobs = await Job.find(query).populate('company');
    res.status(200).json({ success: true, jobs , message : 'Search job successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error searching jobs', error: error.message });
  }
};


// ✅ Get all jobs for admin
export const getAllJobsAdmin = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};






