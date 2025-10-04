import React, { useState, useEffect } from "react";
import { UserButton, useAuth } from "@clerk/clerk-react";
import TokenHelper from "../components/TokenHelper";
import { useSignalR } from "../Hooks/useSignalR";
import Sidebar from "../Components/Chat/Sidebar";
import MessageList from "../Components/Chat/MessageList";
import MessageInput from "../Components/Chat/MessageInput";

const contactsData = [
  { name: "John Doe", avatar: "/avatars/john.jpg" },
  { name: "Jane Smith", avatar: "/avatars/jane.jpg" },
];

const HomePage = () => {
  const { getToken } = useAuth();
  const [token, setToken] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  useEffect(() => {
    const fetchToken = async () => {
      const t = await getToken({ template: "api" });
      setToken(t);
    };
    fetchToken();
  }, [getToken]);

  const { messages, sendMessage } = useSignalR(token);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen flex flex-col`}>
      {/* Header */}
      <header className={`flex justify-between items-center px-6 py-4 shadow-md ${darkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="flex items-center space-x-3">
          <button
            className="md:hidden p-2 rounded-full border border-gray-400 hover:bg-gray-500"
            onClick={() => setSidebarVisible(true)}
          >
            ☰
          </button>
          <h1 className={`text-xl font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>💬 Messengo</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition hover:bg-gray-700 ${darkMode ? "bg-gray-700 text-yellow-300" : "bg-gray-200 text-gray-800"}`}
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
          <UserButton afterSignOutUrl="/login" />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          contacts={contactsData}
          darkMode={darkMode}
          visible={sidebarVisible}
          onClose={() => setSidebarVisible(false)}
        />

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} darkMode={darkMode} />
          <MessageInput sendMessage={sendMessage} darkMode={darkMode} />
        </div>
      </div>

      {/* Token Helper */}
      {/* <div className={`p-4 border-t ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
        <TokenHelper />
      </div> */}
    </div>
  );
};

export default HomePage;
