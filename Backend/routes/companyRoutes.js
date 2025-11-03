import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { createCompany, getAllCompanies, getCompanyById } from "../controllers/companyController.js";

const companyrouter = express.Router();

companyrouter.post("/", protect, createCompany); // employer creates company
companyrouter.get("/", protect ,getAllCompanies);         // show all companies
companyrouter.get("/:id", getCompanyById);       // show single company

export default companyrouter;
