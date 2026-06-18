import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

import api from "../services/api";

import { toast } from "react-toastify";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await api.get("/tasks");

      const sortedTasks = res.data.sort((a, b) => {
        if (
          a.status === "pending" &&
          b.status === "completed"
        ) {
          return -1;
        }

        if (
          a.status === "completed" &&
          b.status === "pending"
        ) {
          return 1;
        }

        return 0;
      });

      setTasks(sortedTasks);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const res = await api.post("/tasks", taskData);

      setTasks((prev) => [res.data, ...prev]);

      toast.success("Task created successfully!");
      window.dispatchEvent(new Event("taskUpdated"));
    } catch (error) {
      console.log(error);

      toast.error("Failed to create task");
    }
  };

  const toggleTaskStatus = async (task) => {
    try {
      const updatedStatus =
        task.status === "completed"
          ? "pending"
          : "completed";

      const res = await api.put(
        `/tasks/${task._id}`,
        {
          status: updatedStatus,
        }
      );

      setTasks((prev) =>
        prev.map((t) =>
          t._id === task._id ? res.data : t
        )
      );

      toast.success("Task updated successfully!");
      window.dispatchEvent(new Event("taskUpdated"));
    } catch (error) {
      console.log(error);

      toast.error("Failed to update task");
    }
  };

  const deleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${taskId}`);

      setTasks((prev) =>
        prev.filter(
          (task) => task._id !== taskId
        )
      );

      toast.success("Task deleted successfully!");
      window.dispatchEvent(new Event("taskUpdated"));
      
    } catch (error) {
      console.log(error);

      toast.error("Failed to delete task");
    }
  };

  // Loading UI
  if (loading) {
    return (
      <div className="flex bg-gray-100">
        <Sidebar />

        <div className="flex-1 min-h-screen">
          <Navbar />

          <div className="p-6">
            <p className="text-lg">
              Loading tasks...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main UI
  return (
    <div className="flex bg-gray-100">
      <Sidebar />

      <div className="flex-1 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            My Tasks
          </h1>

          <TaskForm onAddTask={addTask} />

          {tasks.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-10 text-center">
              <h2 className="text-2xl font-semibold">
                No Tasks Yet 📭
              </h2>

              <p className="text-gray-500 mt-2">
                Create your first task to start
                tracking your interview preparation.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onToggleStatus={toggleTaskStatus}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tasks;