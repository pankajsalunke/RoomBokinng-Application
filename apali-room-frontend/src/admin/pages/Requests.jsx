import {useEffect, useState} from "react";
import api from "../../api/axios";

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/room/request");
      setRequests(res.data.requests);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const statusStyle = (status) => {
    switch (status) {
      case "ACCEPTED":
        return "bg-green-50 text-green-600 border-green-200";
      case "REJECTED":
        return "bg-red-50 text-red-600 border-red-200";
      default:
        return "bg-yellow-50 text-yellow-600 border-yellow-200";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 sm:p-8">
     
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Room Requests</h2>
          <p className="text-gray-500 text-sm">
            Manage all incoming room booking requests
          </p>
        </div>

        <button
          onClick={loadRequests}
          className="bg-black text-white px-6 py-2 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          Refresh
        </button>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      
      {!loading && requests.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <p className="text-lg font-medium">No Requests Found</p>
          <p className="text-sm">New requests will appear here.</p>
        </div>
      )}

      {!loading && requests.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col justify-between"
            >
             
              <div className="flex justify-between items-center mb-6">
                <span
                  className={`px-4 py-1 text-xs font-semibold border rounded-full ${statusStyle(
                    req.status,
                  )}`}
                >
                  {req.status}
                </span>

                <span className="text-xs text-gray-400">
                  {new Date(req.createdAt).toLocaleDateString()}
                </span>
              </div>

             
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                  Seeker
                </h4>
                <p className="font-semibold text-gray-800">
                  {req.seeker?.fullName}
                </p>
                <p className="text-sm text-gray-500">{req.seeker?.email}</p>
                <p className="text-sm text-gray-500">{req.seeker?.phone}</p>
              </div>

             
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                  Owner
                </h4>
                <p className="font-semibold text-gray-800">
                  {req.owner?.fullName}
                </p>
                <p className="text-sm text-gray-500">{req.owner?.email}</p>
                <p className="text-sm text-gray-500">{req.owner?.phone}</p>
              </div>

              
              <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">
                  Room Details
                </h4>

                {req.room ? (
                  <>
                    <p className="font-semibold text-gray-700">
                      {req.room.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      ₹ {req.room.rent} / month
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-red-400 italic">
                    Room not available
                  </p>
                )}
              </div>

             
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 italic">“{req.message}”</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Requests;
