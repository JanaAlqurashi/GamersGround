import { useState } from "react";
import api from "../api/";
import emailIcon from "../assets/email.png";
import playerIcon from "../assets/player.png";
import scoutIcon from "../assets/scoutIcon.png";
import eyeIcon from "../assets/eye.png";
import gamersground from "../assets/gamersground.png";
import Arrow from "../assets/arrow.png";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const [selectedAccountType, setSelectedAccountType] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  

  const navigate = useNavigate();

  const goBack = () => {
     if (window.history.length > 1) {
        navigate(-1); 
    } else {
        navigate("/"); 
  }
};

    const handleLoginClick = () => {
    console.log("Navigate to login");
    navigate("/Login");
  };

 const passwordRequirements = [
    { id: 1, text: "At least 8 characters", met: password.length >= 8 },
    { id: 2, text: "Contains at least one number", met: /\d/.test(password) },
  ];
const submit = async (e) => {
  e.preventDefault();

  console.log("submit fired ✅");

  try {
    const res = await api.post("http://localhost:8000/api/register", {
      email: email,
      password: password,
      type: selectedAccountType,
    });

    localStorage.setItem('token', res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    if (selectedAccountType === "player") {
      navigate("/PlayerProfInfo");
    } else if (selectedAccountType === "scout") {
      navigate("/ScoutproInfo");
    } else {
      alert("Please select an account type");
    }
  } catch (error) {
  console.log("FULL ERROR:", error);

  alert(error.response?.data?.message || "Error");
}
};

  return (
    <form
      onSubmit={submit}
      className="flex flex-col items-center bg-[#e3ecff] border-2 border-neutral-300 rounded-xl w-[375px] mx-auto"
    >
      {/* Header */}
      <header className="w-full h-[61px] flex items-center bg-gradient-to-r from-blue-900 to-[#08223E] rounded-[10px] px-4 shadow-md">
        <button onClick={goBack} >
        <img src={Arrow} alt="Back arrow" className="w-5 h-5 " />
        </button  >
        <h1 className="text-white text-lg ml-24">Create Account</h1>
      </header>

      {/* Top */}
      <div className="flex flex-col items-center mt-6 w-[327px]">
        <img
          src={gamersground}
          alt="Gamers Ground"
          className="w-full h-[138px] object-contain"
        />
        <div className="mt-4 text-center text-2xl font-semibold text-neutral-900">
          Join Our Platform
        </div>
      </div>

      <p className="text-center text-sm text-neutral-600 mt-2">
        Create your account to get started
      </p>

      {/* Email */}
      <div className="flex flex-col gap-6 mt-6 w-[327px]">
        <div>
          <label className="block mb-1 text-sm text-neutral-900">
            Email Address *
          </label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full pl-10 pr-4 h-14 bg-white rounded-xl border-2 border-neutral-300"
            />
            <img
              src={emailIcon}
              alt="Email icon"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1 text-sm text-neutral-900">
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full pl-4 pr-10 h-14 bg-white rounded-xl border-2 border-neutral-300"
            />
            <img
              src={eyeIcon}
              alt="Toggle password"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-1 mt-2 text-xs text-neutral-600">
            {passwordRequirements.map((req) => (
              <div key={req.id} className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    req.met ? "bg-green-500" : "bg-neutral-300"
                  }`}
                />
                {req.text}
              </div>
            ))}
          </div>
        </div>

        {/* Account Type */}
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-neutral-900">
            Account Type *
          </legend>

          {["player", "scout"].map((type) => (
            <label
              key={type}
              className={`flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer transition mt-1
              ${
                selectedAccountType === type
                  ? "border-[#1d5673] bg-[#f0f7fb]"
                  : "border-neutral-300 bg-white"
              }`}
            >
              <input
                type="radio"
                name="accountType"
                value={type}
                checked={selectedAccountType === type}
                onChange={(e) => setSelectedAccountType(e.target.value)}
                className="hidden"
              />

              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-blue-900 to-[#08223E] rounded-lg shadow-sm">
                <img
                  src={type === "player" ? playerIcon : scoutIcon}
                  alt={`${type} icon`}
                  className="w-8 h-8 object-contain"
                />
              </div>

              <div>
                <div className="font-semibold text-base text-neutral-900 capitalize">
                  {type}
                </div>
                <div className="text-xs text-neutral-600">
                  Register as a {type}
                </div>
              </div>
            </label>
          ))}
        </fieldset>

        {/* Terms */}
        <label className="flex items-center gap-2 mt-2">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="w-5 h-5 border border-black rounded-sm"
          />
          <span className="text-sm text-neutral-600">
            I agree to the Terms of Service
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className=" w-[330px] h-[60px] mt-6  flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-900 to-[#08223E] text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-95"
      >
        Create Account
      </button>

      {/* Login section */}

     <div className="flex flex-col items-center mt-4 gap-1">
      <p className="text-sm text-neutral-600 text-center">
        Already have an account?
      </p>
      <button 
       onClick={handleLoginClick}
        type="button"
        className="text-base font-medium text-neutral-900 underline"
        aria-label="Log in to your account"
        
      >
        
        Log in
      </button>
    </div>

    </form>
  );
}

export default CreateAccount;