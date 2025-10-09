import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="bg-linear-to-l from-indigo-500 to-violet-600 text-gray-200 shadow-lg ">

      <div className="px-6 py-4 flex justify-between items-center text-lg font-semibold">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-white">
          WorldInfo
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/countries"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Countries
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden transform duration-500 text-2xl" onClick={() => setMenu(!menu)}>
          {menu ? <RxCross2 /> : <RxHamburgerMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menu && (
        <div className="md:hidden flex flex-col gap-4 px-10 pb-5 text-md font-semibold">
          <NavLink
            to="/"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/countries"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Countries
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => `hover:text-white ${isActive ? "text-gray-800 underline" : ""}`}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
