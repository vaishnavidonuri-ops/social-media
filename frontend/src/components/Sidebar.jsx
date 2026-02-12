import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../dashboard/dashboard.css";
import AddPostModal from "./AddPostModal";


function Sidebar() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <img src="src\assets\logo1.png" alt="logo" style={{width:"100px",height:"100px"}}/>
      {/* <h2>Instagram Clone</h2> */}

      <nav>
        <ul>
          <li><Link to="/dashboard"><span className="sidebar-emoji">🏠</span> Feed</Link></li>
          <li><Link to="/dashboard/chat"><span className="sidebar-emoji">💬</span> Chat</Link></li>
          <li><Link to="/dashboard/profile"><span className="sidebar-emoji">👤</span> Profile</Link></li>
          <li>
            <a
              href="#"
              className="add-post-link"
              onClick={(e) => {e.preventDefault(); setShowModal(true);}}>
              <span className="sidebar-emoji">➕</span> Add Post
            </a>
          </li>
        </ul>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      {/* 🔥 Popup */}
      {showModal && <AddPostModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default Sidebar;
