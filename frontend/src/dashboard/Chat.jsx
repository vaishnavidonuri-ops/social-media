import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api.js";
import "../dashboard/dashboard.css";

function Chat() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/api/users");
        setUsers(res.data.data);
      } catch (err) {
        console.error("Fetch users error", err);
      }
    };
    fetchUsers();
  }, []);

   const capitalizeFirst = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

  return (
    <div className="chat-container">
      <h2 className="chat-title">Chats</h2>

      {users.length === 0 && <p>No users found</p>}

      <ul className="chat-user-list">
        {users.map((user, index) => {
          // 🔹 SAME avatar will be used in Chat & Messages
          const profilePic = `https://i.pravatar.cc/150?u=${user.id}`;

          return (
            <li key={user.id} className="chat-user-item">
              <Link
                to={`/dashboard/chat/${user.id}`}
                state={{
                  username: user.username,
                  profilePic: profilePic
                }}
                className="chat-user-link"
              >
                <img
                  src={profilePic}
                  alt="dp"
                  className="chat-profile"
                />
                <span className="chat-user-name">
                  {capitalizeFirst (user.username)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Chat;
