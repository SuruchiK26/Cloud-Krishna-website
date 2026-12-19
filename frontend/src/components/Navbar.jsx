import React from "react";
import logo from "../assets/cloud-krishna-logo.png";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gray-200/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo + Brand */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src={logo}
            alt="Cloud Krishna Logo"
            className="h-10 w-10"
          />
          <span className="text-xl font-bold text-primary tracking-wide">
            Cloud Krishna
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a
            href="#programs"
            className="text-gray-700 hover:text-primary transition duration-200"
          >
            Programs
          </a>

          <a
            href="#testimonials"
            className="text-gray-700 hover:text-primary transition duration-200"
          >
            Testimonials
          </a>

          {/* Highlighted CTA */}
          <a
            href="#join"
            className="bg-primary text-white px-6 py-2 rounded-full shadow-md
                       hover:bg-blue-900 hover:shadow-lg hover:scale-105
                       transition duration-300"
          >
            Join Now
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
