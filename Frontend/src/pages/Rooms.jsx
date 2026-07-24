// Rooms.jsx - FULL CODE
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Bed, DollarSign, Wifi, Coffee, Tv, Wind, Calendar, Loader2 } from "lucide-react";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await axios.get("https://staysphere-mern-production.up.railway.app/api/rooms");
      console.log("Rooms data:", response.data.data);
      setRooms(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching rooms", error);
      setLoading(false);
    }
  };

  // Room amenities icons
  const amenities = [
    { icon: Wifi, label: "WiFi" },
    { icon: Tv, label: "TV" },
    { icon: Wind, label: "AC" },
    { icon: Coffee, label: "Coffee" }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-700 font-semibold">Loading Rooms...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 mb-4">
            Our Rooms
          </h1>
          <p className="text-lg text-gray-700">
            Discover comfort and luxury in our carefully curated selection of rooms
          </p>
        </div>

        {/* Rooms Grid */}
        {rooms.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center">
            <Bed className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-600 mb-2">No Rooms Available</h3>
            <p className="text-gray-500">Please check back later for available rooms</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <div
                key={room._id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Room Image */}
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  {room.image ? (
                    <img
                      src={room.image}
                      alt={room.roomType}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        console.log("Image failed to load:", room.image);
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : null}
                  {(!room.image || !room.image.includes('http')) && (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-400 to-orange-500 absolute inset-0">
                      <Bed className="w-20 h-20 text-white/40" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                    <p className="text-amber-600 font-bold flex items-center">
                      <DollarSign className="w-4 h-4" />
                      {room.price}
                      <span className="text-xs text-gray-600 ml-1">/night</span>
                    </p>
                  </div>
                </div>

                {/* Room Details */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-amber-600 transition-colors">
                    {room.roomType}
                  </h3>

                  {/* Description */}
                  {room.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {room.description}
                    </p>
                  )}

                  {/* Amenities */}
                  <div className="grid grid-cols-4 gap-2 mb-6">
                    {amenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center justify-center p-2 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
                      >
                        <amenity.icon className="w-5 h-5 text-amber-600 mb-1" />
                        <span className="text-xs text-gray-600">
                          {amenity.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Book Button */}
                  <Link to={`/booking/${room._id}`}>
                    <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-xl font-bold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
                      <Calendar className="w-5 h-5" />
                      <span>Book Now</span>
                    </button>
                  </Link>
                </div>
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
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}