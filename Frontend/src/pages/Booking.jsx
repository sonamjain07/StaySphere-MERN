import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Hotel, Calendar, CalendarCheck, CalendarX, ArrowRight } from "lucide-react";

export default function Booking() {
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { roomId } = useParams();

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!checkInDate || !checkOutDate) {
      alert("Please select both check-in and check-out dates");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://staysphere-mern-production.up.railway.app/api/bookings",
        {
          roomId,
          checkInDate,
          checkOutDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking Successful!");
      navigate("/home");
    } catch (error) {
      console.log(error);
      alert("Booking Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-linear-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg mb-6">
            <Calendar className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600 mb-4">
            Book Your Room
          </h1>
          <p className="text-lg text-gray-700">
            Select your check-in and check-out dates
          </p>
        </div>

        {/* Booking Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-amber-100">
          {/* Room Info */}
          <div className="flex items-center space-x-3 mb-8 p-4 bg-amber-50 rounded-xl">
            <div className="bg-linear-to-r from-amber-600 to-orange-600 p-3 rounded-lg">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold">Room Selected</p>
              <p className="text-xl font-bold text-gray-800">Room ID: {roomId}</p>
            </div>
          </div>

          <form onSubmit={handleBooking}>
            <div className="space-y-6">
              {/* Check-In Date */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-sm">
                  Check-In Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <CalendarCheck className="h-5 w-5 text-green-600" />
                  </div>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300 text-gray-700"
                  />
                </div>
              </div>

              {/* Check-Out Date */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-sm">
                  Check-Out Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <CalendarX className="h-5 w-5 text-red-600" />
                  </div>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    required
                    min={checkInDate || new Date().toISOString().split('T')[0]}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300 text-gray-700"
                  />
                </div>
              </div>

              {/* Date Summary */}
              {checkInDate && checkOutDate && (
                <div className="bg-linear-to-r from-amber-50 to-orange-50 p-4 rounded-xl border-2 border-amber-200">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <p className="text-gray-600 font-semibold">Check-In</p>
                      <p className="text-gray-800 font-bold">
                        {new Date(checkInDate).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-amber-600" />
                    <div>
                      <p className="text-gray-600 font-semibold">Check-Out</p>
                      <p className="text-gray-800 font-bold">
                        {new Date(checkOutDate).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 font-semibold">Duration</p>
                      <p className="text-gray-800 font-bold">
                        {Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))} Nights
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-linear-to-r from-amber-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    <span>Confirm Booking</span>
                  </>
                )}
              </button>

              {/* Cancel Button */}
              <button
                type="button"
                onClick={() => navigate("/all-room")}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-amber-100">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Booking Information</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start space-x-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Check-in time is from 2:00 PM onwards</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Check-out time is until 11:00 AM</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Cancellation is free up to 24 hours before check-in</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}