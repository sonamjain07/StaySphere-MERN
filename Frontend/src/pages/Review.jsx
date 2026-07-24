import React, { useEffect, useState } from "react";
import { Star, User, MessageSquare, Edit2, AlertCircle, TrendingUp } from "lucide-react";

export default function Review() {
  const [form, setForm] = useState({
    name: "",
    rating: "",
    review: "",
  });

  const [reviews, setReviews] = useState([]);
  const [errors, setErrors] = useState({});

  // Load reviews from localStorage when page loads
  useEffect(() => {
  const saved = localStorage.getItem("reviews");

  if (saved) {
    setReviews(JSON.parse(saved));
  }
}, []);

  // Handle input update
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validations
  const validate = () => {
    const err = {};

    if (!form.name.trim()) {
      err.name = "Name is required";
    }
    if (!form.rating.trim()) {
      err.rating = "Rating is required";
    } else if (form.rating < 1 || form.rating > 5) {
      err.rating = "Rating must be between 1 and 5";
    }
    if (!form.review.trim()) {
      err.review = "Review cannot be empty";
    } else if (form.review.length < 10) {
      err.review = "Minimum 10 characters required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // Submit or Update Review
  const handleSubmit = (e) => {
  e.preventDefault();

  if (!validate()) {
    alert("Please fill the form correctly.");
    return;
  }

  const newReview = {
    id: Date.now(),
    name: form.name,
    rating: Number(form.rating),
    review: form.review,
    date: new Date().toLocaleDateString(),
  };

  const updatedReviews = [...reviews, newReview];

  setReviews(updatedReviews);

  localStorage.setItem(
    "reviews",
    JSON.stringify(updatedReviews)
  );

  // Reset form
  setForm({
    name: "",
    rating: "",
    review: "",
  });

  setErrors({});
};

  

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1)
      : 0;

  // Render star rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? "fill-yellow-400 text-yellow-400"
            : "fill-gray-200 text-gray-200"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-linear-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg mb-6">
            <Star className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600 mb-4">
            Guest Reviews
          </h1>
          <p className="text-lg text-gray-700">
            Share your experience with us
          </p>
        </div>

        {/* Average Rating Card */}
        {reviews.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-amber-100">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-8 h-8 text-amber-600 mr-2" />
                  <span className="text-6xl font-bold text-gray-800">{averageRating}</span>
                  <span className="text-3xl text-gray-500 ml-2">/ 5</span>
                </div>
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {renderStars(Math.round(averageRating))}
                </div>
                <p className="text-gray-600 font-semibold">
                  Based on {reviews.length} review{reviews.length !== 1 && 's'}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Review Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-amber-100 h-fit">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-amber-600" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.name && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Rating Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Rating (1-5) <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      name="rating"
                      value={form.rating}
                      onChange={handleChange}
                      min="1"
                      max="5"
                      placeholder="Rate 1-5"
                      className={`w-32 px-4 py-3 border-2 ${
                        errors.rating ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                    {form.rating && (
                      <div className="flex items-center space-x-1">
                        {renderStars(Number(form.rating))}
                      </div>
                    )}
                  </div>
                  {errors.rating && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.rating}</span>
                    </div>
                  )}
                </div>

                {/* Review Field */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Your Review <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-4 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-amber-600" />
                    </div>
                    <textarea
                      name="review"
                      rows="5"
                      value={form.review}
                      onChange={handleChange}
                      placeholder="Share your experience (min 10 characters)"
                      className={`w-full pl-12 pr-4 py-3 border-2 ${
                        errors.review ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300`}
                    />
                  </div>
                  {errors.review && (
                    <div className="flex items-center space-x-1 mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.review}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-amber-600 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              All Reviews ({reviews.length})
            </h3>

            {reviews.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-xl p-16 text-center">
                <MessageSquare className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-600 mb-2">No Reviews Yet</h3>
                <p className="text-gray-500">Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r, index) => (
                  <div
                    key={r.id}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-amber-100"
                    style={{
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-linear-to-r from-amber-600 to-orange-600 p-3 rounded-full">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-800">{r.name}</h4>
                          <div className="flex items-center space-x-1 mt-1">
                            {renderStars(Number(r.rating))}
                            <span className="text-sm text-gray-600 ml-2">
                              {r.rating}/5
                            </span>
                          </div>
                        </div>
                      </div>
                      
                    </div>

                    <p className="text-gray-700 mb-3 leading-relaxed">{r.review}</p>

                    {r.date && (
                      <p className="text-sm text-gray-500">{r.date}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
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
      `}</style>
    </div>
  );
}