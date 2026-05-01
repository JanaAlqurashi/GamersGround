import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./Navbar";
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
    <div className="min-h-screen flex items-center justify-center bg-black font-sans">
      {/* Container matching Home/Notification frame */}
      <div className="w-[375px] h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300 relative">
        
        {/* Full Height Flex Column */}
        <div className="flex flex-col h-full bg-white">
          
          {/* HEADER */}
          <header className="h-[60px] bg-[#08223e] flex items-center justify-center shrink-0 shadow-md">
            <h1 className="text-white text-lg font-bold">Search</h1>
          </header>

          {/* FILTER SECTION (Shrink-0 prevents it from resizing) */}
          <section className="p-4 space-y-3 border-b shrink-0 bg-white">
            <input 
              className="w-full h-[45px] px-4 rounded-xl border border-neutral-200 bg-gray-50 outline-none focus:border-blue-500 transition-all text-sm"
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

          {/* DYNAMIC PLAYER LIST (flex-1 takes available middle space) */}
          <section className="flex-1 bg-[#f0f5ff] p-4 overflow-y-auto space-y-3 custom-scrollbar">
            {loading ? (
              <p className="text-center text-blue-900 mt-10 animate-pulse text-xs">Loading data...</p>
            ) : players.length > 0 ? (
              players.map((player) => (
                <article 
                  key={player.id}
                  onClick={() => setSelectedPlayer(player)}
                  className={`flex items-center p-3 rounded-2xl border-2 transition-all cursor-pointer ${selectedPlayer?.id === player.id ? 'bg-blue-50 border-neutral-900' : 'bg-white border-neutral-100 hover:border-blue-200'}`}
                >
                  <div className="w-8 h-8 bg-[#2b447c] rounded-full flex items-center justify-center text-white text-xs font-bold mr-3">{player.rank || player.id}</div>
                  <img src={player.avatar || 'https://via.placeholder.com/50'} className="w-10 h-10 rounded-full mr-3 bg-gray-100" alt="" />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-neutral-900">{player.name}</div>
                    <div className="text-[10px] text-blue-700 font-bold">{player.game}</div>
                  </div>
                </article>
              ))
            ) : (
              <p className="text-center text-gray-400 mt-10 text-xs">No players found.</p>
            )}
          </section>

          {/* PERFORMANCE FOOTER (Only shows if player selected, sits above Navbar) */}
          {selectedPlayer && (
            <section className="shrink-0 bg-white border-t p-4 h-[180px]">
              <h2 className="text-sm font-bold mb-3 text-gray-800">Player Performance</h2>
              <div className="flex items-center gap-4 mb-4">
                <img src={selectedPlayer.avatar || 'https://via.placeholder.com/60'} className="w-12 h-12 rounded-full border-2 border-blue-100" alt="" />
                <div>
                  <div className="font-bold text-xs">{selectedPlayer.name}</div>
                  <div className="text-blue-600 text-[10px] font-bold uppercase tracking-wider">Rating: {selectedPlayer.rating}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 text-center border-t border-gray-50 pt-3">
                <div><div className="text-lg font-black text-gray-900">{selectedPlayer.tournaments}</div><div className="text-[8px] text-neutral-400 uppercase font-bold">Tourneys</div></div>
                <div><div className="text-lg font-black text-gray-900">{selectedPlayer.winRate}</div><div className="text-[8px] text-neutral-400 uppercase font-bold">Win Rate</div></div>
              </div>
            </section>
          )}

          {/* NAVBAR - Pinned at bottom of the flex column */}
          <Navbar />
        </div>
      </div>
    </div>
  );
};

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