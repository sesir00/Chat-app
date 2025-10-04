import React from "react";

export default function Sidebar({ contacts, darkMode, visible, onClose }) {
  return (
    <aside
      className={`fixed top-0 left-0 h-full w-64 transform transition-transform z-50 
        ${visible ? "translate-x-0" : "-translate-x-full"} 
        ${darkMode ? "bg-gray-800 border-r border-gray-700" : "bg-white border-r border-gray-200"} md:relative md:translate-x-0`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-300">
        <span className="font-semibold text-lg">Contacts</span>
        <button className="md:hidden" onClick={onClose}>✖</button>
      </div>
      <div className="overflow-y-auto flex-1">
        {contacts.map((c, idx) => (
          <div
            key={idx}
            className={`p-3 hover:bg-blue-500 hover:text-white cursor-pointer rounded flex items-center space-x-3`}
          >
            <img
              src={c.avatar}
              alt={c.name}
              className="h-10 w-10 rounded-full object-cover flex-shrink-0"
            />
            <span>{c.name}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
