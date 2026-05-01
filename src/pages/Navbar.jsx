import { NavLink } from "react-router-dom";

function Navbar() {
  const navClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 transition-colors ${
      isActive ? "text-blue-900 font-bold" : "text-neutral-400"
    }`;

  return (
    <nav className="w-full bg-white border-t border-neutral-200 py-3 px-6 flex justify-between items-center h-[75px] shrink-0 z-50">
      <NavLink to="/PlayerProfile" className={navClass}>
        <span className="text-lg">👤</span>
        <span className="text-[10px]">Profile</span>
      </NavLink>

      <NavLink to="/SearchPage" className={navClass}>
        <span className="text-lg">🔍</span>
        <span className="text-[10px]">Search</span>
      </NavLink>

      <NavLink to="/Notification" className={navClass}>
        <span className="text-lg">🔔</span>
        <span className="text-[10px]">Notifications</span>
      </NavLink>
      
      {/* Placeholder for Statistics */}
      <NavLink to="/statistics" className={navClass}>
        <span className="text-lg">📊</span>
        <span className="text-[10px]">Statistics</span>
      </NavLink>
    </nav>
  );
}

export default Navbar;