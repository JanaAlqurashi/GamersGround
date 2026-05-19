import calendar from "../assets/calendar.png";
import dots from "../assets/dots.svg";
import PlayerProfileTop from "./PlayerProfileTop"
import propic from "../assets/profile.png";
import statsIcon from "../assets/stat.svg";
import insta from "../assets/insta.svg";
import snap from "../assets/snapchat.png";
import x from "../assets/x.svg";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";//اضفت ذاعشان نخزن البيانات واذا فتحت الصفحه تجي البيانات
import api from "../api";//اضفت ذا
import Navbar from "./Navbar"
import game from "../assets/game.png";
import conemail from "../assets/conemail.png";
import age from "../assets/age.png";
import discord from "../assets/discord.png";


const SectionTitle = ({ children }) => (
  
  <h2 className="text-lg font-semibold text-neutral-900 mb-4">
    {children}
  </h2>
);

const StatCard = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center bg-white border rounded-lg p-4 w-full">
    <span className="text-2xl text-blue-700 font-semibold">{value}</span>
    <span className="text-sm text-neutral-600">{label}</span>
  </div>
);

const TrophyCard = ({ icon, title, subtitle, count }) => (
  <div className="flex justify-between items-center bg-blue-50 border rounded-lg p-4">
    <div className="flex items-center gap-3">
      <div
        className="w-12 h-12 rounded-full bg-white bg-center bg-no-repeat bg-contain"
        style={{ backgroundImage: `url(${icon})` }}
      />
      <div>
        <h3 className="text-base font-medium text-neutral-900">
          {title}
        </h3>
        <p className="text-sm text-neutral-600">{subtitle}</p>
      </div>
    </div>
    <span className="text-xl font-semibold">{count}</span>
  </div>
);

export default function PlayerProfile() {

  const [playerInfo, setPlayerInfo] = useState(null);//اضفت ذا 

const [tournaments, setTournaments] = useState([]);

const totalTournaments = tournaments.length;

const gold = tournaments.filter(t => t.rank === "1ST").length;

const silver = tournaments.filter(t => t.rank === "2ND").length;

const bronze = tournaments.filter(t => t.rank === "3RD").length;

const winRate =
  totalTournaments > 0
    ? Math.round((gold / totalTournaments) * 100) + "%"
    : "0%";

const stats = {
  totalTournaments,
  gold,
  silver,
  bronze,
  winRate
};


useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await api.get("/api/player-profile");
      setPlayerInfo(res.data);

      const tournamentsRes = await api.get("/api/tournaments");
      setTournaments(tournamentsRes.data);

    } catch (err) {
      console.error(err);
    }
  };

  fetchProfile();

}, []);

const handleFollow = async (playerId) => {
  try {
    const response = await api.post(`/follow/${playerId}`);

    console.log(response.data);

  } catch (error) {
    console.log(error);
  }
};
 const currentUser = JSON.parse(localStorage.getItem("user"));

const isOwnProfile = currentUser?.id === playerInfo?.id;
  return (
     <div className="min-h-screen flex items-center justify-center bg-black p-6">
  <div className="w-[375px] min-h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">
    {/* <PlayerProfileTop/>عدلت هنا كان*/}
      <PlayerProfileTop playerInfo={playerInfo} />

      {/* Player info */}
      <section className="bg-neutral-50 px-4 py-5 space-y-3">
        <div className="text-sm text-neutral-700"><img src={game} alt="game" className="inline w-4 h-4" /> Main Game: {playerInfo?.game || "Valorant"}</div>
        <div className="text-sm text-neutral-700"><img src={age} alt="age" className="inline w-4 h-4" />Age: {playerInfo?.age || "24"}</div>
        <div className="text-sm text-neutral-700"><img src={conemail} alt="email" className="inline w-5 h-4" /> Contact Email: {playerInfo?.contact_email}</div>
      </section>
<section className="px-4 py-6">
  <SectionTitle>SocialMedia</SectionTitle>

  <div className="grid grid-cols-4 gap-3">

    {playerInfo?.social_media?.map((social, i) => (
      <a
        key={i}
        href={social.url}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center gap-2 border rounded-xl p-3"
      >
        <img
          src={
            social.platform === "x"
              ? x
              : social.platform === "instagram"
              ? insta
              : social.platform === "snapchat"
              ? snap
              : discord
          }
          alt="social"
          className="w-6 h-6"
        />

        <span className="text-xs text-neutral-600">
         {
  social.url
    .split("/")
    .pop()
    ?.split("?")[0]
}
        </span>
      </a>
    ))}

  </div>
</section>
  {/*
      <section className="px-4 py-6">
        <SectionTitle>Social Media</SectionTitle>

        <div className="grid grid-cols-4 gap-3">

  {playerInfo?.social_media?.map((social, i) => (

    <a
      key={i}
      href={social.url}
      target="_blank"
      rel="noreferrer"
      className="flex flex-col items-center gap-2 border rounded-xl p-3"
    >

      <img
        src={
          social.platform === "x"
            ? x
            : social.platform === "instagram"
            ? insta
            : social.platform === "snapchat"
            ? snap
            : discord
        }
        alt="social"
        className="w-6 h-6"
      />

      <span className="text-xs text-neutral-600">
        {social.platform}
      </span>

    </a>

  ))}

</div>
{/*
        <div className="grid grid-cols-4 gap-3">
          {[x, insta, snap, discord].map((icon, i) => (
            <button
              key={i}
              className="flex flex-col items-center gap-2 bg-neutral-100 p-3 rounded-lg border"
            >
              <img src={icon} alt="social" className="w-6 h-6" />
              <span className="text-xs text-neutral-600">
                {["X", "Instagram", "Snapchat", "Discord"][i]}
              </span>
            </button>
          ))}
        </div>
       
      </section> 
 */}
      <section className="bg-neutral-50 px-4 py-6">
        <div className="bg-blue-50 border rounded-lg p-6 text-center">
          <h3 className="text-lg font-medium">Tournament Participation</h3>
          <p className="text-4xl text-blue-700 my-2"> {stats.totalTournaments}</p>
          <p className="text-sm text-neutral-600">Total Tournaments</p>
        </div>
      </section>

      <section className="px-4 py-6 space-y-4">
        <SectionTitle>Achievements</SectionTitle>

        <TrophyCard
          icon="/gold.svg"
          title="Gold Trophy"
          subtitle="First Place"
          count={stats.gold}
        />
        <TrophyCard
          icon="/silver.svg"
          title="Silver Trophy"
          subtitle="Second Place"
         count={stats.silver}
        />
        <TrophyCard
          icon="/bronze.svg"
          title="Bronze Trophy"
          subtitle="Third Place"
          count={stats.bronze}
        />
      </section>

      
      <section className="bg-neutral-50 px-4 py-6">
        <SectionTitle>Performance Stats</SectionTitle>

        <div className="grid grid-cols-2 gap-4">
          <StatCard value={stats.winRate} label="Win Rate" />
          <StatCard value={stats.totalTournaments} label="Tournaments" />
        </div>
      </section>

      {/* Bottom navigation */}
      {
  !isOwnProfile && (
    <button
      onClick={() => handleFollow(player.id)}
      className="w-full h-10 bg-gradient-to-r from-blue-900 to-[#08223E] text-white rounded-md font-bold hover:bg-[#0a4f8a] active:scale-95 transition-all shadow-md mt-2"
    >
      Follow
    </button>
  )
}
       <Navbar />

    </div>
    </div>
    
  );
}