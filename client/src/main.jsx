import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App"; // you'll add later
import { AuthProvider } from "./Context/AuthContext";
import { BrowserRouter, Router } from "react-router-dom";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
        <BrowserRouter>
        <AuthProvider>
        <App />
        </AuthProvider>
      </BrowserRouter>
  </React.StrictMode>
);
