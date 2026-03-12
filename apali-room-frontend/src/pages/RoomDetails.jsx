import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import InterestFormModal from "../component/InterestFormModal";
import api from "../api/axios";

function RoomDetails() {
  const { id } = useParams();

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
    <div className="page-shell min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <Link
            to="/rooms"
            className="inline-flex items-center text-sm font-semibold text-slate-700 hover:text-slate-900"
          >
            Back to rooms
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              {room.images?.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {room.images.map((img, index) => (
                    <img
                      key={`${img.imageUrl}-${index}`}
                      src={img.imageUrl || "/room-placeholder.jpg"}
                      alt={room.title}
                      className={`w-full object-cover rounded-lg border border-slate-200 ${
                        index === 0 ? "col-span-2 h-72" : "h-32"
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                  No images available
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {room.title}
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                Address: {room.address}, {room.city}, {room.state} - {room.pincode}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Rs {room.rent} / month
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {room.roomType}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {room.furnished ? "Furnished" : "Unfurnished"}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {room.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Preferred Gender:</span>{" "}
                  {room.preferredGender}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Total Capacity:</span>{" "}
                  {room.totalCapacity}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Available Slots:</span>{" "}
                  {room.availableSlots}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Couple Friendly:</span>{" "}
                  {room.coupleFriendly ? "Yes" : "No"}
                </p>
              </div>

              {user ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Send Interest Request
                </button>
              ) : (
                <div className="mt-6 space-y-2 text-center">
                  <p className="text-sm text-red-600">
                    Login first to send interest request
                  </p>
                  <Link
                    to={`/login?redirect=/rooms/${room._id}`}
                    className="inline-block w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Login
                  </Link>
                </div>
              )}
            </div>

            {user && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Owner Details</p>
                <div className="mt-3 space-y-1 text-sm text-slate-700">
                  <p>Owner: {room.owner?.fullName}</p>
                  <p>Phone: {room.owner?.phone}</p>
                  <p>Email: {room.owner?.email}</p>
                </div>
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

export default RoomDetails;