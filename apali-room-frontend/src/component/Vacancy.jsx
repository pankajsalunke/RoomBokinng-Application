import React, {useState} from "react";
import {useForm} from "react-hook-form";
import api from "../api/axios";

const Vacancy = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login first");
        setLoading(false);
        return;
      }

      const formData = new FormData();

      
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("city", data.city);
      formData.append("address", data.address);
      formData.append("state", data.state);
      formData.append("pincode", data.pincode);
      formData.append("roomType", data.roomType);
      formData.append("preferredGender", data.preferredGender);
      formData.append("rent", Number(data.rent));
      formData.append("availableSlots", Number(data.availableSlots));
      formData.append("totalCapacity", Number(data.totalCapacity));
      formData.append("furnished", data.furnished === "true");
      formData.append("coupleFriendly", data.coupleFriendly === "true");
      formData.append("isActive", true);

      
      files.forEach((file) => {
        formData.append("images", file);
      });

      await api.post("/room/create-room", formData);

      alert("Room vacancy created successfully!");
      reset();
      setFiles([]);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to create room");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow-lg rounded mt-10 text-gray-950">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Create Room Vacancy
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        {error && <p className="text-red-600">{error}</p>}

        <input
          {...register("title", {required: true})}
          placeholder="Room Title"
          className="w-full border p-2 rounded"
        />
        {errors.title && <p className="text-red-500">Title required</p>}

        <textarea
          {...register("description", {required: true})}
          placeholder="Room Description"
          className="w-full border p-2 rounded"
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            {...register("city", {required: true})}
            placeholder="City"
            className="border p-2 rounded"
          />
          <input
            {...register("address", {required: true})}
            placeholder="Address"
            className="border p-2 rounded"
          />
          <input
            {...register("state", {required: true})}
            placeholder="State"
            className="border p-2 rounded"
          />
          <input
            {...register("pincode", {required: true})}
            placeholder="Pincode"
            className="border p-2 rounded"
          />
        </div>

        <input
          {...register("rent", {required: true})}
          type="number"
          placeholder="Rent"
          className="w-full border p-2 rounded"
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            {...register("availableSlots", {required: true})}
            type="number"
            placeholder="Available Slots"
            className="border p-2 rounded"
          />
          <input
            {...register("totalCapacity", {required: true})}
            type="number"
            placeholder="Total Capacity"
            className="border p-2 rounded"
          />
        </div>

        <select
          {...register("roomType", {required: true})}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Room Type</option>
          <option value="FLAT">Flat</option>
          <option value="PG">PG</option>
          <option value="HOSTEL">Hostel</option>
          <option value="PRIVATE">Private</option>
          <option value="SHARED">Shared</option>
          <option value="SINGLE">Single</option>
          <option value="ONE_BHK">1 BHK</option>
          <option value="TWO_BHK">2 BHK</option>
          <option value="RK">RK</option>
        </select>

        <select
          {...register("preferredGender")}
          className="w-full border p-2 rounded"
        >
          <option value="ANY">Any</option>
          <option value="BOYS">Boys</option>
          <option value="GIRLS">Girls</option>
        </select>

        <select
          {...register("furnished")}
          className="w-full border p-2 rounded"
        >
          <option value="false">Not Furnished</option>
          <option value="true">Furnished</option>
        </select>

        <select
          {...register("coupleFriendly")}
          className="w-full border p-2 rounded"
        >
          <option value="false">Not Couple Friendly</option>
          <option value="true">Couple Friendly</option>
        </select>

        <input
          type="file"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files))}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          {loading ? "Submitting..." : "Create Vacancy"}
        </button>
      </form>
    </div>
  );
};

export default Vacancy;
