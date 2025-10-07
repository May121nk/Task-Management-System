import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="min-h-screen flex flex-col justify-center items-center mt-[-60px] bg-gradient-to-b from-gray-50 to-gray-100 px-4 font-['Roboto']">
    <div className="max-w-2xl text-center bg-white p-10 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-indigo-700">
        Welcome to Task Manager
      </h1>

      <p className="text-gray-600 mb-8 text-lg leading-relaxed">
        Organize your work, track deadlines, and boost productivity with your
        personal task manager.
      </p>

      <Link
        to="/tasks"
        className="bg-indigo-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-indigo-600 transition-all shadow-sm hover:shadow-md">
        Go to My Tasks
      </Link>
    </div>
  </div>
);

export default Home;
