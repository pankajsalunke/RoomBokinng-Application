import {useState} from "react";
import {useForm} from "react-hook-form";
import {Link, useNavigate} from "react-router-dom";
import api from "../api/axios";

import hide from "../assets/images/hide.png";
import view from "../assets/images/view.png";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm();

  const onSubmit = async (data) => {
    if (!data.avatar || data.avatar.length === 0) {
      setError("Avatar is required");
      return;
    }

    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("phone", data.phone);
    formData.append("gender", data.gender);
    formData.append("roleName", data.roleName);
    formData.append("avatar", data.avatar[0]);

    try {
      setLoading(true);
      setError("");

      await api.post("/auth/register", formData, {
        headers: {"Content-Type": "multipart/form-data"},
      });

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-sky-50 px-4 py-10 text-gray-900">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl grid md:grid-cols-2 overflow-hidden">
        {/* LEFT PANEL */}
        <div className="hidden md:flex flex-col justify-center bg-slate-900 text-white p-10">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Room Booking
          </p>

          <h2 className="text-3xl font-bold mt-2 mb-4">Create your account</h2>

          <p className="text-slate-300 text-sm leading-relaxed">
            Join a trusted network for verified rooms. Manage listings, connect
            with seekers, and track requests in one place.
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-300">
            <span className="h-2 w-2 bg-green-400 rounded-full"></span>
            Secure signup and quick setup
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 sm:p-10 space-y-4"
        >
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Create Account
            </h1>

            <p className="text-sm text-gray-500">Fill in your details</p>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Full Name */}
          <div>
            <input
              {...register("fullName", {required: "Full name is required"})}
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              {...register("email", {required: "Email is required"})}
              placeholder="Email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <input
            type="tel"
            {...register("phone", {required: "Phone is required"})}
            placeholder="Phone"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
          />

          {/* Gender */}
          <select
            {...register("gender", {required: "Gender is required"})}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          {/* Role */}
          <select
            {...register("roleName", {required: "Role is required"})}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
          >
            <option value="">Select Role</option>
            <option value="ROOM_SEEKER">Room Seeker</option>
            <option value="ROOM_OWNER">Room Owner</option>
            <option value="STUDENT">Student</option>
          </select>

          {/* Avatar Upload */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Avatar
            </label>

            <input
              type="file"
              accept="image/*"
              {...register("avatar")}
              className="w-full mt-1 text-sm border border-gray-300 rounded-lg p-2 cursor-pointer"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password", {required: "Password is required"})}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm pr-10 focus:ring-2 focus:ring-slate-900 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <img
                src={showPassword ? view : hide}
                alt="toggle"
                className="h-5 w-5 opacity-70 hover:opacity-100"
              />
            </button>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg font-semibold transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          {/* Login */}
          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-slate-900 font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
