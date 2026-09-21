import { Link, useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/tasks", label: "Tasks" },
    { to: "/problems", label: "DSA Tracker" },
    { to: "/interviews", label: "Interviews" },
  ];

  return (
    <div className="w-full bg-navy text-white md:flex md:min-h-screen md:w-64 md:flex-col md:p-6">
      <div className="flex items-center justify-between px-4 py-4 md:mb-10 md:block md:px-0 md:py-0">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-navy">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M5 12.5 10 17l9-10"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight">stride / prep</h1>
            <p className="hidden text-[10px] uppercase tracking-[0.18em] text-white/50 md:block">
              Interview prep
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:space-y-1 md:overflow-visible md:px-0 md:pb-0">
        {links.map((link) => {
          const active = location.pathname === link.to;

          return (
            <Link
              key={link.to}
              to={link.to}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition duration-200 md:rounded-xl ${
                active
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}

        <button
          onClick={handleLogout}
          className="ml-auto whitespace-nowrap rounded-full px-4 py-2 text-left text-sm text-white/70 transition duration-200 hover:bg-red-600/80 hover:text-white md:mt-auto md:ml-0 md:w-full md:rounded-xl"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
