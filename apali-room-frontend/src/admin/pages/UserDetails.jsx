import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/admin/user/${id}`);
        setUser(res.data.user);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUser();
  }, [id]);

  if (!user)
    return (
      <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-gray-500 text-lg animate-pulse">
          Loading user details...
        </div>
      </div>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
     
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 font-medium hover:text-blue-800 transition"
      >
        ← Back to Users
      </button>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        
        
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <div className="flex items-center gap-6">
            <img
              src={user.avatar}
              alt={user.fullName}
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
            />

            <div>
              <h2 className="text-3xl font-bold">{user.fullName}</h2>
              <p className="text-blue-100 mt-1">{user.email}</p>

              <span
                className={`inline-block mt-3 px-4 py-1 text-xs font-semibold rounded-full ${
                  user.isBlocked
                    ? "bg-red-500 text-white"
                    : "bg-green-500 text-white"
                }`}
              >
                {user.isBlocked ? "Blocked Account" : "Active Account"}
              </span>
            </div>
          </div>
        </div>

                    
        <div className="p-8">
          <h3 className="text-xl font-semibold mb-6 text-gray-700">
            User Information
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard label="Phone" value={user.phone || "N/A"} />
            <InfoCard label="Gender" value={user.gender || "N/A"} />
            <InfoCard
              label="Role"
              value={user.role?.roleName || "N/A"}
            />
            <InfoCard
              label="Joined On"
              value={new Date(user.createdAt).toLocaleDateString()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};


const InfoCard = ({ label, value }) => {
  return (
    <div className="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-lg font-semibold text-gray-800 mt-1">
        {value}
      </p>
    </div>
  );
};

export default UserDetails;
