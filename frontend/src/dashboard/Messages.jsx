import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api.js";
import { useLocation } from "react-router-dom";


function Messages() {
  const { userId } = useParams();
  const location = useLocation();
  const username = location.state?.username || "User";
  const profilePic = location.state?.profilePic || "https://via.placeholder.com/40";


  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [menuMessageId, setMenuMessageId] = useState(null); // For showing edit/delete menu
  const bottomRef = useRef(null);
  const menuRef = useRef(null);


  const myId = JSON.parse(
    atob(localStorage.getItem("token").split(".")[1])
  ).id;

  const fetchMessages = async () => {
    const res = await api.get(`/api/chats/${userId}`);
    setMessages(res.data.data || []);
  };

  useEffect(() => {
    if (userId) fetchMessages();
  }, [userId]);

   useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollTop =
        bottomRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
  const handleClickOutside = (e) => {
    if (menuRef.current && !menuRef.current.contains(e.target)) {
      setMenuMessageId(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);


  const sendMessage = async () => {
    if (!newMsg.trim()) return;

    await api.post("/api/chats/send", {
      receiverId: Number(userId),
      message: newMsg
    });

    setNewMsg("");
    fetchMessages();
  };

  const startEdit = (msgId, currentText) => {
    setEditingMessageId(msgId);
    setEditingText(currentText);
    setMenuMessageId(null); // hide menu
  };

  const saveEdit = async () => {
    if (!editingText.trim()) return;

    await api.put(`/api/chats/${editingMessageId}`, { message: editingText });

    setEditingMessageId(null);
    setEditingText("");
    fetchMessages();
  };

  const cancelEdit = () => {
    setEditingMessageId(null);
    setEditingText("");
  };

  const deleteMessage = async (msgId) => {
    if (!window.confirm("Delete this message?")) return;

    await api.delete(`/api/chats/${msgId}`);
    setMenuMessageId(null); // hide menu
    fetchMessages();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (editingMessageId) saveEdit();
      else sendMessage();
    }
  };

  // Clicking on message shows menu if it's your message
  const handleMessageClick = (msg) => {
    if (msg.senderId === myId) {
      setMenuMessageId(menuMessageId === msg.id ? null : msg.id); // toggle menu
    }
  };
  const capitalizeFirst = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

  return (
  <div className="messages-wrapper">
    {/* HEADER */}
    <div className="messages-header">
      <img src={profilePic} alt="dp" />
      <h3> {capitalizeFirst (username)}</h3>
    </div>

    {/* MESSAGES */}
    <div className="messages-body">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`msg-row ${
            msg.senderId === myId ? "right" : "left"
          }`}
        >
          {editingMessageId === msg.id ? (
            <div className="edit-box">
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              />
              <button onClick={saveEdit}>💾</button>
              <button onClick={cancelEdit}>❌</button>
            </div>
          ) : (
            <div
              className={`msg-bubble ${
                msg.senderId === myId ? "sent" : "received"
              }`}
              onClick={() => handleMessageClick(msg)}
            >
              {msg.message}

              {menuMessageId === msg.id && (
                <div ref={menuRef} className="msg-menu">
                  <button onClick={() => startEdit(msg.id, msg.message)}>✏️ Edit</button>
                  <button onClick={() => deleteMessage(msg.id)}>🗑️ Delete</button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>

    {/* INPUT */}
    <div className="messages-input">
      <input
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  </div>
);
}

export default Messages;
