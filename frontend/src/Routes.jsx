// Routes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import DashboardLayout from "./dashboard/DashboardLayout";
import Feed from "./dashboard/Feed";
import Profile from "./dashboard/Profile";
import ChatLayout from "./dashboard/ChatLayout";
import Messages from "./dashboard/Messages.jsx";

// ✅ ProtectedRoute defined inside this file
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Registration />} />

      {/* Protected Dashboard Routes */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Feed />} />
        <Route path="profile" element={<Profile />} />

        <Route path="chat" element={<ProtectedRoute><ChatLayout /></ProtectedRoute>}>
          <Route
            index
            element={
              <div style={{ padding: "20px", color: "#666" }}>
                Select a user to start chatting
              </div>
            }
          />
          <Route path=":userId" element={<Messages />} /></Route>
      </Route>

      {/* Fallback: redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
