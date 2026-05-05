import React, { useState, useEffect } from "react";

function App() {
  const [allNotifications, setAllNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        setAllNotifications(data);
        setFilteredNotifications(data);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  const handleFilter = (type) => {
    setActiveFilter(type);
    if (type === 'All') {
      setFilteredNotifications(allNotifications);
    } else {
      setFilteredNotifications(allNotifications.filter(n => n.Type === type));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Priority Inbox</h1>

        {/* Filter Buttons (Stage 7) */}
        <div className="flex justify-center gap-2 mb-8">
          {['All', 'Placement', 'Result', 'Event'].map((type) => (
            <button
              key={type}
              onClick={() => handleFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeFilter === type 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type === 'All' ? 'All' : type + 's'}
            </button>
          ))}
        </div>

        {/* Notification Cards (Stage 6 & 7) */}
        <div className="space-y-4">
          {filteredNotifications.map((notif) => (
            <div 
              key={notif.ID} 
              className={`bg-white p-5 rounded-xl shadow-sm border-l-8 ${
                notif.Type === 'Placement' ? 'border-green-500' : 
                notif.Type === 'Result' ? 'border-blue-500' : 'border-orange-500'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{notif.Message}</h3>
                <span className={`text-xs px-2 py-1 rounded-full uppercase font-bold ${
                  notif.Type === 'Placement' ? 'bg-green-100 text-green-700' : 
                  notif.Type === 'Result' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  {notif.Type}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                {new Date(notif.Timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;