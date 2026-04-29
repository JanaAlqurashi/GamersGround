import React, { useState, useEffect, useMemo } from "react";
import { BsFillTrophyFill } from "./BsFillTrophyFill";
// Standard imports for your assets
import stats from "../assets/stat.svg";
import dropdown from "../assets/dropdown.svg"; 
//import vector10 from "./vector-10.svg";
//import vector11 from "./vector-11.svg";


export const SearchPage = () => {
  // --- 1. State Management ---
  const [players, setPlayers] = useState([]); // Data from backend
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [filters, setFilters] = useState({
    game: "All Games",
    gender: "gender",
    age: "Age",
    wins: "Number of Wins"
  });

  // --- 2. Backend Integration ---
  useEffect(() => {
    const fetchPlayerData = async () => {
      try {
        setLoading(true);
        // REPLACE THE URL BELOW WITH YOUR ACTUAL BACKEND ENDPOINT
        // const response = await fetch("https://your-api.com/api/players");
        // const data = await response.json();
        
        // Simulating Backend Response for testing
        const data = [
          { id: 1, rank: 1, name: "Ahmed Al-Rashid", game: "League of Legends", winRate: "28.5%", tournaments: 24, rating: "2,847", avatar: "img-url" },
          { id: 2, rank: 2, name: "Sara Abdullah", game: "Valorant", winRate: "28.0%", tournaments: 18, rating: "2,100", avatar: "img-url" },
        ];

        setPlayers(data);
        setSelectedPlayer(data[0]); // Set first player as default for performance view
      } catch (error) {
        console.error("Error loading players:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayerData();
  }, []);

  // --- 3. Search/Filter Logic ---
  const filteredPlayers = useMemo(() => {
    return players.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (filters.game === "All Games" || p.game === filters.game)
    );
  }, [search, filters.game, players]);

  if (loading) return <div className="w-[375px] h-[824px] flex items-center justify-center">Loading Gamers Ground...</div>;

  return (
    <main className="relative w-[375px] h-[824px] mx-auto bg-white border-2 border-[#ced4da] overflow-hidden font-['Inter']">
      
      {/* HEADER */}
      <header className="h-[53px] bg-[#08223e] flex items-center justify-center text-white text-lg rounded-b-xl shadow-md">
        Search
      </header>

      {/* FILTER SECTION */}
      <section className="p-4 bg-white border-b border-neutral-200 space-y-3">
        <div className="relative">
          <input 
            className="w-full h-[50px] pl-10 pr-4 rounded-lg border border-neutral-300 shadow-sm outline-none"
            placeholder="Search players..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Filter name="game" value={filters.game} options={["All Games", "League of Legends", "Valorant"]} setFilters={setFilters} icon={dropdown} />
          <Filter name="wins" value={filters.wins} options={["Number of Wins", "Highest", "Lowest"]} setFilters={setFilters} icon={dropdown} />
        </div>
      </section>

      {/* DYNAMIC PLAYER LIST */}
      <section className="h-[340px] bg-[#e3ecff] p-4 overflow-y-auto space-y-3">
        {filteredPlayers.map((player) => (
          <article 
            key={player.id}
            onClick={() => setSelectedPlayer(player)}
            className="flex items-center p-3 bg-white rounded-xl border border-neutral-200 shadow-sm cursor-pointer active:scale-95 transition-all"
          >
            <div className="w-8 h-8 bg-[#2b447c] rounded-full flex items-center justify-center text-white text-xs mr-3">{player.rank}</div>
            <img src={player.avatar} className="w-12 h-12 rounded-full mr-3 bg-gray-100" alt={player.name} />
            <div className="flex-1">
              <div className="text-sm font-bold text-neutral-900">{player.name}</div>
              <div className="text-xs text-[#1d5673]">{player.game}</div>
              <div className="flex items-center gap-2 mt-1 text-[10px] text-neutral-600 font-bold uppercase">
                <span className="flex items-center"><BsFillTrophyFill className="mr-1 size-3" /> {player.winRate}</span>
                <span>• {player.tournaments} Tournaments</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* PLAYER PERFORMANCE (Updates on Click) */}
      {selectedPlayer && (
        <section className="absolute bottom-[62px] w-full bg-white border-t border-neutral-200 p-4 h-[260px]">
          <h2 className="text-lg font-semibold mb-3">Player Performance</h2>
          <div className="flex items-center gap-4 mb-4">
            <img src={selectedPlayer.avatar} className="w-14 h-14 rounded-full bg-gray-100" alt="" />
            <div>
              <div className="font-bold text-sm">{selectedPlayer.name}</div>
              <div className="text-neutral-500 text-xs">{selectedPlayer.game} Professional</div>
              <div className="text-indigo-600 text-xs font-bold mt-1">Rating: {selectedPlayer.rating}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 text-center border-t border-gray-100 pt-4">
            <div><div className="text-xl font-bold">{selectedPlayer.tournaments}</div><div className="text-[10px] text-neutral-400 uppercase">Tournaments</div></div>
            <div><div className="text-xl font-bold">{selectedPlayer.winRate}</div><div className="text-[10px] text-neutral-400 uppercase">Win Rate</div></div>
          </div>
        </section>
      )}

      {/* NAVIGATION */}
      <nav className="absolute bottom-0 w-full h-[62px] bg-white border-t border-neutral-200 flex justify-around items-center">
        <NavBtn label="Profile" icon="bg-[url(/profile.svg)]" />
        <NavBtn label="Search" icon="bg-[url(/search.svg)]" active />
        <NavBtn label="Notifications" icon="bg-[url(/notify.svg)]" />
        <NavBtn label="Stats" img={stats} />
      </nav>
    </main>
  );
};

// --- Reusable Small Components ---
const Filter = ({ name, value, options, setFilters, icon }) => (
  <div className="relative border border-neutral-300 rounded-lg h-[45px] flex items-center px-2 bg-white shadow-sm">
    <select 
      className="w-full bg-transparent outline-none text-xs text-neutral-700 appearance-none"
      value={value}
      onChange={(e) => setFilters(prev => ({ ...prev, [name]: e.target.value }))}
    >
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
    <img src={icon} className="absolute right-2 w-3 pointer-events-none" alt="" />
  </div>
);

const NavBtn = ({ label, icon, img, active }) => (
  <button className={`flex flex-col items-center gap-1 ${active ? 'text-black' : 'text-neutral-400'}`}>
    {img ? <img src={img} className="w-6 h-5" alt="" /> : <div className={`w-5 h-5 ${icon} bg-contain bg-no-repeat`} />}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);