import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, selectedTask, clearSelection }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending"
  });

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        status: selectedTask.status || "pending"
      });
    }
  }, [selectedTask]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      return alert("Title is required");
    }

    onSubmit(form);

    setForm({
      title: "",
      description: "",
      status: "pending"
    });

    if (clearSelection) clearSelection();
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">
        {selectedTask ? "Edit Task" : "Add Task"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Status */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-white/20 text-white focus:outline-none"
        >
          <option value="pending" className="text-black">Pending</option>
          <option value="completed" className="text-black">Completed</option>
        </select>

        {/* Buttons */}
        <div className="flex gap-3">

          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:scale-[1.02] transition"
          >
            {selectedTask ? "Update Task" : "Add Task"}
          </button>

          {selectedTask && (
            <button
              type="button"
              onClick={clearSelection}
              className="flex-1 bg-gray-500 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          )}

        </div>
      </form>
    </div>
  );
}