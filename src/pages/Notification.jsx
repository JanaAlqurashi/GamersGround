import { useState, useEffect } from "react";
import Navbar from "./Navbar";

function Notification() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const data = [
      { id: 1, type: 'tournament', user: 'Ahmed Al-Rashid', msg: 'has a tournament today:', target: 'Jeddah Open Championship 2025', time: 'Today, 3:00 PM', period: 'Today' },
      { id: 2, type: 'follow', user: 'Hasan Abdullah', msg: 'has started following you.', time: 'Today, 1:45 PM', period: 'Today' },
      { id: 3, type: 'tournament', user: 'Khalid Mohammed', msg: 'has a tournament today:', target: 'Riyadh Masters Series', time: 'Today, 6:30 PM', period: 'Today' },
      { id: 4, type: 'follow', user: 'Fatima Al-Zahrani', msg: 'has started following you.', time: 'Yesterday, 9:00 AM', period: 'Yesterday' },
    ];
    setNotifications(data);
  }, []);

  const groupedNotifications = notifications.reduce((groups, note) => {
    const period = note.period;
    if (!groups[period]) groups[period] = [];
    groups[period].push(note);
    return groups;
  }, {});

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      {/* Phone Frame */}
      <div className="w-[375px] h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300 relative">
        
        {/* Main Layout Container */}
        <div className="flex flex-col h-full bg-[#f0f5ff]">
          
          <header className="bg-[#08223e] p-4 text-center shrink-0 shadow-md z-10">
            <h1 className="text-white text-lg font-semibold">Notifications</h1>
          </header>

          {/* Scrollable Content Area */}
          <main className="flex-1 overflow-y-auto p-4 pb-24">
            {Object.keys(groupedNotifications).map((period) => (
              <div key={period} className="mb-6">
                <h2 className="text-neutral-400 text-sm mb-3 ml-2">{period}</h2>
                {groupedNotifications[period].map((note) => (
                  <div key={note.id} className="bg-white rounded-2xl p-4 mb-3 flex items-start shadow-lg border border-neutral-100">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 shrink-0 ${note.type === 'tournament' ? 'bg-[#c56d56]' : 'bg-[#3b5998]'}`}>
                      <span className="text-white text-xl">{note.type === 'tournament' ? '🏆' : '👤'}</span>
                    </div>

                    <div className="flex-1">
                      <div className="text-neutral-900 font-bold text-sm">{note.user}</div>
                      <p className="text-neutral-600 text-sm leading-tight mt-1">
                        {note.msg} {note.target && <span className="text-blue-500 font-medium">{note.target}</span>}
                      </p>
                      <div className="text-neutral-400 text-xs mt-2 flex items-center">
                        <span className="mr-1">📅</span> {note.time}
                      </div>
                      {note.type === 'follow' && (
                        <button className="mt-3 bg-gradient-to-r from-blue-900 to-[#08223E] text-white px-4 py-1.5 rounded-lg text-sm font-bold active:scale-95 transition-transform">
                          Follow Back
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </main>

          
          <Navbar />
        </div>
      </div>
    </div>
  );
}

export default Notification;