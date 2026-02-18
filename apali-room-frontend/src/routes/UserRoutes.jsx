import { Routes, Route } from "react-router-dom";

import Rooms from "../pages/Rooms";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Home from "../component/Home";
import RoomDetails from "../pages/RoomDetails";
import Vacancy from "../component/Vacancy";
import ProfilePage from "../pages/ProfilePage";
import About from "../pages/About";
import Services from "../pages/Services";
import HandleRequests from "../pages/HandleRequests";
import SeekerRequests from "../pages/SeekerRequests";
import EditProfile from "../component/EditProfile";
import ProtectedRoute from "../util/ProtectedRoute";

function UserRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/rooms/:id" element={<RoomDetails />} />

      <Route
        path="/create-vacancy"
        element={
          <ProtectedRoute>
            <Vacancy />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/requests"
        element={
          <ProtectedRoute>
            <HandleRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-requests"
        element={
          <ProtectedRoute>
            <SeekerRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-profile"
        element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default UserRoutes;
