import { useState } from "react";
import playerIcon from "../assets/player.png";
import organizationIcon from "../assets/organization.png";
import Arrow from "../assets/Arrow.png";
import emailIcon from "../assets/email.png";
import securityIcon from "../assets/security.png";
import retryIcon from "../assets/retry.png";
import profileIcon from "../assets/profile.png";
import { useNavigate } from "react-router-dom";


function ScoutproInfo() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    organizationName: "",
    workEmail: "",
    verificationCode: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit= () => {
    console.log("Navigate to Scout Profile");
  
     navigate("/ScoutProfile");

  };
  const handleformSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
     navigate("/ScoutProfile");

  };

  const handleSendCode = (e) => {
    e.preventDefault();
    console.log("Send verification code to:", formData.workEmail);
  };

  const handleResendCode = (e) => {
    e.preventDefault();
    console.log("Resend verification code");
  };

  return (
    <div className="flex flex-col items-center bg-[#e3ecff] border-2 border-neutral-300 rounded-xl w-[375px] mx-auto">
      {/* Header */}
      <header className="w-[375px] h-[61px] flex items-center bg-[#08223e] rounded-t-xl px-4 shadow-md">
        <img src={Arrow} alt="Back" className="w-5 h-5 cursor-pointer" />
        <h1 className="text-white text-lg ml-24">Scout Profile</h1>
      </header>

      {/* Profile Photo */}
      <div className="flex flex-col items-center mt-6 w-[327px]">
        <button
          type="button"
          className="relative w-[120px] h-[120px] rounded-full overflow-hidden border-2 border-neutral-300 flex items-center justify-center cursor-pointer"
        >
          <img
            src={playerIcon}
            alt="Profile"
            className="w-24 h-24 object-contain"
          />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-grey text-sm">
            Tap to change photo
          </span>
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleformSubmit}
        className="flex flex-col gap-6 mt-6 w-[327px] mb-8"
      >
        {/* Personal Info */}
        <div className="flex flex-col gap-2 bg-white rounded-xl border-2 border-neutral-200 p-4 shadow-sm">
          <h2 className="flex items-center gap-2 text-neutral-900 text-base font-semibold">
            <img
            src={profileIcon}
            alt="player"
            className="w-4 h-4"
            />
            Personal Information
          </h2>

          <label className="text-neutral-700 text-sm">Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            required
            className="w-full h-12 px-3 rounded-lg border-2 border-neutral-300 text-base text-neutral-700"
          />
        </div>

        {/* Organization Details */}
        <div className=" flex flex-col gap-2 bg-white rounded-xl border-2 border-neutral-200 p-4 shadow-sm">
          <h2 className="flex items-center gap-2 text-neutral-900 text-base font-semibold">
            <img
            src={organizationIcon}
            alt="Organization"
            className="w-4 h-4"
            />
            Organization Details
            </h2>


          <label className="text-neutral-700 text-sm">Organization Name *</label>
          <input
            type="text"
            name="organizationName"
            value={formData.organizationName}
            onChange={handleInputChange}
            placeholder="Enter organization name"
            required
            className="w-full h-12 px-3 rounded-lg border-2 border-neutral-300 text-base text-neutral-700"
          />

          <label className="flex items-center gap-2 text-neutral-700 text-sm">
            <img
            src={emailIcon}
            alt="player"
            className="w-4 h-4"
            />Work Email *</label>
          <div className="relative">
            <input
              type="email"
              name="workEmail"
              value={formData.workEmail}
              onChange={handleInputChange}
              placeholder="scout@organization.edu.sa"
              required
              className="w-full h-12 px-3 rounded-lg border-2 border-neutral-300 text-base text-neutral-700"
            />
            <button type="button"
            onClick={handleSendCode}
            className="absolute right-2 top-2 bg-[#094379] border-2 border-neutral-300 rounded-lg px-2 py-1 text-sm text-white"
            >
              Send Code
              </button>
          </div>
        </div>

        {/* Verification Code */}
        <div className="flex flex-col gap-2 bg-white rounded-xl border-2 border-neutral-200 p-4 shadow-sm">
          <label className="flex items-center gap-2 text-neutral-700 text-sm"><img
            src={securityIcon}
            alt="player"
            className="w-4 h-4"
            /> 
            Verification Code *</label>
          <div className="flex gap-2 items-center">
            <input
              type="text"
              name="verificationCode"
              value={formData.verificationCode}
              onChange={handleInputChange}
              placeholder="Enter 4-digit code"
              maxLength={4}
              required
              className="w-24 h-12 px-3 rounded-lg border-2 border-neutral-300 text-base text-neutral-700"
            />
            <button
              type="button"
              onClick={handleResendCode}
              className="bg-neutral-100 text-neutral-500 px-3 py-2 rounded-lg text-sm"
            >
              Resend
            </button>
          </div>
          <p className="text-xs text-neutral-500 mt-1">
            Code will expire in 2 minutes
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full h-14 
bg-gradient-to-r from-blue-900 to-[#08223E] 
text-white rounded-2xl 
flex items-center justify-center gap-2 
shadow-lg 
hover:scale-[1.02] 
active:scale-95 
transition"
        >
          Submit Profile
        </button>
      </form>
    </div>
  );
}

export default ScoutproInfo;
