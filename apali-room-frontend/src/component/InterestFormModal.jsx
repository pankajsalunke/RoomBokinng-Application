import {useState} from "react";
import api from "../api/axios";

const InterestFormModal = ({roomId, onClose}) => {
  const [message, setMessage] = useState("I am interested in this room.");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    try {
      setLoading(true);
      await api.post(`/requests/${roomId}/send-intrest`, {message});
      alert("Interest request sent!");
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center text-gray-900">
      <div className="bg-white p-6 rounded-md w-full max-w-sm">
        <textarea
          className="w-full border p-2 rounded"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-end mt-4 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSend}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterestFormModal;
