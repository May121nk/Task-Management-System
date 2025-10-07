import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/axios";

const priorityBadges = {
  high: "bg-red-100 text-red-700",
  medium: "bg-green-100 text-green-700",
  low: "bg-yellow-100 text-yellow-700",
};

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/${id}`);
      setTask(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const toggleStatus = async () => {
    try {
      const updated = await api.put(`/${id}`, {
        status: task.status === "pending" ? "completed" : "pending",
      });
      setTask(updated.data);
      toast.success(`Task marked as ${updated.data.status.toUpperCase()}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await api.delete(`/${id}`);
        toast.success("Task deleted successfully");
        navigate("/tasks");
      } catch {
        toast.error("Failed to delete task");
      }
    }
  };

  if (loading)
    return (
      <p className="text-center text-gray-500 py-10 font-['Roboto']">
        Loading task details...
      </p>
    );
  if (!task) return null;

  const borderColor =
    task.priority === "high"
      ? "border-red-200"
      : task.priority === "medium"
      ? "border-green-200"
      : "border-yellow-200";

  return (
    <div
      className={`max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border-l-4 ${borderColor} space-y-6 transition-all duration-300 hover:shadow-md mt-8 font-['Roboto']`}>
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-indigo-700">{task.title}</h2>
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            priorityBadges[task.priority]
          }`}>
          {task.priority.toUpperCase()}
        </span>
      </div>

      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
        {task.description || "No description provided."}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 border-t pt-3">
        <p>
          📅 <span className="font-medium text-gray-700">Due Date:</span>{" "}
          {task.dueDate?.split("T")[0] || "N/A"}
        </p>
        <p>
          Status:{" "}
          <span
            className={`font-semibold ${
              task.status === "completed" ? "text-green-600" : "text-yellow-600"
            }`}>
            {task.status.toUpperCase()}
          </span>
        </p>
        <p>
          Assigned To:{" "}
          <span className="font-medium text-gray-700">
            {task.assignedTo?.name || "You"}
          </span>
        </p>
      </div>

      <div className="flex flex-wrap gap-3 pt-4">
        <button
          onClick={toggleStatus}
          className="px-4 py-2 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition">
          Mark {task.status === "pending" ? "Completed" : "Pending"}
        </button>

        <Link
          to={`/tasks/${id}/edit`}
          className="px-4 py-2 rounded-md bg-gray-50 text-gray-700 hover:bg-gray-100 transition">
          Edit Task
        </Link>

        <button
          onClick={handleDelete}
          className="px-4 py-2 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition">
          Delete
        </button>

        <Link
          to="/tasks"
          className="px-4 py-2 rounded-md bg-gray-50 text-gray-700 hover:bg-gray-100 transition">
          Back
        </Link>
      </div>
    </div>
  );
};

export default TaskDetails;
