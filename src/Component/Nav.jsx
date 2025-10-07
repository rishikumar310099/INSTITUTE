import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/">
          <h1 className="text-base font-bold tracking-wide cursor-pointer">
            SSC SHORTHAND ACADEMY
          </h1>
        </Link>

        <ul className="flex gap-8 font-bold text-sm">
          <li>
            <Link to="/" className="text-black hover:text-blue-700 transition">
              HOME
            </Link>
          </li>
          <li>
            <Link to="/courses" className="text-black hover:text-blue-600 transition">
              COURSES
            </Link>
          </li>
          <li>
            <Link to="/blogs" className="text-black hover:text-blue-600 transition">
              BLOGS
            </Link>
          </li>
          <li>
            <Link to="/resources" className="text-black hover:text-blue-600 transition">
              RESOURCES
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-black hover:text-blue-600 transition">
              CONTACT
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
