import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

const priorityColors = {
  high: "bg-red-100 text-red-800",
  medium: "bg-green-100 text-green-800",
  low: "bg-yellow-100 text-yellow-800",
};

const ViewTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/tasks/view/${id}`);
      setTask(res.data);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to load task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  if (loading)
    return <div className="p-6 bg-white rounded shadow">Loading task...</div>;
  if (!task)
    return <div className="p-6 bg-white rounded shadow">Task not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-6 space-y-4">
      <h2 className="text-2xl font-bold text-indigo-600">{task.title}</h2>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <p className="text-sm text-gray-500">
          <strong>Due Date:</strong>{" "}
          {task.dueDate ? task.dueDate.split("T")[0] : "N/A"}
        </p>
        <div className="flex gap-2 flex-wrap">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full shadow-sm ${
              priorityColors[task.priority] || "bg-gray-100 text-gray-700"
            }`}>
            {task.priority?.toUpperCase() || "N/A"}
          </span>
          <span
            className={`text-sm font-medium ${
              task.status === "completed" ? "text-green-500" : "text-yellow-500"
            }`}>
            {task.status?.toUpperCase() || "PENDING"}
          </span>
        </div>
      </div>

      <div className="text-gray-700">
        <strong>Description:</strong>
        <p className="mt-1">{task.description || "No description provided."}</p>
      </div>

      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 rounded-md bg-gray-50 text-gray-600 hover:bg-gray-100 transition">
        Back
      </button>
    </div>
  );
};

export default ViewTask;
