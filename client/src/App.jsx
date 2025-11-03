import React, { useState } from "react";
import { Routes, Route} from "react-router-dom";
import { useAuth } from "./Context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

// lucide icons

import Register from "./pages/Register";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login.jsx";
import Job from "./pages/Jobs.jsx";
import SearchResults from "./pages/SearchResults.jsx";
import Applications from "./pages/applications.jsx";
import EmployerDashboard from "./pages/EmployerDashboard.jsx";
import { ToastContainer } from "react-toastify";
import CompanyPage from "./pages/CompanyPage.jsx";
import EditJobCardEm from "./components/EditJobCardEm.jsx";
import EmployerApplications from "./pages/EmployerApplication.jsx";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import FAQ from "./pages/FAQ";
import Support from "./pages/Support";
import AIChatBox from "./components/AiChatBox.jsx";


function App() {
  const { user } = useAuth();


  return (
    <div className="bg-[#121A28] min-h-screen flex flex-col text-white">
      {/* 🌐 Navbar */}
      <header className="sticky top-0 z-50">
        <Navbar />
      </header>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        pauseOnFocusLoss
      />

      {/* 🧱 Sidebar + Main Layout */}
      <div className="relative flex flex-1">
         {/* Show only for employer */}
      {user?.role === "employer" && <AIChatBox />}
        {/* Sidebar */}
        <Sidebar />
        {/* Main Content */}
        <main
          className={`relative flex-1 transition-all duration-300 p-3 bg-[#0F172A] min-h-full overflow-y-auto md:ml-[240px]`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/jobs" element={<Job />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/applications" element={<Applications />} />
              <Route path="/search-results" element={<SearchResults />} />
            <Route
              path="/employer/applications"
              element={<EmployerApplications />}
            />
            <Route path="/employer" element={<EmployerDashboard />} />
            <Route path="/create-company" element={<CompanyPage />} />
            <Route path="/edit-card/:id" element={<EditJobCardEm />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/support" element={<Support />} />
 
          </Routes>
        </main>
      </div>

      {/* 🌙 Footer */}
      <footer
        className={`transition-all duration-300 text-gray-400 md:ml-[240px]
            `}
      >
        <Footer />
      </footer>
    </div>
  );
}

export default App;
