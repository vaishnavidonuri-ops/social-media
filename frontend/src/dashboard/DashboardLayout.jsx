import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import "./dashboard.css"; // import the CSS

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
    
  );
}

export default DashboardLayout;
