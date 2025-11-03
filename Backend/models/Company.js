import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    website: String,
    location: String,
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // employer who owns this company
      required: true,
    },
  },
  { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);
export default Company;
