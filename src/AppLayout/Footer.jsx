import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-linear-to-l from-indigo-500 to-violet-600 text-gray-200 shadow-md  py-10">
     
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
        {/* Logo and Description */}
        <div className="md:w-1/3">
         <NavLink to="/">
          <h1 className="text-2xl font-bold text-white mb-2">WorldInfo</h1>
          </NavLink>
          <p className="text-sm">
            Your trusted source for accurate, up-to-date insights on countries,
            cultures, and global events.
          </p>
        </div>

        {/* Links */}
        <div className="md:w-1/3 flex justify-between">
          <div>
            <h2 className="text-white font-semibold mb-2">Explore</h2>
            <ul className="space-y-1 text-sm">
              <li><NavLink to="/" className="hover:text-white">Home</NavLink></li>
              <li><NavLink to="/about" className="hover:text-white">About</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-white">Contact</NavLink></li>
              <li><NavLink to="countries" className="hover:text-white">Countries</NavLink></li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="md:w-1/3 flex flex-col items-start md:items-end space-y-3">
          <h2 className="text-white font-semibold mb-2">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="https://www.linkedin.com/in/mudassir-a-ba721830b" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Linkedin
            </a>
            <a href="https://github.com/mudassirali22" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Github
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-200 text-sm">
        &copy; {new Date().getFullYear()} WorldInfo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
