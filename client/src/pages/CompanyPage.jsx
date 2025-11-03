import React from "react";
import { useNavigate } from "react-router-dom";
import CompanyForm from "../components/CompanyForm";

const CompanyPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/employer"); // after company created
  };

  return <CompanyForm onSuccess={handleSuccess} />;
};

export default CompanyPage;
