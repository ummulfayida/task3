import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm.jsx";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(res.data);
  };

  const addTask = async (formData) => {
    await axios.post(
      "http://localhost:5000/api/tasks",
      formData,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    fetchTasks();
  };

  const updateTask = async (formData) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${selectedTask._id}`,
      formData,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setSelectedTask(null);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Task Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Form Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-lg mb-6">
        <TaskForm
          onSubmit={selectedTask ? updateTask : addTask}
          selectedTask={selectedTask}
          clearSelection={() => setSelectedTask(null)}
        />
      </div>

      {/* Task List */}
      <div className="grid gap-4">
        {tasks.length === 0 ? (
          <p className="text-gray-400">No tasks found</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-sm text-gray-300">
                  {task.description || "No description"}
                </p>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    task.status === "completed"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {task.status}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedTask(task)}
                  className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}