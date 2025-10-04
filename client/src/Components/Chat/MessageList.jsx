import React, { useEffect, useRef } from "react";
import MessageItem from "./MessageItem";

export default function MessageList({ messages, darkMode }) {
  const listRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={listRef}
      className={`flex-1 overflow-y-auto p-4 space-y-3 ${
        darkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      {messages.map((msg, idx) => (
        <MessageItem key={idx} message={msg} darkMode={darkMode} />
      ))}
    </div>
  );
}
