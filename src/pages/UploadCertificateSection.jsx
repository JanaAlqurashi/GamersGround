import { useState } from "react";

export const UploadCertificateSection = ({ certificateType }) => {

  const [certificateInfo, setCertificateInfo] = useState(null);

  const handleUpload = async (e) => {

    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/ocr", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.certificateType !== certificateType) {
      alert("Wrong certificate type uploaded");
      return;
    }

    setCertificateInfo(data);

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Upload Certificate</h2>

      <p>
        <strong>Required Certificate:</strong> {certificateType}
      </p>

      <input
        type="file"
        onChange={handleUpload}
      />

      {certificateInfo && (

        <div style={{ marginTop: "20px" }}>

          <h3>Certificate Information</h3>

          <p>Title: {certificateInfo.title}</p>
          <p>Tournament: {certificateInfo.tournament}</p>
          <p>Date: {certificateInfo.date}</p>
          <p>Rank: {certificateInfo.rank}</p>

        </div>

      )}

    </div>

  );

};

export default UploadCertificateSection;