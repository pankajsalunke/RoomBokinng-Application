import {useEffect, useState} from "react";
import {toast} from "react-hot-toast";
import api from "../api/axios";

function HandleRequests() {
  const [ownerRequests, setOwnerRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const res = await api.get("/requests/get-recived-request");
        setOwnerRequests(res.data?.requests || []);
      } catch (err) {
        console.error("Get received request error:", err);

        if (err.response?.status === 401) {
          setError("Please login as owner");
        } else if (err.response?.status === 404) {
          setError("No incoming requests found");
        } else {
          setError("Failed to load requests");
        }

        toast.error(error || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  // if (error) return <p className="text-center mt-10 text-red-600">{error}</p>; 

  if (!ownerRequests.length) {
    return <p className="text-center mt-10 text-2xl font-mono">No incoming requests</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Incoming Room Requests</h1>

      {ownerRequests.map((req) => (
        <div
          key={req._id}
          className="p-5 bg-white border rounded-lg shadow mb-4"
        >
          <h2 className="text-xl font-semibold">
            {req.room?.title || "Room unavailable"}
          </h2>

          <p>
            <strong>Seeker:</strong> {req.seeker?.fullName || "N/A"}
          </p>
          <p>
            <strong>Email:</strong> {req.seeker?.email || "N/A"}
          </p>
          <p>
            <strong>Phone:</strong> {req.seeker?.phone || "N/A"}
          </p>
          <p>
            <strong>Status:</strong> {req.status}
          </p>

          {req.status === "PENDING" && (
            <div className="mt-4 flex gap-3">
              <button
                onClick={async () => {
                  try {
                    await api.patch(`/requests/accept/${req._id}`);
                    setOwnerRequests((prev) =>
                      prev.map((r) =>
                        r._id === req._id ? {...r, status: "ACCEPTED"} : r,
                      ),
                    );
                    toast.success("Request accepted");
                  } catch {
                    toast.error("Accept failed");
                  }
                }}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Approve
              </button>

              <button
                onClick={async () => {
                  try {
                    await api.patch(`/requests/reject/${req._id}`);
                    setOwnerRequests((prev) =>
                      prev.map((r) =>
                        r._id === req._id ? {...r, status: "REJECTED"} : r,
                      ),
                    );
                    toast.success("Request rejected");
                  } catch {
                    toast.error("Reject failed");
                  }
                }}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Reject
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default HandleRequests;
