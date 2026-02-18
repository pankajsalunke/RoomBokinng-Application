import {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../../api/axios";

const RoomDetails = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);

  const fetchRoom = async () => {
    try {
      const res = await api.get(`/admin/room/${id}`);
      setRoom(res.data.room);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const toggleStatus = async () => {
    try {
      await api.patch(`/admin/room/close/${id}`);
      setRoom((prev) => ({
        ...prev,
        isActive: !prev.isActive,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const deleteRoom = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/admin/room/delete/${id}`);
      navigate("/admin/rooms");
    } catch (error) {
      console.error(error);
    }
  };

  if (!room)
    return (
      <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-gray-500 animate-pulse text-lg">
          Loading Room Details...
        </div>
      </div>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 font-medium hover:text-blue-800 transition"
      >
        ← Back to Rooms
      </button>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
       
        <div className="relative">
          <img
            src={room.images?.[0]?.imageUrl}
            alt={room.title}
            className="w-full h-72 object-cover"
          />

          <span
            className={`absolute top-4 right-4 px-4 py-1 text-sm font-semibold rounded-full ${
              room.isActive
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {room.isActive ? "Active" : "Inactive"}
          </span>
        </div>

       
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold">{room.title}</h2>
              <p className="text-gray-500 mt-1">📍 {room.city}</p>
            </div>

            <div className="flex gap-3">
             
              <button
                onClick={toggleStatus}
                className={`px-5 py-2 rounded-lg font-medium transition ${
                  room.isActive
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                {room.isActive ? "Deactivate" : "Activate"}
              </button>

              
              <button
                onClick={deleteRoom}
                className="px-5 py-2 rounded-lg font-medium bg-gray-900 hover:bg-black text-white transition"
              >
                Delete
              </button>
            </div>
          </div>

          
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <Info
              label="Rent"
              value={`₹ ${room.rent} / month`}
            />
            <Info
              label="Room Type"
              value={room.roomType}
            />
            <Info
              label="Total Capacity"
              value={room.totalCapacity}
            />
            <Info
              label="Available Slots"
              value={room.availableSlots}
            />
            <Info
              label="Preferred Gender"
              value={room.preferredGender}
            />
            <Info
              label="Furnished"
              value={room.furnished ? "Yes" : "No"}
            />
            <Info
              label="Couple Friendly"
              value={room.coupleFriendly ? "Yes" : "No"}
            />
            <Info
              label="Created On"
              value={new Date(room.createdAt).toLocaleDateString()}
            />
          </div>

          
          <div className="mt-8 border-t pt-6">
            <h3 className="text-xl font-semibold mb-4">Owner Details</h3>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="font-medium">{room.owner?.fullName}</p>
              <p className="text-sm text-gray-600">{room.owner?.email}</p>
              <p className="text-sm text-gray-600">{room.owner?.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({label, value}) => (
  <div className="bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold mt-1">{value}</p>
  </div>
);

export default RoomDetails;
