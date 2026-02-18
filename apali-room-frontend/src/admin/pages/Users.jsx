import {useEffect, useState, useCallback} from "react";
import {useNavigate} from "react-router-dom";
import api from "../../api/axios";
import SearchBar from "../component/SearchBar ";


const Users = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const loadUsers = async () => {
    try {
      const res = await api.get("/admin/get-all-users");
      setUsers(res.data.users);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSearch = useCallback(async (query) => {
    try {
      if (!query.trim()) {
        loadUsers();
        return;
      }

      const res = await api.get(`/admin/search?query=${query}`);

      setUsers(res.data.users);
    } catch (error) {
      console.error(error);
    }
  }, []);

  const toggleStatus = async (id, currentStatus, e) => {
    e.stopPropagation();

    try {
      await api.patch(`/admin/user/${id}/status`);

      setUsers((prev) =>
        prev.map((u) => (u._id === id ? {...u, isBlocked: !currentStatus} : u)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">All Users</h2>

        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr className="text-gray-600 text-sm uppercase">
              <th className="p-4">User</th>
              <th className="p-4">Email</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr
                  key={u._id}
                  onClick={() => navigate(`/admin/users/${u._id}`)}
                  className="border-b hover:bg-blue-50 cursor-pointer transition"
                >
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={u.avatar}
                      alt={u.fullName}
                      className="w-10 h-10 rounded-full object-cover border"
                    />
                    <span className="font-medium">{u.fullName}</span>
                  </td>

                  <td className="p-4 text-gray-600">{u.email}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        u.isBlocked
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={(e) => toggleStatus(u._id, u.isBlocked, e)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                        u.isBlocked
                          ? "bg-green-600 hover:bg-green-700 text-white"
                          : "bg-red-600 hover:bg-red-700 text-white"
                      }`}
                    >
                      {u.isBlocked ? "Activate" : "Deactivate"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="p-6 text-center text-gray-500"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
