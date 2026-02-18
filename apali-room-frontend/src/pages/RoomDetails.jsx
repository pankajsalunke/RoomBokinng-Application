import {useEffect, useState} from "react";
import {useParams, Link} from "react-router-dom";
import InterestFormModal from "../component/InterestFormModal";
import api from "../api/axios";

function RoomDetails() {
  const {id} = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchRoomAndUser = async () => {
      try {
        setLoading(true);

        const roomRes = await api.get(`/room/${id}`);
        setRoom(roomRes.data.room);

        try {
          const userRes = await api.get("/user/dash");
          setUser(userRes.data);
        } catch {
          setUser(null);
        }
      } catch (err) {
        setError("Failed to load room details");
      } finally {
        setLoading(false);
      }
    };

    fetchRoomAndUser();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600">{error}</p>;
  }

  if (!room) {
    return <p className="text-center mt-10">Room not found</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 mt-6">
      <div className="bg-white shadow-lg rounded-lg flex flex-col md:flex-row gap-6 p-6">
        <div className="md:w-1/2 w-full">
          {room.images?.length > 0 ? (
            <div className="space-y-3">
              {room.images.map((img, index) => (
                <img
                  key={index}
                  src={img.imageUrl}
                  alt="Room"
                  className="w-full h-64 object-cover rounded border"
                />
              ))}
            </div>
          ) : (
            <p>No images available</p>
          )}
        </div>

        <div className="md:w-1/2 w-full space-y-4">
          <h1 className="text-3xl font-bold">{room.title}</h1>

          <p className="text-gray-500 text-sm">
            📍 {room.address}, {room.city}, {room.state} - {room.pincode}
          </p>

          <p className="text-gray-700">{room.description}</p>

          <p className="text-lg font-bold text-green-700">
            ₹ {room.rent} / month
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <p>
              <strong>Room Type:</strong> {room.roomType}
            </p>
            <p>
              <strong>Preferred Gender:</strong> {room.preferredGender}
            </p>
            <p>
              <strong>Total Capacity:</strong> {room.totalCapacity}
            </p>
            <p>
              <strong>Available Slots:</strong> {room.availableSlots}
            </p>
            <p>
              <strong>Furnished:</strong> {room.furnished ? "Yes" : "No"}
            </p>
            <p>
              <strong>Couple Friendly:</strong>{" "}
              {room.coupleFriendly ? "Yes" : "No"}
            </p>
          </div>

          {user && (
            <div className="border-t pt-3 text-sm">
              <p className="font-semibold">Owner Details</p>
              <p>👤 {room.owner?.fullName}</p>
              <p>📞 {room.owner?.phone}</p>
              <p>✉ {room.owner?.email}</p>
            </div>
          )}

          {user ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full hover:bg-blue-700 transition"
            >
              Send Interest Request
            </button>
          ) : (
            <div className="mt-4 space-y-2 text-center">
              <p className="text-red-600 text-sm">
                Login first to send interest request
              </p>
              <Link
                to={`/login?redirect=/rooms/${room._id}`}
                className="inline-block bg-gray-800 text-white px-4 py-2 rounded w-full hover:bg-gray-900 transition"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <InterestFormModal
          roomId={room._id}
          ownerId={room.owner?._id}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default RoomDetails;
