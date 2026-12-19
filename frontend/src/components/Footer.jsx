import React from "react";
import {
  Instagram,
  Twitter,
  Mail,
  Linkedin,
} from "lucide-react";
import logo from "../assets/cloud-krishna-logo.png";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Cloud Krishna Logo"
              className="w-10 h-10"
            />
            <div>
              <h3 className="text-xl font-bold">Cloud Krishna</h3>
              <p className="text-sm text-white/70">
                Your Career, Our Mission
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/10
                         hover:bg-white hover:text-primary
                         transition transform hover:-translate-y-1"
            >
              <Instagram size={20} />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/10
                         hover:bg-white hover:text-primary
                         transition transform hover:-translate-y-1"
            >
              <Twitter size={20} />
            </a>

            <a
              href="mailto:cloudkrishna@gmail.com"
              className="p-3 rounded-full bg-white/10
                         hover:bg-white hover:text-primary
                         transition transform hover:-translate-y-1"
            >
              <Mail size={20} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/10
                         hover:bg-white hover:text-primary
                         transition transform hover:-translate-y-1"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-white/20"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/70 gap-4">
          <p>
            © {new Date().getFullYear()} Cloud Krishna. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#programs" className="hover:text-white transition">
              Programs
            </a>
            <a href="#testimonials" className="hover:text-white transition">
              Testimonials
            </a>
            <a href="#join" className="hover:text-white transition">
              Join
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
