import React from "react";
import { Outlet } from "react-router-dom";
import Chat from "./Chat";

function ChatLayout() {
  return (
    <div
      style={{
        display: "flex",
        flex:1,
        height: "100%",
        backgroundColor: "#fff",
        borderRadius: "8px",
        overflow: "hidden"
      }}
    >
      {/* LEFT SIDE → Users list */}
      <div
        style={{
          width: "320px",
          borderRight: "1px solid #ddd",
          overflowY: "auto"
        }}
      >
        <Chat />
      </div>

      {/* RIGHT SIDE → Messages */}
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
    </div>
  );
}

export default ChatLayout;
