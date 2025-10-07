import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    status: "pending",
  });

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/tasks/${id}`);
      setTask(res.data);
      setForm({
        title: res.data.title || "",
        description: res.data.description || "",
        dueDate: res.data.dueDate ? res.data.dueDate.split("T")[0] : "",
        priority: res.data.priority || "low",
        status: res.data.status || "pending",
      });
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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put(`/tasks/${id}`, form);
      toast.success("Task updated successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to update task");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 bg-white rounded shadow">Loading task...</div>;
  }

  if (!task) {
    return <div className="p-6 bg-white rounded shadow">Task not found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-6">
      <h2 className="text-xl font-semibold text-indigo-500 mb-4">Edit Task</h2>
      <form className="space-y-4" onSubmit={handleUpdate}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="w-full p-3 border rounded-md"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={4}
          className="w-full p-3 border rounded-md"
        />
        <div className="flex gap-4">
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="border p-2 rounded-md flex-1"
          />
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="border p-2 rounded-md">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border p-2 rounded-md">
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-indigo-500 text-white py-2 rounded-md hover:bg-indigo-600 transition">
          {saving ? "Updating..." : "Update Task"}
        </button>
      </form>
    </div>
  );
};

export default EditTask;
