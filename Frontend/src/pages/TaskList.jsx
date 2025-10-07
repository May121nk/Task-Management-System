import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const priorityColors = {
  high: "border-red-400",
  medium: "border-green-400",
  low: "border-yellow-400",
};

const priorityBadges = {
  high: "bg-red-100 text-red-800",
  medium: "bg-green-100 text-green-800",
  low: "bg-yellow-100 text-yellow-800",
};

const PER_PAGE = 4;

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async (page = 1) => {
    try {
      setLoading(true);
      const res = await api.get(`/tasks?page=${page}&limit=${PER_PAGE}`);
      setTasks(res.data.tasks || []);
      setTotalPages(res.data.totalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(currentPage);
  }, []);

  const handleTaskSaved = () => {
    fetchTasks(currentPage);
  };

  const handleToggleStatus = async (taskId, currentStatus) => {
    try {
      const newStatus = currentStatus === "completed" ? "pending" : "completed";
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      fetchTasks(currentPage);
      toast.success("Task status updated");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success("Task deleted");
      fetchTasks(currentPage);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 font-['Roboto']">
      <div className="lg:col-span-1 w-full">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">
          Create New Task
        </h2>
        <TaskForm onSaved={handleTaskSaved} />
      </div>

      <div className="lg:col-span-2 w-full">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">My Tasks</h2>

        {loading ? (
          <div className="p-6 bg-white rounded-lg shadow text-gray-500">
            Loading tasks...
          </div>
        ) : tasks.length === 0 ? (
          <div className="p-6 bg-white rounded-lg shadow text-gray-500">
            No tasks found
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-4">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className={`bg-white p-5 rounded-xl shadow border-l-4 ${
                    priorityColors[task.priority]
                  } transition hover:shadow-lg min-h-[150px] flex flex-col justify-between w-full hover:scale-[1.02]`}>
                  <div>
                    <h3 className="text-lg font-semibold text-indigo-700 line-clamp-1">
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Due: {task.dueDate ? task.dueDate.split("T")[0] : "N/A"}
                    </p>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          priorityBadges[task.priority]
                        } shadow-sm`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          task.status === "completed"
                            ? "text-green-700"
                            : "text-yellow-700"
                        }`}>
                        {task.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-2">
                    <button
                      onClick={() => handleToggleStatus(task._id, task.status)}
                      className={`flex items-center justify-center text-xs px-3 py-1 rounded-md font-medium transition h-8 ${
                        task.status === "completed"
                          ? "bg-yellow-50 text-yellow-800"
                          : "bg-green-50 text-green-800"
                      } hover:brightness-95`}>
                      {task.status === "completed"
                        ? "Mark Pending"
                        : "Mark Done"}
                    </button>

                    <div className="flex gap-2 mt-2 sm:mt-0">
                      <Link
                        to={`/tasks/${task._id}/edit`}
                        className="flex items-center justify-center bg-white border border-indigo-600 text-indigo-600 px-3 py-1 rounded-md hover:bg-indigo-50 text-xs h-8">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="flex items-center justify-center bg-white border border-red-600 text-red-600 px-3 py-1 rounded-md hover:bg-red-50 text-xs h-8">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button
                disabled={currentPage <= 1}
                onClick={() => fetchTasks(currentPage - 1)}
                className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50">
                Prev
              </button>
              <span className="px-3 py-1">{`Page ${currentPage} of ${totalPages}`}</span>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => fetchTasks(currentPage + 1)}
                className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50">
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskList;
