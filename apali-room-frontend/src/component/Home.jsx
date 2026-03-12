import {Link} from "react-router-dom";
import {useEffect, useState} from "react";
import heroImage from "../assets/images/room2.jpg";
import roomImage from "../assets/images/room4.jpg";
import api from "../api/axios";

const steps = [
  {
    title: "Explore Verified Listings",
    text: "Browse rooms and flats from owners with complete details and transparent pricing.",
  },
  {
    title: "Send Request Instantly",
    text: "Connect with owners directly in a few clicks using a clean request flow.",
  },
  {
    title: "Move In With Confidence",
    text: "Track updates and confirm the right place faster, with less back-and-forth.",
  },
];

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
        setUser(res.data.user ?? res.data);
      } catch (error) {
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
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Modern apartment room"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/80 to-slate-950"></div>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-28">
          <div className="section-reveal">
            <p className="theme-pill mb-4">
              Trusted Room Platform
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Find your next room without the search stress.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-slate-200 sm:text-lg">
              ApaliRoom helps seekers discover quality rentals and helps owners fill vacancies
              quickly through a streamlined, request-first experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/rooms"
                className="theme-btn theme-btn-primary"
              >
                Explore Rooms
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="theme-btn theme-btn-outline"
                >
                  Create Account
                </Link>
              )}
              {user && (
                <Link
                  to="/create-vacancy"
                  className="theme-btn theme-btn-secondary"
                >
                  Post Vacancy
                </Link>
              )}
            </div>
          </div>

          <div className="section-reveal section-delay-2 grid gap-4 sm:grid-cols-2 md:grid-cols-1">
            <div className="surface-panel rounded-2xl p-6">
              <p className="text-sm font-semibold text-slate-200">Live user focus</p>
              <p className="mt-2 text-3xl font-bold text-white">Fast discovery</p>
              <p className="mt-1 text-sm text-slate-300">
                Better matches by location, budget, and room type.
              </p>
            </div>
            <div className="surface-panel rounded-2xl p-6">
              <p className="text-sm font-semibold text-slate-200">Clear process</p>
              <p className="mt-2 text-3xl font-bold text-white">Direct requests</p>
              <p className="mt-1 text-sm text-slate-300">
                One clean workflow for seekers and owners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="section-reveal section-delay-1 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Designed to make renting simple
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="section-reveal surface-panel rounded-2xl p-6"
              style={{animationDelay: `${(index + 1) * 0.12}s`}}
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                Step {index + 1}
              </p>
              <h3 className="mt-3 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-200">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-7xl px-6">
        <div className="section-reveal section-delay-3 surface-panel overflow-hidden rounded-3xl">
          <div className="grid md:grid-cols-2">
            <img
              src={roomImage}
              alt="Comfortable shared room"
              className="h-72 w-full object-cover md:h-full"
            />
            <div className="p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                Why users stay
              </p>
              <h3 className="mt-3 text-3xl font-bold text-white">Built around real renters</h3>
              <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
                Every screen is focused on clarity: complete room details, direct owner contact,
                and a workflow that minimizes confusion at each step.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-2xl font-bold text-amber-300">24/7</p>
                  <p className="text-xs text-slate-300">Search access</p>
                </div>
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-2xl font-bold text-teal-300">1 tap</p>
                  <p className="text-xs text-slate-300">Request flow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
