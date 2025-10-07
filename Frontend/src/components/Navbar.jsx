import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-lg px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link
        to="/"
        className="font-extrabold text-2xl text-indigo-600 hover:text-indigo-700 transition-colors duration-200">
        Task Manager
      </Link>

      <div className="space-x-4 flex items-center">
        {user ? (
          <>
            <Link
              to="/tasks"
              className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200">
              My Tasks
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white font-medium px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 shadow-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-200 shadow-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
