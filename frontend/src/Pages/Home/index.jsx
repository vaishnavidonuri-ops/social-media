import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="home-container">

      {/* LEFT SIDE */}
      <div className="home-left">
        <img
          src="src\assets\home design1.png"
          alt="home visual"
          className="home-image"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="home-right">
        <div className="home-content">
          <div className="title-row">
            <h1 className="home-title">Welcome to</h1>
            <img className="logo" src="src/assets/logo1.png" alt="logo" />
          </div>


          <p className="home-description">
            Share your moments. Connect with friends.
            Discover new stories around the world.
            Post photos, chat in real-time, and explore feeds
            just like Instagram — all in one place.
          </p>

          <div className="home-links">
            <Link to="/login" className="home-link login-link">
              Login
            </Link>

            <Link to="/register" className="home-link register-link">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
