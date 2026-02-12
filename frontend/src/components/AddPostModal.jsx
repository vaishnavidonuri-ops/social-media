import { useState, useEffect } from "react";
import api from "../api/api";
import "../dashboard/dashboard.css";

function AddPostModal({ onClose }) {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setError("Please select an image or video");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("caption", caption);

    try {
      setLoading(true);
      setError("");

      await api.post("api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      onClose();
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="create-post-modal">
        
        {/* HEADER */}
        <div className="create-post-header">
          <h3 style={{color:"black"}}>Create Post</h3>
          <button className="close-icon-btn" onClick={onClose}>×</button>
        </div>

        {/* USER INFO */}
        {/* <div className="create-post-user">
          <div className="user-avatar-placeholder"></div>
          <div>
            <div className="username">Your Name</div>
            <div className="privacy">🌍 Public</div>
          </div>
        </div> */}

        {error && <p className="error-text">{error}</p>}

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          <textarea
            className="create-post-textarea"
            placeholder="What's on your mind?"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          {/* FILE INPUT */}
          <input
            type="file"
            accept="image/*,video/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          {/* BOTTOM SECTION */}
          <div className="add-to-post">
            <span>Add to your post</span>
            <div className="post-icons">
              <span>🖼️</span>
              <span>😊</span>
              <span>📍</span>
              <span>GIF</span>
            </div>
          </div>

          <button
            type="submit"
            className="post-submit-btn"
            disabled={loading}
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPostModal;
