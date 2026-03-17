import { useState } from "react";
import { CertificateInformationSection } from "./CertificateInformationSection";
import TournamentVideosSection from "./TournamentVideosSection";
import { UploadCertificateSection } from "./UploadCertificateSection";
import SaveIcone from "../assets/SaveIcone.png";
import Arrow from "../assets/Arrow.png";

export const SubmitTournament = () => {

  const [placement, setPlacement] = useState(null);
  const [rank, setRank] = useState("");
  const [certificateType, setCertificateType] = useState("");

  const handlePlacement = (value) => {
    setPlacement(value);

    if (value === "no") {
      setCertificateType("Participation Certificate");
      setRank("");
    }
  };

  const handleRankChange = (value) => {
    setRank(value);

    if (value === "1") {
      setCertificateType("Achievement Certificate");
    } else if (value === "2" || value === "3") {
      setCertificateType("Participation Certificate");
    }
  };

  return (
    <div className="inline-flex flex-col items-start relative bg-white border-2 border-solid border-[#ced4da]">

      <div className="relative w-[375px] h-[1833px]">

        <div className="absolute -top-px left-0 w-[375px] flex flex-col bg-white">

          <header className="w-[375px] h-[60px] flex bg-[#08223e] rounded-[15px] shadow-shadow">

            <div className="mt-4 w-[343px] ml-4 relative">

              <img
                className="absolute w-[18px] h-[20px]"
                alt="Vector"
                src={Arrow}
              />

              <div className="absolute left-[130px] text-white text-lg">
                New Tournament
              </div>

            </div>

          </header>

          <div className="flex flex-col bg-[#e3ecff]">

            <CertificateInformationSection
              placement={placement}
              rank={rank}
              certificateType={certificateType}
              handlePlacement={handlePlacement}
              handleRankChange={handleRankChange}
            />

            <UploadCertificateSection
              certificateType={certificateType}
            />

            <TournamentVideosSection />

            <footer className="w-[375px] h-[77px] mt-[17px] flex bg-white border-t border-neutral-200">

              <button className="mt-[17px] w-[343px] h-11 ml-4 flex gap-2 bg-[#094379] rounded-lg shadow-boton">

                <img
                  className="w-[12px] ml-[50px]"
                  alt="Vector"
                  src={SaveIcone}
                />

                <div className="text-white text-sm text-center">
                  Submit Tournament Details
                </div>

              </button>

            </footer>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SubmitTournament;