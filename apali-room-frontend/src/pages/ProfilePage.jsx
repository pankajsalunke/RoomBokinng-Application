import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="page-shell min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt="User Avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-slate-900"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-slate-900 text-white flex items-center justify-center text-2xl font-bold">
              {initials}
            </div>
          )}

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {user.fullName}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">Email:</span>{" "}
                {user.email}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Phone:</span>{" "}
                {user.phone || "N/A"}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Role:</span>{" "}
                {user.role?.roleName}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Rooms Posted:</span>{" "}
                {myRooms.length}
              </p>
            </div>

            <button
              className="mt-5 inline-block bg-slate-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800 transition"
              onClick={() => navigate("/edit-profile")}
            >
              Edit Profile
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-extrabold mt-12 mb-6 text-slate-900">
          My Posted Rooms
        </h2>

        {myRooms.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No rooms posted yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myRooms.map((room) => (
              <div
                key={room._id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={room.images?.[0]?.imageUrl || "/room-placeholder.jpg"}
                  alt={room.title}
                  className="h-44 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {room.title}
                  </h3>
                  <p className="text-sm text-slate-600">City: {room.city}</p>
                  <p className="font-bold mt-1 text-emerald-600">
                    Rs {room.rent}
                  </p>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => navigate(`/rooms/${room._id}`)}
                      className="flex-1 bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800 text-sm font-semibold"
                    >
                      View
                    </button>

                    <button className="flex-1 bg-white border border-red-500 text-red-600 px-4 py-2 rounded hover:bg-red-50 text-sm font-semibold">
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
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition text-sm font-semibold"
            onClick={() => navigate("/create-vacancy")}
          >
            Add New Room
          </button>
        </div>
      </div>

      <style>
        {`
          @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap");
          .page-shell {
            font-family: "Manrope", "Segoe UI", sans-serif;
          }
        `}
      </style>
    </div>
  );
}

export default ProfilePage;