import React, { createContext, useContext, useEffect, useState } from "react";
const ChatContext = createContext(null);
export const useChatStore = () => useContext(ChatContext);
export function ChatProvider({ children }) {
  /** @type {[import('../types/chat').Conversation[], Function]} */
  const [logs, save] = useState(() =>
    JSON.parse(localStorage.getItem("kau-v1") || "[]"),
  );
  const [id, select] = useState(null);
  const current = logs.find((l) => l.id === id);
  useEffect(() => {
    localStorage.setItem("kau-v1", JSON.stringify(logs));
  }, [logs]);

  return (
    <ChatContext.Provider value={{ logs, save, id, select, current }}>
      {children}
    </ChatContext.Provider>
  );
}
