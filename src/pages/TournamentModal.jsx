import React, { useState } from 'react';

const TournamentModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    link: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.date) {
        alert("Please fill in the name and date.");
        return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-[320px] shadow-2xl overflow-hidden">
        <div className="bg-[#08223e] p-4 flex justify-between items-center text-white">
          <span className="font-medium">Add New Tournament</span>
          <button onClick={onClose} className="text-xl">&times;</button>
        </div>
        
        <form className="p-5 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-xs text-gray-500 uppercase font-bold">Tournament Name</label>
            <input 
              type="text" 
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500 uppercase font-bold">Date</label>
              <input type="date" className="w-full border rounded-lg p-2 text-sm" onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase font-bold">Time</label>
              <input type="time" className="w-full border rounded-lg p-2 text-sm" onChange={(e) => setFormData({...formData, time: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase font-bold">Registration Link</label>
            <input type="text" placeholder="https://..." className="w-full border rounded-lg p-2" onChange={(e) => setFormData({...formData, link: e.target.value})} />
          </div>
          
          <button type="submit" className="w-full bg-[#094379] hover:bg-[#06335d] text-white py-3 rounded-xl font-bold transition-all">
            Save Tournament
          </button>

        </form>

      </div>
    </div>
  );
};

export default TournamentModal;