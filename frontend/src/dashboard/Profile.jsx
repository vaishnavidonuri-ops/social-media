import React, { useEffect, useState } from "react";
import api from "../api/api";
import FollowersModal from "../components/FollowersModal";
import "../dashboard/dashboard.css";

function Profile() {
  const [userData, setUserData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resUser = await api.get("/api/users/me");
        const user = resUser.data.data;
        setUserData(user);

        const resPosts = await api.get("/api/posts/me");
        setPosts(resPosts.data.data);

        const followersRes = await api.get(
          `/api/followers/followers/${user.id}`
        );
        setFollowersCount(followersRes.data.data.length);

        const followingRes = await api.get(
          `/api/followers/following/${user.id}`
        );
        setFollowingCount(followingRes.data.data.length);
      } catch (err) {
        console.error("Error loading profile", err);
      }
    };

    fetchProfile();
  }, []);

  if (!userData) return <p>Loading profile...</p>;

  // 🔥 STATIC avatar
  const profilePic = `https://i.pravatar.cc/150?u=${userData.id}`;
  const capitalizeFirst = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};


  return (
    <div className="profile-page">
      <div className="profile-header">
        <img
          src={profilePic}
          alt="profile"
          className="profile-pic"
        />

        <div className="profile-stats">
          <div>
            <strong>{posts.length}</strong><br></br>
            <span>posts</span>
          </div>

          <div onClick={() => setShowFollowers(true)} style={{ cursor: "pointer" }}>
            <strong>{followersCount}</strong><br></br>
            <span>followers</span>
          </div>

          <div onClick={() => setShowFollowing(true)} style={{ cursor: "pointer" }}>
            <strong>{followingCount}</strong><br></br>
            <span>following</span>
          </div>
        </div>
      </div>

      <div className="profile-bio">
        <strong>{capitalizeFirst(userData.username)}</strong>

        <p className="bio"> {userData.bio || "No bio yet"}</p>
      </div>

      <div className="profile-grid">
        {posts.map((post) => {
          const mediaURL = post.media_url.startsWith("http")
            ? post.media_url
            : `http://localhost:3000/${post.media_url.replace(/\\/g, "/")}`;

          return (
            <div key={post.id} className="grid-post-wrapper">
              {post.media_type === "image" ? (
                <img src={mediaURL} alt="post" className="grid-post" />
              ) : (
                <video src={mediaURL} controls className="grid-post" />
              )}
              {post.caption && (
                <p className="post-caption">{post.caption}</p>
              )}
            </div>
          );
        })}
      </div>

      {showFollowers && (
        <FollowersModal
          type="followers"
          userId={userData.id}
          onClose={() => setShowFollowers(false)}
        />
      )}

      {showFollowing && (
        <FollowersModal
          type="following"
          userId={userData.id}
          onClose={() => setShowFollowing(false)}
        />
      )}
    </div>
  );
}

export default Profile;
