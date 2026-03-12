import {useEffect, useState} from "react";
import {toast} from "react-hot-toast";
import api from "../api/axios";

function SeekerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const res = await api.get("/requests/get-sent-request");
        setRequests(res.data?.request || []);
      } catch (err) {
        console.error("Get sent requests error:", err);

        if (err.response?.status === 401) {
          setError("Please login to view your requests");
        } else if (err.response?.status === 404) {
          setError("No sent requests found");
        } else {
          setError("Failed to load sent requests");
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

  if (!requests.length) {
    return (
      <p className="text-center mt-10 text-2xl font-mono">
        No requests sent yet
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-white">My Sent Requests</h1>

      {requests.map((req) => (
        <div
          key={req._id}
          className="p-5 bg-white border rounded-lg shadow mb-4"
        >
          <h2 className="text-xl font-semibold">
            {req.room?.title || "Room unavailable"}
          </h2>

          <p>
            <strong>Status:</strong> {req.status}
          </p>

          <button
            disabled={req.status !== "PENDING"}
            onClick={async () => {
              try {
                await api.patch(`/requests/cancel/${req._id}`);

                setRequests((prev) =>
                  prev.map((r) =>
                    r._id === req._id ? {...r, status: "CANCELLED"} : r,
                  ),
                );

                toast.success("Request cancelled");
              } catch {
                toast.error("Cancel failed");
              }
            }}
            className={`mt-3 px-4 py-2 rounded  text-white ${
              req.status !== "PENDING"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-orange-600 cursor-pointer"
            }`}
          >
            Cancel Request
          </button>
        </div>
      ))}
    </div>
  );
}

export default SeekerRequests;
