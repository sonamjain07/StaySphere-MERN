import React, { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, Hotel, Loader2, CalendarCheck, CalendarX } from "lucide-react";

export default function AllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings");
      setBookings(res.data.data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching bookings", error);
      setLoading(false);
    }
  };

  // Format date to "25 November 2025"
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-700 font-semibold">Loading Bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-linear-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg mb-6">
            <Calendar className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600 mb-4">
            All Bookings
          </h1>
          <p className="text-lg text-gray-700">
            View all your room reservations
          </p>
        </div>

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center">
            <Calendar className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-600 mb-2">No Bookings Found</h3>
            <p className="text-gray-500">There are no bookings available at the moment</p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((b, index) => (
              <div
                key={b._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-amber-100"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="bg-linear-to-r from-amber-600 to-orange-600 p-3 rounded-xl">
                        <Hotel className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">
                          Room {b.roomId?.roomNumber || 'N/A'}
                        </h3>
                        <p className="text-sm text-gray-500">Booking ID: {b._id.slice(-8)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Check-In */}
                    <div className="flex items-start space-x-3 bg-green-50 p-4 rounded-xl">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <CalendarCheck className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-600 mb-1">Check-In</p>
                        <p className="text-lg font-bold text-gray-800">
                          {formatDate(b.checkInDate)}
                        </p>
                      </div>
                    </div>

                    {/* Check-Out */}
                    <div className="flex items-start space-x-3 bg-red-50 p-4 rounded-xl">
                      <div className="bg-red-100 p-2 rounded-lg">
                        <CalendarX className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-600 mb-1">Check-Out</p>
                        <p className="text-lg font-bold text-gray-800">
                          {formatDate(b.checkOutDate)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="h-2 bg-linear-to-r from-amber-500 to-orange-500"></div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}