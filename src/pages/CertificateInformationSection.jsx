export const CertificateInformationSection = ({
  placement,
  rank,
  certificateType,
  handlePlacement,
  handleRankChange
}) => {

  return (

    <div style={{ padding: "20px" }}>

      <h2>Tournament Placement</h2>

      <p>Did you achieve a top placement?</p>

      <button onClick={() => handlePlacement("yes")}>
        Yes
      </button>

      <button onClick={() => handlePlacement("no")}>
        No
      </button>

      {placement === "yes" && (

        <div style={{ marginTop: "10px" }}>

          <p>Select Your Rank</p>

          <select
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

      {certificateType && (

        <div style={{ marginTop: "20px" }}>

          <strong>Certificate Type:</strong> {certificateType}

        </div>

      )}

    </div>

  );

};

export default CertificateInformationSection;