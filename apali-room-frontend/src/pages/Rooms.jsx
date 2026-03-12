import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import api from "../api/axios";

const Rooms = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search");

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [sortOption, setSortOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);

        const res = await api.get("/room/get-rooms", {
          params: {search: searchQuery},
        });

        setRooms(res.data.rooms || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load rooms");
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const sortedRooms = [...rooms].sort((a, b) => {
    if (sortOption === "rent_low") return a.rent - b.rent;
    if (sortOption === "rent_high") return b.rent - a.rent;
    if (sortOption === "newest")
      return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortOption === "oldest")
      return new Date(a.createdAt) - new Date(b.createdAt);
    return 0;
  });

  const totalPages = Math.ceil(sortedRooms.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedRooms = sortedRooms.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  if (loading) {
    return (
      <p className="mt-20 text-center text-gray-500 animate-pulse">
        Loading rooms...
      </p>
    );
  }

  if (error) {
    return (
      <p className="mt-20 text-center text-red-500 font-medium">{error}</p>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : "Available Rooms"}
        </h1>

        {/* Sort Dropdown (label removed) */}
        <select
          value={sortOption}
          onChange={(e) => {
            setSortOption(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm shadow-sm text-gray-800 focus:ring-2 focus:ring-blue-500"
        >
          <option value="rent_low">Rent: Low → High</option>
          <option value="rent_high">Rent: High → Low</option>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {rooms.length === 0 ? (
        <p className="mt-20 text-center text-gray-500">
          No rooms found. Try changing filters or search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedRooms.map((room) => (
            <div
              key={room._id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 shadow-sm hover:-translate-y-1 hover:shadow-xl transition"
            >
              <div className="h-44 w-full overflow-hidden">
                <img
                  src={room.images?.[0]?.imageUrl || "/room-placeholder.jpg"}
                  alt={room.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition"
                />
              </div>

              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                  {room.title}
                </h2>

                <p className="mt-1 text-sm text-gray-600 line-clamp-1">
                  📍 {room.address}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xl font-bold text-green-600">
                    ₹{room.rent}
                    <span className="text-sm font-normal text-gray-500">
                      {" "}
                      / month
                    </span>
                  </p>
                </div>

                <Link
                  to={`/rooms/${room._id}`}
                  className="mt-5 block rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "border hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Rooms;
