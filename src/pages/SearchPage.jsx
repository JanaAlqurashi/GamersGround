import React, { useState, useEffect, useCallback } from "react";
import { Link, NavLink } from "react-router-dom";

// Asset Imports
import statsIcon from "../assets/stat.svg";
import dropdownIcon from "../assets/dropdown.svg"; 

const SearchPage = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  
  const [filters, setFilters] = useState({
    game: "All Games",
    gender: "gender",
    age: "Age",
    wins: "Number of Wins"
  });

  // --- LARAVEL API INTEGRATION ---
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        search: search,
        game: filters.game,
        gender: filters.gender,
        age: filters.age,
        wins: filters.wins
      }).toString();

      // REPLACE WITH YOUR LARAVEL API URL
      const response = await fetch(`http://127.0.0.1:8000/api/players?${queryParams}`);
      const data = await response.json();
      
      setPlayers(data);
      if (data.length > 0) setSelectedPlayer(data[0]);
    } catch (error) {
      console.error("Laravel Connection Error:", error);
    } finally {
      setLoading(false);
    }
  }, [search, filters]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchData();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [fetchData]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <main className="relative w-[375px] h-[812px] bg-white border-2 border-[#ced4da] rounded-[40px] overflow-hidden font-sans text-black shadow-2xl">
        
        {/* HEADER */}
        <header className="h-[53px] bg-[#08223e] flex items-center justify-center text-white text-lg font-bold">
          Search
        </header>

        {/* FUNCTIONAL FILTER SECTION */}
        <section className="p-4 space-y-3 border-b">
          <input 
            className="w-full h-[45px] px-4 rounded-xl border border-neutral-200 bg-gray-50 outline-none focus:border-blue-500 transition-all"
            placeholder="Search players..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
          <div className="grid grid-cols-2 gap-2">
            <Filter name="game" value={filters.game} options={["All Games", "League of Legends", "Valorant", "CS:GO"]} setFilters={setFilters} icon={dropdownIcon} />
            <Filter name="gender" value={filters.gender} options={["gender", "Male", "Female"]} setFilters={setFilters} icon={dropdownIcon} />
            <Filter name="wins" value={filters.wins} options={["Number of Wins", "Highest", "Lowest"]} setFilters={setFilters} icon={dropdownIcon} />
            <Filter name="age" value={filters.age} options={["Age", "18-21", "22-25", "26+"]} setFilters={setFilters} icon={dropdownIcon} />
          </div>
        </section>

        {/* DYNAMIC PLAYER LIST */}
        <section className="h-[320px] bg-[#f0f5ff] p-4 overflow-y-auto space-y-3">
          {loading ? (
            <p className="text-center text-blue-900 mt-10 animate-pulse">Loading from database...</p>
          ) : players.length > 0 ? (
            players.map((player) => (
              <article 
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                className={`flex items-center p-3 rounded-2xl border transition-all cursor-pointer ${selectedPlayer?.id === player.id ? 'bg-blue-50 border-blue-300' : 'bg-white border-neutral-100 hover:border-blue-200'}`}
              >
                <div className="w-8 h-8 bg-[#2b447c] rounded-full flex items-center justify-center text-white text-xs font-bold mr-3">{player.rank || player.id}</div>
                <img src={player.avatar || 'https://via.placeholder.com/50'} className="w-10 h-10 rounded-full mr-3 bg-gray-100" alt="" />
                <div className="flex-1">
                  <div className="text-sm font-bold">{player.name}</div>
                  <div className="text-[10px] text-blue-700 font-semibold">{player.game}</div>
                  <div className="flex items-center gap-2 mt-1 text-[9px] text-neutral-500 font-bold uppercase">
                    <span>🏆 {player.winRate}</span>
                    <span>• {player.tournaments} Tournaments</span>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="text-center text-gray-400 mt-10">No players found matching filters.</p>
          )}
        </section>

        {/* SELECTED PLAYER PERFORMANCE */}
        {selectedPlayer && (
          <section className="absolute bottom-[75px] w-full bg-white border-t p-5 h-[240px]">
            <h2 className="text-base font-bold mb-3 text-gray-800">Player Performance</h2>
            <div className="flex items-center gap-4 mb-4">
              <img src={selectedPlayer.avatar || 'https://via.placeholder.com/60'} className="w-14 h-14 rounded-full border-2 border-blue-100" alt="" />
              <div>
                <div className="font-bold text-sm">{selectedPlayer.name}</div>
                <div className="text-neutral-500 text-[11px]">{selectedPlayer.game} Professional</div>
                <div className="text-blue-600 text-[10px] font-bold mt-1 uppercase tracking-wider">Rating: {selectedPlayer.rating}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 text-center border-t border-gray-50 pt-4">
              <div><div className="text-xl font-black text-gray-900">{selectedPlayer.tournaments}</div><div className="text-[9px] text-neutral-400 uppercase font-bold">Tournaments</div></div>
              <div><div className="text-xl font-black text-gray-900">{selectedPlayer.winRate}</div><div className="text-[9px] text-neutral-400 uppercase font-bold">Win Rate</div></div>
            </div>
          </section>
        )}

        {/* BOTTOM NAVIGATION BAR */}
        <nav className="absolute bottom-0 w-full bg-white border-t border-neutral-100 py-3 px-6 flex justify-between items-center h-[75px]">
          <Link to="/PlayerProfile" className="flex flex-col items-center gap-1 text-neutral-400">
            <span className="text-lg">👤</span>
            <span className="text-[10px] font-bold">Profile</span>
          </Link>

          <NavLink 
            to="/SearchPage" 
            className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-900' : 'text-neutral-400'}`}
          >
            <span className="text-lg">🔍</span>
            <span className="text-[10px] font-bold">Search</span>
          </NavLink>

          <Link to="/notifications" className="flex flex-col items-center gap-1 text-neutral-400">
            <span className="text-lg">🔔</span>
            <span className="text-[10px] font-bold">Notifications</span>
          </Link>

          <Link to="/statistics" className="flex flex-col items-center gap-1 text-neutral-400">
            <img src={statsIcon} alt="stats" className="w-5 h-5 opacity-60" />
            <span className="text-[10px] font-bold">Statistics</span>
          </Link>
        </nav>

      </main>
    </div>
  );
};

// COMPONENT: Filter Dropdown
const Filter = ({ name, value, options, setFilters, icon }) => (
  <div className="relative border border-neutral-200 rounded-xl h-[42px] flex items-center px-2 bg-gray-50 overflow-hidden hover:border-blue-300 transition-colors">
    <select 
      className="w-full bg-transparent outline-none text-[10px] text-neutral-600 appearance-none font-bold pr-4"
      value={value}
      onChange={(e) => setFilters(prev => ({ ...prev, [name]: e.target.value }))}
    >
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
    {icon && <img src={icon} className="absolute right-2 w-2 opacity-30 pointer-events-none" alt="" />}
  </div>
);

export default SearchPage;