import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#162039] text-gray-300 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        <div>
          <h2 className="text-amber-400 font-bold text-lg mb-3">JobHub</h2>
          <p className="text-sm">
            Connecting talent with opportunity. Fast, smart, and secure job marketplace.
          </p>
        </div>

        <div>
          <h3 className="text-amber-400 font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-amber-400">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-amber-400">FAQ</Link></li>
            <li><Link to="/support" className="hover:text-amber-400">Support</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-amber-400 font-semibold mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/terms" className="hover:text-amber-400">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-amber-400">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} JobHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
