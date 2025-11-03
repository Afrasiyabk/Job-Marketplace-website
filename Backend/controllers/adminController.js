import User from "../models/User.js";
import Job from "../models/Job.js";

export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalEmployers = await User.countDocuments({ role: "employer" });
    const totalJobs = await Job.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalEmployers,
        totalJobs,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};
