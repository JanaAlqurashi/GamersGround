import { useState } from "react";
import { CertificateInformationSection } from "./CertificateInformationSection";
import TournamentVideosSection from "./TournamentVideosSection";
import { UploadCertificateSection } from "./UploadCertificateSection";
import SaveIcone from "../assets/SaveIcone.png";
import Arrow from "../assets/Arrow.png";
import api from "../api/";


export const SubmitTournament = () => {
  const [placement, setPlacement] = useState();
  const [rank, setRank] = useState("");
  const [certificateInfo, setCertificateInfo] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCertificateType, setisCertificateType] = useState("");

const certificateType = (() => {
  if (placement === "no") return "Participation Certificate";

  if (placement === "yes") {
    if (rank === "1ST") return "Achievement Certificate";
    if (rank === "2ND" || rank === "3RD") return "Participation Certificate";
  }
})();

const isFormValid = (() => {
  
    if (!placement) return false;

    if (placement === "yes" && !rank) return false;

    if (!certificateInfo) return false;
    
   if (certificateInfo?.certificateType !== certificateType) {
     alert("Certificate type mismatch!");
      return false;
    }
     return true;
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
  const image = e.target.files[0];
  if (!image) return;

  setFileName(image.name);
  setFileSize((image.size / 1024).toFixed(2) + " KB");
  setIsLoading(true);

  const formData = new FormData();
  formData.append("image", image);
  formData.append("rank", rank);

  try {
    const res = await api.post("/api/AI", formData);


   setCertificateInfo(res.data);

  } catch (err) {
    console.log("ERROR FULL:", err.response?.data);
    console.log("STATUS:", err.response?.status);
    console.log("ERROR OBJECT:", err);
    alert("Upload failed! Please try again.");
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

            <button
                disabled={!isFormValid}
                className={`w-full h-14 rounded-2xl flex justify-center items-center gap-2 
              ${isFormValid 
                 ? "bg-gradient-to-r from-blue-900 to-[#08223E] hover:scale-[1.02]" 
                : "bg-gray-400 cursor-not-allowed"}
                  transition-transform duration-200`}
>
              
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