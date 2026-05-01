import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Avatar from "../assets/player.png";
import Arrow from "../assets/Arrow.png";
import MaleIcon from "../assets/male.png";
import FemaleIcon from "../assets/female.png";
import SubmitIcon from "../assets/right.png";
import api from "../api/";

function PlayerProfInfo() {
  const [ageError, setAgeError] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    mainGame: "",
    gender: "",
  });

  const [profileImage, setProfileImage] = useState(null);

  const handleAgeChange = (value) => {
    const today = new Date();
    const birthDate = new Date(value);
    const age = today.getFullYear() - birthDate.getFullYear();

    if (age < 10 || age > 99) {
      setAgeError("Age must be between 10 and 99");
    } else {
      setAgeError("");
    }

    setFormData((prev) => ({ ...prev, age: value }));
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenderSelect = (gender) => {
    setFormData((prev) => ({ ...prev, gender }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const birthDate = new Date(formData.age);
    const age = new Date().getFullYear() - birthDate.getFullYear();

    try {
      await api.post('/api/player-profile', {
        name: formData.name,
        age: age,                // ✅ رقم مو تاريخ
        game: formData.mainGame, // ✅ game مو mainGame
        gender: formData.gender,
        
      });

      alert("Success!");
      navigate("/PlayerProfile");
    } catch (err) {
      alert("Error!");
      alert(err.response?.data?.message || "Error");
      console.error(err);
    }
  };

  const isFormValid =
    formData.name &&
    formData.age &&
    formData.mainGame &&
    formData.gender &&
    !ageError;

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-[#08223E] flex items-center justify-center p-6">
      <div className="w-[375px] bg-[#eaf1ff] rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.6)] overflow-hidden border border-white/10">

        {/* Header */}
        <header className="relative h-56 bg-gradient-to-r from-blue-900 to-[#08223E] flex flex-col items-center justify-center">
=======
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[375px] h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        {/* Header */}
        <header className="relative h-56 bg-gradient-to-r from-blue-900 to-[#08223E] flex flex-col items-center justify-center rounded-[12px] shadow-[0px_8px_24px_#00000040]">
>>>>>>> 6879fbdc053534193591147ca41198097069ea97
          <button className="absolute top-5 left-5 opacity-80 hover:opacity-100 transition">
            <img src={Arrow} alt="Back" className="w-5" />
          </button>

          <h1 className="text-white text-xl font-semibold">Player Profile</h1>

          <div className="mt-5 flex flex-col items-center">
            <input
              type="file"
              accept="image/*"
              id="profileUpload"
              className="hidden"
              onChange={handleImageChange}
            />

            <label
              htmlFor="profileUpload"
              className="w-28 h-28 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg cursor-pointer hover:scale-105 transition"
            >
              <img
                src={profileImage || Avatar}
                alt="Avatar"
                className="w-16 h-20 object-cover rounded-lg"
              />
            </label>

            <span className="text-white text-sm mt-3 opacity-80">
              Tap to change photo
            </span>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 space-y-6">

          {/* Info Alert */}
          <div className="bg-white rounded-xl p-4 shadow-sm text-sm text-gray-600">
            This information is used to register a new player.
            Please ensure all details are accurate.
          </div>

          {/* Name */}
          <div>
            <label className="text-sm text-gray-700">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="w-full h-12 mt-1 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition"
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="text-sm text-gray-700">
              Age <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.age}
              onChange={(e) => handleAgeChange(e.target.value)}
              className={`w-full h-12 mt-1 px-4 rounded-xl border ${
                ageError ? "border-red-500" : "border-gray-300"
              } focus:ring-2 focus:ring-blue-400 outline-none transition`}
              required
            />
            {ageError && (
              <p className="text-red-500 text-xs mt-1">{ageError}</p>
            )}
          </div>

          {/* Main Game */}
          <div>
            <label className="text-sm text-gray-700">
              Main Game <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.mainGame}
              onChange={(e) => handleInputChange("mainGame", e.target.value)}
              className="w-full h-12 mt-1 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition bg-white"
              required
            >
              <option value="">Choose your game</option>
              <option value="counter-strike-2">Counter-Strike 2</option>
              <option value="call-of-duty-warzone">Call of Duty: Warzone</option>
              <option value="overwatch-2">Overwatch 2</option>
              <option value="pubg">PUBG: Battlegrounds</option>
              <option value="league-of-legends">League of Legends</option>
              <option value="dota-2">Dota 2</option>
              <option value="honor-of-kings">Honor of Kings</option>
              <option value="ea-sports-fc-24">EA Sports FC 24</option>
              <option value="teamfight-tactics">Teamfight Tactics</option>
              <option value="hearthstone">Hearthstone</option>
              <option value="street-fighter-6">Street Fighter 6</option>
              <option value="tekken-8">Tekken 8</option>
              <option value="mobile-legends">Mobile Legends: Bang Bang</option>
              <option value="free-fire">Free Fire</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm text-gray-700">
              Gender <span className="text-red-500">*</span>
            </label>

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => handleGenderSelect("male")}
                className={`flex-1 h-12 rounded-xl border-2 flex items-center justify-center gap-2 transition ${
                  formData.gender === "male"
                    ? "bg-blue-200 border-blue-600"
                    : "bg-white border-gray-300"
                }`}
              >
                <img src={MaleIcon} alt="" className="w-4" />
                Male
              </button>

              <button
                type="button"
                onClick={() => handleGenderSelect("female")}
                className={`flex-1 h-12 rounded-xl border-2 flex items-center justify-center gap-2 transition ${
                  formData.gender === "female"
                    ? "bg-pink-200 border-pink-600"
                    : "bg-white border-gray-300"
                }`}
              >
                <img src={FemaleIcon} alt="" className="w-4" />
                Female
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`w-full h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition ${
              isFormValid
                ? "bg-gradient-to-r from-blue-900 to-[#08223E] text-white hover:scale-[1.02] active:scale-95"
                : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
          >
            <img src={SubmitIcon} alt="" className="w-4" />
            Submit Profile
          </button>

        </div>
      </div>
    </div>
  );
}

export default PlayerProfInfo;