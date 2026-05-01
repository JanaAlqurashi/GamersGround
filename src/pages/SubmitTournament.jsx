import { useState } from "react";
import { CertificateInformationSection } from "./CertificateInformationSection";
import TournamentVideosSection from "./TournamentVideosSection";
import { UploadCertificateSection } from "./UploadCertificateSection";
import SaveIcone from "../assets/SaveIcone.png";
import Arrow from "../assets/Arrow.png";

export const SubmitTournament = () => {

  const [placement, setPlacement] = useState(null);
  const [rank, setRank] = useState("");

  const [certificateInfo, setCertificateInfo] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  
  const certificateType = (() => {
    if (placement === "no") return "Participation Certificate";

    if (placement === "yes") {
      if (rank === "1") return "Achievement Certificate";
      if (rank === "2" || rank === "3") return "Participation Certificate";
    }

    return "";
  })();

  const handlePlacement = (value) => {
    setPlacement(value);

    if (value === "no") {
      setRank("");
    }
  };

  const handleRankChange = (value) => {
    setRank(value);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(2) + " KB");
    setIsLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/ocr", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (data.certificateType !== certificateType) {
        alert("Wrong certificate type uploaded");
        setIsLoading(false);
        return;
      }

      setCertificateInfo(data);

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-white border-2 border-[#ced4da]">

      <div className="w-[375px]">

        <header className="h-[60px] flex items-center bg-[#08223e] rounded-[15px] px-4">
    
             <button>
            <img src={Arrow} alt="Back arrow" className="w-5 h-5" />
            </button>

       <div className="flex-1 text-center text-white text-lg">
          New Tournament
           </div>
           </header>


        <div className="flex flex-col bg-[#e3ecff] gap-6 p-4">

          <CertificateInformationSection
            placement={placement}
            rank={rank}
            certificateType={certificateType}
            handlePlacement={handlePlacement}
            handleRankChange={handleRankChange}
          />

          <UploadCertificateSection
            certificateType={certificateType}
            handleUpload={handleUpload}
            certificateInfo={certificateInfo}
            fileName={fileName}
            fileSize={fileSize}
            isLoading={isLoading}
          />

          <TournamentVideosSection />

            <button className="mt-[17px] w-full h-11 flex justify-center items-center gap-2 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-md max-w-md">
              <img className="w-[12px]" alt="Save" src={SaveIcone} />
              <div className="text-white text-sm">
                Submit Tournament Details
              </div>
            </button>


        </div>
      </div>
    </div>
  );
};

export default SubmitTournament;