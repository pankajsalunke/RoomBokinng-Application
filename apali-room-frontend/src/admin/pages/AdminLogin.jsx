import  {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {Link, useNavigate} from "react-router-dom";
import api from "../../api/axios";
import hide from "../../assets/images/hide.png";
import view from "../../assets/images/view.png";

function AdminLogin() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm();

  useEffect(() => {
    const storedUser = localStorage.getItem("token");
    if (storedUser) {
      try {
        navigate("/admin/dashboard", {replace: true});
      } catch {
        localStorage.removeItem("token");
      }
    }
    setCheckingAuth(false);
  }, [navigate]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError("");

      const res = await api.post("/admin/login", data);

      localStorage.setItem("token", res.data.adminToken);

      setUser(res.data.user);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) return null;

  return (
    <div className="mx-auto flex min-h-screen w-full items-center justify-center bg-[#111526] text-white">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-[360px] flex-col space-y-6"
      >
        <h1 className="text-center text-4xl font-medium">Log In</h1>

        {error && <p className="text-red-400 text-center text-sm">{error}</p>}

        <div>
          <input
            placeholder="Email"
            {...register("email", {required: "Email is required"})}
            className="w-full border-b bg-transparent px-1 py-2 outline-none"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            {...register("password", {required: "Password is required"})}
            className="w-full border-b bg-transparent px-1 py-2 outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <img
              src={showPassword ? view : hide}
              alt="toggle password"
              className="h-5 w-5 opacity-70 hover:opacity-100 filter invert"
            />
          </button>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 py-2 rounded font-semibold disabled:opacity-60"
        >
          {loading ? "Logging in..." : "LOG IN"}
        </button>

        <Link
          to="/admin/register"
          className="text-indigo-400 text-center text-sm hover:underline"
        >
          Create Account
        </Link>
      </form>
    </div>
  );
}

export default AdminLogin;
