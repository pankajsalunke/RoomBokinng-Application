import {Link} from "react-router-dom";
import heroImage from "../assets/images/room2.jpg";
import {useEffect, useState} from "react";
import api from "../api/axios";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await api.get("/user/dash");

        setUser(res.data);
      } catch (error) {
        console.error("error while fetching user Info", error);
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return null;

  return (
    <div className="relative min-h-screen">
      <div
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
        style={{backgroundImage: `url(${heroImage})`}}
      >
        <div className="absolute inset-0 bg-black/70 "></div>

        <div className="relative z-10 max-w-3xl px-6 text-center text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
            Find Your <span className="text-blue-400">Perfect Room</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
            Discover premium rooms, flats & PGs tailored to your lifestyle.
          </p>

          {!user && (
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/login"
                className="rounded-xl bg-white px-6 py-3 text-black font-semibold shadow hover:scale-105 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold shadow hover:bg-blue-700 hover:scale-105 transition"
              >
                Sign Up
              </Link>
            </div>
          )}

          {user && (
            <div className="mt-8">
              <Link
                to="/rooms"
                className="rounded-xl bg-green-600 px-8 py-3 font-semibold shadow hover:bg-green-700 hover:scale-105 transition"
              >
                Explore Rooms
              </Link>
            </div>
          )}
        </div>
      </div>

      <section className="bg-gray-900 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-14 text-center text-3xl sm:text-4xl font-bold text-white">
            Why Choose <span className="text-blue-400">Apali Room?</span>
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8 shadow hover:-translate-y-2 hover:shadow-xl transition">
              <div className="mb-4 text-4xl">✨</div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">
                Easy Search
              </h3>
              <p className="text-gray-600">
                Advanced filters and smart recommendations to find rooms fast.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-8 shadow hover:-translate-y-2 hover:shadow-xl transition">
              <div className="mb-4 text-4xl">🔒</div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">
                Safe & Secure
              </h3>
              <p className="text-gray-600">
                Verified listings ensure trust and peace of mind.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-8 shadow hover:-translate-y-2 hover:shadow-xl transition">
              <div className="mb-4 text-4xl">⚡</div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">
                Quick Process
              </h3>
              <p className="text-gray-600">
                From discovery to move-in — smooth and fast.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
