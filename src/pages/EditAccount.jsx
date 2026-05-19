import React, { useEffect, useState } from "react";//اضفت ذا
import arrow from "../assets/arrow.svg"
import discordIcon from "../assets/discord.png";
import profilepic from "../assets/profile.png";
import xIcon from "../assets/x.svg";
import instagramIcon from "../assets/insta.svg";
import { useNavigate } from "react-router-dom";
import api from "../api";//اضفت ذا

function EditAccount(){

  const navigate = useNavigate();

  const handleBackClick = () => {
    console.log("Navigate to profile");
    navigate("/PlayerProfile");
  };

  const [formData, setFormData] = useState({
    name: "",
    contact_email: "",
    instagram: "",
    x: "",
    discord: "",
    snapchat: "",
  });

  //اضفت ذا
useEffect(() => {
  const fetchProfile = async () => {
    try {
      const response = await api.get("/api/player-profile");

      const player = response.data;
      
      console.log(player);
      
      setFormData({
        name: player.name || "",
        age: player.age || "",
        game: player.game || "",
        contact_email: player.contact_email || "",

        instagram:
          player.social_media?.find(
            (s) => s.platform === "instagram"
          )?.url || "",

        x:
          player.social_media?.find(
            (s) => s.platform === "x"
          )?.url || "",

        snapchat:
          player.social_media?.find(
            (s) => s.platform === "snapchat"
          )?.url || "",

        discord:
          player.social_media?.find(
            (s) => s.platform === "discord"
          )?.url || "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  fetchProfile();
}, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleSubmit = async (e) => {//اضفت ذا
  e.preventDefault();

  try {

    await api.post("/api/update-profile", {
      name: formData.name,
      age: formData.age,
      game: formData.game,
      contact_email: formData.contact_email,
      instagram: formData.instagram,
      x: formData.x,
      discord: formData.discord,
      snapchat: formData.snapchat,
    });

    alert("Profile updated successfully");
    navigate("/PlayerProfile");

  } catch (error) {
    console.log(error.response.data);
console.log(error.response.status);
console.log(error);

    alert("Error updating profile");
}
};
  /*const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };*/

  return (
    <div className="flex flex-col min-h-screen items-center bg-gray-100">
      <form 
        onSubmit={handleSubmit}
        className="w-[375px] bg-white shadow-xl min-h-screen border border-gray-200"
      >
        <header className="flex items-center gap-10 bg-[#08223e] p-5 text-white">
          <button onClick={handleBackClick} type="button">
            <img src={arrow} alt="Back" className="w-5" />
          </button>
          <h1 className="text-lg font-normal">Edit Account</h1>
        </header>

        <div className="flex flex-col items-center py-10 bg-white">
          <img src={profilepic} alt="Profile" className="w-24 h-24" />
          <h2 className="mt-4 text-2xl font-normal text-black">{formData.name}</h2>
        </div>

        <div className="bg-[#e3ecff] p-5 space-y-6">
          <h3 className="text-lg font-semibold text-neutral-900">Personal Information</h3>
          
          <div className="space-y-4">
            <div className="flex flex-col bg-neutral-50 p-4 rounded-lg border border-neutral-200">
              <label className="text-xs text-neutral-500 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="bg-transparent text-base text-neutral-900 outline-none"
              />
            </div>

            <div className="flex flex-col bg-neutral-50 p-4 rounded-lg border border-neutral-200">
              <label className="text-xs text-neutral-500 mb-1">Contact Email</label>
              <input
                type="email"
                name="contact_email"
                value={formData.contact_email}
                onChange={handleChange}
                className="bg-transparent text-base text-neutral-900 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#e3ecff] p-5 border-t-8 border-neutral-100 space-y-6">
          <h3 className="text-lg font-semibold text-neutral-900">Social Media Links</h3>
          
          <div className="space-y-4">
            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
              <label className="text-xs text-neutral-500 mb-2 block">Instagram</label>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg border border-neutral-200">
                  <img src={instagramIcon} alt="Insta" className="w-5" />
                </div>
                <input
                  type="text"
                  name="instagram"
                  value={formData.instagram}
                  onChange={handleChange}
                  className="bg-transparent w-full outline-none text-sm text-neutral-900"
                />
              </div>
            </div>

            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
              <label className="text-xs text-neutral-500 mb-2 block">X</label>
              <div className="flex items-center gap-3">
                <img src={xIcon} alt="X" className="w-10 h-10" />
                <input
                  type="text"
                  name="x"
                  value={formData.x}
                  onChange={handleChange}
                  className="bg-transparent w-full outline-none text-sm text-neutral-900"
                />
              </div>
            </div>

            <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
              <label className="text-xs text-neutral-500 mb-2 block">Discord</label>
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg border border-neutral-200">
                  <img src={discordIcon} alt="Discord" className="w-6" />
                </div>
                <input
                  type="text"
                  name="discord"
                  value={formData.discord}
                  onChange={handleChange}
                  className="bg-transparent w-full outline-none text-sm text-neutral-900"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 bg-white">
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-900 to-[#08223E] text-white text-base rounded-lg"
          >
            
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};
export default EditAccount;