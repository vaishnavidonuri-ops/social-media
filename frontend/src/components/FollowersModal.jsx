import { useEffect, useState } from "react";
import api from "../api/api";
import "../dashboard/dashboard.css";

function FollowersModal({ type, userId, onClose }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get(`/api/followers/${type}/${userId}`);
        setUsers(res.data.data);
      } catch (err) {
        console.error("Error fetching list", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [type, userId]);

  // 🔴 Remove follower (they follow me)
  const removeFollower = async (followerId) => {
    try {
      await api.delete("/api/followers/remove", {
        data: { followerId },
      });
      setUsers((prev) => prev.filter((u) => u.id !== followerId));
    } catch (err) {
      console.error("Failed to remove follower", err);
    }
  };

  // 🔴 Unfollow (I follow them)
  const unfollowUser = async (followingId) => {
    try {
      await api.delete("/api/followers/unfollow", {
        data: { followingId },
      });
      setUsers((prev) => prev.filter((u) => u.id !== followingId));
    } catch (err) {
      console.error("Failed to unfollow", err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        {/* Header */}
        <div className="modal-header">
          <h3>{type === "followers" ? "Followers" : "Following"}</h3>
          <button className="close-icon" onClick={onClose}>×</button>
        </div>

        {loading && <p>Loading...</p>}
        {!loading && users.length === 0 && <p>No users</p>}

        {!loading &&
          users.map((user) => {
            // 🔥 STATIC avatar (same as Chat & Messages)
            const profilePic = `https://i.pravatar.cc/150?u=${user.id}`;

            return (
              <div key={user.id} className="user-row">
                {/* LEFT: avatar + username */}
                <div className="user-info">
                  <img
                    src={profilePic}
                    alt="dp"
                    className="user-avatar"
                  />
                  <span>{user.username}</span>
                </div>

                {/* RIGHT: action button */}
                {type === "followers" ? (
                  <button
                    className="remove-btn"
                    onClick={() => removeFollower(user.id)}
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    className="unfollow-btn"
                    onClick={() => unfollowUser(user.id)}
                  >
                    Unfollow
                  </button>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default FollowersModal;
