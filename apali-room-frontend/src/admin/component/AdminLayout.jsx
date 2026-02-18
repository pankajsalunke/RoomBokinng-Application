import {Link, Outlet} from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen flex">
      <div className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <ul className="space-y-3">
          <li>
            <Link to="/admin/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/admin/users">Users</Link>
          </li>
          <li>
            <Link to="/admin/rooms">Rooms</Link>
          </li>
          <li>
            <Link to="/admin/requests">Requests</Link>
          </li>
          <li>
            <Link to="/admin/profile">Profile</Link>
          </li>
        </ul>
      </div>

      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
