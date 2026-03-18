export const CertificateInformationSection = ({
  placement,
  rank,
  handlePlacement,
  handleRankChange
}) => {

  const certificateType = () => {
    if (placement === "no") return "Participation Certificate";

    if (placement === "yes") {
      if (rank === "1") return "Achievement Certificate";
      if (rank === "2" || rank === "3") return "Participation Certificate";
    }

    return "";
  };

  return (

    <div className="bg-neutral-100 p-6 rounded-xl shadow-md max-w-lg">

      <h2 className="text-xl font-bold mb-2">
        Tournament Placement
      </h2>

      <p className="text-center text-sm text-neutral-600 mt-2">
        Did you achieve a top placement (1st,2nd,3rd) in the tournament?
      </p>

      <div className="flex gap-4 mt-5">

        <button
          className={`flex-1 py-2 rounded-lg border transition
          ${placement === "yes"
            ? "text-white border-transparent"
            : "bg-white border-neutral-300"
          }`}
          style={placement === "yes" ? { backgroundColor: "#08223e" } : {}}
          onClick={() => handlePlacement("yes")}
        >
          Yes
        </button>

        <button
          className={`flex-1 py-2 rounded-lg border transition
          ${placement === "no"
            ? "text-white border-transparent"
            : "bg-white border-neutral-300"
          }`}
          style={placement === "no" ? { backgroundColor: "#08223e" } : {}}
          onClick={() => handlePlacement("no")}
        >
          No
        </button>

      </div>

      {placement === "yes" && (
        <div className="mt-5">

          <p className="text-sm text-neutral-700 mb-2">
            Select Your Rank
          </p>

          <select
            className="w-full border border-neutral-300 rounded-lg p-2"
            value={rank}
            onChange={(e) => handleRankChange(e.target.value)}
          >
            <option value="">Choose rank</option>
            <option value="1">1st</option>
            <option value="2">2nd</option>
            <option value="3">3rd</option>
          </select>

        </div>
      )}

      {certificateType() && (
        <div className="mt-5 flex items-center gap-3 bg-white border border-neutral-200 rounded-lg p-4">

          <div
            className="w-5 h-5 rounded-full"
            style={{ backgroundColor: "#08223e" }}
          ></div>

          <div>
            <p className="text-xs text-neutral-500">
              Certificate Type
            </p>

            <p className="font-medium">
              {certificateType()}
            </p>
          </div>

        </div>
      )}

    </div>
  );
};

export default CertificateInformationSection;