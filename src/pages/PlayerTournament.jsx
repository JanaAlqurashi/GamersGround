
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlayerProfileTop from "./PlayerProfileTop";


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
return (
     <div className="min-h-screen flex items-center justify-center bg-black p-6">
  <div className="w-[375px] min-h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        <PlayerProfileTop />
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
<<<<<<< HEAD
            className="w-full bg-gradient-to-r from-blue-900 to-[#08223E] text-white py-3 rounded-lg"
=======
            className="w-full h-14 rounded-2xl flex justify-center items-center gap-2 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-md max-w-md hover:scale-[1.02] active:scale-95 text-white text-lg transition-transform duration-200"
>>>>>>> 6879fbdc053534193591147ca41198097069ea97
          >
            Submit New Tournament
          </button>

        </div>

      </div>

    </div>
  );
};

export default PlayerTournament;