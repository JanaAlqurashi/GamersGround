import { useState } from "react";

const initialTournaments = [
  {
    id: 1,
    name: "Spring Championship 2025",
    date: "March 15, 2025",
    time: "10:00 AM",
    link: "https://mytournament.example/link",
  },
  {
    id: 2,
    name: "Regional Finals",
    date: "March 22, 2025",
    time: "Not specified",
    link: "https://demo.example/sport-event",
  },
  {
    id: 3,
    name: "Summer League Opening",
    date: "March 28, 2025",
    time: "2:30 PM",
    link: null,
  },
];

function UpcomingTournamentsSection() {
  const [tournaments, setTournaments] = useState(initialTournaments);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this tournament?");
    if (confirmDelete) {
      setTournaments(tournaments.filter((t) => t.id !== id));
    }
  };

  const handleEdit = (id) => {
    console.log("Edit tournament:", id);
  };

  return (
    <div className="shadow-shadow mx-auto w-[343px] flex">
      <div className="w-full flex flex-col bg-white rounded-lg border border-neutral-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🏆</span>
          <h2 className="text-base font-medium text-neutral-900">Upcoming Tournaments</h2>
        </div>

        {tournaments.map((tournament) => (
          <div
            key={tournament.id}
            className="bg-neutral-50 rounded-lg border border-neutral-200 p-3 mb-3 flex justify-between"
          >
            <div className="flex flex-col gap-1">
              <span className="text-sm text-[#1d5673] font-medium">{tournament.name}</span>

              <div className="text-xs text-neutral-600 flex items-center gap-1">
                <span>📅</span>
                {tournament.date}
              </div>

              <div className="text-xs text-neutral-600 flex items-center gap-1">
                <span>⏰</span>
                {tournament.time}
              </div>

              <div className="text-xs flex items-center gap-1">
                <span>🔗</span>
                {tournament.link ? (
                  <a
                    href={tournament.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Open Link
                  </a>
                ) : (
                  <span className="text-neutral-400">Not specified</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 items-end">
              <button
                onClick={() => handleEdit(tournament.id)}
                className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDelete(tournament.id)}
                className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}

        {tournaments.length === 0 && (
          <div className="text-center text-neutral-400 text-sm py-4">No tournaments available</div>
        )}
      </div>
    </div>
  );
}

export default UpcomingTournamentsSection;