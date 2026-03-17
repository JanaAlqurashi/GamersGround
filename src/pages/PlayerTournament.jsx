import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import calendar from "../assets/calendar.png";
import treeDots from "../assets/treeDots.png";
import Following from "../assets/Following.png";

export const PlayerTournament = () => {

  const navigate = useNavigate();

  const [player, setPlayer] = useState(null);
  const [tournaments, setTournaments] = useState([]);

 // useEffect(() => {

  //  fetch("/api/player")
    //  .then(res => res.json())
     // .then(data => setPlayer(data));

   // fetch("/api/tournaments")
     // .then(res => res.json())
     // .then(data => setTournaments(data));

 // }, []);

 useEffect(() => {

  setPlayer({
    name: "Player Name",
    role: "Gamer",
    avatar: "/src/assets/Arrow.png",
    followers: 120
  });

  setTournaments([]);

  setTournaments([
    {
      id: 1,
      certificateType: "Gold Certificate",
      tournamentName: "PUBG Championship",
      rank: 1,
      date: "2025-02-10",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
      id: 2,
      certificateType: "Silver Certificate",
      tournamentName: "Free Fire Tournament",
      rank: 2,
      date: "2025-01-20",
      videoUrl: "https://www.w3schools.com/html/movie.mp4"
    }
  ]);

}, []);


  if (!player) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="w-[375px] bg-[#eaf1ff] rounded-3xl p-6 text-center">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-6">

      <div className="w-[375px] bg-[#eaf1ff] rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.6)] overflow-hidden border border-white/10">

        {/* HEADER */}
        <header className="w-full h-[60px] flex items-center justify-between px-4 bg-[#08223e] text-white text-lg font-medium shadow">

          <div></div>

          <span>Player Profile</span>

          <div className="flex gap-3 text-xl">

            {/* CALENDAR BUTTON */}
            <button
              className="hover:scale-110 transition"
            >
              <img src={calendar} alt="Calendar" className="w-5" />
            </button>

            {/* MENU BUTTON */}
            <button
              className="hover:scale-110 transition"
            >
              <img src={treeDots} alt="Menu" className="w-1.5" />
            </button>

          </div>

        </header>

        {/* PLAYER PROFILE */}
        <div className="w-full bg-white flex flex-col items-center pt-6 pb-4">

          {/* PLAYER IMAGE */}
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200">
            <img
              src={player?.avatar}
              alt="player"
              className="w-full h-full object-cover"
            />
          </div>

          {/* NAME */}
          <h2 className="mt-3 text-lg font-semibold text-gray-800">
            {player?.name}
          </h2>

          {/* ROLE */}
          <p className="text-gray-500 text-sm">
            {player?.role}
          </p>

          {/* FOLLOWERS */}
          <button
            className="flex items-center gap-2 mt-2 text-gray-600 text-sm hover:text-blue-600 transition"
          >
            <img src={Following} alt="Following" className="w-4" />
            {player?.followers} Following
          </button>

          {/* TABS */}
          <div className="flex w-full mt-5 border-b">

            <button
              onClick={() => navigate("/playerProfile")}
              className="flex-1 py-2 text-gray-500 text-sm hover:text-blue-600"
            >
              Profile
            </button>

            <button className="flex-1 py-2 text-blue-600 border-b-2 border-blue-600 text-sm font-medium">
              Tournament
            </button>

          </div>

        </div>

        {/* TOURNAMENT LIST */}
        <div className="w-full px-4 mt-4 flex flex-col gap-4">

          {tournaments.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-lg shadow p-4"
            >

              {/* CERTIFICATE TYPE */}
              <h3 className="text-sm font-semibold text-gray-700">
                {item.certificateType}
              </h3>

              {/* TOURNAMENT NAME */}
              <p className="text-blue-600 text-sm mt-1">
                {item.tournamentName}
              </p>

              {/* RANK */}
              <p className="text-xs text-gray-500 mt-1">
                Rank: {item.rank}
              </p>

              {/* DATE */}
              <p className="text-xs text-gray-400 mb-3">
                {item.date}
              </p>

              {/* VIDEO */}
              <div className="w-full h-[170px] bg-black rounded-lg overflow-hidden">

                <video
                  className="w-full h-full object-cover"
                  controls
                >
                  <source src={item.videoUrl} type="video/mp4" />
                </video>

              </div>

            </div>

          ))}

        </div>

        {/* SUBMIT BUTTON */}
        <div className="w-full px-4 mt-6 mb-10">

          <button
           onClick={() => navigate("/submitTournament")}
            className="w-full bg-[#0b5ed7] text-white py-3 rounded-lg"
          >
            Submit New Tournament
          </button>

        </div>

      </div>

    </div>
  );
};

export default PlayerTournament;