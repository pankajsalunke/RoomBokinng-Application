import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import api from "../../api/axios";

import hide from "../../assets/images/hide.png";
import view from "../../assets/images/view.png";

const AdminRegester = () => {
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

      await api.post("/admin/register", formData, {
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-10">
          <h2 className="text-3xl font-bold mb-4">Welcome 👋</h2>
          <p className="text-blue-100 text-sm leading-relaxed">
            Create your account and start your journey with us. Simple, fast and
            secure registration experience.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 sm:p-10 space-y-4"
        >
          <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
          <p className="text-sm text-gray-500">Fill in the details below</p>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div>
            <input
              {...register("fullName", {required: "Full name is required"})}
              placeholder="Full Name"
              className="input"
            />
            {errors.fullName && (
              <p className="error">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("email", {required: "Email is required"})}
              placeholder="Email"
              className="input"
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>

          <input
            {...register("phone", {required: "Phone is required"})}
            placeholder="Phone"
            className="input"
          />

          <select
            {...register("gender", {required: "Gender is required"})}
            className="input"
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          <select
            {...register("roleName", {required: "Role is required"})}
            className="input"
          >
            <option value="">Select Role</option>
            <option value="ROOM_SEEKER">Room Seeker</option>
            <option value="ROOM_OWNER">Room Owner</option>
            <option value="STUDENT">Student</option>
          </select>

          <div>
            <label className="text-xs text-gray-500">Avatar</label>
            <input
              type="file"
              accept="image/*"
              {...register("avatar")}
              className="block w-full text-sm mt-1"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password", {required: "Password is required"})}
              placeholder="Password"
              className="input pr-10"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <img
                src={showPassword ? view : hide}
                alt="toggle password"
                className="h-5 w-5 opacity-70 hover:opacity-100"
              />
            </button>

            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link
              to="/admin/login"
              className="text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>

      <style>
        {`
              .input {
                width: 100%;
                padding: 0.65rem;
                border-radius: 0.5rem;
                border: 1px solid #e5e7eb;
                outline: none;
              }
              .input:focus {
                border-color: #2563eb;
                box-shadow: 0 0 0 1px #2563eb;
              }
              .error {
                color: #ef4444;
                font-size: 0.75rem;
                margin-top: 0.25rem;
              }
            `}
      </style>
    </div>
  );
};

export default AdminRegester;
