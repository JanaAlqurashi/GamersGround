import calendar from "../assets/calendar.png";
import dots from "../assets/dots.svg";
import PlayerProfileTop from "./PlayerProfileTop"
import propic from "../assets/profile.png";
import statsIcon from "../assets/stat.svg";
import insta from "../assets/insta.svg";
import snap from "../assets/snapchat.png";
import x from "../assets/x.svg";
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
  return (
     <div className="min-h-screen flex items-center justify-center bg-black p-6">
  <div className="w-[375px] min-h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">
    
      <PlayerProfileTop/>

      {/* Player info */}
      <section className="bg-neutral-50 px-4 py-5 space-y-3">
        <div className="text-sm text-neutral-700"><img src={game} alt="game" className="inline w-4 h-4" /> Main Game: Valorant</div>
        <div className="text-sm text-neutral-700"><img src={age} alt="age" className="inline w-4 h-4" /> Age: 24</div>
        <div className="text-sm text-neutral-700"><img src={conemail} alt="email" className="inline w-5 h-4" /> Contact Email:</div>
      </section>

  
      <section className="px-4 py-6">
        <SectionTitle>Social Media</SectionTitle>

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

      <section className="bg-neutral-50 px-4 py-6">
        <div className="bg-blue-50 border rounded-lg p-6 text-center">
          <h3 className="text-lg font-medium">Tournament Participation</h3>
          <p className="text-4xl text-blue-700 my-2">47</p>
          <p className="text-sm text-neutral-600">Total Tournaments</p>
        </div>
      </section>

      <section className="px-4 py-6 space-y-4">
        <SectionTitle>Achievements</SectionTitle>

        <TrophyCard
          icon="/gold.svg"
          title="Gold Trophy"
          subtitle="First Place"
          count={12}
        />
        <TrophyCard
          icon="/silver.svg"
          title="Silver Trophy"
          subtitle="Second Place"
          count={18}
        />
        <TrophyCard
          icon="/bronze.svg"
          title="Bronze Trophy"
          subtitle="Third Place"
          count={9}
        />
      </section>

      
      <section className="bg-neutral-50 px-4 py-6">
        <SectionTitle>Performance Stats</SectionTitle>

        <div className="grid grid-cols-2 gap-4">
          <StatCard value="83%" label="Win Rate" />
          <StatCard value="47" label="Tournaments" />
        </div>
      </section>

    
      <nav className="border-t py-3 px-6 flex justify-between text-xs text-neutral-600">
        <div className="flex flex-col items-center">
          👤
          <span>Profile</span>
        </div>
        <div className="flex flex-col items-center">
          🔍
          <span>Search</span>
        </div>
        <div className="flex flex-col items-center">
          🔔
          <span>Notifications</span>
        </div>
        <div className="flex flex-col items-center">
          <img src={statsIcon} alt="stats" className="w-6 h-6" />
          <span>Statistics</span>
        </div>
      </nav>

    </div>
    </div>
    
  );
}