import api from "../api";

function UpcomingTournamentsSection({ tournaments, setTournaments }) {

  const handleDelete = async (id) => {
<<<<<<< HEAD
    const confirmDelete = window.confirm("Are you sure you want to delete this tournament?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/api/tournaments/${id}`);
      setTournaments(tournaments.filter((t) => t.id !== id));
    } catch (error) {
      console.log(error);
=======

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this tournament?"
    );

    if (!confirmDelete) return;

    try {

      await api.get("http://localhost:8000/sanctum/csrf-cookie");

      await api.delete(`http://localhost:8000/api/tournaments/${id}`);

      setTournaments(tournaments.filter((t) => t.id !== id));

    } catch (err) {

      console.log(err);

>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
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
          <h2 className="text-base font-medium text-neutral-900">
            Upcoming Tournaments
          </h2>
        </div>

        {tournaments.map((tournament) => (

          <div
            key={tournament.id}
            className="bg-neutral-50 rounded-lg border border-neutral-200 p-3 mb-3 flex justify-between"
          >

            <div className="flex flex-col gap-1">

              <span className="text-sm text-[#1d5673] font-medium">
                {tournament.tournamentName}
              </span>

              <div className="text-xs text-neutral-600 flex items-center gap-1">
                <span>📅</span>
                {tournament.upcomingTournamentDate}
              </div>

              <div className="text-xs text-neutral-600 flex items-center gap-1">
                <span>⏰</span>
                {tournament.tournamentStartTime || "Not specified"}
              </div>

              <div className="text-xs flex items-center gap-1">
                <span>🔗</span>

                {tournament.tournamentLinkURL ? (
                  <a
                    href={tournament.tournamentLinkURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Open Link
                  </a>
                ) : (
                  <span className="text-neutral-400">
                    Not specified
                  </span>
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
          <div className="text-center text-neutral-400 text-sm py-4">
            No tournaments available
          </div>
        )}

      </div>
    </div>
  );
}

export default UpcomingTournamentsSection;