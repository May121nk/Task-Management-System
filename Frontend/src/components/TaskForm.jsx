import React, { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

const TaskForm = ({ task = {}, onSaved }) => {
  const [form, setForm] = useState({
    title: task.title || "",
    description: task.description || "",
    dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
    priority: task.priority || "low",
    status: task.status || "pending",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res;
      if (task._id) {
        res = await api.put(`/tasks/${task._id}`, form);
        toast.success("Task updated successfully");
      } else {
        res = await api.post("/tasks", form);
        toast.success("Task created successfully");
        setForm({
          title: "",
          description: "",
          dueDate: "",
          priority: "low",
          status: "pending",
        });
      }
      onSaved?.(res.data);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to save task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task Title"
        required
        className="w-full border border-gray-300 p-3 rounded-md"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Task Description"
        className="w-full border border-gray-300 p-3 rounded-md"
        rows={4}
      />
      <div className="flex gap-4">
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-md flex-1"
        />
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded-md">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-indigo-50 text-indigo-700 w-full py-3 rounded-md">
        {loading
          ? task._id
            ? "Updating..."
            : "Saving..."
          : task._id
          ? "Update Task"
          : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
