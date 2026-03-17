import calendar from "./calendar.png";
import dots from "./dots.svg";
import propic from "./profile.svg";
import statsIcon from "./stat.svg";
import discord from "./discord.svg";
import insta from "./insta.svg";
import snap from "./snap.svg";
import x from "./x.svg";

// Small reusable components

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
    <div className="max-w-[375px] mx-auto bg-white border rounded-xl overflow-hidden flex flex-col">

      {/* Header */}
      <header className="bg-[#08223e] text-white flex justify-between items-center px-4 py-3">
        <span className="text-lg">Player Profile</span>
        <div className="flex gap-3">
          <img src={calendar} alt="calendar" className="w-5 h-5" />
          <img src={dots} alt="menu" className="w-5 h-5" />
        </div>
      </header>

      {/* Profile card */}
      <section className="flex flex-col items-center py-6 border-b">
        <img src={propic} alt="Player" className="w-28 h-28 mb-4" />
        <h2 className="text-xl font-semibold">Ahmed Al-Rashid</h2>
        <p className="text-sm text-neutral-600">Player</p>

        <button className="mt-3 text-sm bg-neutral-100 px-4 py-1 rounded">
          Following
        </button>
      </section>

      {/* Player info */}
      <section className="bg-neutral-50 px-4 py-5 space-y-3">
        <div className="text-sm text-neutral-700">🎮 Main Game: Valorant</div>
        <div className="text-sm text-neutral-700">📅 Age: 24</div>
        <div className="text-sm text-neutral-700">📧 player@email.com</div>
      </section>

      {/* Social media */}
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

      {/* Tournament participation */}
      <section className="bg-neutral-50 px-4 py-6">
        <div className="bg-blue-50 border rounded-lg p-6 text-center">
          <h3 className="text-lg font-medium">Tournament Participation</h3>
          <p className="text-4xl text-blue-700 my-2">47</p>
          <p className="text-sm text-neutral-600">Total Tournaments</p>
        </div>
      </section>

      {/* Achievements */}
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

      {/* Performance stats */}
      <section className="bg-neutral-50 px-4 py-6">
        <SectionTitle>Performance Stats</SectionTitle>

        <div className="grid grid-cols-2 gap-4">
          <StatCard value="83%" label="Win Rate" />
          <StatCard value="47" label="Tournaments" />
        </div>
      </section>

      {/* Bottom navigation */}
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
  );
}