//this is the log in page
import { useState } from "react";
import playerIcon from "../assets/player.png";
import scoutIcon from "../assets/scout.png";

function Loguin() {
  const [playerUsername, setPlayerUsername] = useState("");
  const [playerPassword, setPlayerPassword] = useState("");
  const [scoutId, setScoutId] = useState("");
  const [scoutPassword, setScoutPassword] = useState("");

  const handlePlayerLogin = (e) => {
    e.preventDefault();
    console.log("Player login:", { playerUsername, playerPassword });
  };

  const handleScoutLogin = (e) => {
    e.preventDefault();
    console.log("Scout login:", { scoutId, scoutPassword });
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-[#111010] p-4 m-0">
      
      <div className="w-full max-w-[375px] bg-[#e2ecff] rounded-xl overflow-hidden shadow-2xl border border-[#ced4da] flex flex-col">
        
        <header className="w-full h-[60px] flex items-center justify-center bg-[#07223d] shrink-0">
          <h1 className="text-white text-xl font-bold">Gamers Ground</h1>
        </header>

        <main className="p-4 flex flex-col gap-6 overflow-y-auto">
          
          {/* قسم دخول اللاعب */}
          <section className="bg-white p-6 rounded-lg border border-neutral-200 shadow-lg">
            <div className="flex flex-col items-center mb-4">
              
              {/* تصغير الدائرة الملونة */}
              <div className="w-12 h-12 bg-[#27607d] rounded-full flex items-center justify-center mb-2">
                {/* تصغير الصورة لتكون أيقونة صغيرة بالمنتصف */}
                <img 
                  src={playerIcon} 
                  alt="Player" 
                  className="w-6 h-6 object-contain" 
                />
              </div>

              <h2 className="text-neutral-900 text-lg font-bold text-center">Player Login</h2>
              <p className="text-neutral-600 text-[10px] text-center mt-1">Access your gaming profile and stats</p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handlePlayerLogin}>
              <div className="flex flex-col gap-1">
                <label className="text-neutral-700 text-sm font-medium" htmlFor="player-username">Username</label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="player-username"
                  placeholder="Enter username"
                  type="text"
                  value={playerUsername}
                  onChange={(e) => setPlayerUsername(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-neutral-700 text-sm font-medium" htmlFor="player-password">Password</label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="player-password"
                  placeholder="Enter password"
                  type="password"
                  value={playerPassword}
                  onChange={(e) => setPlayerPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="w-full h-10 bg-[#094379] text-white rounded-md font-bold hover:bg-[#0a4f8a] active:scale-95 transition-all shadow-md mt-2">
                Login as Player
              </button>
            </form>
          </section>

          {/* قسم دخول الكشاف */}
          <section className="bg-white p-6 rounded-lg border border-neutral-200 shadow-lg">
            <div className="flex flex-col items-center mb-4">
              
              {/* تصغير الدائرة الملونة */}
              <div className="w-12 h-12 bg-[#1d5673] rounded-full flex items-center justify-center mb-2">
                {/* تصغير الصورة لتكون أيقونة صغيرة بالمنتصف */}
                <img 
                  src={scoutIcon} 
                  alt="Scout" 
                  className="w-6 h-6 object-contain" 
                />
              </div>

              <h2 className="text-neutral-900 text-lg font-bold text-center">Scout Login</h2>
              <p className="text-neutral-600 text-[10px] text-center mt-1">Discover and analyze gaming talent</p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleScoutLogin}>
              <div className="flex flex-col gap-1">
                <label className="text-neutral-700 text-sm font-medium" htmlFor="scout-id">Scout ID</label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="scout-id"
                  placeholder="Enter scout ID"
                  type="text"
                  value={scoutId}
                  onChange={(e) => setScoutId(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-neutral-700 text-sm font-medium" htmlFor="scout-password">Password</label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="scout-password"
                  placeholder="Enter password"
                  type="password"
                  value={scoutPassword}
                  onChange={(e) => setScoutPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="w-full h-10 bg-[#094379] text-white rounded-md font-bold hover:bg-[#0a4f8a] active:scale-95 transition-all shadow-md mt-2">
                Login as Scout
              </button>
            </form>
          </section>

          <nav className="flex flex-col gap-2 pb-4">
            <a href="#" className="text-[#4e329c] text-sm text-center hover:underline font-medium">Forgot Password?</a>
            <a href="#" className="text-[#4e329c] text-sm text-center hover:underline font-medium">Create Account</a>
          </nav>
        </main>
      </div>
    </div>
  );
}

export default Loguin;