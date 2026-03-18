import AccountFormSection from "./AccountFormSection";
import CreateAccountButtonSection from "./CreateAccountButtonSection";
import gamersground from "../assets/gamersground.png";
import Arrow from "../assets/arrow.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function CreateAccount() {
  const [selectedAccountType, setSelectedAccountType] = useState("");

  const navigate = useNavigate();
   //the create button submition 
  const handleSubmit = () => {
    if (selectedAccountType === "player") {
      navigate("/PlayerProfInfo");
    } else if (selectedAccountType === "scout") {
      
      navigate("/ScoutproInfo");
    } else {
      alert("Please select an account type");
    }
  };
  
  return (
    <div className="flex flex-col items-center bg-[#e3ecff] border-2 border-neutral-300 rounded-xl w-[375px] mx-auto">
      {/* Header */}
      <header className="w-full h-[61px] flex items-center bg-[#08223e] rounded-t-xl px-4 shadow-md">
        <img src={Arrow} alt="Back arrow" className="w-5 h-5" />
        <h1 className="text-white text-lg ml-24">Create Account</h1>
      </header>

      {/* the Top image with text */}
      <div className="flex flex-col items-center mt-6 w-[327px] ">
        <img
          src={gamersground}
          alt="Gamers Ground"
          className="w-full h-[138px] object-contain"
        />
        <div className="mt-4 text-center text-2xl font-semibold text-neutral-900 bg-[#e3ecff]">
          Join Our Platform
        </div>
      </div>

      <p className="text-center text-sm text-neutral-600 mt-2">
        Create your account to get started
      </p>

      {/* the Form */}
      <AccountFormSection
        selectedAccountType={selectedAccountType}
        setSelectedAccountType={setSelectedAccountType}
      />



      <button
        onClick={handleSubmit}
        type="button"
        className="w-[327px] h-14 bg-[#094379] text-white rounded-xl mt-6 text-base font-medium"
      >
        Create Account
      </button>

      {/* Log in section */}
      <CreateAccountButtonSection />
    </div>
  );
}

export default CreateAccount;
