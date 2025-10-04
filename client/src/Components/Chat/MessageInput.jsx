import React, { useState } from "react";

export default function MessageInput({ sendMessage, darkMode }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className={`flex items-center p-3 border-t ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Type a message..."
        className={`flex-1 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:border-blue-400 ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600 focus:ring-blue-400"
            : "bg-gray-100 text-gray-900 border-gray-300 focus:ring-blue-400"
        }`}
      />
      <button
        onClick={handleSend}
        className="ml-3 px-5 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition"
      >
        Send
      </button>
    </div>
  );
}
