import React, {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";

const EditProfile = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: {errors},
  } = useForm();

  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/user/dash");
        const user = res.data;

        setValue("fullName", user.fullName || "");
        setValue("phone", user.phone || "");
        setValue("gender", user.gender || "");

        setPreview(user.avatar || "");
      } catch (err) {
        console.error(err);
        navigate("/login");
      }
    };

    loadProfile();
  }, [navigate, setValue]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("phone", data.phone);
      formData.append("gender", data.gender);

      if (avatar) {
        formData.append("avatar", avatar);
      }

      await api.patch("/user/update", formData);

      alert("Profile updated successfully!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
       
        <div className="flex items-center gap-4">
          <img
            src={preview || "/avatar-placeholder.png"}
            alt="avatar"
            className="w-24 h-24 rounded-full object-cover border"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
          />
        </div>

      
        <input
          {...register("fullName", {required: "Full name is required"})}
          placeholder="Full Name"
          className="w-full border p-2 rounded"
        />
        {errors.fullName && (
          <p className="text-red-500">{errors.fullName.message}</p>
        )}

       
        <input
          {...register("phone")}
          placeholder="Phone"
          className="w-full border p-2 rounded"
        />

        
        <select
          {...register("gender")}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Gender</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="OTHER">Other</option>
        </select>

      
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="bg-gray-300 px-6 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
