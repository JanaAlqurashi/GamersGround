import { useState } from "react";
import api from "../api/";
import emailIcon from "../assets/email.png";
import playerIcon from "../assets/player.png";
import scoutIcon from "../assets/scoutIcon.png";
import eyeIcon from "../assets/eye.png";

function AccountFormSection({ selectedAccountType, setSelectedAccountType }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const passwordRequirements = [
    { id: 1, text: "At least 8 characters", met: password.length >= 8 },
    { id: 2, text: "Contains at least one number", met: /\d/.test(password) },
  ];

  const submit = async (e) => {
    e.preventDefault();

    await api.get("/sanctum/csrf-cookie");

    await api.post("/api/register", {
       email: email,
        password: password,
       type: selectedAccountType
    });

  };


  return (
    <div className="flex flex-col gap-6 mt-6 w-[327px]">

      {/* Email */}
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
            className={`flex items-center gap-4 p-3 rounded-xl border-2 cursor-pointer transition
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

            <div className="w-12 h-12 flex items-center justify-center bg-[#094379] rounded-lg shadow-sm">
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
  );
}

export default AccountFormSection;
