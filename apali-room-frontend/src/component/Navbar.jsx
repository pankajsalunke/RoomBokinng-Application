import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import api from "../api/axios";
import Logout from "./Logout";
import Profile from "./Profile";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      return;
    }

    api
      .get("/user/dash")
      .then((res) => setUser(res.data.user ?? res.data))
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      });
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setShowRequests(false);
  }, [location.pathname]);

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          Apali Room
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/">Home</Link>
          <Link to="/rooms">Rooms</Link>

          {user && <Link to="/create-vacancy">Create Vacancy</Link>}

          {user && (
            <div className="relative">
              <button onClick={() => setShowRequests(!showRequests)}>
                Requests ▼
              </button>

              {showRequests && (
                <div className="absolute right-0 mt-2 bg-gray-800 rounded w-44">
                  <Link
                    to="/requests"
                    className="block px-4 py-2 hover:bg-gray-700"
                  >
                    Received Requests
                  </Link>
                  <Link
                    to="/my-requests"
                    className="block px-4 py-2 hover:bg-gray-700"
                  >
                    Sent Requests
                  </Link>
                </div>
              )}
            </div>
          )}

          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>

          {user && <Profile />}
          {user && <Logout onLogout={() => setUser(null)} />}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-3">
          <Link
            to="/"
            className="block"
          >
            Home
          </Link>
          <Link
            to="/rooms"
            className="block"
          >
            Rooms
          </Link>

          {user && (
            <>
              <Link
                to="/requests"
                className="block"
              >
                Received Requests
              </Link>
              <Link
                to="/my-requests"
                className="block"
              >
                Sent Requests
              </Link>
              <Link
                to="/create-vacancy"
                className="block"
              >
                Create Vacancy
              </Link>
            </>
          )}

          <Link
            to="/about"
            className="block"
          >
            About
          </Link>
          <Link
            to="/services"
            className="block"
          >
            Services
          </Link>

          {user && <Logout onLogout={() => setUser(null)} />}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
