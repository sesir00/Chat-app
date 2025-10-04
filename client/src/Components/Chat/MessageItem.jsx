import React from "react";

// Default avatar if user has no profile picture
const DEFAULT_AVATAR = "/profile.jpeg";

export default function MessageItem({ message, darkMode }) {
  const isMine = message.isMine;

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"} space-x-2`}>
      {/* Avatar for received messages */}
      {!isMine && (
        <img
          src={message.avatar || DEFAULT_AVATAR}
          alt="avatar"
          className="h-8 w-8 rounded-full object-cover self-end"
        />
      )}

      <div className="flex flex-col max-w-xs">
        <div
          className={`p-3 rounded-2xl shadow break-words
            ${isMine
              ? "bg-blue-500 text-white rounded-br-none"
              : darkMode
              ? "bg-gray-800 text-white rounded-bl-none"
              : "bg-gray-200 text-gray-900 rounded-bl-none"
            }`}
        >
          {message.text}
        </div>
        <span className={`text-xs mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"} text-right`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      {/* Avatar for sent messages */}
      {isMine && (
        <img
          src={message.avatar || DEFAULT_AVATAR}
          alt="avatar"
          className="h-8 w-8 rounded-full object-cover self-end"
        />
      )}
    </div>
  );
}
