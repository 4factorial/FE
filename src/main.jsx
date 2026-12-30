import React from "react";
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable.css";
import "./style.css";
import ChatPage from "./pages/ChatPage";
import { ChatProvider } from "./store/ChatStore";
createRoot(document.getElementById("root")).render(
  <ChatProvider>
    <ChatPage />
  </ChatProvider>,
);
