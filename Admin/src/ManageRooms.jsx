// AdminRooms.jsx - FULL CODE
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Hotel,
  Plus,
  Edit2,
  Trash2,
  DollarSign,
  Image as ImageIcon,
  FileText,
  Hash,
  Save,
  X,
  Loader2,
} from "lucide-react";

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "",
    price: "",
    description: "",
    image: null,
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editRoomId, setEditRoomId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await axios.get("https://staysphere-mern-production.up.railway.app/api/rooms");
      console.log("Fetched rooms:", res.data.data);
      setRooms(res.data.data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching rooms", error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      setFormData({ ...formData, image: file });

      // Create image preview
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("roomNumber", formData.roomNumber);
      fd.append("roomType", formData.roomType);
      fd.append("price", formData.price);
      fd.append("description", formData.description);
      if (formData.image) fd.append("image", formData.image);

      if (isEditing) {
        await axios.put(`https://staysphere-mern-production.up.railway.app/api/rooms/${editRoomId}`, fd);
        alert("Room Updated Successfully");
      } else {
        const response = await axios.post(
          "https://staysphere-mern-production.up.railway.app/api/rooms",
          fd,
        );
        console.log("Room added:", response.data);
        alert("Room Added Successfully");
      }

      fetchRooms();
      resetForm();
    } catch (error) {
      console.log("Error submitting room", error);
      alert(error.response?.data?.message || "Operation Failed");
    }
  };

  const resetForm = () => {
    setFormData({
      roomNumber: "",
      roomType: "",
      price: "",
      description: "",
      image: null,
    });
    setIsEditing(false);
    setEditRoomId(null);
    setImagePreview(null);
  };

  const handleEdit = (room) => {
    setIsEditing(true);
    setEditRoomId(room._id);
    setFormData({
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      price: room.price,
      description: room.description || "",
      image: null,
    });
    setImagePreview(room.image || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        await axios.delete(`https://staysphere-mern-production.up.railway.app/api/rooms/${id}`);
        alert("Room Deleted Successfully");
        fetchRooms();
      } catch (error) {
        console.log("Error deleting room", error);
        alert("Delete Failed");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-700 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg mb-6">
            <Hotel className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 mb-4">
            Manage Rooms
          </h1>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-12 border border-amber-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
              {isEditing ? (
                <>
                  <Edit2 className="w-6 h-6 text-amber-600" />
                  <span>Edit Room</span>
                </>
              ) : (
                <>
                  <Plus className="w-6 h-6 text-amber-600" />
                  <span>Add New Room</span>
                </>
              )}
            </h2>
            {isEditing && (
              <button
                onClick={resetForm}
                className="text-gray-600 hover:text-red-600 transition-colors flex items-center space-x-1"
              >
                <X className="w-5 h-5" />
                <span>Cancel</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Room Number */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Room Number
                </label>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <Hash className="h-5 w-5 text-amber-600" />
                  </div>

                  <select
                    name="roomNumber"
                    value={formData.roomNumber}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300 bg-white"
                  >
                    <option value="">Select Room Number</option>

                    <option value="101">101</option>
                    <option value="102">102</option>
                    <option value="103">103</option>
                    <option value="104">104</option>
                    <option value="105">105</option>

                    <option value="201">201</option>
                    <option value="202">202</option>
                    <option value="203">203</option>
                    <option value="204">204</option>
                    <option value="205">205</option>

                    <option value="301">301</option>
                    <option value="302">302</option>
                    <option value="303">303</option>
                    <option value="304">304</option>
                    <option value="305">305</option>
                  </select>
                </div>
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Room Type
                </label>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <Hotel className="h-5 w-5 text-amber-600" />
                  </div>

                  <select
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300 bg-white"
                  >
                    <option value="">Select Room Type</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Executive Room">Executive Room</option>
                    <option value="Standard Room">Standard Room</option>
                    <option value="Premium Suite">Premium Suite</option>
                    <option value="Family Room">Family Room</option>
                  </select>
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Price per Night
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-amber-600" />
                  </div>
                  <input
                    type="number"
                    name="price"
                    placeholder="e.g., 1500"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Room Image
                </label>
                <div className="relative">
                  <input
                    type="file"
                    name="image"
                    onChange={handleChange}
                    accept="image/*"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-amber-100 file:text-amber-700 file:font-semibold hover:file:bg-amber-200"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Description
              </label>
              <div className="relative">
                <div className="absolute top-3 left-4 pointer-events-none">
                  <FileText className="h-5 w-5 text-amber-600" />
                </div>
                <textarea
                  name="description"
                  placeholder="Enter room description..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300"
                />
              </div>
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="mt-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Image Preview
                </label>
                <div className="relative w-full h-48 rounded-xl overflow-hidden border-2 border-gray-200">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>{isEditing ? "Update Room" : "Add Room"}</span>
            </button>
          </form>
        </div>

        {/* Rooms List */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            All Rooms ({rooms.length})
          </h2>

          {rooms.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-16 text-center">
              <Hotel className="w-20 h-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-600 mb-2">
                No Rooms Available
              </h3>
              <p className="text-gray-500">
                Add your first room to get started
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room, index) => (
                <div
                  key={room._id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                  }}
                >
                  {/* Room Image */}
                  <div className="relative h-48 bg-gradient-to-br from-amber-400 to-orange-500">
                    {room.image ? (
                      <img
                        src={room.image}
                        alt={room.roomType}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.log("Image failed to load:", room.image);
                          e.target.style.display = "none";
                        }}
                      />
                    ) : null}
                    {(!room.image || !room.image.includes("http")) && (
                      <div className="w-full h-full flex items-center justify-center absolute inset-0">
                        <ImageIcon className="w-16 h-16 text-white/40" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                      <p className="text-amber-600 font-bold flex items-center">
                        <DollarSign className="w-4 h-4" />
                        {room.price}
                        <span className="text-xs text-gray-600 ml-1">
                          /night
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-800">
                        {room.roomType}
                      </h3>
                      <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-bold">
                        #{room.roomNumber}
                      </span>
                    </div>

                    {room.description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {room.description}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleEdit(room)}
                        className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(room._id)}
                        className="flex-1 bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center space-x-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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
