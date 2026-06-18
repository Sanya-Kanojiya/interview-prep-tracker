import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">
        Interview Prep Tracker
      </h1>

      <div className="space-y-4">
        <Link
          to="/dashboard"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          Dashboard
        </Link>

        <Link
          to="/tasks"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          Tasks
        </Link>

        <Link
          to="/problems"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          DSA Tracker
        </Link>

        <Link
          to="/interviews"
          className="block px-4 py-2 rounded hover:bg-gray-700"
        >
          Interviews
        </Link>


        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;