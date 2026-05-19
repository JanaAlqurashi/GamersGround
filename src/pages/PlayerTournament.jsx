
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlayerProfileTop from "./PlayerProfileTop";
import api from "../api";

export const PlayerTournament = () => {

  const navigate = useNavigate();

  
  const [tournaments, setTournaments] = useState([]);
  const [playerInfo, setPlayerInfo] = useState(null);


useEffect(() => {

  fetch("http://127.0.0.1:8000/api/player-profile", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      setPlayerInfo(data);
    });

  fetch("http://127.0.0.1:8000/api/tournaments", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      setTournaments(data);
    })
    .catch((err) => console.log(err));

}, []);

return (
     <div className="min-h-screen flex items-center justify-center bg-black p-6">
  <div className="w-[375px] min-h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        <PlayerProfileTop playerInfo={playerInfo} />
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
            className="w-full h-14 rounded-2xl flex justify-center items-center gap-2 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-md max-w-md hover:scale-[1.02] active:scale-95 text-white text-lg transition-transform duration-200"
          >
            Submit New Tournament
          </button>

        </div>

      </div>

    </div>
  );
};

export default PlayerTournament;