import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Hotel,
  LogOut,
  LogIn,
  UserPlus,
  Calendar,
  Menu,
  X,
  Mail,
  Star,
} from "lucide-react";

export default function NavBar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
    setMobileMenuOpen(false); // close mobile menu on navigation
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-linear-to-r from-amber-600 to-orange-600 text-white px-4 sm:px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Hotel className="w-9 h-9" />
          <span className="text-2xl font-bold tracking-wide">Stay Sphere</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-2">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="flex items-center space-x-2 border-2 border-white px-5 py-2 rounded-lg hover:bg-white hover:text-amber-600 transition-all duration-300 font-medium"
              >
                <LogIn className="w-5 h-5" />
                <span>Login</span>
              </Link>
              <Link
                to="/"
                className="flex items-center space-x-2 bg-white text-amber-600 px-5 py-2 rounded-lg shadow-md hover:shadow-xl hover:bg-amber-50 transition-all duration-300 font-medium"
              >
                <UserPlus className="w-5 h-5" />
                <span>Signup</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/home"
                className="flex items-center space-x-2 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                to="/all-room"
                className="flex items-center space-x-2 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Hotel className="w-5 h-5" />
                <span>Rooms</span>
              </Link>
              {/* <Link
                to="/booking"
                className="flex items-center space-x-2 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Calendar className="w-5 h-5" />
                <span>Booking</span>
              </Link> */}
              <Link
                to="/contact"
                className="flex items-center space-x-2 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Mail className="w-5 h-5" />
                <span>Contact</span>
              </Link>
              <Link
                to="/review"
                className="flex items-center space-x-2 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Star className="w-5 h-5" />
                <span>Reviews</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition-all duration-300 font-medium ml-2"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden flex items-center justify-center p-2 rounded-lg hover:bg-amber-500 transition-all duration-300"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 space-y-2 px-2 pb-4 border-t border-amber-400 pt-3">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <LogIn className="w-5 h-5" />
                <span>Login</span>
              </Link>
              <Link
                to="/"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <UserPlus className="w-5 h-5" />
                <span>Signup</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/home"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                to="/all-room"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <Hotel className="w-5 h-5" />
                <span>Rooms</span>
              </Link>
              <Link
                to="/booking"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <Calendar className="w-5 h-5" />
                <span>Booking</span>
              </Link>
              <Link
                to="/contact"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <Mail className="w-5 h-5" />
                <span>Contact</span>
              </Link>
              <Link
                to="/review"
                className="px-4 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <Star className="w-5 h-5" />
                <span>Reviews</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all duration-300 flex items-center space-x-3 font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}