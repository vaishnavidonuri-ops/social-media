import React, { useEffect, useState } from "react";
import "../dashboard/dashboard.css";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [likedPosts, setLikedPosts] = useState({});
  const [comments, setComments] = useState({});
  const [showCommentBox, setShowCommentBox] = useState({});
  const [commentInput, setCommentInput] = useState({});

  useEffect(() => {
     const staticPosts = [
      {
        id: 1,
        User: {
          username: "john_doe",
          profile_picture: "https://randomuser.me/api/portraits/men/1.jpg",
        },
        media_type: "image",
        media_url:
          "https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg",
        caption: "Beautiful rose in my garden 🌹",
      },
      {
        id: 2,
        User: {
          username: "jane_smith",
          profile_picture: "https://randomuser.me/api/portraits/women/2.jpg",
        },
        media_type: "video",
        media_url: "https://www.w3schools.com/html/mov_bbb.mp4",
        caption: "Check out this cool video!",
      },
      {
        id: 3,
        User: {
          username: "alice_w",
          profile_picture: "https://randomuser.me/api/portraits/women/3.jpg",
        },
        media_type: "image",
        media_url:
          "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
        caption: "Sunset vibes 🌅",
      },
      {
        id: 4,
        User: {
          username: "cute_babies",
          profile_picture: "https://randomuser.me/api/portraits/women/10.jpg",
        },
        media_type: "video",
        media_url:
          "https://media.w3.org/2010/05/sintel/trailer_hd.mp4",
        caption: "This baby smile just made my day 🥹❤️",
      },
      {
        id: 5,
        User: {
          username: "pet_lovers",
          profile_picture: "https://randomuser.me/api/portraits/men/12.jpg",
        },
        media_type: "image",
        media_url:
          "https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg",
        caption: "Puppy energy all day 🐶💥",
      },
      {
        id: 6,
        User: {
          username: "nature_world",
          profile_picture: "https://randomuser.me/api/portraits/men/18.jpg",
        },
        media_type: "image",
        media_url:
          "https://images.pexels.com/photos/1107717/pexels-photo-1107717.jpeg",
        caption: "Nature therapy 🌿💚",
      },
    ];


    setTimeout(() => {
      setPosts(staticPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const toggleCommentBox = (postId) => {
    setShowCommentBox((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const handleCommentChange = (postId, value) => {
    setCommentInput((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  const submitComment = (postId) => {
    if (!commentInput[postId]?.trim()) return;

    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), commentInput[postId]],
    }));

    setCommentInput((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  if (loading) return <p>Loading posts...</p>;
  if (posts.length === 0) return <p>No posts yet!</p>;

  return (
    <div className="feed-layout">
      {/* LEFT FEED */}
      <div className="feed">
        <h2>Feed</h2>

        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <img
                src={post.User.profile_picture}
                alt={post.User.username}
                className="post-profile-pic"
              />
              <strong>{post.User.username}</strong>
            </div>

            {post.media_type === "image" ? (
              <img
                src={post.media_url}
                alt={post.caption}
                className="post-media"
              />
            ) : (
              <video src={post.media_url} controls className="post-media" />
            )}

            <div className="post-actions">
              <span onClick={() => toggleLike(post.id)}>
                {likedPosts[post.id] ? "❤️" : "🤍"}
              </span>
              <span onClick={() => toggleCommentBox(post.id)}>💬</span>
            </div>

            <div className="post-caption">
              <strong>{post.User.username}</strong> {post.caption}
            </div>

            {comments[post.id]?.map((c, i) => (
              <div key={i} className="comment">
                <strong>You:</strong> {c}
              </div>
            ))}

            {showCommentBox[post.id] && (
  <div className="comment-section">
    <div className="comment-input-wrapper">
      <input
        value={commentInput[post.id] || ""}
        onChange={(e) =>
          handleCommentChange(post.id, e.target.value)
        }
        placeholder="Write a comment..."
        className="comment-input"
      />
      <button
        className="comment-send-btn"
        onClick={() => submitComment(post.id)}
      >
        ➤
      </button>
    </div>
  </div>
)}

          </div>
        ))}
      </div>

      {/* RIGHT ADS – AUTO SCROLL */}
      <div className="visual-panel">
        <div className="auto-scroll">
          {[
            47, 32, 15, 5, 68, 21, 9, 44, 18, 60,
            47, 32, 15, 5, 68, 21, 9, 44, 18, 60,
          ].map((img, i) => (
            <div className="ad-card" key={i}>
              <span className="ad-badge">Sponsored</span>

              <img
                src={`https://i.pravatar.cc/300?img=${img}`}
                className="ad-media"
                alt="ad"
              />

              <div className="ad-text">
                <h4>Discover Beauty ✨</h4>
                <p>Trending creators today</p>
                <button>Follow</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Feed;
