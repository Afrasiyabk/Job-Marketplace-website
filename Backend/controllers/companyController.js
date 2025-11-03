import Company from "../models/Company.js";

// Create a new company
export const createCompany = async (req, res) => {
  try {
    const { name, description, website, location, logo } = req.body;

    if (!name) return res.status(400).json({ message: "Company name is required" });

    const company = new Company({
      name,
      description,
      website,
      location,
      owner: req.user._id, // logged-in employer
    });

    const savedCompany = await company.save();
    res.status(201).json({ success: true, data: savedCompany });
  } catch (error) {
    res.status(500).json({ message: "Error creating company", error: error.message });
  }
};

// Get all companies
export const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find().populate("owner", "name email");
    res.status(200).json({ success: true, companies });
  } catch (error) {
    res.status(500).json({ message: "Error fetching companies", error: error.message });
  }
};

// Get one company
export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate("owner", "name email");
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.status(200).json({ success: true, data: company });
  } catch (error) {
    res.status(500).json({ message: "Error fetching company", error: error.message });
  }
};
