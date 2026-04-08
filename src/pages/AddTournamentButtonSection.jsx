import React, { useState, useMemo } from "react";
import left from "../assets/left.svg";
import right from "../assets/right.svg";
import blueIcon from "../assets/bluCalendar.svg";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function AddTournamentButtonSection({ tournaments = [] }) {
  const [viewDate, setViewDate] = useState(new Date(2025, 2, 1));
  const todayDate = new Date();

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const calendarGrid = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells = [];
    
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      cells.push({ day: daysInPrevMonth - i, prevMonth: true });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = 
        i === todayDate.getDate() && 
        month === todayDate.getMonth() && 
        year === todayDate.getFullYear();

      const hasTournament = tournaments.some(t => {
         const tDate = new Date(t.date);
         return tDate.getUTCDate() === i && 
         tDate.getUTCMonth() === month && 
         tDate.getUTCFullYear() === year;
});
      
      cells.push({ day: i, today: isToday, hasTournament });
    }

    const remainingSlots = 42 - cells.length; 
    for (let i = 1; i <= remainingSlots; i++) {
      cells.push({ day: i, nextMonth: true });
    }

    const rows = [];
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(cells.slice(i, i + 7));
    }
    return rows;
  }, [viewDate, tournaments]);

  const monthName = viewDate.toLocaleString("default", { month: "long" });
  const year = viewDate.getFullYear();

  return (
    <div className="shadow-shadow mx-auto w-[343px] flex border-0 border-none">
      <div className="w-[343px] min-h-[380px] flex flex-col bg-white rounded-lg border border-solid border-neutral-200 pb-4">
        <div className="ml-[17px] w-[309px] mt-[17px] flex justify-between items-center border-0 border-none">
          <div className="flex items-center gap-[7.1px]">
            <img className="w-5 h-5" alt="Calendar Icon" src={blueIcon} />
            <span className="text-[#2a2c35] text-[14px] font-normal">Tournament Calendar</span>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 rounded-full transition-all active:scale-75">
              <img className="w-2.5 h-4" alt="Left" src={left} />
            </button>
            <div className="w-[100px] text-[#3d88be] text-sm text-center font-normal">
              {monthName} {year}
            </div>
            <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 rounded-full transition-all active:scale-75">
              <img className="w-2.5 h-4" alt="Right" src={right} />
            </button>
          </div>
        </div>

        <div className="ml-[17px] w-[309px] mt-4 flex flex-col rounded-lg overflow-hidden border border-solid border-neutral-200">
          <div className="w-full h-[33px] flex bg-neutral-50 border-b border-neutral-200">
            {daysOfWeek.map((day) => (
              <div key={day} className="flex-1 flex items-center justify-center text-neutral-600 text-xs">
                {day}
              </div>
            ))}
          </div>

          <div className="w-full grid grid-cols-7">
            {calendarGrid.flat().map((cell, index) => (
              <div 
                key={index} 
                className={`h-11 flex flex-col items-center justify-center border-b border-r border-neutral-100 last:border-r-0
                  ${cell.today ? "bg-[#094379] text-white" : "text-neutral-900"}
                  ${cell.prevMonth || cell.nextMonth ? "bg-neutral-50 text-neutral-400" : ""}
                `}
              >
                <span className="text-xs">{cell.day}</span>
                {cell.today && <div className="w-1 h-1 bg-white rounded-full mt-0.5" />}
                {cell.hasTournament && !cell.today && (
                  <div className="w-1 h-1 bg-[#1a83a3] rounded-full mt-0.5" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="ml-[17px] w-[309px] mt-3 flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-[#094379] rounded" />
            <span className="text-neutral-600 text-xs">Today</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-[#1a83a3] rounded-full" />
            <span className="text-neutral-600 text-xs">Has Tournament</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTournamentButtonSection;