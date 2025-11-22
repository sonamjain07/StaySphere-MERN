import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Hotel, Calendar, Menu, X, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-linear-to-r from-amber-600 to-orange-600 text-white px-4 sm:px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <LayoutDashboard className="w-8 h-8" />
          </div>
          <div>
            <span className="text-2xl font-bold tracking-wide">Admin Panel</span>
            <p className="text-xs text-amber-100">Stay Sphere Management</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-2">
          <Link
            to="/"
            className={`flex items-center space-x-2 px-5 py-3 rounded-lg font-medium transition-all duration-300 ${
              isActive("/")
                ? "bg-white text-amber-600 shadow-lg"
                : "hover:bg-amber-500"
            }`}
          >
            <Hotel className="w-5 h-5" />
            <span>Manage Rooms</span>
          </Link>
          <Link
            to="/bookings"
            className={`flex items-center space-x-2 px-5 py-3 rounded-lg font-medium transition-all duration-300 ${
              isActive("/bookings")
                ? "bg-white text-amber-600 shadow-lg"
                : "hover:bg-amber-500"
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span>All Bookings</span>
          </Link>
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
        <div className="md:hidden mt-4 space-y-2 pb-4 border-t border-amber-400 pt-4">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
              isActive("/")
                ? "bg-white text-amber-600 shadow-lg"
                : "hover:bg-amber-500"
            }`}
          >
            <Hotel className="w-5 h-5" />
            <span>Manage Rooms</span>
          </Link>
          <Link
            to="/bookings"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
              isActive("/bookings")
                ? "bg-white text-amber-600 shadow-lg"
                : "hover:bg-amber-500"
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span>All Bookings</span>
          </Link>
        </div>
      )}
    </nav>
  );
}