import { useState } from "react";
import { CertificateInformationSection } from "./CertificateInformationSection";
import TournamentVideosSection from "./TournamentVideosSection";
import { UploadCertificateSection } from "./UploadCertificateSection";
import SaveIcone from "../assets/SaveIcone.png";
import Arrow from "../assets/Arrow.png";
import api from "../api/";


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
    if (rank === "1ST") return "Achievement Certificate";
    if (rank === "2ND" || rank === "3RD") return "Participation Certificate";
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
  formData.append("image", file);
  formData.append("rank", rank);

  try {
    const res = await api.post("/api/AI", formData);

    const data = res.data;

    setCertificateInfo({
      certificateType: data?.data?.certificateType ?? null,
      tournamentName: data?.data?.tournamentName ?? null,
      tournamentdate: data?.data?.tournamentdate ?? null,
    });

  } catch (err) {
    console.log("ERROR FULL:", err.response?.data);
    console.log("STATUS:", err.response?.status);
    console.log("ERROR OBJECT:", err);
  } finally {
    setIsLoading(false);
  }
};

  return (
          <div className="min-h-screen flex items-center justify-center bg-black p-6">
  <div className="w-[375px] min-h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        <header className="w-full h-[60px] flex items-center justify-between px-4 bg-gradient-to-r from-blue-900 to-[#08223E] text-white text-lg font-medium shadow rounded-[10px]">
    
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

<<<<<<< HEAD
            <button className="mt-[17px] w-full h-11 flex justify-center items-center gap-2 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-md max-w-md">
=======
            <button className="w-full h-14 rounded-2xl flex justify-center items-center gap-2 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-md max-w-md hover:scale-[1.02] active:scale-95 transition-transform duration-200">
>>>>>>> 6879fbdc053534193591147ca41198097069ea97
              <img className="w-[12px]" alt="Save" src={SaveIcone} />
              <div className="text-white text-lg">
                Submit Tournament Details
              </div>
            </button>


        </div>
      </div>
    </div>
  );
};

export default SubmitTournament;