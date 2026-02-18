import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const Rooms = () => {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    city: "",
    minRent: "",
    maxRent: "",
    roomType: "",
    gender: "",
    furnished: "",
    availableOnly: false,
  });

  
  const loadRooms = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/room/get-all");
      setRooms(res.data.rooms);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

 
  const searchRooms = async () => {
    try {
      setLoading(true);

      const query = new URLSearchParams();

      Object.keys(filters).forEach((key) => {
        if (filters[key] !== "" && filters[key] !== false) {
          query.append(key, filters[key]);
        }
      });

      const res = await api.get(`/admin/room/search?${query.toString()}`);
      setRooms(res.data.rooms);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

 
  const resetFilters = async () => {
    setFilters({
      city: "",
      minRent: "",
      maxRent: "",
      roomType: "",
      gender: "",
      furnished: "",
      availableOnly: false,
    });

    loadRooms();
  };

return (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-4 sm:p-6">

   
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
      <h2 className="text-3xl font-bold text-gray-800">
        Manage Rooms
      </h2>

      <button
        onClick={loadRooms}
        className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
      >
        Refresh
      </button>
    </div>

   
    <div className="bg-white/70 backdrop-blur-md border border-gray-200 p-6 rounded-3xl shadow-lg mb-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <input
          type="text"
          name="city"
          placeholder="City"
          value={filters.city}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        />

        <input
          type="number"
          name="minRent"
          placeholder="Min Rent"
          value={filters.minRent}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        />

        <input
          type="number"
          name="maxRent"
          placeholder="Max Rent"
          value={filters.maxRent}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        />

        <select
          name="roomType"
          value={filters.roomType}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        >
          <option value="">Room Type</option>
          <option value="Single">Single</option>
          <option value="Shared">Shared</option>
        </select>

        <select
          name="gender"
          value={filters.gender}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        >
          <option value="">Preferred Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select
          name="furnished"
          value={filters.furnished}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-black outline-none transition"
        >
          <option value="">Furnished?</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="availableOnly"
            checked={filters.availableOnly}
            onChange={handleChange}
            className="w-5 h-5"
          />
          <span className="text-gray-700">Available Only</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={searchRooms}
            className="flex-1 bg-black text-white py-3 rounded-xl hover:opacity-90 transition"
          >
            Search
          </button>

          <button
            onClick={resetFilters}
            className="flex-1 bg-gray-400 text-white py-3 rounded-xl hover:bg-gray-500 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>

    
    {loading && (
      <div className="text-center text-gray-500 animate-pulse">
        Loading rooms...
      </div>
    )}

    {!loading && rooms.length === 0 && (
      <div className="text-center text-gray-500 text-lg">
        No Rooms Found
      </div>
    )}

    {!loading && rooms.length > 0 && (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {rooms.map((room) => (
          <div
            key={room._id}
            onClick={() => navigate(`/admin/rooms/${room._id}`)}
            className="group cursor-pointer bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >
           
            <div className="relative overflow-hidden">
              <img
                src={room.images?.[0]?.imageUrl}
                alt={room.title}
                className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <span
                className={`absolute top-4 right-4 px-4 py-1 text-xs font-semibold rounded-full shadow ${
                  room.isActive
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                {room.isActive ? "Active" : "Inactive"}
              </span>
            </div>

          
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-800 truncate">
                {room.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                📍 {room.city}
              </p>

              <p className="mt-3 text-lg font-semibold text-black">
                ₹ {room.rent}
                <span className="text-sm text-gray-500"> / month</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

};

export default Rooms;
