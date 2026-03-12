import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import api from "../api/axios";
import Logout from "./Logout";
import Profile from "./Profile";

const navLinks = [
  {to: "/", label: "Home"},
  {to: "/rooms", label: "Rooms"},
  {to: "/about", label: "About"},
  {to: "/services", label: "Services"},
];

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

  const linkClass = (to) =>
    `text-sm font-semibold transition ${
      location.pathname === to ? "text-amber-300" : "text-slate-200 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-amber-500 text-slate-950">
            AR
          </span>
          <div>
            <p className="text-lg font-bold leading-tight text-white">ApaliRoom</p>
            <p className="text-xs text-slate-300">Room Discovery Platform</p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass(item.to)}
            >
              {item.label}
            </Link>
          ))}

          {user && (
            <div className="relative">
              <button
                onClick={() => setShowRequests((prev) => !prev)}
                className="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-white/35 hover:bg-white/5"
              >
                Requests
              </button>

              {showRequests && (
                <div className="surface-panel absolute right-0 mt-2 w-52 rounded-xl p-2 text-sm">
                  <Link
                    to="/requests"
                    className="block rounded-lg px-3 py-2 text-slate-100 transition hover:bg-white/10"
                  >
                    Received Requests
                  </Link>
                  <Link
                    to="/my-requests"
                    className="mt-1 block rounded-lg px-3 py-2 text-slate-100 transition hover:bg-white/10"
                  >
                    Sent Requests
                  </Link>
                </div>
              )}
            </div>
          )}

          {user ? (
            <Link
              to="/create-vacancy"
              className="theme-btn theme-btn-secondary"
            >
              Post Vacancy
            </Link>
          ) : (
            <Link
              to="/login"
              className="theme-btn theme-btn-primary"
            >
              Get Started
            </Link>
          )}

          {user && <Profile />}
          {user && <Logout onLogout={() => setUser(null)} />}
        </div>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="grid size-10 place-items-center rounded-lg border border-white/20 text-white md:hidden"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-5 bg-white"></span>
          <span className="block h-0.5 w-5 bg-white"></span>
          <span className="block h-0.5 w-5 bg-white"></span>
        </button>
      </div>

      {menuOpen && (
        <div className="surface-panel mx-4 mb-4 rounded-2xl p-4 md:hidden">
          <div className="space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}

            {user && (
              <>
                <Link
                  to="/requests"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  Received Requests
                </Link>
                <Link
                  to="/my-requests"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  Sent Requests
                </Link>
                <Link
                  to="/create-vacancy"
                  className="theme-btn theme-btn-secondary w-full"
                >
                  Post Vacancy
                </Link>
                <div className="pt-2">
                  <Logout onLogout={() => setUser(null)} />
                </div>
              </>
            )}

            {!user && (
              <Link
                to="/login"
                className="theme-btn theme-btn-primary mt-2 w-full"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
