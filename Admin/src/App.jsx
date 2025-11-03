import { Routes, Route} from "react-router-dom";
import { ToastContainer } from "react-toastify";

import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

function App() {

  return (
    <div className="bg-[#121A28] min-h-screen flex flex-col text-white">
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
      <div className="relative">
        <main
          className={`relative transition-all duration-300 p-3 bg-[#0F172A] min-h-full overflow-y-auto`}
        >
          <Routes>
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>

    </div>
  );
}

export default App;
