export const CertificateInformationSection = ({
  placement,
  rank,
  certificateType,
  handlePlacement,
  handleRankChange
}) => {

  return (
    <div className="bg-neutral-100 p-6 rounded-xl shadow-md max-w-lg">

      <h2 className="text-xl font-bold mb-2">
        Tournament Placement
      </h2>

      <p className="text-center text-sm text-neutral-600 mt-2">
        Did you achieve a top placement (1st,2nd,3rd)?
      </p>

      <div className="flex gap-4 mt-5">

        <button
          className={`flex-1 py-2 rounded-lg border ${
            placement === "yes"
              ? "text-white border-transparent"
              : "bg-white border-neutral-300"
          }`}
          style={placement === "yes" ? { backgroundColor: "#08223e" } : {}}
          onClick={() => handlePlacement("yes")}
        >
          Yes
        </button>

        <button
          className={`flex-1 py-2 rounded-lg border ${
            placement === "no"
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

          <p className="text-sm mb-2">Select Rank</p>

          <select
            className="w-full border rounded-lg p-2"
            value={rank}
            onChange={(e) => {
              handleRankChange(e.target.value);
              handlePlacement("yes");
            }}
          >
            <option value="">Choose rank</option>
            <option value="1ST">1ST</option>
            <option value="2ND">2ND</option>
            <option value="3RD">3RD</option>
          </select>

        </div>
      )}

      {certificateType && (
        <div className="mt-5 bg-white border rounded-lg p-4">
          <p className="text-xs text-neutral-500">Certificate Type</p>
          <p className="font-medium">{certificateType}</p>
        </div>
      )}

    </div>
  );
};

export default CertificateInformationSection;