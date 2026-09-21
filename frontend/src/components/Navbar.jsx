import { useLocation } from "react-router-dom";

const titles = {
  "/dashboard": "Dashboard",
  "/tasks": "Tasks",
  "/problems": "DSA Tracker",
  "/interviews": "Interviews",
};

function Navbar() {
  const location = useLocation();
  const title = titles[location.pathname] || "Dashboard";

  return (
    <div className="border-b border-[#e7dfd0] bg-cream/80 px-4 py-4 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Placement season
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium tracking-tight text-navy">
            {title}
          </h2>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-[#e7dfd0] bg-white px-3 py-1.5 text-xs text-muted sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#2f6b4f]" />
          Private workspace
        </div>
      </div>
    </div>
  );
}

export default Navbar;
