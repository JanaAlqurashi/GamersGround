function Navbar(){
  
  const navClass = ({ isActive }) => 
    `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-blue-900 font-bold' : 'text-neutral-400'}`;

  return (
    <nav className="absolute bottom-0 w-full bg-white border-t border-neutral-100 py-3 px-6 flex justify-between items-center h-[75px] z-50">
      
      <NavLink to="/profile" className={navClass}>
        <span className="text-lg">👤</span>
        <span className="text-[10px]">Profile</span>
      </NavLink>

      <NavLink to="/SearchPage" className={navClass}>
        <span className="text-lg">🔍</span>
        <span className="text-[10px]">Search</span>
      </NavLink>

      <NavLink to="/notifications" className={navClass}>
        <span className="text-lg">🔔</span>
        <span className="text-[10px]">Notifications</span>
      </NavLink>

      <NavLink to="/statistics" className={navClass}>
        {/* We use a CSS filter to turn the SVG blue when active */}
        <img 
          src={statsIcon} 
          alt="stats" 
          className="w-5 h-5 opacity-60" 
          style={{ filter: 'grayscale(100%)' }} // Example: add logic here for image coloring
        />
        <span className="text-[10px]">Statistics</span>
      </NavLink>

    </nav>
  );
};
export default Navbar;