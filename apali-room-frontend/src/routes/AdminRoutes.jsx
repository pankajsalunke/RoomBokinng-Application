import {Route, Routes} from "react-router-dom";
import AdminLayout from "../admin/component/AdminLayout";
import AdminDash from "../admin/pages/AdminDash";
import AdminLogin from "../admin/pages/AdminLogin.jsx";
import AdminProfile from "../admin/pages/AdminProfile";
import AdminRegister from "../admin/pages/AdminRegester.jsx";
import AdminRoute from "../util/AdminRoute.jsx";
import Users from "../admin/pages/Users.jsx";
import UserDetails from "../admin/pages/UserDetails.jsx";
import Rooms from "../admin/pages/Rooms.jsx";
import Requests from "../admin/pages/Requests.jsx";
import RoomDetails from "../admin/pages/RoomDetails.jsx";

function AdminRoutes() {
  return (
    <Routes>
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />
      <Route
        path="/admin/register"
        element={<AdminRegister />}
      />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route
          path="dashboard"
          element={<AdminDash />}
        />
        <Route
          path="profile"
          element={<AdminProfile />}
        />
        <Route
          path="users"
          element={<Users />}
        />

        <Route
          path="users/:id"
          element={<UserDetails />}
        />

        <Route
          path="rooms"
          element={<Rooms />}
        />

        <Route
          path="rooms/:id"
          element={<RoomDetails />}
        />

        <Route
          path="requests"
          element={<Requests />}
        />
      </Route>
    </Routes>
  );
}

export default AdminRoutes;
