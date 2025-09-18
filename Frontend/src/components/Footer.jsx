// src/components/Footer.jsx
import React from "react";
import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 border-t mt-10 absolute bottom-0 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} Aditek Systems PVT. LTD. All rights reserved.
        </p>

        {/* Right Side */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 mt-4 md:mt-0">
          {/* Links */}
          <div className="flex space-x-6">
            <a href="/privacy-policy" className="text-sm hover:text-gray-900 transition">
              Privacy Policy
            </a>
            <a href="/terms" className="text-sm hover:text-gray-900 transition">
              Terms of Service
            </a>
            <a href="/contact" className="text-sm hover:text-gray-900 transition">
              Contact Us
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 justify-center md:justify-end">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition">
              <Facebook size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition">
              <Twitter size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition">
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
