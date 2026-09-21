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
    <div className="app-shell">
      <Sidebar />

      <div className="page-wrap">
        <Navbar />

        <div className="page-body">
          <p className="page-kicker">Today’s desk</p>
          <h1 className="page-title mb-2">
            Welcome back
          </h1>
          <p className="mb-8 max-w-xl text-sm leading-6 text-muted">
            A quiet view of your preparation — what you’ve finished, what’s still open, and how the season is moving.
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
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
