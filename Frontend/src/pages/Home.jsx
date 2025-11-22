import React from "react";
import { Link } from "react-router-dom";
import { Hotel, Calendar, Mail, Star, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-amber-600/10 to-orange-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-linear-to-r from-amber-600 to-orange-600 p-6 rounded-full shadow-2xl animate-pulse">
                <Hotel className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600 mb-6">
              Welcome to StaySphere
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
              StaySphere is a comfortable and modern hotel management system designed
              to make your stay simple, effortless, and enjoyable. From easy room
              booking to quick service access, our platform ensures guests and admins
              can manage everything smoothly with just a few clicks.
            </p>
            <div className="flex items-center justify-center space-x-2 text-amber-600">
              <Sparkles className="w-5 h-5" />
              <p className="text-lg font-semibold">
                Explore the available rooms, plan your stay, and experience convenience at its best.
              </p>
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          What Would You Like To Do?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Book a Room Card */}
          <Link to="/all-room" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-amber-500">
              <div className="bg-linear-to-br from-amber-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Book a Room</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Browse our collection of comfortable rooms and reserve your perfect stay with us today.
              </p>
              <div className="flex items-center text-amber-600 font-semibold group-hover:text-orange-600 transition-colors">
                <span>Book Now</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </Link>

          {/* Contact Us Card */}
          <Link to="/contact" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-amber-500">
              <div className="bg-linear-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Have questions? Our friendly team is here to help you 24/7. Reach out anytime.
              </p>
              <div className="flex items-center text-amber-600 font-semibold group-hover:text-orange-600 transition-colors">
                <span>Get in Touch</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </Link>

          {/* Write a Review Card */}
          <Link to="/review" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-amber-500">
              <div className="bg-linear-to-br from-yellow-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Write a Review</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Share your experience with us! Your feedback helps us serve you better.
              </p>
              <div className="flex items-center text-amber-600 font-semibold group-hover:text-orange-600 transition-colors">
                <span>Leave Review</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose StaySphere?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel className="w-10 h-10 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Modern Rooms</h3>
              <p className="text-gray-600">Comfortable and well-equipped spaces</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Booking</h3>
              <p className="text-gray-600">Simple and quick reservation process</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Always here to assist you</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Top Rated</h3>
              <p className="text-gray-600">Loved by our guests</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}