import {Link} from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-amber-500 text-sm font-bold text-slate-950">
              AR
            </span>
            <div>
              <p className="text-xl font-bold text-white">ApaliRoom</p>
              <p className="text-xs text-slate-400">Built for effortless room discovery</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
            A modern rental experience connecting genuine seekers and owners with transparent
            listings and fast request handling.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-200">Navigate</h4>
          <div className="mt-4 space-y-3 text-sm">
            <Link
              to="/"
              className="block text-slate-300 transition hover:text-white"
            >
              Home
            </Link>
            <Link
              to="/rooms"
              className="block text-slate-300 transition hover:text-white"
            >
              Rooms
            </Link>
            <Link
              to="/about"
              className="block text-slate-300 transition hover:text-white"
            >
              About
            </Link>
            <Link
              to="/services"
              className="block text-slate-300 transition hover:text-white"
            >
              Services
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-200">Contact</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p>support@apaliroom.com</p>
            <p>+91 74478 90852</p>
            <p>India</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        <p>Copyright {currentYear} ApaliRoom. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
