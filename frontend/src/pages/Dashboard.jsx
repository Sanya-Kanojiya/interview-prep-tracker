import { useEffect, useState } from "react";
import api from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    completionPercentage: 0,
  });

  useEffect(() => {
    fetchDashboard();
    window.addEventListener(
      "taskUpdated",
      fetchDashboard
    );

    return () => {
      window.removeEventListener(
        "taskUpdated",
        fetchDashboard
      );
    };
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard");

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex bg-gray-100">
      <Sidebar />

      <div className="flex-1 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            Welcome Back 👋
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Tasks"
              value={stats.totalTasks}
            />

            <StatCard
              title="Completed"
              value={stats.completedTasks}
            />

            <StatCard
              title="Pending"
              value={stats.pendingTasks}
            />

            <StatCard
              title="Completion %"
              value={`${stats.completionPercentage}%`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;