import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
//import { Calendar, Clock, Link as LinkIcon, Plus, X, ChevronLeft, ChevronRight, Edit2, Trash2, Eye } from 'lucide-react';

function AddTournament(){
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate("/TournamentCalendar");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center p-4">
      <div className="w-[375px] bg-[#e3ecff] shadow-xl rounded-2xl overflow-hidden relative">
        
        <header className="bg-[#08223e] p-4 flex items-center gap-3 text-white">
          <ChevronLeft 
            className="cursor-pointer hover:text-gray-300" 
            onClick={handleBackClick} 
          />
          <Calendar size={20} />
          <h1 className="text-lg font-medium">Tournament Calendar</h1>
        </header>

        <div className="p-4 space-y-4">
          <div className="bg-white/50 p-3 rounded-xl flex justify-between items-center border border-white/20">
            <div className="flex items-center gap-3">
              <Eye size={18} className="text-slate-600" />
              <div>
                <p className="text-sm font-semibold">Calendar Visibility</p>
                <p className="text-xs text-slate-500">Show/hide from public view</p>
              </div>
            </div>
            <div className="w-10 h-5 bg-slate-700 rounded-full relative">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
            </div>
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="w-full bg-[#094379] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#07335c] transition"
          >
            <Plus size={18} />
            <span>Add New Tournament</span>
          </button>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 font-medium">
                <Calendar size={16} className="text-slate-500" />
                <span>Tournament Calendar</span>
              </div>
              <div className="flex items-center gap-3 text-blue-500 text-sm">
                <ChevronLeft size={18} className="cursor-pointer" />
                <span>March 2025</span>
                <ChevronRight size={18} className="cursor-pointer" />
              </div>
            </div>

            <div className="space-y-3">
              <TournamentItem title="Regional Finals" date="March 22, 2025" link="https://demo.example/sport-event" />
              <TournamentItem title="Summer League Opening" date="March 28, 2025" time="2:30 PM" />
            </div>
          </div>
        </div>

        {showModal && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <TournamentModal onClose={() => setShowModal(false)} />
          </div>
        )}
      </div>
    </div>
  );
};

const TournamentModal = ({ onClose }) => (
  <div className="bg-white rounded-2xl w-full max-w-[320px] shadow-2xl border border-slate-100 overflow-hidden">
    <div className="bg-[#08223e] p-4 flex justify-between items-center text-white">
      <div className="flex items-center gap-2">
        <div className="bg-orange-400 rounded-full p-1"><Plus size={12} strokeWidth={4} /></div>
        <span className="font-medium">Add New Tournament</span>
      </div>
      <X size={20} className="cursor-pointer" onClick={onClose} />
    </div>
    
    <form className="p-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <InputField label="Tournament Name" placeholder="Enter tournament name" required />
      <InputField label="Tournament Date" type="date" subtext="Only future dates are allowed" required />
      <InputField label="Start Time" type="time" optional />
      <InputField label="Tournament Link" icon={<LinkIcon size={16}/>} placeholder="https://example.com/tournament" optional />
      
      <button 
        type="submit"
        className="w-full bg-[#094379] text-white py-3 rounded-xl font-medium shadow-lg active:scale-95 transition"
      >
        Save Tournament
      </button>
    </form>
  </div>
);

const InputField = ({ label, placeholder, type = "text", subtext, required, optional, icon }) => (
  <div className="space-y-1">
    <label className="text-xs font-semibold text-slate-700 flex justify-between">
      <span>{label} {required && <span className="text-red-500">*</span>}</span>
      {optional && <span className="text-slate-400 font-normal">(Optional)</span>}
    </label>
    <div className="relative">
      <input 
        type={type} 
        placeholder={placeholder}
        className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
      />
      {icon && <div className="absolute right-3 top-3 text-orange-400">{icon}</div>}
    </div>
    {subtext && <p className="text-[10px] text-blue-500">{subtext}</p>}
  </div>
);

const TournamentItem = ({ title, date, time = "Not specified", link }) => (
  <div className="p-3 border border-slate-100 rounded-xl bg-slate-50/50">
    <div className="flex justify-between items-start">
      <h4 className="font-semibold text-slate-800 text-sm">{title}</h4>
      <div className="flex gap-2 text-slate-400">
        <Edit2 size={14} className="cursor-pointer hover:text-blue-500" />
        <Trash2 size={14} className="cursor-pointer hover:text-red-500" />
      </div>
    </div>
    <div className="text-[11px] text-slate-500 space-y-1 mt-1">
      <div className="flex items-center gap-1"><Calendar size={12} /> {date}</div>
      <div className="flex items-center gap-1"><Clock size={12} /> {time}</div>
      {link && <div className="flex items-center gap-1 text-blue-500 truncate"><LinkIcon size={12} /> {link}</div>}
    </div>
  </div>
);

export default AddTournament;