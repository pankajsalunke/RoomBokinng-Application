import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../../api/axios";
import AdminLogout from "../component/AdminLogout";

function AdminProfile() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const adminRes = await api.get("/admin/mydash");
        console.log(adminRes);

        setAdmin(adminRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-lg">Loading profile...</p>;
  }

  if (!admin) {
    return (
      <div className="mt-20 text-center">
        Please{" "}
        <span
          className="text-blue-600 cursor-pointer font-semibold"
          onClick={() => navigate("/admin/login")}
        >
          Login
        </span>{" "}
        to view your profile.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center">
        <img
          src={admin.avatar}
          alt="admin Avatar"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
        />

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">{admin.fullName}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-sm">
            <p className="">
              <span className="font-semibold">email:</span> {admin.email}
            </p>
            <p>
              <span className="font-semibold">📞 Phone:</span>{" "}
              {admin.phone || "N/A"}
            </p>
            <p>
              <span className="font-semibold">👤 Role:</span>{" "}
              {admin.role?.roleName}
            </p>
          </div>

          <button
            className="mt-5 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </button>
        </div>
      </div>

      <div className="text-center mt-12">
        <AdminLogout />
      </div>
    </div>
  );
}

export default AdminProfile;
