import React from "react";
import {Link} from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full dark:bg-gray-900 text-gray-300 py-2 px-4 border-t border-slate-700 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-1">
          <h3 className="text-white text-xl font-semibold mb-1">
            🏠 Apali Room
          </h3>
          <p className="text-gray-400 text-xs">
            Find your next rental home with ease and confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center mb-2">
          <div>
            <h4 className="text-white font-semibold text-sm mb-2">
              Quick Links
            </h4>
            <ul className="space-y-1 text-xs">
              <li>
                <Link
                  to="/"
                  className="hover:text-blue-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-400"
                >
                  Contact
                </Link>
              </li>
              {/* <li>
                <Link
                  to="#faq"
                  className="hover:text-blue-400"
                >
                  FAQs
                </Link>
              </li> */}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-2">
              Contact Info
            </h4>
            <ul className="space-y-1 text-xs">
              <li className="flex justify-center items-center space-x-1">
                <span>📧</span>
                <Link
                  to="mailto:support@apaliroom.com"
                  className="hover:text-blue-400"
                >
                  support@apaliroom.com
                </Link>
              </li>
              <li className="flex justify-center items-center space-x-1">
                <span>📱</span>
                <Link
                  to="tel:+917447890852"
                  className="hover:text-blue-400"
                >
                  +91 7447890852
                </Link>
              </li>
              <li className="flex justify-center items-center space-x-1">
                <span>📍</span>
                <span>India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-2">Follow Us</h4>
            <div className="flex flex-col space-y-1 text-xs">
              <Link
                to="#"
                className="hover:text-blue-400"
              >
                🌐 Facebook
              </Link>
              <Link
                to="#"
                className="hover:text-blue-400"
              >
                📸 Instagram
              </Link>
              <Link
                to="#"
                className="hover:text-blue-400"
              >
                𝕏 Twitter
              </Link>
              <Link
                to="#"
                className="hover:text-blue-400"
              >
                💼 LinkedIn
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700"></div>

        <div className="text-center text-gray-400 text-xs mt-2">
          <p>© {currentYear} Apali Room. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
