import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TournamentModal from "./TournamentModal";
import TournamentCalendarSection from "./TournamentCalendarSection";
import AddTournamentButtonSection from "./AddTournamentButtonSection";
import UpcomingTournamentsSection from "./UpcomingTournamentsSection";
import api from "../api";

import arrow from "../assets/arrow.png";
import calender from "../assets/calendar.png";
import vector from "../assets/calendar.png";

import api from "../api";

function TournamentCalendar() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [tournaments, setTournaments] = useState([]);

<<<<<<< HEAD
  useEffect(() => {
    api.get("/api/tournaments")
      .then(res => setTournaments(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSaveTournament = async (newData) => {
    try {
      await api.get("/sanctum/csrf-cookie");
      const res = await api.post("/api/tournaments", newData);
      setTournaments([res.data, ...tournaments]);
      setShowModal(false);
=======
  // tournaments from backend
  const [tournaments, setTournaments] = useState([]);

  // fetch tournaments
  useEffect(() => {
    api
      .get("/api/tournaments")
      .then((res) => setTournaments(res.data))
      .catch((err) => console.log(err));
  }, []);

  // save tournament
  const handleSaveTournament = async (newData) => {
    try {
      const res = await api.post("/api/tournaments", {
        name: newData.name,
        date: newData.date,
        time: newData.time,
        link: newData.link,
      });

      // add new tournament instantly to UI
      setTournaments([res.data, ...tournaments]);

      // close modal
      setShowModal(false);

>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
    } catch (error) {
      console.log(error);
    }
  };

  const handleBackClick = () => {
    navigate("/PlayerProfile");
  };

  return (
    <div className="flex justify-center flex-col min-h-screen bg-white border-2 border-solid border-[#ced4da] relative">

      <div className="relative w-[375px] h-[1065.3px] mx-auto overflow-hidden">

        <div className="h-[1065px] flex flex-col bg-white">

          {/* HEADER */}
          <header className="w-[375px] h-[69px] flex bg-neutral-900 rounded-[15px] border-b border-neutral-800 shadow-sm">

            <div className="w-[375px] h-[68px] relative bg-[#08223e] rounded-[15px]">

              <div className="absolute top-[13px] left-[22px] w-[343px] h-9 flex bg-[#08223e]">

                <div className="mt-1 w-[206.67px] h-7 ml-[35px] flex gap-[6.5px]">

                  <div className="mt-px w-6 h-6 relative ml-1">
                    <img
                      className="absolute w-[91.67%] h-[87.50%] top-[12.50%] left-[8.33%]"
                      alt="Calender"
                      src={calender}
                    />
                  </div>

                  <div className="w-[199.85px] h-[29px] text-white text-lg leading-7 font-normal">
                    Tournament Calendar
                  </div>

                </div>
              </div>

              <button
                onClick={handleBackClick}
                className="absolute top-[11px] left-[11px] w-10 h-10 flex items-center justify-center"
              >
                <img
                  className="w-[17.5px] h-5"
                  alt="Arrow"
                  src={arrow}
                />
              </button>

            </div>
          </header>

          {/* BODY */}
          <div className="w-[375px] h-[996.3px] flex flex-col gap-6 bg-[#e3ecff] py-6 overflow-y-auto">

            <TournamentCalendarSection />

            {/* ADD BUTTON */}
            <div className="bg-[#094379] rounded-[15px] shadow-md mx-auto w-[343px] flex transition-transform active:scale-95">

              <button
                onClick={() => setShowModal(true)}
                className="w-[343px] h-11 gap-2 bg-[#094379] rounded-lg flex items-center justify-center"
              >

                <img
                  className="w-[15.75px] h-[18px]"
                  alt="Vector"
                  src={vector}
                />

                <div className="text-white text-sm font-normal">
                  Add New Tournament
                </div>

              </button>

            </div>

            <AddTournamentButtonSection tournaments={tournaments} />

            <UpcomingTournamentsSection
              tournaments={tournaments}
              setTournaments={setTournaments}
            />

          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <TournamentModal
          onClose={() => setShowModal(false)}
          onSave={handleSaveTournament}
        />
      )}
    </div>
  );
}

export default TournamentCalendar;