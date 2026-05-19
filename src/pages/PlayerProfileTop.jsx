import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import calendar from "../assets/calendar.png";
import treeDots from "../assets/treeDots.png";
import Following from "../assets/Following.png";
import avatarImg from "../assets/Arrow.png";
import editIcon from "../assets/edit.svg";

const PlayerProfileTop = ({ playerInfo }) => {
//const PlayerProfileTop = () => { عدلت هنا
  const navigate = useNavigate();
  const location = useLocation();

  function handleTournamentCalenderClick() {
    console.log("Navigate to tournamentCalender");
    navigate("/tournamentCalendar");
  }
  function handleEditClick() {
    console.log("Navigate to EditAcoount");
    navigate("/EditAccount");
  }

  const [player, setPlayer] = useState(null);
//عدلت هنا
  // تعيين بيانات اللاعب
 useEffect(() => {
  fetch("http://127.0.0.1:8000/api/player-profile", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
     setPlayer({
  ...data,
  role: data?.role || "Player",
  followersCount: data?.followersCount || 0,
});
    })
    .catch((err) => console.log(err));
}, []);
  if (!player) {
    return <div className="text-center py-6">Loading...</div>;
  }

  const currentPath = location.pathname;
const currentUser =
  JSON.parse(localStorage.getItem("user"));

const isOwnProfile =
  currentUser?.id === player?.id;
  return (
    <div className="w-full">

      {/* HEADER */}
      <header className="w-full h-[60px] flex items-center justify-between px-4 bg-gradient-to-r from-blue-900 to-[#08223E] text-white text-lg font-medium shadow rounded-[10px]">
        <div></div>
        <span>Player Profile</span>
        <div className="flex gap-3">
          <button
            className="hover:scale-110 transition"
            onClick={handleTournamentCalenderClick}
          >
            <img src={calendar} alt="Calendar" className="w-5" />
          </button>
          
          <button className="hover:scale-110 transition">
            <img src={treeDots} alt="Menu" className="w-1.5" />
          </button>
        </div>
      </header>

      {/* PLAYER INFO */}
      <div className="bg-white flex flex-col items-center pt-6 pb-4 relative">

        {isOwnProfile && (
  <button
    onClick={handleEditClick}
    className="absolute top-2 right-4"
  >
    <img
      src={editIcon}
      alt="Edit"
      className="w-4 mt-2"
    />
  </button>
)}

        {/* PLAYER IMAGE */}
        <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200">
          <img
           src={player?.avatar || avatarImg}
            alt="player"
            className="w-full h-full object-cover"
          />
        </div>

        {/* NAME */}
        <h2 className="mt-3 text-lg font-semibold text-gray-800">
          {player?.name || playerInfo?.name || "Player Name"}
        </h2>

        {/* ROLE */}
        <p className="text-gray-500 text-sm">
          {player?.role || playerInfo?.role || "Player"}
        </p>

        {/* FOLLOWERS */}
        <button
  onClick={() => navigate("/following")}
  className="flex items-center gap-2 mt-2 text-gray-600 text-sm cursor-pointer"
>
  <img src={Following} alt="Following" className="w-4" />
  {player?.followersCount ?? playerInfo?.followersCount ?? 0} Followers
</button>
        

        {/* TABS */}
        <div className="flex w-full mt-5 border-b">

          <button
            onClick={() => navigate("/playerProfile")}
            className={
              currentPath === "/playerProfile"
                ? "flex-1 py-2 text-blue-600 border-b-2 border-blue-600 text-sm font-medium"
                : "flex-1 py-2 text-gray-500 text-sm hover:text-blue-600"
            }
          >
            Profile
          </button>

          <button
            onClick={() => navigate("/PlayerTournament")}
            className={
              currentPath === "/PlayerTournament"
                ? "flex-1 py-2 text-blue-600 border-b-2 border-blue-600 text-sm font-medium"
                : "flex-1 py-2 text-gray-500 text-sm hover:text-blue-600"
            }
          >
            Tournament
          </button>

        </div>
      </div>

    </div>
  );
};

export default PlayerProfileTop;