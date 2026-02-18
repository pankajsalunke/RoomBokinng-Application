import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";

function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [myRooms, setMyRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const userRes = await api.get("/user/dash");
        setUser(userRes.data);

        const roomsRes = await api.get("/user/rooms");
        setMyRooms(roomsRes.data?.data || []);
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

  if (!user) {
    return (
      <div className="mt-20 text-center">
        Please{" "}
        <span
          className="text-blue-600 cursor-pointer font-semibold"
          onClick={() => navigate("/login")}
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
          src={user.avatar}
          alt="User Avatar"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
        />

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-sm">
            <p className="">
              <span className="font-semibold">email:</span> {user.email}
            </p>
            <p>
              <span className="font-semibold">📞 Phone:</span>{" "}
              {user.phone || "N/A"}
            </p>
            <p>
              <span className="font-semibold">👤 Role:</span>{" "}
              {user.role?.roleName}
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

      <h2 className="text-2xl font-bold mt-12 mb-6 text-gray-800">
        My Posted Rooms
      </h2>

      {myRooms.length === 0 ? (
        <p className="text-gray-600">No rooms posted yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myRooms.map((room) => (
            <div
              key={room._id}
              className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={room.images?.[0]?.imageUrl}
                alt={room.title}
                className="h-44 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">{room.title}</h3>
                <p className="text-sm text-gray-600">📍 {room.city}</p>
                <p className="font-bold mt-1">₹{room.rent}</p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => navigate(`/rooms/${room._id}`)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    View
                  </button>

                  <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <button
          className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition"
          onClick={() => navigate("/create-vacancy")}
        >
          + Add New Room
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
