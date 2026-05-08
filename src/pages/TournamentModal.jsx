import React, { useState } from 'react';

const TournamentModal = ({ onClose, onSave }) => {
<<<<<<< HEAD
  const [formData, setFormData] = useState({
=======

  const [form, setForm] = useState({
>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
    name: "",
    date: "",
    time: "",
    link: ""
  });

<<<<<<< HEAD
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.date) {
        alert("Please fill in the name and date.");
        return;
    }
    onSave(formData);
=======
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    onSave(form);
>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
<<<<<<< HEAD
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
=======

      <div className="bg-white rounded-2xl w-full max-w-[320px] shadow-2xl overflow-hidden border border-gray-100">

        {/* HEADER */}
        <div className="bg-[#08223e] p-4 flex justify-between items-center text-white">

          <div className="flex items-center gap-2">

            <div className="bg-orange-400 rounded-full p-1 text-white text-sm font-bold">
              +
            </div>

            <span className="font-medium text-sm">
              Add New Tournament
            </span>

          </div>

          <button
            onClick={onClose}
            className="cursor-pointer hover:opacity-70 text-white text-lg"
          >
            ✕
          </button>

        </div>

        {/* FORM */}
        <form
          className="p-5 space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >

          <InputField
            label="Tournament Name"
            placeholder="Enter tournament name"
            required
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <InputField
            label="Tournament Date"
            type="date"
            subtext="Only future dates are allowed"
            required
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <InputField
            label="Start Time"
            type="time"
            optional
            name="time"
            value={form.time}
            onChange={handleChange}
          />

          <InputField
            label="Tournament Link"
            placeholder="https://example.com"
            optional
            name="link"
            value={form.link}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-[#094379] text-white py-3 rounded-xl font-medium shadow-md active:scale-95 transition-all text-sm"
          >
>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
            Save Tournament
          </button>

        </form>

      </div>
    </div>
  );
};

<<<<<<< HEAD
=======
const InputField = ({
  label,
  placeholder,
  type = "text",
  subtext,
  required,
  optional,
  name,
  value,
  onChange
}) => (

  <div className="flex flex-col gap-1">

    <label className="text-[11px] font-semibold text-slate-700 flex justify-between">

      <span>
        {label} {required && <span className="text-red-500">*</span>}
      </span>

      {optional && (
        <span className="text-slate-400 font-normal">
          (Optional)
        </span>
      )}

    </label>

    <div className="relative">

      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-blue-400 outline-none"
      />

    </div>

    {subtext && (
      <p className="text-[9px] text-blue-500 font-medium">
        {subtext}
      </p>
    )}

  </div>
);

>>>>>>> 053ba3ca908e3db6131f03e45263231d90775326
export default TournamentModal;